import type { Metadata } from 'next';
import Section from '@/components/Section';
import Hero from '@/components/Hero';
import WhatItIs from '@/components/WhatItIs';
import GameLoop from '@/components/GameLoop';
import MediaStrip from '@/components/MediaStrip';
import EnterCanon from '@/components/EnterCanon';
import PlaySection from '@/components/PlaySection';
import NewsletterSection from '@/components/NewsletterSection';

export const metadata: Metadata = {
  title: 'Bagged Up — Pick\'em, Collectibles, and the Canon of Fanhattan',
  description: 'Make picks, earn scraps, crack boxes, and unlock cards in the lore-driven world of Fanhattan.',
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section>
        <Hero />
      </Section>

      {/* What It Is Section */}
      <Section>
        <WhatItIs />
      </Section>

      {/* Game Loop Section */}
      <Section>
        <GameLoop />
      </Section>

      {/* Media Strip Section */}
      <Section>
        <MediaStrip />
      </Section>

      {/* Enter the Canon Section */}
      <Section>
        <EnterCanon />
      </Section>

      {/* Play Section */}
      <Section>
        <PlaySection />
      </Section>

      {/* Newsletter Section */}
      <Section>
        <NewsletterSection />
      </Section>
    </div>
  );
}
