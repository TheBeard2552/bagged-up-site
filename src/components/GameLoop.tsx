export default function GameLoop() {
  const steps = [
    'Make Picks',
    'Win/Lose',
    'Earn Scraps',
    'Crack Boxes',
    'Unlock Cards',
    'Build Your Fandom',
  ];

  return (
    <div className="py-20 md:py-32 bg-gradient-to-b from-zinc-100/50 dark:from-zinc-900/30 to-transparent">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          The Game Loop
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          A simple cycle that keeps you coming back.
        </p>
      </div>

      <div className="relative">
        {/* Connection line (hidden on mobile, visible on larger screens) */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-lime-500/30 to-transparent transform -translate-y-1/2" />
        
        <ol className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 relative">
          {steps.map((step, index) => (
            <li
              key={index}
              className="flex-1 flex flex-col items-center text-center relative z-10"
            >
              {/* Step number circle */}
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-lime-500/10 dark:bg-lime-500/20 border-2 border-lime-500/30 dark:border-lime-500/40 flex items-center justify-center mb-4 font-bold text-lime-600 dark:text-lime-400">
                <span className="text-lg md:text-xl">{index + 1}</span>
              </div>
              
              {/* Step text */}
              <h3 className="text-base md:text-lg font-semibold text-foreground">
                {step}
              </h3>
              
              {/* Arrow (hidden on mobile, shown between items on desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform translate-x-1/2 -translate-y-1/2 text-lime-500/50 dark:text-lime-400/50">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
