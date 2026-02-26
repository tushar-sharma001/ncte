
"use client";

import { Phone } from 'lucide-react';

export function CallButton() {
  return (
    <a 
      href="tel:9212277091"
      className="md:hidden fixed bottom-6 left-6 z-40 bg-accent text-accent-foreground p-4 rounded-full shadow-2xl transition-transform active:scale-95 flex items-center justify-center"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
