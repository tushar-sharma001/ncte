
import { Badge } from '@/components/ui/badge';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-none">Connect With Us</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">We Are Here To Help You</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Visit our campus or get in touch for admissions, course details, or career counseling.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Our Location</h3>
                  <p className="text-muted-foreground">G-1/13, Budh Vihar Phase-1,<br />North West Delhi – 110086</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Contact Numbers</h3>
                  <p className="text-muted-foreground">9212277091, 9211678911</p>
                  <p className="text-xs text-primary font-bold mt-1 uppercase tracking-wider">Available for WhatsApp</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Email Address</h3>
                  <p className="text-muted-foreground">info@nctedelhi.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Opening Hours</h3>
                  <p className="text-muted-foreground">Mon - Sat: 08:00 AM - 08:00 PM</p>
                  <p className="text-muted-foreground font-medium">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t space-y-4">
              <h3 className="font-bold">Follow Our Success Journey</h3>
              <div className="flex gap-4">
                <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Facebook size={20} /></a>
                <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Instagram size={20} /></a>
                <a href="#" className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-primary hover:text-white transition-all"><Youtube size={20} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-2xl font-headline font-bold mb-8">Send Online Message</h2>
              <InquiryForm />
            </div>
          </div>
        </div>

        <div className="mt-20 rounded-3xl overflow-hidden h-[450px] shadow-2xl border-8 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.043477144415!2d77.0877!3d28.7186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQzJzA3LjAiTiA3N8KwMDUnMTUuNyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="NCTE Location Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
