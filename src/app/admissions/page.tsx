
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, ArrowRight, CheckCircle, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdmissionsPage() {
  const supports = [
    { title: "NIOS (10th & 12th)", desc: "Admission assistance, TMA submission, and exam preparation for Class 10th & 12th through National Institute of Open Schooling." },
    { title: "Delhi University SOL", desc: "Expert guidance for Under-graduate admissions in DU School of Open Learning (SOL)." },
    { title: "NCWEB Admissions", desc: "Support for Non-Collegiate Women's Education Board admissions and application process." },
    { title: "IGNOU Admissions", desc: "Assistance with various degree and diploma programs at Indira Gandhi National Open University." },
  ];

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-none">Academic Support</Badge>
          <h1 className="text-4xl md:text-5xl font-headline font-bold">Reliable Admission Assistance</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">We help students navigate the complex admission processes for open schools and distance universities in Delhi.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {supports.map((s, i) => (
            <Card key={i} className="hover:shadow-lg transition-all border-l-4 border-l-primary group">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center justify-between">
                  {s.title}
                  <GraduationCap className="text-primary opacity-20 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold"><CheckCircle size={14} className="text-green-500" /> Form Filling</div>
                  <div className="flex items-center gap-2 text-xs font-semibold"><CheckCircle size={14} className="text-green-500" /> Subject Guidance</div>
                  <div className="flex items-center gap-2 text-xs font-semibold"><CheckCircle size={14} className="text-green-500" /> TMA Help</div>
                  <div className="flex items-center gap-2 text-xs font-semibold"><CheckCircle size={14} className="text-green-500" /> Study Support</div>
                </div>
                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link href="/contact">Inquiry for Admission <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-headline font-bold mb-8 text-center">Academic Tuitions (Class 6-10)</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-primary">All Subjects</h3>
              <p className="text-sm text-muted-foreground">Comprehensive coaching for English, Hindi, Maths, Science & Social Studies.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-primary">Concept Focus</h3>
              <p className="text-sm text-muted-foreground">We focus on building strong foundations rather than just memorizing books.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-primary">Affordable Fees</h3>
              <p className="text-sm text-muted-foreground">Quality education at prices that every middle-class family can afford.</p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/contact">Register for Tuition Classes</Link>
            </Button>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-headline font-bold mb-8 flex items-center gap-2"><HelpCircle className="text-primary" /> Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is NIOS and is it valid?", a: "NIOS is a central government board equivalent to CBSE/ICSE and is fully valid for all govt jobs and higher education." },
              { q: "How can you help with SOL admissions?", a: "We help with form filling, subject selection according to career goals, and provide notes for exams." },
              { q: "Are there separate batches for 10th and 12th NIOS?", a: "Yes, we have dedicated study support groups for both 10th and 12th standard students." }
            ].map((faq, i) => (
              <div key={i} className="p-6 border rounded-xl hover:bg-slate-50 transition-colors">
                <h4 className="font-bold mb-2">{faq.q}</h4>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
