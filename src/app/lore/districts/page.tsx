import type { Metadata } from 'next';
import Section from '@/components/Section';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: 'Districts - Lore | Bagged Up',
  description: 'Explore the districts of Fanhattan in Bagged Up. Learn about each district\'s unique characteristics and history.',
};

export default function DistrictsPage() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Districts of Fanhattan
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Discover the unique districts that make up the world of Fanhattan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <h2 className="text-xl font-bold text-foreground mb-2">District Name</h2>
            <p className="text-foreground/70">
              District description and lore will be added here.
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
