import Button from './Button';
import Tag from './Tag';

export default function Hero() {
  return (
    <div className="relative py-20 md:py-32">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 via-zinc-950/30 to-transparent dark:from-zinc-950/80 dark:via-zinc-950/50 dark:to-transparent" />
      
      <div className="relative text-center">
        {/* Status pill */}
        <div className="flex justify-center mb-6">
          <Tag className="bg-lime-500/10 text-lime-400 border border-lime-500/20 dark:bg-lime-500/20 dark:text-lime-300 dark:border-lime-500/30">
            Now Building • Beta Soon
          </Tag>
        </div>

        {/* Main headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight tracking-tight">
          WHAT IF YOU COULD SEE THE ODDS… AND BEND THEM?
        </h1>

        {/* Subhead */}
        <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-10 leading-relaxed">
          Bagged Up combines sports pick&apos;em gameplay with blind box collecting and a rich lore-driven world. Make your picks, earn scraps, crack boxes, and unlock cards that tell the story of Fanhattan.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="#play" variant="primary" className="min-w-[160px]">
            Play / Download
          </Button>
          <Button 
            href="https://discord.gg/placeholder" 
            variant="secondary"
            className="min-w-[160px]"
          >
            Join Discord
          </Button>
          <Button href="/lore" variant="ghost" className="min-w-[160px]">
            Read the Canon
          </Button>
        </div>
      </div>
    </div>
  );
}
