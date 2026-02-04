import type { Metadata } from 'next';
import Section from '@/components/Section';

export const metadata: Metadata = {
  title: 'Bagged Up - Game',
  description: 'Play Bagged Up and explore the world of Fanhattan.',
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Bagged Up
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Explore the world of Fanhattan. Discover districts, characters, and stories.
          </p>
        </div>

        <div id="play" className="scroll-mt-20 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Play / Download</h2>
            <p className="text-lg text-foreground/70 mb-8">
              Get started with Bagged Up today.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
