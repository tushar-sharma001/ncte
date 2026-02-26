
import { Badge } from '@/components/ui/badge';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-none font-bold">Connect With Us</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold">How Can We <span className="text-primary">Help You?</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Visit our modern campus or get in touch for admissions, advanced course details, or expert career counseling.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-12">
            <div className="grid gap-10">
              <div className="flex gap-6 group">
                <div className="h-16 w-16 rounded-3xl bg-primary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Visit Campus</h3>
                  <p className="text-muted-foreground leading-relaxed">G-1/13, Budh Vihar Phase-1,<br />North West Delhi – 110086</p>
                  <p className="text-xs text-primary font-bold mt-2 uppercase tracking-tighter">Near Budh Vihar Bus Stand</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="h-16 w-16 rounded-3xl bg-primary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Direct Helpline</h3>
                  <p className="text-muted-foreground text-lg font-medium">9212277091, 9211678911</p>
                  <p className="text-xs text-accent font-bold mt-1 uppercase tracking-wider">Available for WhatsApp Inquiries</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="h-16 w-16 rounded-3xl bg-primary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Mail size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Email Correspondence</h3>
                  <p className="text-muted-foreground font-medium break-all">info.nctedelhi@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="h-16 w-16 rounded-3xl bg-primary flex items-center justify-center text-white shrink-0 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                  <Clock size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Training Hours</h3>
                  <p className="text-muted-foreground">Mon - Sat: 08:00 AM - 08:00 PM</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                    <p className="text-xs font-bold text-red-500 uppercase">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t space-y-6">
              <h3 className="text-lg font-bold">Social Media Presence</h3>
              <div className="flex gap-4">
                <a href="#" className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-primary hover:text-white hover:border-transparent transition-all shadow-sm"><Facebook size={22} /></a>
                <a href="#" className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-primary hover:text-white hover:border-transparent transition-all shadow-sm"><Instagram size={22} /></a>
                <a href="#" className="h-12 w-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-primary hover:text-white hover:border-transparent transition-all shadow-sm"><Youtube size={22} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 p-10 md:p-16 rounded-[3rem] shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
              <h2 className="text-3xl font-headline font-bold mb-10 relative z-10">Send Admission Inquiry</h2>
              <InquiryForm />
            </div>
          </div>
        </div>

        <div className="mt-24 rounded-[3rem] overflow-hidden h-[500px] shadow-2xl border-[12px] border-white ring-1 ring-slate-100">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.043477144415!2d77.0877!3d28.7186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQzJzA3LjAiTiA3N8KwMDUnMTUuNyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="NCTE Modern Campus Location"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
