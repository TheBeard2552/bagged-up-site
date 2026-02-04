import Link from 'next/link';
import Card from './Card';

export default function EnterCanon() {
  const canonLinks = [
    {
      title: 'Districts',
      href: '/lore/districts',
      description: 'Explore the unique districts that make up Fanhattan.',
    },
    {
      title: 'Characters',
      href: '/lore/characters',
      description: 'Meet the characters that inhabit the world of Bagged Up.',
    },
    {
      title: 'Start Here',
      href: '/lore',
      description: 'Begin your journey into the canon of Fanhattan.',
    },
  ];

  return (
    <div id="canon" className="py-20 md:py-32 bg-gradient-to-b from-zinc-900/20 dark:from-zinc-950/40 to-transparent scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Enter the Canon
        </h2>
        <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
          Bagged Up isn&apos;t just a game—it&apos;s a world. Every card you collect, every character you unlock, every district you explore tells part of the story of Fanhattan. Dive into the lore, discover hidden connections, and build your understanding of this rich, interconnected universe.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {canonLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full group">
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                {link.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {link.description}
              </p>
              <div className="mt-4 text-sm font-medium text-lime-600 dark:text-lime-400 group-hover:underline">
                Explore →
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
