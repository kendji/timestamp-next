import '@/styles/globals.css';
import { ConfigProvider } from 'antd';
import clsx from 'clsx';
import { Metadata } from 'next';

// import { fontSans } from '@/config/fonts';
import { siteConfig } from '@/config/site';

import './globals.css';
import { antdToken } from '@/config/antdToken';
import { mPlus1 } from '@/config/fonts';

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ['KanBan'],
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  twitter: siteConfig.twitter,
  openGraph: siteConfig.openGraph,
  authors: [
    {
      name: 'wanosoft',
      url: 'https://wanosoft.com',
    },
  ],
  creator: 'wanosoft',
  alternates: {
    canonical: 'https://repicle.com',
    types: {
      'application/rss+xml': [{ url: 'https://repicle.com/feed.xml', title: 'Repicle Research Topic Particle' }],
    },
  },
  viewport: 'viewport-fit=cover, width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />

      <body
        className={clsx(
          'min-h-screen bg-white antialiased relative flex flex-col h-screen mx-auto w-full',
          mPlus1.className,
        )}
      >
        {/* <ConfigProvider theme={antdToken}> */}
        <div className="relative flex flex-col h-screen mx-auto w-full">{children}</div>
        {/* </ConfigProvider> */}
      </body>
    </html>
  );
};

export default RootLayout;
