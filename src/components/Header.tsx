import Link from 'next/link';
import Button from './Button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className="text-xl font-bold text-foreground hover:text-foreground/80 transition-colors"
            >
              Bagged Up
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="/"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Game
              </Link>
              <Link
                href="/lore"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Lore
              </Link>
              <Link
                href="/shop"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
              >
                Shop
              </Link>
            </div>
          </div>
          <div className="flex items-center">
            <Button href="/#play" variant="primary">
              Play / Download
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
