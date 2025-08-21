import { Fira_Code as FontMono, Inter as FontSans, M_PLUS_1 } from 'next/font/google';

export const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const mPlus1 = M_PLUS_1({
  subsets: ['latin'],
  variable: '--font-m1',
  weight: ['400', '700'],
});

export const fontMono = FontMono({
  subsets: ['latin'],
  variable: '--font-mono',
});
