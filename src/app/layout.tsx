
import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { CallButton } from '@/components/ui/call-button';
import { LeadPopup } from '@/components/ui/lead-popup';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'NCTE - North Computer Training & Education | Delhi',
  description: 'Best Computer Institute in Budh Vihar, Delhi. Professional courses, Government Exam Coaching, and Admissions Support.',
  keywords: 'computer institute Budh Vihar, SSC coaching Delhi, NIOS admission center, computer courses North West Delhi',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
        <LeadPopup />
        <Toaster />
      </body>
    </html>
  );
}
