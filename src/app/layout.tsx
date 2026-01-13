import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SolFight - Predict. Compete. Win.',
  description: 'Real-time peer-to-peer price prediction game for Solana. Predict the closest price and win the pool!',
  keywords: ['Solana', 'SOL', 'prediction', 'crypto', 'trading', 'game', 'DeFi'],
  authors: [{ name: 'SolFight' }],
  openGraph: {
    title: 'SolFight - Predict. Compete. Win.',
    description: 'Real-time peer-to-peer price prediction game for Solana',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SolFight - Predict. Compete. Win.',
    description: 'Real-time peer-to-peer price prediction game for Solana',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
