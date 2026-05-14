import { Link } from "react-router-dom";
import SiteLayout from "@/components/site/SiteLayout";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";

import { ArrowUpRight, Search } from "lucide-react";
import hero from "@/assets/hero-blog.jpg";
import { blogPosts } from "@/data/blogPosts";

const categories = [
  "All",
  "Rehabilitation",
  "Mobility",
  "Strength",
  "Prevention",
  "Recovery",
  "Coaching",
  "Posture",
  "Biokinetics",
];

const Blog = () => {
  const [featured, ...rest] = blogPosts;

  return (
    <SiteLayout>
      <PageHero
        image={hero}
        eyebrow="BioPlex Journal"
        title={
          <>
            The <span className="italic">Biokinetics</span> Blog
          </>
        }
        description="Evidence-based articles on movement, rehabilitation and exercise as medicine — written by registered biokineticists."
        height="short"
      />


      {/* Search & categories */}
      <section className="container-x pb-10">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search articles…"
              className="w-full bg-card border border-border rounded-full pl-11 pr-5 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <button
                key={c}
                className={`pill text-xs transition-colors ${
                  i === 0
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card border-border hover:bg-foreground hover:text-background"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-x pb-20">
        <Reveal>
          <Link
            to={`/blog/${featured.slug}`}
            className="grid lg:grid-cols-2 gap-8 bg-card rounded-3xl overflow-hidden border border-border/60 hover-lift group"
          >
            <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
              <img
                src={featured.img}
                alt={featured.title}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="pill bg-mint/20 border-mint/30 text-forest text-[10px] self-start mb-5">
                Featured · {featured.tag}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-5">
                {featured.title}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center justify-between pt-5 border-t border-border/60">
                <div className="text-xs text-muted-foreground">
                  {featured.date} · {featured.author} · {featured.readTime}
                </div>
                <span className="h-10 w-10 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Latest posts */}
      <section className="container-x pb-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <h2 className="text-4xl md:text-5xl font-serif">
            <span className="text-foreground/40">Latest</span> Articles
          </h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Practical insights from our biokineticist on movement, recovery and lifelong health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120}>
              <Link
                to={`/blog/${p.slug}`}
                className="bg-card rounded-2xl overflow-hidden border border-border/60 hover-lift group h-full flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 pill bg-card/90 backdrop-blur-sm text-[10px]">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-muted-foreground mb-2">
                    {p.date} · {p.readTime}
                  </p>
                  <h3 className="text-lg md:text-xl font-serif leading-snug mb-4 flex-1">
                    {p.title}
                  </h3>
                  <div className="flex items-center justify-between pt-4 border-t border-border/60">
                    <span className="text-[11px] text-muted-foreground">{p.author}</span>
                    <span className="h-9 w-9 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Blog;
