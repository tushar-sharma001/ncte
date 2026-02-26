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
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative h-14 w-14 flex items-center justify-center bg-white rounded-full overflow-hidden shadow-md border border-slate-100 transition-transform group-hover:scale-105">
              <Image 
                src="/logo.png" 
                alt="NCTE Official Logo" 
                width={56} 
                height={56} 
                className="object-contain p-1"
                priority
              />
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
                className="text-xs font-bold hover:text-primary transition-colors tracking-widest uppercase"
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
              className="text-gray-600 hover:text-primary p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "md:hidden fixed inset-0 z-40 bg-white transition-transform duration-300",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col h-full p-8 space-y-6">
          <div className="flex justify-between items-center">
             <div className="flex items-center gap-3">
               <div className="h-10 w-10 relative bg-white rounded-full overflow-hidden border">
                 <Image src="/logo.png" alt="Logo" width={40} height={40} className="object-contain p-1" />
               </div>
               <span className="font-headline font-extrabold text-2xl text-primary">NCTE</span>
             </div>
             <button onClick={() => setIsOpen(false)} className="p-2"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-headline font-bold py-3 border-b border-slate-50"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-8">
            <Button className="w-full h-14 text-lg font-bold rounded-2xl" asChild>
              <Link href="tel:9212277091" className="flex items-center justify-center gap-3">
                <Phone size={20} /> Call Counselor
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
