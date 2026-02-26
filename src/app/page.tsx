
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Users, Trophy, ShieldCheck, CheckCircle, TrendingUp, Phone, Code, Database, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  const featuredTechCourses = [
    { title: "Python Programming", duration: "5 Months", icon: <Code />, desc: "Master industry-standard programming from basics to advanced logic.", trending: true },
    { title: "Web Designing", duration: "6 Months", icon: <Globe />, desc: "Build modern, responsive websites using HTML5, CSS3, and JavaScript.", trending: true },
    { title: "Digital Marketing", duration: "4 Months", icon: <TrendingUp />, desc: "Learn SEO, SMM, and Google Ads to scale businesses online.", trending: true },
    { title: "Data Analysis", duration: "4 Months", icon: <Database />, desc: "Harness the power of data with Excel Macros and visualization tools.", trending: false },
  ];

  const standardCourses = [
    { title: "Tally with GST", duration: "4 Months", trending: true, desc: "Professional accounting with real-world GST filing training." },
    { title: "Office Automation", duration: "3 Months", trending: false, desc: "Essential skills in MS Office, Internet, and Windows workflows." },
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
              <div className="space-y-4">
                <Badge variant="outline" className="px-4 py-1.5 text-primary font-bold border-primary/20 bg-primary/5 rounded-full">
                  Elite Learning Center • Govt. Registered
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-headline font-extrabold leading-[1.1] text-foreground">
                  Master the <span className="gradient-text">Future</span> of Technology
                </h1>
                <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Join North West Delhi's premier institute for advanced computer training and government exam preparation. Practical, professional, and career-driven.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-14 px-10 text-lg font-bold shadow-2xl shadow-primary/30 rounded-full" asChild>
                  <Link href="/contact">Start Learning</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold border-2 rounded-full hover:bg-slate-50" asChild>
                  <Link href="/courses">Explore Courses</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-4 text-sm font-semibold text-muted-foreground/80">
                <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-100">
                  <CheckCircle className="text-primary h-5 w-5" /> Skill Certification
                </div>
                <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-100">
                  <CheckCircle className="text-primary h-5 w-5" /> Job Support
                </div>
              </div>
            </div>
            
            <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[12px] border-white ring-1 ring-slate-100">
                <Image 
                  src={heroImage?.imageUrl || ""} 
                  alt="NCTE Advanced Tech Lab"
                  width={600}
                  height={500}
                  className="w-full h-full object-cover aspect-[4/3]"
                  priority
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl z-20 hidden md:block border border-slate-50 animate-subtle-float">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-2xl">
                    <Trophy className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-foreground">5K+</p>
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Certified Alumni</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/4 -right-12 bg-accent p-4 rounded-2xl shadow-xl z-20 hidden md:block text-white rotate-12">
                <Users className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tech Courses */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4 text-center md:text-left">
              <Badge className="bg-accent/10 text-accent hover:bg-accent/10 border-none font-bold">Featured Programs</Badge>
              <h2 className="text-4xl md:text-5xl font-headline font-bold">Industry Standard Tech Courses</h2>
              <p className="text-muted-foreground max-w-xl">
                Stay ahead in the digital economy with our most sought-after technical certifications.
              </p>
            </div>
            <Button variant="link" className="text-primary font-bold text-lg group" asChild>
              <Link href="/courses">View All Courses <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" /></Link>
            </Button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTechCourses.map((course, idx) => (
              <Card key={idx} className="group hover:shadow-2xl transition-all duration-500 border-none bg-slate-50/50 rounded-3xl overflow-hidden hover:-translate-y-2">
                <CardHeader className="space-y-4">
                  <div className="h-14 w-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {course.icon}
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-xl font-bold">{course.title}</CardTitle>
                      {course.trending && <Badge className="bg-accent text-accent-foreground">Hot</Badge>}
                    </div>
                    <CardDescription className="text-primary font-semibold">{course.duration}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">{course.desc}</p>
                  <Button className="w-full rounded-xl bg-white border border-slate-200 text-foreground hover:bg-primary hover:text-white group-hover:border-transparent transition-all" asChild>
                    <Link href="/contact">Enquire Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
              <Image 
                src={aboutImage?.imageUrl || ""} 
                alt="Professional Training Environment"
                width={800}
                height={600}
                className="rounded-3xl shadow-xl relative z-10 border-4 border-white object-cover aspect-video"
              />
            </div>
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-headline font-bold leading-tight">
                  The Gold Standard in <br />
                  <span className="text-primary">Practical Education</span>
                </h2>
                <div className="w-20 h-2 bg-accent rounded-full"></div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Since 2012, NCTE has been the cornerstone of technology education in Budh Vihar. We don't just teach software; we build careers through rigorous hands-on training.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  "Govt. ISO Certified",
                  "1:1 Lab Session",
                  "Expert Instructors",
                  "Free Study Notes",
                  "Daily Doubt Desk",
                  "Live Projects"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-bold text-foreground">
                    <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-4 w-4 text-accent" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <Button size="lg" className="rounded-full px-8" asChild>
                <Link href="/about">Discover Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full -ml-20 -mb-20 blur-3xl"></div>
            
            <div className="grid lg:grid-cols-2 gap-16 relative z-10 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-headline font-bold leading-tight">Ready to Transform Your Skills?</h2>
                <p className="text-xl text-blue-100 leading-relaxed">
                  Join hundreds of students currently upskilling with our expert faculty. Book a free demo class today.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 uppercase font-bold tracking-widest">Call Counselor</p>
                      <p className="text-xl font-bold">9212277091</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-blue-200 uppercase font-bold tracking-widest">Visit Us</p>
                      <p className="text-xl font-bold">Budh Vihar Phase-1</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="border-none shadow-2xl rounded-3xl p-2">
                <CardContent className="pt-8">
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
