import { MessageCircle } from 'lucide-react';
import { schoolInfo } from '../config/schoolInfo';

export function WhatsAppButton() {
  return (
    <a
      href={schoolInfo.whatsapp.getUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Puffins Play School on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-mint px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:ring-2 focus-visible:ring-navy whitespace-nowrap"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
