import { ChapterNav } from '../ChapterNav';

export function Chapter02WhyCreated({ onGoChapter }) {
  return (
    <section
      id="chapter-2"
      className="chapter-section chapter-note"
      data-chapter="2"
      aria-labelledby="ch2-heading"
    >
      <div className="chapter-container max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <article className="letter-paper-card relative">
          <img
            src="/assets/illustrations/flowers-corner.svg"
            alt="Decorative lavender and soft yellow wildflower illustration"
            className="letter-flower-corner"
          />

          <div className="text-center mb-6 relative z-10">
            <span className="inline-block text-2xl mb-2" aria-hidden="true">✨🌸✨</span>
            <h2 id="ch2-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
              A Little Note From Your Kote 🫂
            </h2>
          </div>

          <div className="handwritten-letter-body space-y-4 text-ink relative z-10">
            <p className="handwrite-reveal font-hand text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
            <p className="handwrite-reveal">
              I created this website because there are so many things I want to tell you, but sometimes I struggle to express them properly.
            </p>
            <p className="handwrite-reveal">
              I want to thank you for your care, your patience, your support and the way you try to make me feel better whenever I'm feeling low.
            </p>
            <p className="handwrite-reveal">
              From our first conversations to the beautiful time we spent together, every little memory holds a special place in my heart.
            </p>
            <p className="handwrite-reveal">
              But somewhere along the way, I started changing. My overthinking, frustration and unnecessary expectations affected the beautiful friendship we share.
            </p>
            <p className="handwrite-reveal">
              I know I've made mistakes, and I'm genuinely sorry for them.
            </p>
            <p className="handwrite-reveal">
              This website is not just an apology. It's a small effort to appreciate you, remember our beautiful moments and express how much I value our pure friendship.
            </p>
            <p className="handwrite-reveal font-medium text-ink">
              Because having a friend like you is something I never want to take for granted.
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-purpleaccent/20 flex items-center justify-between flex-wrap gap-4 relative z-10">
            <img
              src="/assets/illustrations/friendship-stars.svg"
              alt="Decorative stars and friendship illustration"
              className="h-10 w-auto opacity-85"
            />
            <p className="font-hand text-3xl sm:text-4xl font-bold text-purpleaccent ml-auto">
              Your Kote.
            </p>
          </div>
        </article>

        <ChapterNav currentChapter={2} nextLabel="Let's Revisit Our Memories" onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
