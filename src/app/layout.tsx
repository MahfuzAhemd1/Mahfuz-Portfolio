import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import dynamic from 'next/dynamic';
import Providers from '@/components/shared/providers';
import CustomCursor from '@/components/shared/CustomCursor';
import LoadingScreen from '@/components/shared/LoadingScreen';
import './globals.css';

// Load Google Fonts dynamically at build time
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

// Advanced SEO Metadata
export const metadata: Metadata = {
  title: 'Mahfuz Ahmed Nirob | Growth-Driven Web Developer & Digital Marketing Specialist',
  description: 'Portfolio of Mahfuz Ahmed Nirob. A unique hybrid Web Developer and Paid Ads Specialist building high-converting e-commerce web applications, paid advertising funnels, and growth strategies.',
  keywords: [
    'Mahfuz Ahmed Nirob',
    'Web Developer',
    'Digital Marketing Specialist',
    'Paid Ads Specialist',
    'Meta Ads Expert',
    'Google Ads Specialist',
    'Next.js Developer',
    'React Developer',
    'E-commerce Growth Specialist',
    'North South University CSE',
    'Shafz Founder',
    'Dhaka Web Developer'
  ],
  robots: 'index, follow',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body 
        className="font-sans antialiased bg-[#050816] text-white min-h-screen relative selection:bg-primary/30 selection:text-white"
        suppressHydrationWarning
      >
        {/* Subtle physical texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />
        
        {/* Cinematic Preloader screen */}
        <LoadingScreen />

        {/* Global smooth scroll, cursor state providers */}
        <Providers>
          {/* Custom Cursor Followers */}
          <CustomCursor />
          
          {/* Page Content */}
          <main className="relative z-10 w-full opacity-0">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
