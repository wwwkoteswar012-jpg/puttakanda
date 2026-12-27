import { useState } from 'react';
import { FriendshipHugArt } from '../illustrations/ChapterArt';
import { ChapterNav } from '../ChapterNav';

export function Chapter12FinalHug({
  hugReceived,
  onReceiveHug,
  prefersReducedMotion,
  onGoChapter,
  onRestart,
}) {
  const [confetti, setConfetti] = useState([]);
  const [floatingEmojis, setFloatingEmojis] = useState([]);

  const handleReceiveHug = () => {
    onReceiveHug();
    if (prefersReducedMotion) return;

    const colors = ['#E8DDF5', '#DCEAF7', '#FFF4DF', '#F8E5A9', '#75648F', '#F3B89C'];
    const symbols = ['🫂', '💛', '😊', '✨', '🌟', '🌻'];
    const batchId = Date.now();

    const nextConfetti = Array.from({ length: 36 }, (_, i) => ({
      key: `c-${batchId}-${i}`,
      left: `${Math.random() * 100}%`,
      bg: colors[i % colors.length],
      delay: `${Math.random() * 0.45}s`,
      dur: `${2.1 + Math.random() * 1.2}s`,
    }));

    const nextEmojis = Array.from({ length: 12 }, (_, i) => ({
      key: `e-${batchId}-${i}`,
      symbol: symbols[i % symbols.length],
      left: `${12 + Math.random() * 76}%`,
      delay: `${i * 0.08}s`,
    }));

    setConfetti(nextConfetti);
    setFloatingEmojis(nextEmojis);

    window.setTimeout(() => {
      setConfetti((prev) => prev.filter((item) => !item.key.startsWith(`c-${batchId}-`)));
    }, 3600);

    window.setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => !item.key.startsWith(`e-${batchId}-`)));
    }, 2600);
  };

  return (
    <section
      id="chapter-12"
      className="chapter-section chapter-final"
      data-chapter="12"
      aria-labelledby="ch12-heading"
    >
      <div className="chapter-container max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch12-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            Thank You for Being My Friend
          </h2>
        </div>

        <article className="paper-card space-y-4 text-ink mb-8">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>If you've reached this part, thank you for taking the time to read everything.</p>
          <p>
            From our Mysuru trip, the coffee, pav bhaji and badam milk, to getting your Instagram ID, our funny conversations, playful flirting, teasing and endless laughter — every little memory is special to me.
          </p>
          <p>Thank you for spending your valuable time with me.</p>
          <p>Thank you for making me laugh.</p>
          <p>Thank you for noticing when I wasn't okay.</p>
          <p>Thank you for comforting me when I was feeling low.</p>
          <p>Thank you for reminding me of the cheerful person I used to be.</p>
          <p>And most importantly, thank you for being such a wonderful friend.</p>
          <p>I'm really sorry for the moments my words, actions or frustration hurt you.</p>
          <p>I know I made mistakes, and I genuinely want to correct them.</p>
          <p>
            I want to bring back the old Kote — more laughter, more funny talks, more playful teasing, more happiness and less overthinking.
          </p>
          <p>
            I hope to see you in Bangalore on January 2nd. I would be really happy to spend more beautiful moments with you, whenever you're comfortable.
          </p>
          <p>Remember those three words you told me?</p>
          <p className="font-display text-xl text-purpleaccent font-semibold">“You have me.”</p>
          <p>Today, I want to tell you the same thing.</p>

          <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink py-2">
            You have me, too, Putta Kanda.
          </h3>

          <p>As a friend who genuinely cares about you, appreciates you and wishes for your happiness.</p>
          <p>Let's keep our friendship beautiful, pure and filled with laughter.</p>
          <p>Once again, I'm really sorry, ra.</p>
          <p>And thank you for being you.</p>
          <p className="font-medium">Keep smiling, Shambhavi. 😊</p>
          <p className="font-hand text-3xl sm:text-4xl font-bold text-purpleaccent text-right pt-2">
            — Your Kote.
          </p>
        </article>

        {/* Final Interactive Friendship Hug Surprise */}
        <div
          className={`hug-surprise-card text-center relative overflow-hidden mb-8 ${hugReceived ? 'is-hugging' : ''}`}
          id="hug-surprise-card"
        >
          <div id="confetti-layer" className="confetti-layer" aria-hidden="true">
            {confetti.map((piece) => (
              <span
                key={piece.key}
                className="confetti-piece"
                style={{
                  left: piece.left,
                  backgroundColor: piece.bg,
                  animationDelay: piece.delay,
                  '--dur': piece.dur,
                }}
              />
            ))}
          </div>

          <FriendshipHugArt />

          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
            A Big Friendship Hug! 🫂
          </h3>
          <p className="text-sm sm:text-base text-inksoft mb-5">One last little surprise from your Kote.</p>

          <button
            type="button"
            id="receive-hug-btn"
            className="cta-primary-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-base sm:text-lg shadow-md focus-ring"
            aria-expanded={hugReceived}
            aria-controls="hug-reveal-message"
            onClick={handleReceiveHug}
          >
            <span>Receive My Friendship Hug 🫂</span>
          </button>

          <div id="hug-floating-zone" className="hug-floating-zone" aria-hidden="true">
            {floatingEmojis.map((item) => (
              <span
                key={item.key}
                className="hug-float-emoji"
                style={{ left: item.left, top: '0px', animationDelay: item.delay }}
              >
                {item.symbol}
              </span>
            ))}
          </div>

          {hugReceived && (
            <div
              id="hug-reveal-message"
              className="hug-reveal-box mt-6 pt-6 border-t border-purpleaccent/20"
              aria-live="polite"
            >
              <h4 className="font-display text-2xl sm:text-3xl font-bold text-purpleaccent mb-2">
                Keep Smiling, Putta Kanda!
              </h4>
              <p className="text-base sm:text-lg text-ink max-w-lg mx-auto mb-2">
                Sending you a big virtual hug, lots of happiness and a promise to bring back your funny old Kote.
              </p>
              <p className="font-hand text-3xl text-purpleaccent font-bold">
                Thank you for being my friend. 💛
              </p>
            </div>
          )}
        </div>

        <blockquote className="highlight-quote my-6">
          “Beautiful memories behind us, a meaningful friendship between us, and hopefully many more happy moments ahead.”
        </blockquote>

        <footer className="storybook-footer text-center py-6 px-4 rounded-2xl mb-6">
          <p className="font-display text-lg font-semibold text-ink">
            Especially for Shambhavi, from your Kote.
          </p>
          <p className="text-sm text-inksoft mt-1 mb-5">Made with genuine care, gratitude and friendship.</p>
          <button
            type="button"
            id="restart-story-btn"
            className="cta-soft-btn inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm sm:text-base focus-ring"
            onClick={onRestart}
          >
            <span>Revisit Our Beautiful Story</span>
          </button>
        </footer>

        <ChapterNav
          currentChapter={12}
          nextLabel="Revisit Our Beautiful Story"
          onGoChapter={onGoChapter}
          onRestart={onRestart}
        />
      </div>
    </section>
  );
}
