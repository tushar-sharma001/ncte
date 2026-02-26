
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Users, Trophy, ShieldCheck, CheckCircle, TrendingUp, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-image');

  const courses = [
    { title: "Office Automation", duration: "3 Months", trending: false, desc: "Master MS Office, Internet, and Windows." },
    { title: "Tally with GST", duration: "4 Months", trending: true, desc: "Professional accounting with GST filing." },
    { title: "Web Designing", duration: "6 Months", trending: true, desc: "Build modern websites with HTML, CSS, JS." },
    { title: "Python Programming", duration: "5 Months", trending: true, desc: "Start your career in software development." },
    { title: "Graphic Designing", duration: "4 Months", trending: false, desc: "Learn Canva, Photoshop, and DTP." },
    { title: "Digital Marketing", duration: "4 Months", trending: true, desc: "SEO, Social Media, and Google Ads." },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -ml-20 -mb-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left duration-1000">
              <Badge variant="secondary" className="px-4 py-1.5 text-primary font-bold tracking-wider uppercase bg-primary/10 border-primary/20">
                Government Registered Institute
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold leading-tight text-foreground">
                Empowering Students with <span className="text-primary italic">Digital Skills</span> & Exam Success
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                Affordable Computer Courses & Government Exam Coaching in Budh Vihar, Delhi. Your path to professional growth starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                  <Link href="/contact">Enroll Now</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold border-2" asChild>
                  <Link href="/courses">View Courses</Link>
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-sm font-medium text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-primary h-5 w-5" /> Verified Certifications
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-primary h-5 w-5" /> 100% Practical Training
                </div>
              </div>
            </div>
            
            <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image 
                  src={heroImage?.imageUrl || ""} 
                  alt="Students learning at NCTE"
                  width={600}
                  height={450}
                  className="w-full object-cover"
                  data-ai-hint="computer education"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block animate-subtle-float">
                <div className="flex items-center gap-4">
                  <div className="bg-accent p-3 rounded-full">
                    <Trophy className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">5000+</p>
                    <p className="text-xs text-muted-foreground font-medium">Certified Students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <Image 
                src={aboutImage?.imageUrl || ""} 
                alt="NCTE Training Facility"
                width={800}
                height={600}
                className="rounded-2xl shadow-lg border-2 border-slate-50"
                data-ai-hint="classroom training"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-primary font-headline text-3xl md:text-4xl font-bold">
                Excellence in Education Since 2012
              </h2>
              <div className="w-20 h-1.5 bg-accent rounded-full"></div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                North Computer Training & Education (NCTE) is a Government Registered Institute under NCT Delhi offering professional computer courses, academic support, and government exam preparation. 
              </p>
              <p className="text-muted-foreground">
                We focus on practical training, affordable fees, and career-oriented education for students in North West Delhi. Our mission is to bridge the digital divide by making quality education accessible to every student.
              </p>
              <ul className="grid grid-cols-2 gap-4 pt-4">
                {[
                  "Experienced Faculty",
                  "Modern Computer Lab",
                  "Free Study Material",
                  "Weekly Mock Tests",
                  "Small Batch Sizes",
                  "Placement Support"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-semibold">
                    <ShieldCheck className="h-5 w-5 text-accent shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild className="mt-4">
                <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-headline font-bold">Our Trending Courses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Boost your career with our industry-recognized certification courses designed for modern job markets.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <Card key={idx} className="group hover:shadow-2xl transition-all duration-300 border-none shadow-md overflow-hidden bg-white">
                <CardHeader className="relative pb-0">
                  {course.trending && (
                    <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground font-bold flex items-center gap-1">
                      <TrendingUp size={14} /> Hot
                    </Badge>
                  )}
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-4">
                    <BookOpen size={24} />
                  </div>
                  <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                  <CardDescription className="text-sm font-medium text-primary">Duration: {course.duration}</CardDescription>
                </CardHeader>
                <CardContent className="pt-4 space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{course.desc}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-green-600 uppercase tracking-wider">
                    <ShieldCheck size={14} /> Certificate Included
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-white transition-all" asChild>
                    <Link href="/contact">Enquire Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button size="lg" asChild>
              <Link href="/courses">View All 20+ Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats/Why Choose Us Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">12+</div>
              <p className="text-sm uppercase tracking-widest font-semibold opacity-80">Years Excellence</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">5000+</div>
              <p className="text-sm uppercase tracking-widest font-semibold opacity-80">Students Trained</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">20+</div>
              <p className="text-sm uppercase tracking-widest font-semibold opacity-80">Pro Courses</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-accent">98%</div>
              <p className="text-sm uppercase tracking-widest font-semibold opacity-80">Pass Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">What Our Students Say</h2>
            <div className="flex justify-center gap-1 mb-6 text-accent">
              {[1,2,3,4,5].map(i => <TrendingUp key={i} className="fill-current" size={20} />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Rahul Sharma", course: "SSC CGL Coaching", quote: "The faculty here is amazing. The mock tests helped me gain confidence for my SSC exams. Highly recommended!" },
              { name: "Priya Singh", course: "Tally with GST", quote: "NCTE provided the best practical knowledge of GST. I got a job as an accountant within a month of completion." },
              { name: "Ankit Verma", course: "Python Programming", quote: "Starting from zero to building apps, the journey was smooth. Small batch sizes ensured personal attention." },
              { name: "Megha Gupta", course: "Web Designing", quote: "Very affordable fees and the certificate is recognized. I now work as a freelance designer." },
            ].map((t, idx) => (
              <Card key={idx} className="bg-slate-50 border-none p-8 rounded-2xl relative">
                <div className="absolute top-4 right-8 text-6xl text-primary/10 font-serif italic">“</div>
                <div className="space-y-4">
                  <p className="italic text-muted-foreground relative z-10">{t.quote}</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-xs text-primary font-medium">{t.course}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-slate-50" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-headline font-bold mb-4">Get In Touch</h2>
                <p className="text-muted-foreground">Have questions? Send us a message and our team will get back to you within 24 hours.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-white shadow-sm border flex items-center justify-center text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Call Us</p>
                    <p className="font-bold">9212277091, 9211678911</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-white shadow-sm border flex items-center justify-center text-primary">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Visit Campus</p>
                    <p className="font-bold">G-1/13, Budh Vihar Phase-1, Delhi</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden h-[300px] shadow-lg border-2 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.043477144415!2d77.0877!3d28.7186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDQzJzA3LjAiTiA3N8KwMDUnMTUuNyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
              <h3 className="text-2xl font-headline font-bold mb-6 text-center">Admission Enquiry</h3>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
