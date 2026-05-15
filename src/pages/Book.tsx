import SiteLayout from "@/components/site/SiteLayout";
import PageHero from "@/components/site/PageHero";
import BookingWidget from "@/components/site/BookingWidget";
import Reveal from "@/components/site/Reveal";
import { Clock, MapPin, Phone } from "lucide-react";

const Book = () => {
  return (
    <SiteLayout>
      <PageHero
        image="https://images.pexels.com/photos/20860590/pexels-photo-20860590.jpeg?auto=compress&cs=tinysrgb&w=1200"
        eyebrow="Online booking"
        title={
          <>
            Book your <span className="italic">session</span>
          </>
        }
        description="Choose a session, pick a time and confirm — it takes less than a minute."
        height="short"
      />

      <section className="container-x py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <Reveal className="lg:col-span-2">
            <BookingWidget variant="light" />
          </Reveal>

          <Reveal delay={150}>
            <aside className="space-y-4">
              <div className="bg-forest text-cream rounded-xl p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="h-4 w-4 text-cream/60" />
                  <h3 className="text-lg font-serif">Studio hours</h3>
                </div>
                <ul className="space-y-2.5 text-sm">
                  <li className="flex justify-between border-b border-cream/10 pb-2.5">
                    <span className="text-cream/65">Mon – Fri</span>
                    <span className="font-medium">06:00 – 19:00</span>
                  </li>
                  <li className="flex justify-between border-b border-cream/10 pb-2.5">
                    <span className="text-cream/65">Saturday</span>
                    <span className="font-medium">08:00 – 13:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-cream/65">Sunday</span>
                    <span className="font-medium">Closed</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border/40 rounded-xl p-6">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <MapPin className="h-4 w-4 text-forest" />
                  <h3 className="text-lg font-serif">Studio location</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Bloubergstrand, Cape Town<br />South Africa, 7441
                </p>
              </div>

              <div className="bg-mint/15 border border-mint/20 rounded-xl p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <Phone className="h-4 w-4 text-forest" />
                  <h3 className="text-lg font-serif">Prefer to call?</h3>
                </div>
                <a
                  href="tel:+27813505949"
                  aria-label="Get in touch with BioPlex"
                  className="btn-pill border border-border/60 bg-card text-foreground hover:bg-foreground hover:text-background text-[13px] font-semibold"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Get in Touch
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Book;
