
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Courses', href: '/courses' },
  { name: 'Coaching', href: '/coaching' },
  { name: 'Admissions', href: '/admissions' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative h-14 w-14 flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-md border border-slate-100 transition-all group-hover:shadow-xl group-hover:scale-105">
              <Image 
                src="/logo.png" 
                alt="NCTE Official Logo" 
                width={56} 
                height={56} 
                className="object-contain p-0.5"
                priority
                onError={(e) => {
                  // Fallback icon placeholder if logo.png is missing
                  e.currentTarget.style.display = 'none';
                }}
              />
              {/* Fallback text if logo fails to load */}
              <span className="absolute inset-0 flex items-center justify-center font-black text-primary text-lg pointer-events-none select-none opacity-10 group-hover:opacity-100 transition-opacity">N</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-extrabold text-2xl leading-none tracking-tighter text-primary">NCTE</span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground">Est. 2005 • Delhi</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-xs font-bold hover:text-primary transition-colors tracking-widest uppercase text-slate-700"
              >
                {link.name}
              </Link>
            ))}
            <Button size="sm" asChild className="hidden lg:flex font-bold rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              <Link href="/contact">Enroll Now</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-800 hover:text-primary p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "md:hidden fixed inset-0 z-40 bg-white transition-transform duration-500",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col h-full p-8 space-y-8 bg-slate-50/50 backdrop-blur-xl">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-3">
               <div className="h-12 w-12 relative bg-white rounded-xl overflow-hidden border shadow-sm flex items-center justify-center">
                 <Image src="/logo.png" alt="Logo" width={48} height={48} className="object-contain" />
               </div>
               <span className="font-headline font-extrabold text-2xl text-primary">NCTE</span>
             </div>
             <button onClick={() => setIsOpen(false)} className="p-2 text-slate-400 hover:text-primary"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-headline font-bold py-4 border-b border-slate-100 text-slate-800 hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-8">
            <Button className="w-full h-16 text-xl font-bold rounded-[2rem] shadow-xl shadow-primary/20" asChild>
              <Link href="tel:9211678911" className="flex items-center justify-center gap-3">
                <Phone size={24} /> 9211678911
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
