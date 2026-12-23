import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f9f6f0] text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-amber-200/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#home" className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logo}
              alt="CP-Meiji"
              className="h-9 w-auto object-contain"
            />
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone-700 md:flex">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-amber-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero / KV */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-[#fff8ec] via-[#fdf3e1] to-[#f9f6f0] py-16 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
            <div className="flex flex-col items-start gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/content/kv/logo-ray-01.png"
                alt="Meiji RAY"
                className="h-20 w-auto object-contain sm:h-24"
              />
              <h1 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-5xl">
                {siteConfig.hero.title}
              </h1>
              <p className="text-base leading-relaxed text-stone-600 sm:text-lg">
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
                  className="rounded-full border border-amber-700/30 bg-white px-6 py-3 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-50"
                >
                  {siteConfig.hero.ctaSecondary.label}
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/content/kv/product-kv.png"
                alt="Meiji RAY Pasteurized Milk"
                className="max-h-[420px] w-auto object-contain drop-shadow-xl transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </section>

        {/* Story */}
        <section
          id={siteConfig.story.id}
          className="border-t border-amber-200/50 bg-white py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/content/story/story-packshot.png"
                alt="Meiji RAY Story"
                className="max-h-[360px] w-auto object-contain drop-shadow-lg"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                {siteConfig.story.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {siteConfig.story.title}
              </h2>
              <div className="mt-6 space-y-4">
                {siteConfig.story.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-stone-600">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Product Info */}
        <section id={siteConfig.product.id} className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                {siteConfig.product.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {siteConfig.product.title}
              </h2>
            </div>

            <div className="mt-10 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/content/product-info/img-product-info-d.png"
                alt="Meiji RAY Product Info"
                className="max-h-[420px] w-auto rounded-2xl object-contain"
              />
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {siteConfig.product.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-amber-200/60 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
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
          className="border-t border-amber-200/50 bg-white py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              {siteConfig.sensory.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.sensory.title}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {siteConfig.sensory.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-6"
                >
                  <div className="text-4xl font-bold text-amber-700">
                    {m.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-stone-700">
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
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              {siteConfig.barista.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.barista.title}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {siteConfig.barista.reviews.map((rev) => (
                <blockquote
                  key={rev.name}
                  className="rounded-2xl border border-amber-200/60 bg-white p-6 shadow-xs"
                >
                  <p className="text-base leading-relaxed text-stone-700">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-sm font-semibold text-stone-900">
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
          className="border-t border-amber-200/50 bg-white py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              {siteConfig.qa.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {siteConfig.qa.title}
            </h2>
            <div className="mt-8 space-y-4">
              {siteConfig.qa.items.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-stone-200 bg-[#f9f6f0] p-6"
                >
                  <h3 className="text-base font-semibold text-stone-900">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-200/50 bg-white py-10 text-center text-sm text-stone-500">
        {siteConfig.footer}
      </footer>
    </div>
  );
}
