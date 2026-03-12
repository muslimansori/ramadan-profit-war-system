import '../styles/globals.css'; // INI KUNCI UTAMANYA BOS!
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ramadan Profit War',
  description: 'Decision Support System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-900 text-slate-200">{children}</body>
    </html>
  );
}