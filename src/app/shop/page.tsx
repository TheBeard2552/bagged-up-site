import type { Metadata } from 'next';
import Section from '@/components/Section';
import Card from '@/components/Card';

export const metadata: Metadata = {
  title: 'Shop - Bagged Up',
  description: 'Shop for Bagged Up merchandise, collectibles, and more.',
};

export default function ShopPage() {
  return (
    <div className="min-h-screen">
      <Section className="py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Shop
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Browse our collection of Bagged Up merchandise and collectibles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <h2 className="text-xl font-bold text-foreground mb-2">Product Name</h2>
            <p className="text-foreground/70 mb-4">
              Product description will be added here.
            </p>
            <p className="text-lg font-semibold text-foreground">$0.00</p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
