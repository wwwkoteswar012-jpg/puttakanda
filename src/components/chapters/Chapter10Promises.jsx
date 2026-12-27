import { PROMISES } from '../../data/chapters';
import { ChapterNav } from '../ChapterNav';

export function Chapter10Promises({ expanded, onToggleCard, onToggleAll, onGoChapter }) {
  const allOpen = PROMISES.every((p) => Boolean(expanded[p.id]));

  return (
    <section
      id="chapter-10"
      className="chapter-section chapter-promises"
      data-chapter="10"
      aria-labelledby="ch10-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch10-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            A Better Kote, A Better Friend 🫂
          </h2>
        </div>

        <article className="paper-card space-y-3 text-ink mb-6 text-center max-w-2xl mx-auto">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>I don't want my apology to remain just words on this website.</p>
          <p>I want to show you through my actions how much I value you and our beautiful friendship.</p>
          <p className="font-medium">Here are a few promises from your Kote.</p>
        </article>

        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <p className="text-xs sm:text-sm text-inksoft">Tap any promise card to open it:</p>
          <button
            type="button"
            id="toggle-all-promises-btn"
            className="text-xs sm:text-sm font-medium text-purpleaccent underline underline-offset-4 hover:text-ink focus-ring rounded px-2 py-1 cursor-pointer"
            onClick={() => onToggleAll(!allOpen)}
          >
            {allOpen ? 'Close All Promises' : 'Open All Promises'}
          </button>
        </div>

        {/* Eight Interactive Promise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8" id="promises-grid">
          {PROMISES.map((promise, index) => {
            const isOpen = Boolean(expanded[promise.id]);
            const bodyId = `promise-body-${promise.id}`;
            return (
              <div
                key={promise.id}
                className={`promise-card ${isOpen ? 'is-expanded' : ''}`}
                style={{ '--stagger': index }}
              >
                <button
                  type="button"
                  className="promise-trigger focus-ring"
                  aria-expanded={isOpen}
                  aria-controls={bodyId}
                  onClick={() => onToggleCard(promise.id)}
                >
                  <span className="promise-icon" aria-hidden="true">{promise.icon}</span>
                  <span className="promise-title">{promise.title}</span>
                  <span className="promise-chevron" aria-hidden="true">+</span>
                </button>
                <div id={bodyId} className="promise-body" hidden={!isOpen}>
                  <p>{promise.body}</p>
                </div>
              </div>
            );
          })}
        </div>

        <article className="paper-card space-y-3 text-ink text-center max-w-2xl mx-auto">
          <p>I may not change everything overnight, but I will definitely work on myself.</p>
          <p className="font-medium">
            You have been a wonderful friend to me, Putta Kanda, and I want to become a wonderful friend to you too.
          </p>
        </article>

        <blockquote className="highlight-quote my-6">
          “Not just promises to make you happy today, but genuine efforts to become a better friend every day.”
        </blockquote>

        <ChapterNav currentChapter={10} nextLabel="What Our Friendship Means to Me..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
