import Card from './Card';

export default function WhatItIs() {
  const features = [
    {
      title: 'Pick\'em Gameplay',
      description: 'Make predictions on real sports outcomes. Win matches, earn rewards, and climb the leaderboards.',
    },
    {
      title: 'Blind Box Collecting',
      description: 'Spend your earned scraps to crack mystery boxes. Discover rare cards, characters, and collectibles.',
    },
    {
      title: 'Fanhattan Lore',
      description: 'Every card tells a story. Dive deep into the districts, characters, and mythology of Fanhattan.',
    },
  ];

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-transparent to-zinc-100/50 dark:to-zinc-900/30">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          What It Is
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Three core experiences, one unified world.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow h-full">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
              {feature.title}
            </h3>
            <p className="text-foreground/70 leading-relaxed">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
