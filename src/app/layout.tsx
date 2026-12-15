import type { Metadata } from 'next';
import { Cormorant, Inter } from 'next/font/google';
import { LetterboxFrame } from '@/components/layout/LetterboxFrame';
import { InkCursor } from '@/components/cursor/InkCursor';
import './globals.css';
import '../components/home/scenes/scene-shared.css';
import '../components/home/scenes/home/home.css';
import '../components/home/scenes/about/about.css';
import '../components/home/scenes/projects/projects.css';
import '../components/home/scenes/contact/contact.css';

const cormorant = Cormorant({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rohit Nepali | Software Engineer',
  description: 'I am curious to learn how things work, and I enjoy building things.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body>
        <LetterboxFrame loaderPlacement="outside">{children}</LetterboxFrame>
        {/* <InkCursor /> */}
      </body>
    </html>
  );
}
