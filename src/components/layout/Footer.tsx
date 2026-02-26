
import Link from 'next/link';
import { Phone, MapPin, Mail, Facebook, Instagram, Youtube, GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Brand Info */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-3">
              <div className="bg-primary p-2 rounded-xl">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <span className="font-headline font-extrabold text-3xl tracking-tighter">NCTE</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Leading the digital education revolution in North West Delhi since 2005. Over 15,000 students trained across two decades of excellence.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="h-10 w-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:border-transparent transition-all shadow-sm"><Facebook size={18} /></Link>
              <Link href="#" className="h-10 w-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:border-transparent transition-all shadow-sm"><Instagram size={18} /></Link>
              <Link href="#" className="h-10 w-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:border-transparent transition-all shadow-sm"><Youtube size={18} /></Link>
            </div>
          </div>

          {/* Core Areas */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-8 text-white border-l-2 border-primary pl-4">Academic Wings</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li><Link href="/courses" className="hover:text-primary transition-colors">Tech Certifications</Link></li>
              <li><Link href="/coaching" className="hover:text-primary transition-colors">SSC & Govt. Exams</Link></li>
              <li><Link href="/admissions" className="hover:text-primary transition-colors">Distance Admissions</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Career Insights</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">20 Years Legacy</Link></li>
            </ul>
          </div>

          {/* Flagship Courses */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-8 text-white border-l-2 border-primary pl-4">Elite Tech Programs</h4>
            <ul className="space-y-4 text-sm text-slate-400 font-medium">
              <li className="hover:text-primary cursor-default transition-colors">Python & Logic Building</li>
              <li className="hover:text-primary cursor-default transition-colors">Full Stack Web Design</li>
              <li className="hover:text-primary cursor-default transition-colors">Data Science & AI Foundations</li>
              <li className="hover:text-primary cursor-default transition-colors">Advanced Tally Prime</li>
              <li className="hover:text-primary cursor-default transition-colors">Digital Marketing Mastery</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-headline font-bold text-lg mb-8 text-white border-l-2 border-primary pl-4">Contact Center</h4>
            <ul className="space-y-6 text-sm text-slate-400 font-medium">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-accent mt-1" />
                <span>G-1/13, Budh Vihar Phase-1,<br />North West Delhi – 110086</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span>9211678911, 9212277091</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span className="break-all">info.nctedelhi@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-10 text-center">
          <p className="text-xs text-slate-500 font-bold tracking-tight uppercase">
            © {new Date().getFullYear()} North Computer Training & Education. Founded in 2005. <br className="md:hidden" /> 
            An ISO 9001:2015 Certified Government Registered Institute.
          </p>
        </div>
      </div>
    </footer>
  );
}
