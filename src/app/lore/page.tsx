import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: 'Lore - Bagged Up',
  description: 'Explore the lore of Bagged Up and Fanhattan. Discover districts, characters, and stories.',
};

export default function LorePage() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Lore Hub
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Dive deep into the world of Fanhattan. Explore districts, meet characters, and uncover stories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Link href="/lore/districts">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <h2 className="text-2xl font-bold text-foreground mb-3">Districts</h2>
              <p className="text-foreground/70">
                Explore the various districts of Fanhattan and learn about their unique characteristics and history.
              </p>
            </Card>
          </Link>

          <Link href="/lore/characters">
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <h2 className="text-2xl font-bold text-foreground mb-3">Characters</h2>
              <p className="text-foreground/70">
                Meet the characters that inhabit the world of Bagged Up and discover their stories.
              </p>
            </Card>
          </Link>
        </div>
      </Section>
    </div>
  );
}
