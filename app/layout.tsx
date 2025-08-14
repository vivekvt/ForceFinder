import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Navbar1 } from '@/components/navbar1';
import { appConfig } from '@/lib/appConfig';
import { ThemeProvider } from '@/components/theme-provider';
import FloatingChat from '@/components/floating-chat';
import { Particles } from '@/components/magicui/particles';
import { Meteors } from '@/components/magicui/meteors';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: appConfig.title,
  description: appConfig.description,
  openGraph: {
    title: appConfig.title,
    description: appConfig.description,
    images: [
      {
        url: '/forcefinder.png',
        width: 1200,
        height: 630,
        alt: 'ForceFinder - Find your force',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: appConfig.title,
    description: appConfig.description,
    images: ['/forcefinder.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased rela`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Meteors number={50} />
          <Particles className="absolute inset-0" quantity={200} />
          <Navbar1 />
          {children}
          <FloatingChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
