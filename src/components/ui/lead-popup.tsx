
"use client";

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function LeadPopup() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      const shown = sessionStorage.getItem('lead_popup_shown');
      if (!shown) {
        setOpen(true);
        sessionStorage.setItem('lead_popup_shown', 'true');
      }
    }, 10000); // Show after 10 seconds
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    toast({
      title: "Inquiry Sent!",
      description: "We will contact you shortly with exciting offers.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-primary font-headline text-2xl">Start Your Digital Journey!</DialogTitle>
          <DialogDescription>
            Get a FREE counseling session and special discounts on our professional courses.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <Input placeholder="Your Name" required />
          <Input placeholder="Mobile Number" type="tel" required />
          <Button type="submit" className="w-full font-bold">Claim My Discount</Button>
          <p className="text-[10px] text-center text-muted-foreground italic">Join 5000+ students already skilled by NCTE.</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
