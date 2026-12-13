import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Your Sweden Guide | Moving to Sweden', description: 'Practical guides for moving to and living in Sweden.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
