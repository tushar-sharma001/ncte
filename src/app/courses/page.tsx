import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Award, CheckCircle, Code, Globe, Database, TrendingUp, Monitor, Calculator, Phone } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CoursesPage() {
  const courseCategories = [
    {
      category: "Elite Programming & Data Science",
      icon: <Code className="text-primary" />,
      items: [
        { name: "Python Programming", dur: "5 Months", desc: "Logic building, core syntax, data structures, and automation projects.", icon: <Code size={20} /> },
        { name: "Web Designing (Advanced)", dur: "6 Months", desc: "HTML5, CSS3, JS, React basics, Bootstrap, and Responsive UI/UX.", icon: <Globe size={20} /> },
        { name: "Java Development", dur: "5 Months", desc: "OOPS concepts, Core Java, and building enterprise application foundations.", icon: <Monitor size={20} /> },
        { name: "MySQL & Databases", dur: "2 Months", desc: "Relational database management, complex SQL queries, and design.", icon: <Database size={20} /> },
        { name: "Data Analysis", dur: "4 Months", desc: "Advanced Excel, Pivot tables, Tableau basics, and business intelligence.", icon: <TrendingUp size={20} /> },
      ]
    },
    {
      category: "Modern Software & Accounting",
      icon: <Calculator className="text-primary" />,
      items: [
        { name: "Tally Prime with GST", dur: "4 Months", desc: "Industry-standard accounting, Inventory, GST returns, and TDS management.", icon: <Calculator size={20} /> },
        { name: "Office Automation", dur: "3 Months", desc: "Master MS Office suite, professional documentation, and digital workflows.", icon: <Monitor size={20} /> },
        { name: "Digital Marketing", dur: "4 Months", desc: "SEO, Content Marketing, Social Media Strategy, and Performance ads.", icon: <TrendingUp size={20} /> },
        { name: "Desktop Publishing (DTP)", dur: "3 Months", desc: "Professional print design with CorelDraw, Photoshop, and PageMaker.", icon: <Monitor size={20} /> },
        { name: "Canva Pro Designing", dur: "1 Month", desc: "Quick professional branding and social media creative designing.", icon: <Monitor size={20} /> },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-slate-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 space-y-6">
          <Badge className="bg-primary/10 text-primary border-none px-4 py-1 font-bold">Professional Catalog</Badge>
          <h1 className="text-4xl md:text-6xl font-headline font-extrabold tracking-tight">Level Up Your <span className="text-primary">Skills</span></h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Choose from our industry-vetted certification programs designed to make you job-ready in months, not years.
          </p>
        </div>

        <div className="space-y-24">
          {courseCategories.map((cat, idx) => (
            <div key={idx} className="space-y-10">
              <div className="flex items-center gap-4 border-l-4 border-primary pl-6">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  {cat.icon}
                </div>
                <h2 className="text-3xl font-headline font-extrabold tracking-tight">
                  {cat.category}
                </h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.items.map((course, i) => (
                  <Card key={i} className="flex flex-col h-full border-none shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all rounded-[2rem] bg-white group overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start mb-2">
                         <div className="text-primary p-2 bg-primary/5 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                           {course.icon}
                         </div>
                         <Badge variant="secondary" className="font-bold">{course.dur}</Badge>
                      </div>
                      <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">{course.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-6">
                      <p className="text-muted-foreground leading-relaxed">{course.desc}</p>
                      <div className="pt-6 border-t border-slate-100 space-y-3">
                        <div className="flex items-center gap-3 text-sm font-bold text-green-600">
                          <Award size={18} /> Verified Certification
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-primary">
                          <CheckCircle size={18} /> 100% Practical Sessions
                        </div>
                      </div>
                      <Button className="w-full mt-4 h-12 rounded-2xl font-bold" asChild>
                        <Link href="/contact">Enquire About Batch</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-24 bg-primary rounded-[3rem] p-10 md:p-16 text-white flex flex-col md:flex-row items-center gap-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="flex-grow space-y-6 relative z-10">
            <h3 className="text-3xl md:text-4xl font-headline font-bold leading-tight">Can't decide on the right path?</h3>
            <p className="text-blue-100 text-lg max-w-xl leading-relaxed">Schedule a complimentary career mapping session with our principal instructors to align your skills with market demands.</p>
          </div>
          <Button size="lg" variant="secondary" className="font-extrabold h-16 px-10 rounded-2xl text-lg shadow-xl shrink-0 group relative z-10" asChild>
            <Link href="tel:9211678911" className="flex items-center gap-3">
               <Phone size={24} /> Talk to Counselor
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
