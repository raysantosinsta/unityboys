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
  title: 'UNITY BOYS — Garotos da Unidade',
  description:
    'Ninguém constrói algo grandioso sozinho. Conheça a história, as peças e a comunidade da UNITY BOYS.',
  openGraph: {
    title: 'UNITY BOYS — Garotos da Unidade',
    description:
      'Ninguém constrói algo grandioso sozinho. Conheça a história, as peças e a comunidade da UNITY BOYS.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UNITY BOYS — Garotos da Unidade',
    description:
      'Ninguém constrói algo grandioso sozinho. Conheça a história, as peças e a comunidade da UNITY BOYS.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={atkinson.variable}>
      <body
        suppressHydrationWarning
        className="bg-white text-black antialiased selection:bg-[#CE0000] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
