// auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import postgres from 'postgres';
import bcrypt from 'bcrypt';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

type User = {
  id: number;
  company_id: number;
  account_number: string;
  password: string;
  name: string;
  role: string;
  permissions: Record<string, boolean>;
  language: string;
  is_active: boolean;
};

async function getUser(accountNumber: string): Promise<User | undefined> {
  try {
    const users = await sql<User[]>`
      SELECT * FROM users WHERE account_number = ${accountNumber}
    `;
    return users[0];
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
}

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ 
            accountNumber: z.string().min(1),
            password: z.string().min(6) 
          })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { accountNumber, password } = parsedCredentials.data;
          const user = await getUser(accountNumber);
          
          if (!user) return null;
          if (!user.is_active) return null;
          
          const passwordsMatch = await bcrypt.compare(password, user.password);
          
          if (passwordsMatch) {
            return {
              id: String(user.id),
              name: user.name,
              email: user.account_number, // NextAuth requires email, we use account_number
              companyId: user.company_id,
              role: user.role,
              permissions: user.permissions,
              language: user.language,
            };
          }
        }

        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.companyId = (user as any).companyId;
        token.role = (user as any).role;
        token.permissions = (user as any).permissions;
        token.language = (user as any).language;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).companyId = token.companyId;
        (session.user as any).role = token.role;
        (session.user as any).permissions = token.permissions;
        (session.user as any).language = token.language;
      }
      return session;
    },
  },
});
