import React from 'react';

/**
 * Hero section with two-column desktop layout, headline, intro, CTA, and illustration.
 */
export default function Hero({ eyebrow, headline, intro, cta }) {
  return (
    <section id="home" className="container-page pt-2 pb-10 sm:pb-14">
      <div className="rounded-2xl md:rounded-3xl bg-hero p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
              {eyebrow}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight text-ink">
              {headline}
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-muted">
              {intro}
            </p>
            <a href={cta.href} className="btn-primary mt-1">
              {cta.label}
            </a>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/hero.svg"
              alt="Illustration of a structured learning dashboard showing three progress steps and a completion checkmark"
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
