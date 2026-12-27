import type { ReactNode } from 'react';
import '../chrome/site.css';
import './tokens.css';

export const metadata = { title: 'Brand Advantage', robots: { index: false, follow: false }, icons: { icon: '/brand/favicon.svg' } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
