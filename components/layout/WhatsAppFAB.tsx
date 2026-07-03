import { CONTACT } from "@/lib/constants";
import { MessageCircle } from "lucide-react";

export function WhatsAppFAB() {
  const url = `${CONTACT.whatsappUrl}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20bd5a] transition-all duration-200 hover:scale-105 active:scale-95 animate-pulse-slow"
      aria-label="Chat on WhatsApp"
      style={{
        bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
      }}
    >
      <MessageCircle size={26} />
    </a>
  );
}
