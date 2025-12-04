// Verify password in database
import postgres from 'postgres';
import bcrypt from 'bcrypt';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function verify() {
  try {
    const users = await sql`SELECT account_number, password FROM users WHERE account_number = 'ceo001'`;
    const user = users[0];

    console.log('Current password hash in DB:', user.password);
    console.log('\nExpected hash:', '$2b$10$l4iWK5Y.7Kg7SOjFebNVCeefXyNjgp4mVetYKPDsNWEgrZuzzg3VO');
    console.log('Hashes match:', user.password === '$2b$10$l4iWK5Y.7Kg7SOjFebNVCeefXyNjgp4mVetYKPDsNWEgrZuzzg3VO');

    console.log('\nTesting password "123456" with bcrypt...');
    const match = await bcrypt.compare('123456', user.password);
    console.log('Password matches:', match ? '✅ YES' : '❌ NO');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await sql.end();
  }
}

verify();
