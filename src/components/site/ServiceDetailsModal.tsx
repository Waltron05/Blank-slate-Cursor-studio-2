import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ServiceDetail = {
  title: string;
  includes: string[];
  process: string[];
  forWhom: string;
  benefits: string[];
  outcomes: string;
  personalized: string;
};

const serviceDetails: Record<string, ServiceDetail> = {
  "Online Coaching": {
    title: "Online Personal Coaching",
    includes: [
      "Live video sessions via Google Meet",
      "Personalised exercise programming",
      "Real-time form correction and feedback",
      "Progress tracking and programme adjustment",
      "Follow-up support between sessions",
    ],
    process: [
      "1. Book your initial consultation",
      "2. Discuss your goals and movement history",
      "3. Receive your tailored online programme",
      "4. Attend guided coaching sessions",
      "5. Progress with ongoing support",
    ],
    forWhom: "Athletes, remote professionals, busy executives, or anyone wanting premium personal training from home",
    benefits: [
      "Convenience of training from home",
      "Personalised attention and programming",
      "Flexible scheduling",
      "Cost-effective compared to studio training",
      "Real-time expert guidance",
    ],
    outcomes: "Improved fitness, strength gains, better movement patterns, and sustained progress toward your goals",
    personalized: "Every programme is tailored to your fitness level, equipment availability, space constraints, and personal objectives. Our biokineticist works closely with you to ensure success.",
  },
  "Rehabilitation": {
    title: "Rehabilitation & Recovery",
    includes: [
      "Comprehensive movement assessment",
      "Post-injury or post-surgical rehabilitation",
      "Chronic pain management programmes",
      "Structured progressive exercise therapy",
      "One-on-one guidance and support",
    ],
    process: [
      "1. Initial biokinetic assessment and consultation",
      "2. Movement analysis and functional testing",
      "3. Rehabilitation programme design",
      "4. Supervised exercise sessions",
      "5. Progressive programming and re-assessment",
    ],
    forWhom: "People recovering from injury or surgery, managing chronic conditions, or needing structured rehabilitation guidance",
    benefits: [
      "Safe, evidence-based recovery approach",
      "Reduced pain and improved function",
      "Faster return to normal activities",
      "Prevents future injury through corrective movement",
      "Expert oversight throughout recovery",
    ],
    outcomes: "Full functional recovery, restored movement quality, pain reduction, and return to desired activities with confidence",
    personalized: "Rehabilitation is highly individualised. Our biokineticist assesses your specific condition and creates a progressive programme matched to your recovery stage.",
  },
  "Performance": {
    title: "Performance Conditioning",
    includes: [
      "Sports-specific strength training",
      "Power and speed development",
      "Functional movement training",
      "Athletic conditioning programmes",
      "Performance testing and benchmarking",
    ],
    process: [
      "1. Performance assessment and testing",
      "2. Sport-specific needs analysis",
      "3. Tailored conditioning programme design",
      "4. Regular training sessions",
      "5. Re-testing and programme progression",
    ],
    forWhom: "Athletes, runners, cyclists, weekend warriors, and anyone looking to improve athletic performance and physical capacity",
    benefits: [
      "Increased strength and power",
      "Improved speed and agility",
      "Better athletic performance",
      "Reduced injury risk",
      "Sport-specific skill development",
    ],
    outcomes: "Enhanced athletic performance, increased competitive advantage, improved endurance, and achievement of personal fitness goals",
    personalized: "Performance programmes are designed around your specific sport or activity. Our biokineticist creates sport-specific conditioning tailored to your level and goals.",
  },
  "Sports Massage": {
    title: "Sports Massage Therapy",
    includes: [
      "Professional sports massage treatment",
      "Muscle tension and soreness relief",
      "Recovery and injury prevention",
      "Post-training recovery sessions",
      "Mobility and flexibility work",
    ],
    process: [
      "1. Consultation about your needs and history",
      "2. Assessment of muscle tension and movement",
      "3. Targeted massage and soft tissue work",
      "4. Recovery and mobility techniques",
      "5. Recommendations for ongoing care",
    ],
    forWhom: "Athletes, fitness enthusiasts, people with muscle tension, or anyone needing professional recovery and mobility support",
    benefits: [
      "Reduced muscle tension and soreness",
      "Improved recovery post-training",
      "Enhanced flexibility and range of motion",
      "Injury prevention through tissue care",
      "Improved circulation and blood flow",
    ],
    outcomes: "Better muscle recovery, improved mobility, reduced pain and tension, and faster return to training",
    personalized: "Each massage is tailored to your specific needs, problem areas, and recovery goals. Our biokineticist adapts the approach based on your feedback.",
  },
};

type Props = {
  service: string;
  isOpen: boolean;
  onClose: () => void;
};

const ServiceDetailsModal = ({ service, isOpen, onClose }: Props) => {
  const details = serviceDetails[service];

  if (!isOpen || !details) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40 transition-opacity" onClick={onClose} />
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-background rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={onClose}
              className="sticky top-4 right-4 float-right h-8 w-8 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-forest-deep transition-colors z-10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-serif mb-6 text-forest">{details.title}</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-serif text-forest mb-3">What's Included</h3>
                  <ul className="space-y-2">
                    {details.includes.map((item, i) => (
                      <li key={i} className="flex gap-3 text-[15px] text-foreground/75">
                        <span className="h-1.5 w-1.5 rounded-full bg-mint mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-serif text-forest mb-3">How It Works</h3>
                  <ol className="space-y-2">
                    {details.process.map((step, i) => (
                      <li key={i} className="text-[15px] text-foreground/75">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-serif text-forest mb-2">Who This Is For</h3>
                  <p className="text-[15px] text-foreground/75 leading-relaxed">{details.forWhom}</p>
                </div>

                <div>
                  <h3 className="text-lg font-serif text-forest mb-3">Key Benefits</h3>
                  <ul className="space-y-2">
                    {details.benefits.map((benefit, i) => (
                      <li key={i} className="flex gap-3 text-[15px] text-foreground/75">
                        <span className="h-1.5 w-1.5 rounded-full bg-mint mt-2 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-serif text-forest mb-2">Expected Outcomes</h3>
                  <p className="text-[15px] text-foreground/75 leading-relaxed">{details.outcomes}</p>
                </div>

                <div className="bg-mint-light/30 border border-mint/20 rounded-lg p-5">
                  <p className="text-[14px] text-foreground/75 leading-relaxed">
                    <span className="font-semibold text-forest">Personalised Approach: </span>
                    {details.personalized}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <a href="/book" className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px]">
                    Book Now
                  </a>
                  <button
                    onClick={onClose}
                    className="btn-pill border border-border/60 bg-transparent text-foreground hover:bg-cream-dark text-[13px]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetailsModal;
