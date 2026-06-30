import type { Metadata } from 'next';
import './globals.css';
import AnimatedBackground from '@/components/AnimatedBackground';

export const metadata: Metadata = {
  title: 'Portfolio — Full Stack Developer',
  description: 'Personal portfolio of a Full Stack Web Developer specializing in React, Next.js, and Node.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}
