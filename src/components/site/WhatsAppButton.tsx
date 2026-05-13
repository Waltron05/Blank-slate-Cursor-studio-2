import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  // International format, no leading + or zeros
  const phone = "27813505949";
  const message = "Hi BioPlex, I would like to find out more about your services.";

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const url = isMobile
      ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
      : `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
    // Open in a new top-level window so iframe/preview environments can't block it
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BioPlex on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center h-13 w-13 md:h-14 md:w-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
      style={{ height: "3.25rem", width: "3.25rem" }}
    >
      <MessageCircle className="h-6 w-6 fill-white" />
    </a>
  );
};

export default WhatsAppButton;
