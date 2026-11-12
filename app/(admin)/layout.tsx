import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './admin.css';

// Root layout for the admin area only. The public site is served by route handlers and has no React layout.
const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Shiloh Oak Admin', template: '%s · Shiloh Oak Admin' },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
