import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Modern Landing — Build something beautiful" },
      {
        name: "description",
        content: "A clean, modern landing page ready to be customized.",
      },
      { property: "og:title", content: "Modern Landing — Build something beautiful" },
      {
        property: "og:description",
        content: "A clean, modern landing page ready to be customized.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-block h-6 w-6 rounded-md bg-foreground" />
          Acme
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
        </nav>
        <a
          href="#"
          className="inline-flex items-center rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Get started
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center md:pt-32">
          <div className="mb-6 inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">
            New · Now in public beta
          </div>
          <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-7xl">
            Build something
            <br />
            <span className="text-muted-foreground">beautifully simple.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            A clean foundation to launch your next idea. Minimal, fast, and ready
            for whatever you build next.
          </p>
          <div className="mt-10 flex items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-secondary transition-colors"
            >
              Learn more
            </a>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl border-t border-border px-6 py-24">
          <div className="grid gap-12 md:grid-cols-3">
            {[
              { t: "Fast", d: "Optimized from the ground up for instant load times." },
              { t: "Flexible", d: "Composable building blocks that adapt to your needs." },
              { t: "Focused", d: "Thoughtful defaults so you can ship what matters." },
            ].map((f) => (
              <div key={f.t}>
                <div className="mb-4 h-10 w-10 rounded-lg bg-secondary" />
                <h3 className="text-lg font-semibold">{f.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Acme, Inc.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
