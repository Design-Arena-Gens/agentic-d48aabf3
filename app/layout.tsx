import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Playwright Helper',
  description: 'Generate Playwright test scripts quickly and correctly',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="container">
          <header className="header">
            <h1>Playwright Helper</h1>
            <p className="subtitle">Generate robust Playwright tests, configs, and snippets</p>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">
            <span>Built for speed and correctness ? Next.js + React</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
