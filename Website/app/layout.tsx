import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Luna Yoga | Private & Group Yoga in Nature',
  description: 'Bright, natural yoga classes for private lessons, groups, beach yoga, and wellness retreats.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
