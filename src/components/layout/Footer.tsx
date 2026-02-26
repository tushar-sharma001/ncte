
import Link from 'next/link';
import { Phone, MapPin, Mail, Facebook, Instagram, Youtube, GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-white p-1.5 rounded-lg">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <span className="font-headline font-bold text-2xl">NCTE</span>
            </Link>
            <p className="text-blue-100 text-sm leading-relaxed">
              North Computer Training & Education is a premier Government Registered Institute providing high-quality digital skills and exam coaching in Budh Vihar, Delhi.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Youtube size={20} /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-white/20 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li><Link href="/courses" className="hover:text-accent">Computer Courses</Link></li>
              <li><Link href="/coaching" className="hover:text-accent">Govt. Exam Coaching</Link></li>
              <li><Link href="/admissions" className="hover:text-accent">Academic Admissions</Link></li>
              <li><Link href="/about" className="hover:text-accent">About Institute</Link></li>
              <li><Link href="/blog" className="hover:text-accent">Education Blog</Link></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-white/20 pb-2">Popular Courses</h4>
            <ul className="space-y-3 text-sm text-blue-100">
              <li>Tally Prime with GST</li>
              <li>Python Programming</li>
              <li>Digital Marketing</li>
              <li>Office Automation</li>
              <li>SSC CGL/CHSL Preparation</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-6 border-b border-white/20 pb-2">Contact Us</h4>
            <ul className="space-y-4 text-sm text-blue-100">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span>G-1/13, Budh Vihar Phase-1, Delhi – 110086</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span>9212277091, 9211678911</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span>info@nctedelhi.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs text-blue-200">
          <p>© {new Date().getFullYear()} North Computer Training & Education. All rights reserved. Registered under NCT Delhi.</p>
        </div>
      </div>
    </footer>
  );
}
