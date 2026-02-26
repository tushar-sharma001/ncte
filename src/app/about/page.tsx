
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';

export default function AboutPage() {
  const aboutImg = PlaceHolderImages.find(i => i.id === 'about-image');
  
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            <Badge className="bg-primary/10 text-primary border-none">Our 20-Year Legacy</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
              Leading the Way in <span className="text-primary">Digital Empowerment Since 2005</span>
            </h1>
            <div className="w-20 h-1.5 bg-accent rounded-full"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded in 2005 with a vision to provide high-quality computer education to students in North West Delhi, North Computer Training & Education (NCTE) has grown into the region's most trusted name for professional training.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We are a Government Registered Institute dedicated to student success. For two decades, our approach has combined rigorous academic standards with practical, real-world skills, ensuring our graduates are job-ready.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">20</div>
                <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Years of Excellence</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">15,000+</div>
                <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Graduated Students</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image 
              src={aboutImg?.imageUrl || ""} 
              alt="Inside NCTE Campus"
              width={600}
              height={450}
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/10 rounded-full -z-0"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-24">
          <div className="bg-slate-50 p-10 rounded-3xl space-y-4 hover:shadow-lg transition-shadow border border-slate-100">
            <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-headline font-bold">Our Mission</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">To bridge the skill gap by providing affordable and high-quality computer education to every student in our community since 2005.</p>
          </div>
          <div className="bg-slate-50 p-10 rounded-3xl space-y-4 hover:shadow-lg transition-shadow border border-slate-100">
            <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-headline font-bold">Our Vision</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">To be the most preferred training institute for digital skills and competitive exam coaching in Delhi NCR.</p>
          </div>
          <div className="bg-slate-50 p-10 rounded-3xl space-y-4 hover:shadow-lg transition-shadow border border-slate-100">
            <div className="h-14 w-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Heart size={28} />
            </div>
            <h3 className="text-2xl font-headline font-bold">Our Values</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Integrity, student-centric teaching, continuous innovation, and accessibility for all sections of society.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
