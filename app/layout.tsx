import '@/app/ui/global.css';
import { inter } from '@/app/ui/fonts';
import { Metadata } from 'next';
import { LanguageProvider } from '@/app/lib/language-context';

export const metadata: Metadata = {
  title: {
    template: '%s | FactorySight',
    default: 'FactorySight',
  },
  description: 'Factory Production Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
