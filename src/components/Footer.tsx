import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Bagged Up</h3>
            <p className="text-sm text-foreground/70">
              Explore the world of Fanhattan. Discover districts, characters, and stories.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  Game
                </Link>
              </li>
              <li>
                <Link
                  href="/lore"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  Lore
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  Shop
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Lore</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/lore/districts"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  Districts
                </Link>
              </li>
              <li>
                <Link
                  href="/lore/characters"
                  className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                >
                  Characters
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-sm text-center text-foreground/60">
            © {new Date().getFullYear()} Bagged Up / Fanhattan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
