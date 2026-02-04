import Image from 'next/image';

export default function MediaStrip() {
  // Using the same placeholder for all screenshots
  const screenshots = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    alt: `Bagged Up gameplay screenshot ${i + 1}`,
  }));

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-transparent to-zinc-900/20 dark:to-zinc-950/40">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          See It In Action
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Get a glimpse of the Bagged Up experience.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {screenshots.map((screenshot) => (
          <div
            key={screenshot.id}
            className="relative aspect-[9/16] sm:aspect-[3/4] rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-lg hover:shadow-xl transition-shadow"
          >
            <Image
              src="/shot-placeholder.svg"
              alt={screenshot.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              priority={screenshot.id <= 3}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
