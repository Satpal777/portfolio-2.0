import type { Metadata } from 'next';

const social = {
  title: 'Projects | Satpalsinh Rana',
  description:
    'Selected work by Satpalsinh Rana — real-time apps, AI-powered news aggregation, SSO authentication, WebSocket platforms and more.',
  images: ['/opengraph-image'],
};

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected work by Satpalsinh Rana — real-time apps, AI-powered news aggregation, SSO authentication, WebSocket platforms and more, built with Next.js, React, Angular and Node.js.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    ...social,
    url: '/projects',
  },
  twitter: { card: 'summary_large_image', ...social },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
