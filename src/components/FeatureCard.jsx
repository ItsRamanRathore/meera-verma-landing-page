import React from 'react';

/**
 * Reusable feature card displaying a numbered benefit item.
 */
export default function FeatureCard({ number, title, description }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-6 sm:p-8">
      <span className="text-xs font-bold tracking-wider text-primary">
        {number}
      </span>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="text-sm sm:text-base leading-relaxed text-muted">
        {description}
      </p>
    </article>
  );
}
