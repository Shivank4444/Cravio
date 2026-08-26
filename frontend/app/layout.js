import { Inter } from 'next/font/google';
import './globals.css';
import Image from 'next/image';
import Header from '@/components/Header';
import { ClerkProvider } from '@clerk/nextjs';
import { neobrutalism } from '@clerk/ui/themes'
import { Toaster } from '@/components/ui/sonner';
import PreventDev from '@/components/PreventDev';


const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Cravio - AI Recipes Platform',
  description: '',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className}`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <PreventDev/>
        <ClerkProvider appearance={{theme: neobrutalism}}>
          <Header/>
          <main className='min-h-screen'>{children}</main>
          <Toaster richColors />
          <footer className="py-8 px-4 border-t">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                  <Image
                    src="/cravio-logo.png"
                    alt="Cravio Logo"
                    width={48}
                    height={48}
                    className="w-17"
                  />
                </div>
              <p className='text-stone-500 text-sm'>
                2026 Cravio • Privacy • Terms
              </p>
            </div>
          </footer>
        </ClerkProvider>
        </body>
    </html>
  );
}
