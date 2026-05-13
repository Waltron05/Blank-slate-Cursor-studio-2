import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import Reveal from "@/components/site/Reveal";
import { blogPosts, getPostBySlug } from "@/data/blogPosts";

const BlogDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <SiteLayout>
        <section className="container-x py-32 text-center">
          <h1 className="font-serif text-4xl mb-4">Article not found</h1>
          <Link to="/blog" className="story-link text-forest">Back to the blog</Link>
        </section>
      </SiteLayout>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative w-full">
        <div className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
          <img
            src={post.img}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover scale-110 animate-float"
            style={{ animationDuration: "22s" }}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-forest-deep/45" />
          <div className="relative z-10 h-full container-x flex flex-col justify-end pb-14 pt-24">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-cream/85 hover:text-cream text-sm mb-6 animate-fade-up"
            >
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <span className="pill bg-cream/10 border-cream/20 text-cream/90 mb-4 w-fit">
              {post.tag}
            </span>
            <h1 className="text-cream font-serif leading-[1.05] text-4xl md:text-6xl max-w-4xl">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-cream/85 text-sm">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4" /> {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" /> {post.readTime} read
              </span>
              <span>By {post.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="container-x py-20 md:py-28 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <Reveal>
            <p className="text-xl md:text-2xl font-serif italic text-foreground/80 leading-snug">
              {post.excerpt}
            </p>
          </Reveal>

          {post.content.map((block, i) => {
            if (block.type === "h2") {
              return (
                <Reveal key={i} delay={i * 40}>
                  <h2 className="font-serif text-2xl md:text-3xl mt-6">{block.text}</h2>
                </Reveal>
              );
            }
            if (block.type === "ul") {
              return (
                <Reveal key={i} delay={i * 40}>
                  <ul className="space-y-2">
                    {block.items.map((it) => (
                      <li key={it} className="flex gap-3 text-foreground/85 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            }
            return (
              <Reveal key={i} delay={i * 40}>
                <p className="text-base md:text-lg leading-relaxed text-foreground/85">
                  {block.text}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Sidebar CTA */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 space-y-6">
            <Reveal>
              <div className="rounded-3xl bg-forest text-cream p-8">
                <h3 className="font-serif text-2xl mb-3">Ready to feel better?</h3>
                <p className="text-cream/80 text-sm leading-relaxed mb-6">
                  Book a biokinetic assessment and get a movement plan built around you.
                </p>
                <Link
                  to="/contact"
                  className="btn-pill bg-cream text-forest hover:bg-cream-dark w-full font-semibold"
                >
                  Book a Session
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-3xl bg-mint-light p-8">
                <h3 className="font-serif text-xl mb-2">Have a question?</h3>
                <p className="text-sm text-foreground/80 mb-5">
                  Speak directly with one of our biokineticists.
                </p>
                <Link to="/contact" className="story-link text-forest text-sm">
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="container-x pb-20">
        <h2 className="text-3xl md:text-4xl font-serif mb-8">
          <span className="text-foreground/40">Related</span>{" "}
          <span className="italic">articles</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {related.map((p) => (
            <Link
              key={p.slug}
              to={`/blog/${p.slug}`}
              className="bg-card rounded-2xl overflow-hidden border border-border/60 hover-lift group flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-muted-foreground mb-2">
                  {p.date} · {p.readTime}
                </p>
                <h3 className="text-lg font-serif leading-snug flex-1">{p.title}</h3>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-border/60">
                  <span className="text-[11px] text-muted-foreground">{p.tag}</span>
                  <span className="h-9 w-9 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container-x pb-24">
        <div className="bg-forest text-cream rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-3xl md:text-4xl font-serif">
              Start your <span className="italic">movement</span> journey
            </h3>
            <p className="mt-2 text-cream/75 max-w-xl">
              Book an assessment with a registered biokineticist and take the first step today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/contact"
              className="btn-pill bg-cream text-forest hover:bg-cream-dark font-semibold"
            >
              Book a Session
            </Link>
            <Link
              to="/contact"
              className="btn-pill border border-cream/30 text-cream hover:bg-cream hover:text-forest font-semibold"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default BlogDetail;
