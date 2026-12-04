import React from 'react';
import FeatureCard from './FeatureCard';

/**
 * Features section mapping supplied benefits into a responsive card grid.
 */
export default function Features({ heading, intro, features }) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="container-page py-8 sm:py-12"
    >
      <div className="mb-8 flex flex-col gap-3">
        <h2
          id="features-heading"
          className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-ink"
        >
          {heading}
        </h2>
        <p className="text-base sm:text-lg text-muted">{intro}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <FeatureCard
            key={feature.number}
            number={feature.number}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
