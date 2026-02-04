import type { Metadata } from 'next';
import Section from '@/components/Section';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: 'Characters - Lore | Bagged Up',
  description: 'Meet the characters of Bagged Up. Discover their stories, backgrounds, and roles in the world of Fanhattan.',
};

export default function CharactersPage() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Characters
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Meet the characters that inhabit the world of Bagged Up.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <h2 className="text-xl font-bold text-foreground mb-2">Character Name</h2>
            <p className="text-foreground/70">
              Character description and lore will be added here.
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
