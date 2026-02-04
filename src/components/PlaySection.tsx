import Button from './Button';

export default function PlaySection() {
  return (
    <div id="play" className="py-20 md:py-32 bg-gradient-to-b from-transparent to-zinc-100/50 dark:to-zinc-900/30 scroll-mt-20">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Play / Download
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-10">
          Get Bagged Up on your device and start making picks today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          {/* iOS placeholder button */}
          <button
            type="button"
            className="w-full sm:w-auto px-8 py-4 bg-foreground text-background rounded-lg font-medium hover:bg-foreground/90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-foreground"
            aria-label="Download Bagged Up on iOS App Store"
          >
            <div className="flex items-center justify-center gap-2">
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C1.79 15.25 2.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span>iOS</span>
            </div>
          </button>

          {/* Android placeholder button */}
          <button
            type="button"
            className="w-full sm:w-auto px-8 py-4 bg-foreground text-background rounded-lg font-medium hover:bg-foreground/90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-foreground"
            aria-label="Download Bagged Up on Google Play Store"
          >
            <div className="flex items-center justify-center gap-2">
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <span>Android</span>
            </div>
          </button>
        </div>

        <p className="mt-8 text-sm text-foreground/60">
          Coming soon to iOS and Android
        </p>
      </div>
    </div>
  );
}
