import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phone = "27813505949";
  const message = encodeURIComponent("Hi BioPlex, I would like to find out more about your services.");
  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-12 w-12 rounded-full bg-[#25D366] text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
    >
      <MessageCircle className="h-5 w-5 fill-white" />
    </a>
  );
};

export default WhatsAppButton;
