import { MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/company';

export function WhatsAppButton() {
  return (
    <a 
      href={`https://wa.me/${companyInfo.whatsapp.replace(/\+/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center"
      aria-label="Chat on WhatsApp"
    >
      <div className="hidden md:flex items-center justify-center bg-card border border-border px-4 py-2 rounded-l-full rounded-r-none mr-[-10px] pr-5 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 shadow-sm pointer-events-none">
        <span className="text-sm font-medium whitespace-nowrap">Chat with us</span>
      </div>
      
      <div className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-10 animate-pulse-fast">
        <MessageCircle size={28} />
      </div>
    </a>
  );
}
