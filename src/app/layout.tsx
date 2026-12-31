import type { ReactNode } from 'react';
import '../chrome/site.css';
import './system.css';

export const metadata = { title: 'Brand Advantage', robots: { index: false, follow: false }, icons: { icon: '/brand/favicon.svg' } };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className="s">
        {/* The opening folds into place only when scripts run. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('mojs')" }} />
        {children}
      </body>
    </html>
  );
}
