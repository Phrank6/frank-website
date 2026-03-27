import type { Metadata } from 'next';
import './globals.css';
import { spaceGrotesk, sora, ibmPlexSans } from '@/lib/fonts';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: SITE_METADATA.title,
    template: `%s | ${SITE_METADATA.name}`,
  },
  description: SITE_METADATA.description,
  metadataBase: new URL(SITE_METADATA.url),
  keywords: [
    'Frank Liu',
    'UCLA',
    'Astrophysics',
    'Mechanical Engineering',
    'Portfolio',
    'Software Engineer',
    'Full Stack Developer',
    'Personal Website',
  ],
  authors: [{ name: SITE_METADATA.name, url: SITE_METADATA.url }],
  creator: SITE_METADATA.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_METADATA.url,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    siteName: SITE_METADATA.name,
    images: [
      {
        url: SITE_METADATA.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_METADATA.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [SITE_METADATA.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`
        ${spaceGrotesk.variable}
        ${sora.variable}
        ${ibmPlexSans.variable}
      `}
    >
      <body className="bg-space text-starlight font-body antialiased">
        {children}
      </body>
    </html>
  );
}
