import type { Metadata } from 'next';
import { Atkinson_Hyperlegible } from 'next/font/google';
import './globals.css';

const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NIMB — Designed for the Conscious Collective',
  description:
    'Designed for the Conscious Collective — editorial lookbook, journal, creative collaborations, careers, and studio inquiries.',
  openGraph: {
    title: 'NIMB — Designed for the Conscious Collective',
    description:
      'Designed for the Conscious Collective — editorial lookbook, journal, creative collaborations, careers, and studio inquiries.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NIMB — Designed for the Conscious Collective',
    description:
      'Designed for the Conscious Collective — editorial lookbook, journal, creative collaborations, careers, and studio inquiries.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={atkinson.variable}>
      <body
        suppressHydrationWarning
        className="bg-white text-black antialiased selection:bg-[#CE0000] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
