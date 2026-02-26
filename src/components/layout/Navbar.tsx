
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, GraduationCap } from 'lucide-react';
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
      scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative h-12 w-12 flex items-center justify-center bg-primary rounded-xl overflow-hidden shadow-lg border-2 border-white/20">
              {/* Note to user: Place your logo.png in the public/ folder to display it here */}
              <GraduationCap className="h-8 w-8 text-white" />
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
                className="text-sm font-bold hover:text-primary transition-colors tracking-tight uppercase"
              >
                {link.name}
              </Link>
            ))}
            <Button size="sm" asChild className="hidden lg:flex font-bold rounded-full px-6 shadow-lg shadow-primary/20">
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
             <span className="font-headline font-extrabold text-2xl text-primary">NCTE</span>
             <button onClick={() => setIsOpen(false)} className="p-2"><X size={32} /></button>
          </div>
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
