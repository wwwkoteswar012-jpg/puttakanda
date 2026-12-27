import { ChapterNav } from '../ChapterNav';

export function Chapter01Welcome({ envelopeOpened, onOpenEnvelope, onGoChapter }) {
  return (
    <section
      id="chapter-1"
      className="chapter-section chapter-welcome"
      data-chapter="1"
      aria-labelledby="ch1-heading"
    >
      <div className="chapter-container max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="welcome-stage text-center">
          <p className="eyebrow-pill inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <span aria-hidden="true">✨</span>
            <span>Especially for Shambhavi</span>
            <span aria-hidden="true">✨</span>
          </p>

          <h1 id="ch1-heading" className="font-display text-3xl sm:text-5xl font-bold text-ink mb-6 leading-tight">
            Hey, Putta Kanda! 🫂
          </h1>

          {/* Animated Center Envelope */}
          <div className="envelope-wrapper mx-auto my-6">
            <button
              type="button"
              id="welcome-envelope-btn"
              className={`envelope-interactive focus-ring ${envelopeOpened ? 'is-open' : ''}`}
              aria-expanded={envelopeOpened}
              aria-controls="welcome-letter-reveal"
              aria-label="Tap to open the welcome envelope from Your Kote"
              onClick={onOpenEnvelope}
            >
              <div className="envelope-scene" aria-hidden="true">
                <div className="envelope-back" />
                <div className="envelope-letter-peek">
                  <span className="font-hand text-xl text-purpleaccent">For Putta Kanda 💌</span>
                </div>
                <div className="envelope-front" />
                <div className="envelope-flap" />
                <div className="envelope-seal">
                  <span>🫂</span>
                </div>
              </div>
              <span id="envelope-tap-hint" className="envelope-hint-pill">
                {envelopeOpened ? 'Message unlocked below 💌' : 'Tap the envelope to open 💌'}
              </span>
            </button>
          </div>

          {/* Smoothly Revealed Welcome Message */}
          {envelopeOpened && (
            <div
              id="welcome-letter-reveal"
              className="welcome-message-card paper-card text-left sm:text-center mx-auto max-w-2xl mt-6 is-revealed"
            >
              <div className="welcome-letter-inner space-y-4 text-base sm:text-lg leading-relaxed text-ink">
                <p>
                  Some feelings are difficult to express through ordinary messages, so your Kote has created something special for you.
                </p>
                <p>
                  It's about our beautiful memories, your genuine care, my mistakes and the beautiful friendship we share.
                </p>
                <p>
                  I may not always express myself properly, but today, I want to tell you everything that has been on my mind.
                </p>
                <p className="font-hand text-2xl sm:text-3xl text-purpleaccent">
                  Take a little time to read this, ra.
                </p>
                <p className="font-medium">
                  Every word comes from my heart.
                </p>

                <div className="pt-4">
                  <button
                    type="button"
                    id="welcome-open-msg-btn"
                    className="cta-primary-btn inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-base sm:text-lg shadow-md focus-ring"
                    onClick={() => onGoChapter(2)}
                  >
                    <span>Open My Message 💌</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-purpleaccent/15 text-center sm:text-right">
                  <p className="font-hand text-2xl text-inksoft leading-snug">
                    With care,<br />
                    <span className="text-3xl text-purpleaccent font-bold">Your Kote.</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <ChapterNav currentChapter={1} nextLabel="Open My Message 💌" onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
