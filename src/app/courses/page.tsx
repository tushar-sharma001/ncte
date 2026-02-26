
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Award, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CoursesPage() {
  const courseCategories = [
    {
      category: "Computer Software Courses",
      items: [
        { name: "Office Automation", dur: "3 Months", desc: "Computer Basics, MS Word, Excel, PowerPoint, Outlook, Internet." },
        { name: "Tally Prime with GST", dur: "4 Months", desc: "Accounting principles, Inventory, GST, TDS, Returns filing." },
        { name: "Desktop Publishing (DTP)", dur: "3 Months", desc: "CorelDraw, Photoshop, PageMaker for print design." },
        { name: "Canva Pro Designing", dur: "1 Month", desc: "Modern social media graphics and brand designing." },
        { name: "Digital Marketing", dur: "4 Months", desc: "SEO, SMM, PPC, Content Marketing & Analytics." },
      ]
    },
    {
      category: "Programming & Data",
      items: [
        { name: "Python Programming", dur: "5 Months", desc: "Core Python, Data structures, Logic building." },
        { name: "Web Designing", dur: "6 Months", desc: "HTML5, CSS3, JavaScript, Bootstrap, Responsive design." },
        { name: "Java Programming", dur: "5 Months", desc: "OOPS, Core Java, App Development fundamentals." },
        { name: "MySQL Database", dur: "2 Months", desc: "SQL queries, Database design, Management." },
        { name: "Data Analysis", dur: "4 Months", desc: "Excel macros, Tableau basics, Data visualization." },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-none">Our Programs</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Comprehensive Computer Courses</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Enhance your professional skills with our range of industry-vetted computer certification courses.</p>
        </div>

        <div className="space-y-20">
          {courseCategories.map((cat, idx) => (
            <div key={idx} className="space-y-8">
              <h2 className="text-2xl font-headline font-bold flex items-center gap-3">
                <span className="w-8 h-1 bg-accent rounded-full"></span> {cat.category}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {cat.items.map((course, i) => (
                  <Card key={i} className="flex flex-col h-full hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <CardTitle className="text-xl">{course.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Clock size={14} /> {course.dur}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">{course.desc}</p>
                      <div className="pt-4 border-t space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-green-600">
                          <Award size={14} /> Certificate upon Completion
                        </div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                          <CheckCircle size={14} /> 100% Practical & Projects
                        </div>
                      </div>
                      <Button className="w-full mt-4" asChild>
                        <Link href="/contact">Enquire Today</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 bg-primary rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center gap-8">
          <div className="flex-grow space-y-4">
            <h3 className="text-2xl md:text-3xl font-headline font-bold">Not sure which course to choose?</h3>
            <p className="text-blue-100">Talk to our career experts for a free counseling session to find the best fit for your goals.</p>
          </div>
          <Button size="lg" variant="secondary" className="font-bold shrink-0" asChild>
            <Link href="tel:9212277091">Call Expert: 9212277091</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
