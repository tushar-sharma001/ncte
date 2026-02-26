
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
    { title: "Python Programming", duration: "5 Months", icon: <Code />, desc: "Master industrial software logic, library management, and backend automation.", trending: true },
    { title: "Full Stack Web Design", duration: "6 Months", icon: <Globe />, desc: "Professional responsive UI/UX engineering with modern frameworks and libraries.", trending: true },
    { title: "Data Analysis & Science", duration: "4 Months", icon: <Database />, desc: "Industrial data processing, visual reporting, and SQL-based business intelligence.", trending: true },
    { title: "Digital Marketing Mastery", duration: "4 Months", icon: <TrendingUp />, desc: "Corporate-level performance marketing, SEO strategy, and professional ad management.", trending: false },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-primary/[0.03] skew-x-[-6deg] translate-x-20 hidden lg:block"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-10 text-center lg:text-left">
              <div className="space-y-6">
                <Badge variant="outline" className="px-6 py-2 text-primary font-bold border-primary/20 bg-primary/5 rounded-full">
                  Elite Computer Training Since 2005
                </Badge>
                <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-[1.05] tracking-tight text-slate-900">
                  Accelerate Your <br/><span className="text-primary">Professional</span> Career
                </h1>
                <p className="text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                  Delhi's most trusted certification hub for advanced technology. 15,000+ alumni leading in the global IT sector.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-16 px-12 text-lg font-bold shadow-2xl shadow-primary/30 rounded-2xl" asChild>
                  <Link href="/contact">Book Free Counseling</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-16 px-12 text-lg font-bold border-2 rounded-2xl hover:bg-slate-50 transition-all" asChild>
                  <Link href="/courses">Explore Programs</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-sm font-bold text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-primary h-5 w-5" /> Govt. Registered
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-primary h-5 w-5" /> ISO 9001:2015
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white bg-slate-100">
                <Image 
                  src={heroImage?.imageUrl || ""} 
                  alt="Modern Computer Lab NCTE"
                  width={600}
                  height={500}
                  className="w-full h-full object-cover aspect-[4/3]"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden md:block border border-slate-50">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-2xl">
                    <Trophy className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-slate-900 leading-none">20Yrs</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Education Legacy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 space-y-4">
            <Badge className="bg-primary/10 text-primary border-none px-4 py-1 font-bold">Industry Ready Programs</Badge>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight">Technical Specializations</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Master the skills that top tech firms are actively hiring for in 2024-25.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTechCourses.map((course, idx) => (
              <Card key={idx} className="group hover:shadow-2xl transition-all duration-500 border-none bg-white rounded-[2.5rem] overflow-hidden hover:-translate-y-2">
                <CardHeader className="space-y-5 p-8 pb-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {course.icon}
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-2xl font-bold">{course.title}</CardTitle>
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none text-[10px]">Duration: {course.duration}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8 p-8 pt-4">
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">{course.desc}</p>
                  <Button className="w-full h-12 rounded-xl bg-slate-50 border border-slate-100 text-slate-900 hover:bg-primary hover:text-white transition-all font-bold" asChild>
                    <Link href="/contact">Inquire Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative rounded-[3rem] overflow-hidden shadow-xl border-8 border-slate-50">
              <Image 
                src={aboutImage?.imageUrl || ""} 
                alt="20 Years of Educational Excellence"
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <p className="text-5xl font-black">2005</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Foundation Year</p>
              </div>
            </div>
            <div className="space-y-10">
              <div className="space-y-6">
                <Badge className="bg-accent/10 text-accent border-none font-bold">Trusted Since 2005</Badge>
                <h2 className="text-4xl md:text-5xl font-headline font-extrabold leading-tight tracking-tight">
                  Two Decades of <br />
                  <span className="text-primary">Digital Empowerment</span>
                </h2>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                North Computer Training & Education (NCTE) has been at the forefront of the digital revolution in North West Delhi for 20 years. We focus on practical, lab-heavy training that turns students into working professionals.
              </p>
              <div className="grid grid-cols-2 gap-y-6 gap-x-12 pt-4">
                {[
                  "Senior Faculty Panel",
                  "100% Practical Labs",
                  "Career Guidance",
                  "Govt. Certification",
                  "Flexible Batches",
                  "Placement Support"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-bold text-slate-800">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    {item}
                  </div>
                ))}
              </div>
              <Button size="lg" className="rounded-2xl px-12 h-16 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-white relative overflow-hidden shadow-3xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            
            <div className="grid lg:grid-cols-2 gap-16 relative z-10 items-center">
              <div className="space-y-10">
                <h2 className="text-4xl md:text-6xl font-headline font-extrabold leading-tight">Join the next <br/>batch of tech <br/>leaders.</h2>
                <div className="space-y-6">
                   <p className="text-xl text-blue-100 font-medium max-w-md">Limited seats available for the upcoming Professional Python & Full Stack batches.</p>
                   <div className="flex items-center gap-4">
                      <div className="h-14 w-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <Phone className="h-7 w-7 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-blue-200 uppercase font-bold">Helpline Number</p>
                        <p className="text-2xl font-black tracking-tight">9211678911</p>
                      </div>
                   </div>
                </div>
              </div>
              <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
                <CardContent className="p-10 md:p-12 bg-white">
                  <h3 className="text-2xl font-headline font-bold text-slate-900 mb-8">Send Quick Inquiry</h3>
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
