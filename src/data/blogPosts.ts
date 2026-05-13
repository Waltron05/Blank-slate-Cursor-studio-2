import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";
import blog4 from "@/assets/blog-4.jpg";
import blog5 from "@/assets/blog-5.jpg";
import blog6 from "@/assets/blog-6.jpg";
import post1 from "@/assets/post-1.jpg";
import post2 from "@/assets/post-2.jpg";

export type BlogSection =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  img: string;
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "lower-back-pain-exercise",
    tag: "Rehabilitation",
    title: "Common Causes of Lower Back Pain and How Exercise Can Help",
    excerpt:
      "Lower back pain affects most adults at some point — but movement, not bed rest, is usually the answer. Here's what really helps.",
    date: "02 May 2026",
    author: "Dr. Lerato Mokoena",
    readTime: "7 min",
    img: blog1,
    content: [
      { type: "p", text: "Lower back pain is one of the most common reasons people walk into our practice. The good news? In the vast majority of cases, it's not serious — and the right kind of movement is the most powerful tool we have to settle it down and keep it away." },
      { type: "h2", text: "Why your back hurts" },
      { type: "p", text: "Pain rarely comes from a single cause. More often, it's a build-up of small things — long hours of sitting, weak deep core muscles, tight hips, or simply doing too much too soon after a quiet stretch." },
      { type: "ul", items: [
        "Prolonged sitting and poor desk ergonomics",
        "Weak gluteal and core stabilisers",
        "Tight hip flexors and hamstrings",
        "Sudden spikes in load (a big garden day, a heavy gym session)",
        "Stress, poor sleep and general deconditioning",
      ]},
      { type: "h2", text: "How exercise actually helps" },
      { type: "p", text: "A targeted programme does three things: it restores confidence in movement, rebuilds the muscles that protect your spine, and gradually exposes your body to the loads it needs to handle in real life." },
      { type: "h2", text: "Where to start" },
      { type: "p", text: "Begin with gentle mobility, breathing and low-load core work. As symptoms settle, progress into hip strengthening, hinging patterns and full-body resistance training — guided by a biokineticist who can dose the load to your body, not a generic plan." },
    ],
  },
  {
    slug: "mobility-everyday-movement",
    tag: "Mobility",
    title: "The Importance of Mobility for Everyday Movement",
    excerpt: "Mobility isn't just for athletes. It's what lets you tie your shoes, lift your kids and walk pain-free at 70.",
    date: "24 April 2026",
    author: "Naledi Khumalo",
    readTime: "6 min",
    img: blog2,
    content: [
      { type: "p", text: "Mobility is the ability to move a joint actively through its full range — with control. It's the quiet foundation underneath every squat, every step and every reach overhead." },
      { type: "h2", text: "Why it matters more than you think" },
      { type: "p", text: "Modern life chips away at our ranges. We sit, we hunch, we scroll. Over years, those small restrictions add up to stiff hips, cranky shoulders and a back that no longer trusts itself." },
      { type: "h2", text: "Five ranges worth protecting" },
      { type: "ul", items: [
        "Hip flexion and internal rotation",
        "Thoracic spine extension and rotation",
        "Shoulder flexion overhead",
        "Ankle dorsiflexion",
        "Active hamstring length",
      ]},
      { type: "h2", text: "Building a daily habit" },
      { type: "p", text: "Ten focused minutes a day beats one heroic stretch session a week. Pair mobility work with strength at end-range so your new ranges actually stick." },
    ],
  },
  {
    slug: "injury-prevention-tips",
    tag: "Prevention",
    title: "Injury Prevention Tips for Active Individuals",
    excerpt: "Most injuries aren't bad luck — they're load gone wrong. A few smart habits can save your season.",
    date: "12 April 2026",
    author: "James Pillay",
    readTime: "6 min",
    img: blog3,
    content: [
      { type: "p", text: "Whether you run, lift, ride or chase your kids around the park, injuries usually follow a familiar pattern: too much, too soon, too often, with too little recovery." },
      { type: "h2", text: "Smart load management" },
      { type: "p", text: "Your tissues adapt to what you ask of them — but only if you give them time. The 10% rule (don't increase weekly volume by more than 10%) is a useful guide for runners, lifters and cyclists alike." },
      { type: "h2", text: "Habits that actually work" },
      { type: "ul", items: [
        "Warm up with movement, not just stretching",
        "Strength train at least twice a week",
        "Sleep seven to nine hours — recovery is built here",
        "Listen to niggles before they become injuries",
        "Cross-train to balance one-sided sports",
      ]},
      { type: "h2", text: "When to get assessed" },
      { type: "p", text: "Any pain that lasts longer than a week, changes how you move, or returns every time you train deserves a proper biokinetic assessment. Catching it early is always cheaper than rehabbing it later." },
    ],
  },
  {
    slug: "strength-training-long-term-health",
    tag: "Strength",
    title: "Strength Training for Long-Term Health",
    excerpt: "Muscle is the organ of longevity. Here's why lifting weights is the most underrated health investment you can make.",
    date: "30 March 2026",
    author: "Dr. Lerato Mokoena",
    readTime: "8 min",
    img: blog4,
    content: [
      { type: "p", text: "If exercise were a pill, strength training would be the one your doctor refused to stop prescribing. The research is now overwhelming: muscular strength is one of the strongest predictors of how well — and how long — you live." },
      { type: "h2", text: "What strength does for you" },
      { type: "ul", items: [
        "Protects bone density and prevents osteoporosis",
        "Improves insulin sensitivity and blood sugar control",
        "Reduces falls and frailty as you age",
        "Supports mental health and cognitive function",
        "Makes everyday tasks feel effortless",
      ]},
      { type: "h2", text: "How much is enough?" },
      { type: "p", text: "Two to three full-body sessions per week, focused on the big movement patterns — squat, hinge, push, pull, carry — is enough to change your trajectory. You don't need to live in the gym." },
      { type: "h2", text: "Starting safely" },
      { type: "p", text: "If you're new to lifting, returning after injury, or managing a chronic condition, start under the guidance of a biokineticist. The right technique and dosage from day one will save you months of trial and error." },
    ],
  },
  {
    slug: "biokinetics-rehabilitation-recovery",
    tag: "Biokinetics",
    title: "How Biokinetics Supports Rehabilitation and Recovery",
    excerpt: "Where physiotherapy ends, biokinetics begins. Here's how we bridge the gap between healing and full performance.",
    date: "18 March 2026",
    author: "Dr. Lerato Mokoena",
    readTime: "7 min",
    img: blog5,
    content: [
      { type: "p", text: "Biokineticists are movement specialists. We pick up where physiotherapy and medical care leave off — guiding you from 'no longer in pain' to 'back to everything you love'." },
      { type: "h2", text: "What a biokineticist actually does" },
      { type: "ul", items: [
        "Comprehensive movement and functional assessment",
        "Tailored exercise prescription, progressed weekly",
        "Return-to-sport and return-to-work programmes",
        "Long-term management of chronic conditions",
        "Performance and injury-prevention conditioning",
      ]},
      { type: "h2", text: "The science of measured progress" },
      { type: "p", text: "Every session is built on objective data — ranges, strength, control, capacity. We measure what matters, progress what's ready, and protect what isn't." },
      { type: "h2", text: "When biokinetics is the right call" },
      { type: "p", text: "Post-surgical rehab, chronic pain, sports injury, lifestyle disease, or simply wanting to move better for the next 40 years — biokinetics fits all of these. If you're unsure, an initial assessment will tell you exactly where to start." },
    ],
  },
  {
    slug: "sports-massage-benefits",
    tag: "Recovery",
    title: "Benefits of Sports Massage Therapy",
    excerpt: "More than a feel-good treat — sports massage is a recovery tool that supports performance and injury prevention.",
    date: "06 March 2026",
    author: "Sarah van der Merwe",
    readTime: "5 min",
    img: blog6,
    content: [
      { type: "p", text: "Sports massage works on the soft tissues that take the brunt of training — muscles, tendons, fascia. Done well, it leaves you feeling looser, calmer and ready to train again sooner." },
      { type: "h2", text: "What it can help with" },
      { type: "ul", items: [
        "Post-training muscle soreness and stiffness",
        "Tight, overused tissues from repetitive sport",
        "Mobility restrictions that won't budge with stretching alone",
        "Stress, sleep quality and parasympathetic recovery",
      ]},
      { type: "h2", text: "How to use it well" },
      { type: "p", text: "Schedule deeper work away from key competitions, and lighter flushing sessions in the days after hard training blocks. Pair it with mobility and strength work — massage opens the door, but movement keeps it open." },
    ],
  },
  {
    slug: "online-vs-in-person-coaching",
    tag: "Coaching",
    title: "Online Coaching vs In-Person Training: Which Is Right for You?",
    excerpt: "Both work. The right choice depends on your goals, your schedule and how you learn best.",
    date: "20 February 2026",
    author: "James Pillay",
    readTime: "6 min",
    img: post1,
    content: [
      { type: "p", text: "The rise of online coaching has put expert guidance in reach of more people than ever. But it isn't the right fit for everyone. Here's how to choose." },
      { type: "h2", text: "When in-person wins" },
      { type: "ul", items: [
        "You're rehabbing an injury or post-surgery",
        "You're brand new to lifting or structured training",
        "You learn best by feel and hands-on cueing",
        "You need accountability you can't ignore",
      ]},
      { type: "h2", text: "When online works brilliantly" },
      { type: "ul", items: [
        "You're self-motivated and travel often",
        "You already have solid technique foundations",
        "You want a programme that fits around shift work",
        "You prefer working out at your own pace",
      ]},
      { type: "h2", text: "A hybrid is often best" },
      { type: "p", text: "Many of our clients start in-person, build confidence and technique, then transition to online programming with periodic check-ins. You get the best of both worlds without the full price of either." },
    ],
  },
  {
    slug: "posture-modern-lifestyle",
    tag: "Posture",
    title: "Posture Correction and Modern Lifestyle Habits",
    excerpt: "Your posture isn't broken — it's just stuck. Here's how to build a body that holds itself up without effort.",
    date: "08 February 2026",
    author: "Naledi Khumalo",
    readTime: "6 min",
    img: post2,
    content: [
      { type: "p", text: "We were never designed to sit at a desk for eight hours, then drive home, then collapse onto a couch. Modern posture problems are simply the body adapting — efficiently — to the positions we put it in most." },
      { type: "h2", text: "The usual suspects" },
      { type: "ul", items: [
        "Forward head and rounded upper back from screens",
        "Tight hip flexors from prolonged sitting",
        "Weak glutes and deep core stabilisers",
        "Shallow breathing patterns",
      ]},
      { type: "h2", text: "What actually fixes it" },
      { type: "p", text: "Forget the 'shoulders back, chest up' cue. Lasting posture change comes from changing what your body does most — moving more often, strengthening the postural chain, and restoring the ranges you've lost." },
      { type: "h2", text: "Daily resets that work" },
      { type: "ul", items: [
        "Stand and breathe deeply every 45 minutes",
        "Two minutes of thoracic extension and hip openers",
        "Twice-weekly strength work for the posterior chain",
        "Set your screen at eye level and your feet on the floor",
      ]},
    ],
  },
];

export const getPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug);
