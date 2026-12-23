import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50/40 text-stone-900 dark:bg-stone-950 dark:text-stone-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/85 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logo}
              alt="Meiji RAY"
              className="h-8 w-auto object-contain"
            />
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 md:flex dark:text-stone-300">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-amber-700 dark:hover:text-amber-400"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="home"
          className="mx-auto max-w-6xl px-6 py-20 sm:py-28"
        >
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-100/70 px-3.5 py-1 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
              {siteConfig.hero.badge}
            </span>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              {siteConfig.hero.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-stone-600 dark:text-stone-300">
              {siteConfig.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={siteConfig.hero.ctaPrimary.href}
                className="rounded-full bg-amber-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-800"
              >
                {siteConfig.hero.ctaPrimary.label}
              </a>
              <a
                href={siteConfig.hero.ctaSecondary.href}
                className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:bg-stone-800"
              >
                {siteConfig.hero.ctaSecondary.label}
              </a>
            </div>
          </div>
        </section>

        {/* Story */}
        <section
          id={siteConfig.story.id}
          className="border-t border-stone-200/70 bg-white py-20 dark:border-stone-800 dark:bg-stone-900/40"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {siteConfig.story.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.story.title}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {siteConfig.story.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-stone-600 dark:text-stone-300"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Product Info */}
        <section id={siteConfig.product.id} className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {siteConfig.product.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.product.title}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {siteConfig.product.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/60"
                >
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sensory Data */}
        <section
          id={siteConfig.sensory.id}
          className="border-t border-stone-200/70 bg-white py-20 dark:border-stone-800 dark:bg-stone-900/40"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {siteConfig.sensory.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.sensory.title}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {siteConfig.sensory.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-amber-200/70 bg-amber-50/60 p-6 dark:border-amber-900/50 dark:bg-amber-950/30"
                >
                  <div className="text-4xl font-bold text-amber-700 dark:text-amber-400">
                    {m.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-stone-700 dark:text-stone-300">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Barista Review */}
        <section id={siteConfig.barista.id} className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {siteConfig.barista.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.barista.title}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {siteConfig.barista.reviews.map((rev) => (
                <blockquote
                  key={rev.name}
                  className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-stone-800 dark:bg-stone-900/60"
                >
                  <p className="text-base leading-relaxed text-stone-700 dark:text-stone-300">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm font-semibold">
                    {rev.name}{" "}
                    <span className="font-normal text-stone-500">
                      — {rev.role}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Q&A */}
        <section
          id={siteConfig.qa.id}
          className="border-t border-stone-200/70 bg-white py-20 dark:border-stone-800 dark:bg-stone-900/40"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              {siteConfig.qa.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.qa.title}
            </h2>
            <div className="mt-8 space-y-4">
              {siteConfig.qa.items.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-stone-200 bg-stone-50/70 p-6 dark:border-stone-800 dark:bg-stone-900/60"
                >
                  <h3 className="text-base font-semibold">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-10 text-center text-sm text-stone-500 dark:border-stone-800">
        {siteConfig.footer}
      </footer>
    </div>
  );
}
