import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ConfigProvider } from '@/contexts/ConfigContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rave Confessions',
  description: 'Share your rave confessions anonymously. Vote PLUR or Not-So-PLUR.',
  keywords: 'rave, confessions, anonymous, PLUR, electronic music, festival',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <ConfigProvider>
          <div className="min-h-screen bg-black">
            {children}
          </div>
        </ConfigProvider>
      </body>
    </html>
  );
}