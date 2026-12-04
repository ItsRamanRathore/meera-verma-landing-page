import React from 'react';

/**
 * Closing call-to-action panel guiding visitors back to the benefits section.
 */
export default function ClosingCta({ heading, copy, cta }) {
  return (
    <section
      id="get-started"
      aria-labelledby="closing-heading"
      className="container-page py-8 sm:py-12"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 rounded-2xl md:rounded-3xl bg-closing p-6 sm:p-10 lg:p-12">
        <div className="flex flex-col gap-2 max-w-xl">
          <h2
            id="closing-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
          >
            {heading}
          </h2>
          <p className="text-base text-muted">{copy}</p>
        </div>

        <div className="shrink-0">
          <a href={cta.href} className="btn-primary">
            {cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
