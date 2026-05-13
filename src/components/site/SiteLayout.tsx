import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AnimatedBackground from "./AnimatedBackground";
import WhatsAppButton from "./WhatsAppButton";

const SiteLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative min-h-screen flex flex-col text-foreground">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SiteLayout;
