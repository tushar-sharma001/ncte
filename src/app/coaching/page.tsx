
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Trophy, Users, BookOpen, ScrollText } from 'lucide-react';
import Link from 'next/link';

export default function CoachingPage() {
  const exams = [
    { name: "SSC CGL / CHSL / MTS", desc: "Comprehensive preparation for all SSC exams with focus on Maths and English." },
    { name: "DSSSB", desc: "Special batches for Delhi State Services exams." },
    { name: "Railways (NTPC/Group D)", desc: "Focused coaching on General Science and Reasoning." },
    { name: "Delhi Police", desc: "Physical guidance and written exam preparation." },
    { name: "CUET Entrance", desc: "Preparation for top central university admissions." },
    { name: "Polytechnic Entrance", desc: "Maths and Science core coaching for diploma aspirants." },
  ];

  return (
    <div className="pt-32 pb-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-accent text-accent-foreground font-bold border-none">Govt. Job Preparation</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Excel in Competitive Exams</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Join our result-oriented coaching programs and secure your future in the government sector.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {exams.map((exam, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-primary flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-accent" /> {exam.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{exam.desc}</p>
                  <ul className="text-xs space-y-1 font-medium">
                    <li className="flex items-center gap-2 text-primary"><CheckCircle size={14} /> Regular Batches</li>
                    <li className="flex items-center gap-2 text-primary"><CheckCircle size={14} /> Bilingual Material</li>
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="space-y-6">
            <Card className="bg-primary text-white border-none shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline">Batch Features</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "Weekly Mock Tests",
                  "Free Study Material",
                  "Daily Doubt Sessions",
                  "Current Affairs Classes",
                  "Experienced Faculty",
                  "Small Batch Size (Max 25)"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="text-accent shrink-0" size={18} />
                    <span>{item}</span>
                  </div>
                ))}
                <Button className="w-full bg-accent text-accent-foreground hover:bg-white hover:text-primary transition-colors font-bold mt-4" asChild>
                  <Link href="/contact">Book Free Demo</Link>
                </Button>
              </CardContent>
            </Card>
            
            <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
              <h3 className="font-bold mb-3 flex items-center gap-2"><ScrollText className="text-primary" /> Upcoming Batches</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-medium border-b pb-2">
                  <span>SSC Foundation</span>
                  <span className="text-primary">Starts 15th Next Month</span>
                </div>
                <div className="flex justify-between text-xs font-medium border-b pb-2">
                  <span>DSSSB Special</span>
                  <span className="text-primary">Starts Monday</span>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Railway Fast Track</span>
                  <span className="text-primary">Ongoing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center pt-12 border-t">
          <div className="space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
              <Users size={32} />
            </div>
            <h4 className="font-bold">Expert Teachers</h4>
            <p className="text-sm text-muted-foreground">Subject specialists with 10+ years experience.</p>
          </div>
          <div className="space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
              <BookOpen size={32} />
            </div>
            <h4 className="font-bold">Latest Material</h4>
            <p className="text-sm text-muted-foreground">Material updated according to latest patterns.</p>
          </div>
          <div className="space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto">
              <Trophy size={32} />
            </div>
            <h4 className="font-bold">Results Focused</h4>
            <p className="text-sm text-muted-foreground">Proven track record of selections in govt. jobs.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
