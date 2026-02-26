
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Trophy, ShieldCheck, CheckCircle, TrendingUp, Phone, Code, Database, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  const featuredTechCourses = [
    { title: "Python Programming", duration: "5 Months", icon: <Code />, desc: "Master industry-standard programming from logic building to AI foundations.", trending: true },
    { title: "Full Stack Web Design", duration: "6 Months", icon: <Globe />, desc: "Build high-performance, responsive websites using modern frameworks.", trending: true },
    { title: "Data Analysis & Science", duration: "4 Months", icon: <Database />, desc: "Unlock business insights using advanced Excel, SQL, and visualization.", trending: true },
    { title: "Digital Marketing Mastery", duration: "4 Months", icon: <TrendingUp />, desc: "Scale businesses with professional SEO, SMM, and Google Ads strategy.", trending: false },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 text-center lg:text-left animate-in fade-in slide-in-from-left duration-1000">
              <div className="space-y-6">
                <Badge variant="outline" className="px-6 py-2 text-primary font-bold border-primary/20 bg-primary/5 rounded-full shadow-sm">
                  Educational Legacy Since 2005 • Govt. Registered
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold leading-[1.1] text-foreground tracking-tighter">
                  Crafting <span className="gradient-text">Future Leaders</span> in Tech
                </h1>
                <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  Join Delhi's premier institute for professional computer training. Two decades of excellence, 15,000+ success stories.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-2xl shadow-primary/30 rounded-full" asChild>
                  <Link href="/contact">Start Your Journey</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold border-2 rounded-full hover:bg-slate-50 transition-all" asChild>
                  <Link href="/courses">Explore Programs</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-4 text-sm font-bold text-muted-foreground/80">
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-100 shadow-sm">
                  <CheckCircle className="text-primary h-5 w-5" /> Govt. Recognized
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-100 shadow-sm">
                  <CheckCircle className="text-primary h-5 w-5" /> Job Placement Support
                </div>
              </div>
            </div>
            
            <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.12)] border-[12px] border-white ring-1 ring-slate-100 bg-slate-100">
                <Image 
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/ncte-hero/600/500"} 
                  alt="NCTE Learning Center"
                  width={600}
                  height={500}
                  className="w-full h-full object-cover aspect-[4/3]"
                  priority
                  data-ai-hint="Indian computer student"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl z-20 hidden md:block border border-slate-50 animate-subtle-float">
                <div className="flex items-center gap-5">
                  <div className="bg-primary/10 p-4 rounded-2xl">
                    <Trophy className="h-10 w-10 text-primary" />
                  </div>
                  <div>
                    <p className="text-4xl font-extrabold text-foreground tracking-tighter">15K+</p>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Certified Students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4 text-center md:text-left">
              <Badge className="bg-accent/10 text-accent hover:bg-accent/10 border-none font-extrabold px-4 py-1">Advanced Tech Stack</Badge>
              <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight">Professional Certifications</h2>
              <p className="text-muted-foreground max-w-xl text-lg font-medium">
                Master the world's most in-demand technical skills with our result-oriented 20-year teaching pedagogy.
              </p>
            </div>
            <Button variant="link" className="text-primary font-bold text-lg group h-auto p-0" asChild>
              <Link href="/courses">View All Programs <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" /></Link>
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTechCourses.map((course, idx) => (
              <Card key={idx} className="group hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 border-none bg-slate-50/50 rounded-[2.5rem] overflow-hidden hover:-translate-y-2">
                <CardHeader className="space-y-5 p-8">
                  <div className="h-16 w-16 rounded-3xl bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                    {course.icon}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-2xl font-bold leading-tight">{course.title}</CardTitle>
                    </div>
                    <CardDescription className="text-primary font-bold text-sm flex items-center gap-1.5">
                      <Badge variant="secondary" className="bg-primary/5 text-primary border-none">Duration: {course.duration}</Badge>
                      {course.trending && <Badge className="bg-accent text-accent-foreground">Hot</Badge>}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8 p-8 pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">{course.desc}</p>
                  <Button className="w-full h-12 rounded-2xl bg-white border border-slate-200 text-foreground hover:bg-primary hover:text-white group-hover:border-transparent transition-all font-bold" asChild>
                    <Link href="/contact">Enquire Today</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-[3rem] translate-x-6 translate-y-6 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform"></div>
              <div className="rounded-[3rem] shadow-2xl relative z-10 border-8 border-white overflow-hidden bg-slate-200">
                <Image 
                  src={aboutImage?.imageUrl || "https://picsum.photos/seed/ncte-about/800/600"} 
                  alt="20 Years of Educational Excellence"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover aspect-video"
                  data-ai-hint="Indian classroom"
                />
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-6">
                <Badge className="bg-primary/10 text-primary border-none font-bold">20 Years of Trust</Badge>
                <h2 className="text-4xl md:text-5xl font-headline font-extrabold leading-tight tracking-tight">
                  Shaping Careers <br />
                  <span className="text-primary">Since 2005</span>
                </h2>
                <div className="w-24 h-2 bg-accent rounded-full"></div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                North Computer Training & Education (NCTE) has been the cornerstone of digital literacy in Budh Vihar for two decades. We've proudly trained over 15,000 professionals, bridging the gap between education and employment.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                {[
                  "ISO Certified Training",
                  "20 Years Legacy",
                  "Senior Faculty Panel",
                  "Career Roadmaps",
                  "Bilingual Instruction",
                  "Practical Lab Sessions"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4 text-sm font-bold text-foreground">
                    <div className="h-8 w-8 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-5 w-5 text-accent" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Button size="lg" className="rounded-full px-10 h-14 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                <Link href="/about">Discover Our Legacy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.15)]">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            
            <div className="grid lg:grid-cols-2 gap-20 relative z-10 items-center">
              <div className="space-y-10">
                <h2 className="text-4xl md:text-6xl font-headline font-extrabold leading-tight tracking-tighter">Your Career <br />Transformation <br />Starts Here.</h2>
                <p className="text-xl text-blue-100 leading-relaxed font-medium">
                  Be part of our 2024-25 batch. 15,000+ alumni are already leading in top companies.
                </p>
                <div className="flex flex-col sm:flex-row gap-8 pt-4">
                  <div className="flex items-center gap-5">
                    <div className="h-16 w-16 rounded-3xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Phone className="h-8 w-8 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 uppercase font-bold tracking-widest">Admissions Desk</p>
                      <p className="text-2xl font-extrabold tracking-tight">9211678911</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                <CardContent className="p-10 md:p-12 bg-white">
                  <h3 className="text-2xl font-headline font-bold text-slate-900 mb-8">Book Free Counseling</h3>
                  <InquiryForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
