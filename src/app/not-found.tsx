import Link from 'next/link';
import Section from '@/components/Section';
import Button from '@/components/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center">
      <Section className="py-20 text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-foreground/70 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex justify-center gap-4">
          <Button href="/" variant="primary">
            Go Home
          </Button>
          <Button href="/lore" variant="secondary">
            Explore Lore
          </Button>
        </div>
      </Section>
    </div>
  );
}
