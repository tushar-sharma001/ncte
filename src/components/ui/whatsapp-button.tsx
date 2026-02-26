
"use client";

import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/919212277091?text=Hi, I am interested in computer courses at NCTE.";
  
  return (
    <a 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-95 group",
        "flex items-center gap-2 overflow-hidden"
      )}
    >
      <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 font-medium whitespace-nowrap overflow-hidden">Chat with us</span>
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
