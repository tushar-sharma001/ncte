
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export function InquiryForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    toast({
      title: "Inquiry Submitted!",
      description: "Thank you for your interest. We will contact you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-bold">Full Name</label>
        <Input placeholder="Enter your name" required />
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-bold">Mobile Number</label>
        <Input placeholder="10-digit mobile number" type="tel" required pattern="[0-9]{10}" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold">Course Interested In</label>
        <Select required>
          <SelectTrigger>
            <SelectValue placeholder="Select a course" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="office">Office Automation</SelectItem>
            <SelectItem value="tally">Tally with GST</SelectItem>
            <SelectItem value="python">Python Programming</SelectItem>
            <SelectItem value="web">Web Designing</SelectItem>
            <SelectItem value="ssc">SSC/Govt. Exam Coaching</SelectItem>
            <SelectItem value="admission">Admissions (NIOS/SOL)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold">Your Message (Optional)</label>
        <Textarea placeholder="How can we help you?" className="min-h-[100px]" />
      </div>

      <Button type="submit" className="w-full h-12 font-bold text-lg" disabled={loading}>
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Send Inquiry"}
      </Button>
      <p className="text-[10px] text-center text-muted-foreground">By submitting, you agree to receive education-related communication from NCTE.</p>
    </form>
  );
}
