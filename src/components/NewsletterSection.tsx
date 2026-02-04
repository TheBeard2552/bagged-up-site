import NewsletterForm from './NewsletterForm';

export default function NewsletterSection() {
  return (
    <div id="newsletter" className="py-20 md:py-32 bg-gradient-to-b from-zinc-100/50 dark:from-zinc-900/30 to-transparent scroll-mt-20">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Stay Updated
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto mb-10">
          Get notified when Bagged Up launches and receive updates about new features, lore drops, and exclusive content.
        </p>

        <NewsletterForm />
      </div>
    </div>
  );
}
