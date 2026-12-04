import React from 'react';
import content from './content.json';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ClosingCta from './components/ClosingCta';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header brand={content.brand} nav={content.nav} />
      <main className="flex-1">
        <Hero
          eyebrow={content.eyebrow}
          headline={content.headline}
          intro={content.intro}
          cta={content.cta}
        />
        <Features
          heading={content.features_heading}
          intro={content.features_intro}
          features={content.features}
        />
        <ClosingCta
          heading={content.closing_heading}
          copy={content.closing_copy}
          cta={content.closing_cta}
        />
      </main>
      <Footer text={content.footer} />
    </div>
  );
}
