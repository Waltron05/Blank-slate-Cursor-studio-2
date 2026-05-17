export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  longDescription: string[];
  forWho: string;
  benefits: string[];
  scenarios: string[];
};

export const services: Service[] = [
  {
    slug: "initial-assessment",
    title: "Initial Assessment",
    shortDescription:
      "A comprehensive evaluation of movement, posture, strength, and mobility to identify limitations and create a personalised plan.",
    image: "https://images.pexels.com/photos/20860581/pexels-photo-20860581.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Your initial biokinetic assessment is the foundation of every program we build. We take time to understand your medical history, lifestyle, training background, and the goals that brought you through our doors.",
      "Through a structured movement screen, postural analysis, joint range testing, and functional strength evaluation, we identify the imbalances, restrictions, and patterns that may be limiting your performance or contributing to pain.",
      "We then translate those findings into a clear, written plan — a roadmap that prioritises what to address first, how progress will be measured, and how each session connects to your long-term goals.",
      "Whether you are managing an old injury, returning to sport, or simply want to move better, the assessment gives both of us the clarity needed to train with intent rather than guesswork.",
    ],
    forWho:
      "Anyone starting a rehabilitation, fitness, or performance journey — including post-injury clients, desk-bound professionals, weekend athletes, and competitive sportspeople.",
    benefits: [
      "A complete picture of your strength, mobility, and movement quality",
      "Early detection of imbalances or compensations",
      "A personalised, goal-driven training or rehab plan",
      "Objective baselines to measure progress against",
    ],
    scenarios: [
      "Returning to running after a knee injury",
      "Office worker dealing with persistent lower back tightness",
      "Amateur golfer wanting to improve rotation and prevent flare-ups",
    ],
  },
  {
    slug: "injury-rehabilitation",
    title: "Injury Rehabilitation",
    shortDescription:
      "Exercise-based rehabilitation for back, knee, shoulder, and ankle injuries — focused on safe recovery and long-term results.",
    image: "https://images.pexels.com/photos/20860616/pexels-photo-20860616.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Injury rehabilitation is where biokinetics shines. We bridge the gap between medical treatment and full return to activity using structured, exercise-based programs grounded in evidence.",
      "Each phase progressively rebuilds strength, control, and confidence around the injured area, while addressing the underlying mechanics that contributed to the issue in the first place.",
      "We work closely with referring doctors, surgeons, and physiotherapists where needed, ensuring your rehab continues seamlessly from the clinic to the gym to your sport or daily life.",
      "Our goal isn't just to get you out of pain — it's to leave you stronger, more aware, and less likely to re-injure than before.",
    ],
    forWho:
      "Clients recovering from acute injuries, post-surgical rehabilitation (e.g. ACL, rotator cuff), and people managing chronic musculoskeletal pain.",
    benefits: [
      "Structured, progressive return-to-activity pathway",
      "Reduced pain and improved function",
      "Stronger, more resilient tissues around the injury",
      "Lower risk of re-injury",
    ],
    scenarios: [
      "Post-ACL reconstruction return-to-sport",
      "Recurring lower back pain in a recreational lifter",
      "Rotator cuff rehabilitation after impingement",
    ],
  },
  {
    slug: "personal-training",
    title: "Personal Training & Clinical Fitness",
    shortDescription:
      "One-on-one training that combines strength, mobility, and conditioning with a biokinetics approach.",
    image: "https://images.pexels.com/photos/20860623/pexels-photo-20860623.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Personal training with a biokineticist is fundamentally different from generic gym coaching. Every session is built on your assessment, with intent placed on how you move — not just what you lift.",
      "We blend strength training, mobility work, and conditioning into a balanced program that improves how your body performs while protecting it from overload.",
      "Whether your goal is body composition, sports performance, or simply feeling stronger and pain-free, every progression is guided by measurable outcomes.",
      "You'll leave each session with a clear understanding of what you did, why you did it, and how it ties into the bigger picture of your health.",
    ],
    forWho:
      "Adults looking for safe, effective training — particularly those with previous injuries, chronic conditions, or who want a more clinical approach to fitness.",
    benefits: [
      "Personalised programming built around your body",
      "Improved strength, posture, and conditioning",
      "Safe progression with professional supervision",
      "Pain-free movement and long-term fitness",
    ],
    scenarios: [
      "Returning to training after years away from the gym",
      "Building strength with hypertension or diabetes safely managed",
      "Improving fitness after a long injury layoff",
    ],
  },
  {
    slug: "injury-prevention",
    title: "Injury Prevention & Mobility",
    shortDescription:
      "Targeted programs designed to improve flexibility, correct muscle imbalances, and reduce the risk of injury.",
    image: "https://images.pexels.com/photos/5485460/pexels-photo-5485460.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Most injuries don't happen suddenly — they build over months of small imbalances, missed mobility, and overlooked weaknesses. Injury prevention work catches those issues before they become setbacks.",
      "We use targeted mobility drills, activation work, and corrective exercise to address the specific patterns relevant to your sport, training, or lifestyle.",
      "Programs are concise, repeatable, and designed to fit into your existing routine — so you actually do them.",
      "The result is a body that moves with more freedom, recovers faster, and tolerates higher training loads without breaking down.",
    ],
    forWho:
      "Active individuals, athletes, runners, and lifters who want to stay healthy, move better, and train consistently without interruption.",
    benefits: [
      "Reduced risk of soft-tissue and overuse injuries",
      "Improved joint range and movement quality",
      "Better recovery between training sessions",
      "More consistent training availability",
    ],
    scenarios: [
      "Distance runner preparing for a marathon block",
      "CrossFit athlete dealing with shoulder tightness",
      "Cyclist battling chronic hip stiffness",
    ],
  },
  {
    slug: "online-coaching",
    title: "Online Coaching",
    shortDescription:
      "Personalised online training programs with ongoing guidance, progress tracking, and support.",
    image: "https://images.pexels.com/photos/6593718/pexels-photo-6593718.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Online coaching gives you access to professional biokinetic guidance wherever you are. Programs are written specifically for you — your goals, your equipment, your schedule.",
      "You'll receive structured workouts through our coaching platform, with clear video demonstrations and progress tracking built in.",
      "Regular check-ins keep your program adapting to how you feel, what's working, and what needs to change.",
      "It's the same level of professional oversight as in-person training, delivered in a format that fits modern, busy lives.",
    ],
    forWho:
      "Clients who travel often, live outside our service area, or prefer the flexibility of training on their own time with expert backing.",
    benefits: [
      "Programs built around your schedule and equipment",
      "Direct access to your biokineticist for support",
      "Ongoing progression and accountability",
      "Affordable alternative to weekly in-person sessions",
    ],
    scenarios: [
      "Frequent business traveller maintaining strength on the road",
      "Remote client building a home-gym routine",
      "Hybrid clients combining online + occasional in-person reviews",
    ],
  },
  {
    slug: "posture-movement",
    title: "Posture & Movement Correction",
    shortDescription:
      "Focused sessions to improve posture, alignment, and movement patterns for better performance and reduced pain.",
    image: "https://images.pexels.com/photos/20860586/pexels-photo-20860586.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Modern lifestyles put real strain on the body — long hours sitting, repetitive movement, and limited variety can quietly reshape how you stand, walk, and lift.",
      "Our posture and movement correction sessions identify the dominant patterns driving discomfort, and rebuild more efficient ones through deliberate, repeatable exercise.",
      "We focus on the small, foundational movements that translate into everything else: better breathing, cleaner squats, healthier shoulders, a more resilient spine.",
      "Over time, clients report not just less pain, but a noticeable change in how they carry themselves — taller, more grounded, and more in control.",
    ],
    forWho:
      "Office workers, parents, drivers, and anyone whose daily life has shaped posture or movement habits that lead to discomfort.",
    benefits: [
      "Improved alignment and postural awareness",
      "Reduced neck, shoulder, and back tension",
      "More efficient, pain-free movement",
      "Better foundation for strength training and sport",
    ],
    scenarios: [
      "Tech professional with rounded shoulders and neck pain",
      "New parent with chronic lower-back tightness",
      "Lifter wanting cleaner squat and overhead mechanics",
    ],
  },
  {
    slug: "sports-massage",
    title: "Sports Massage Therapy",
    shortDescription:
      "Hands-on treatment to reduce muscle tension, improve recovery, and enhance performance.",
    image: "https://images.pexels.com/photos/29807420/pexels-photo-29807420.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Sports massage is a powerful complement to active rehabilitation and training. Targeted soft-tissue work releases tension, improves circulation, and supports the body's recovery process.",
      "Each session is tailored to what your body needs that day — whether that's deep work on tight calves before a race, or a flushing session after a heavy training week.",
      "We integrate massage into broader treatment plans where appropriate, helping clients move more freely between sessions and respond better to their exercise programs.",
      "It's hands-on care with a clear purpose: reducing tightness, supporting recovery, and keeping you performing at your best.",
    ],
    forWho:
      "Athletes, active adults, and anyone dealing with muscle tension, soreness, or recovery demands from training or daily life.",
    benefits: [
      "Reduced muscle tension and soreness",
      "Faster recovery between training sessions",
      "Improved circulation and tissue quality",
      "A relaxed, restored sense of wellbeing",
    ],
    scenarios: [
      "Runner loosening tight calves before race day",
      "Lifter recovering after a heavy strength block",
      "Desk worker easing chronic neck and shoulder tension",
    ],
  },
  {
    slug: "chronic-disease-rehabilitation",
    title: "Chronic Disease & Cardiac Rehabilitation",
    shortDescription:
      "Evidence-based exercise therapy for heart conditions, diabetes, hypertension, and other chronic diseases — designed to help you live better, move more, and manage your condition with confidence.",
    image: "https://images.pexels.com/photos/20860590/pexels-photo-20860590.jpeg?auto=compress&cs=tinysrgb&w=800",
    longDescription: [
      "Exercise is one of the most powerful tools available for managing chronic disease — and biokinetics is the science of applying it safely, precisely and effectively. Walter works with patients referred by cardiologists, physicians and specialists to design structured exercise programs that complement medical treatment and improve long-term health outcomes.",
      "Whether you are recovering from a cardiac event, managing Type 2 diabetes, living with hypertension, or dealing with osteoarthritis, your program is built around your specific condition, your current fitness level and your personal goals. Nothing is generic — every session is purposeful.",
      "Progress is monitored closely, programs are adjusted as you improve, and Walter communicates directly with your referring healthcare team to ensure your exercise rehabilitation is fully aligned with your medical management.",
    ],
    forWho:
      "Patients with cardiovascular disease, heart attack recovery or post-cardiac surgery rehabilitation, Type 2 diabetes and metabolic syndrome, hypertension and obesity, osteoarthritis and joint degeneration, chronic obstructive pulmonary disease (COPD), and anyone whose doctor has recommended supervised exercise therapy.",
    benefits: [
      "Safe, medically supervised exercise prescription",
      "Improved cardiovascular function and endurance",
      "Better blood glucose and blood pressure control",
      "Reduced reliance on medication over time",
      "Improved quality of life and daily function",
      "Coordinated care with your existing medical team",
    ],
    scenarios: [
      "Cardiac patient referred post-bypass surgery for supervised exercise rehabilitation",
      "Diabetic patient using exercise to improve insulin sensitivity and blood glucose control",
      "Hypertensive patient reducing medication dependency through structured movement therapy",
      "Osteoarthritis patient building joint strength and mobility to delay surgical intervention",
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);
