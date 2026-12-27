import { OLD_KOTE_TRAITS, RECENT_KOTE_TRAITS } from '../../data/chapters';
import { ChapterNav } from '../ChapterNav';

export function Chapter08HowIChanged({ oldKoteActive, onToggleOldKote, onGoChapter }) {
  return (
    <section
      id="chapter-8"
      className="chapter-section chapter-reflection"
      data-chapter="8"
      aria-labelledby="ch8-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch8-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            What Happened to the Old Kote?
          </h2>
        </div>

        {/* Visual Comparison: Old Kote vs Recent Kote */}
        <div
          id="kote-comparison-grid"
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 mb-6 ${oldKoteActive ? 'is-old-kote-active' : ''}`}
        >
          <div className="compare-card compare-old" id="card-old-kote">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">The Old Kote 😄</h3>
              <span className="text-2xl" aria-hidden="true">☀️</span>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-ink">
              {OLD_KOTE_TRAITS.map((trait) => (
                <li key={trait.text} className="flex items-center gap-2">
                  <span aria-hidden="true">{trait.icon}</span> {trait.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="compare-card compare-recent" id="card-recent-kote">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">The Recent Kote 😔</h3>
              <span className="text-2xl" aria-hidden="true">🌧️</span>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-inksoft">
              {RECENT_KOTE_TRAITS.map((trait) => (
                <li key={trait} className="flex items-center gap-2">
                  <span aria-hidden="true">•</span> {trait}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Animated Transformation Banner */}
        <div className="transformation-banner text-center mb-8" id="kote-transformation-banner">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            It's Time to Bring Back the Old Kote!
          </h3>
          <p className="text-sm sm:text-base text-inksoft mb-4">
            Less overthinking. More laughter. More patience. More happiness.
          </p>
          <button
            type="button"
            id="transform-kote-btn"
            className="cta-soft-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium focus-ring"
            aria-pressed={oldKoteActive}
            onClick={onToggleOldKote}
          >
            <span>
              {oldKoteActive ? 'The Cheerful Old Kote is Back! 😄✨' : 'Shift Back to the Old Kote ✨'}
            </span>
          </button>
        </div>

        <article className="paper-card space-y-4 text-ink mb-6">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>Do you remember how I used to be in the beginning?</p>
          <p>I used to laugh, make funny jokes, tease you, flirt playfully and take everything lightly.</p>
          <p>Our conversations were so beautiful, and I was genuinely happy.</p>
          <p>But I don't know exactly what happened to me along the way.</p>
          <p>
            I started overthinking everything. I started getting frustrated over small things and taking everything too seriously.
          </p>
          <p>Whenever I didn't receive the messages I was expecting from you, I started feeling unhappy.</p>
          <p>
            Instead of understanding your situation, I allowed my expectations and negative thoughts to control my emotions.
          </p>
          <p>
            I know you have your own responsibilities, work, personal life and feelings. You cannot always be available to talk to me, and I should have understood that.
          </p>
          <p>You never deserved my unnecessary frustration.</p>
          <p>
            When you asked me what happened to the old Kote, it made me think about how much I had changed.
          </p>
          <p>
            I realised that I was allowing my overthinking to affect something that was once so beautiful and comfortable.
          </p>
          <p>
            I don't want to lose the happiness, laughter and simplicity of our friendship because of my own mistakes.
          </p>
          <p>I miss the old Kote too, Putta Kanda.</p>
          <p>
            And I genuinely want to bring him back — the cheerful, funny, active and mischievous Kote who used to make you laugh.
          </p>
          <p className="font-medium">Not just for our friendship, but for myself too.</p>
        </article>

        <blockquote className="highlight-quote my-6">
          “I don't want my temporary frustrations to affect our beautiful friendship.”
        </blockquote>

        {/* Subsection: A Little Hope for January 2nd */}
        <div className="jan2-subsection mt-10 pt-8 border-t border-purpleaccent/20">
          <div className="text-center mb-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              A Little Hope for January 2nd 🫂
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <article className="paper-card space-y-4 text-ink lg:col-span-3">
              <p className="font-hand text-2xl text-purpleaccent font-semibold">Putta Kanda,</p>
              <p>
                I still have a little hope that you might change your mind and come to Bangalore on January 2nd.
              </p>
              <p>
                I would genuinely be so happy to meet you again, spend some beautiful time together, have funny conversations, tease you and laugh like we used to.
              </p>
              <p>
                I want to meet you as the old Kote — cheerful, relaxed and mischievous, without unnecessary frustration or overthinking.
              </p>
              <p>I'm really looking forward to creating more beautiful memories with you.</p>
              <p>But I don't want you to feel pressured. I will respect your decision and your situation.</p>
              <p>If you come, it will make me really happy. If you can't, I'll understand, ra.</p>
              <p className="font-medium">
                Whenever we meet again, I hope we can enjoy our time with the same happiness and comfort we had before. 🫂
              </p>
            </article>

            {/* Special Calendar Card (Gentle Hope, Not an Obligation) */}
            <aside className="calendar-hope-card lg:col-span-2" aria-label="January 2nd hope card">
              <div className="calendar-top-strip">
                <span>🗓️ A Gentle Hope</span>
              </div>
              <div className="p-6 text-center space-y-3">
                <p className="font-display text-xl font-bold text-ink">Hoping to Meet You Again</p>
                <div className="calendar-date-badge mx-auto">
                  <p className="font-display text-2xl font-bold text-purpleaccent">2nd January 2027</p>
                  <p className="text-sm font-medium text-inksoft mt-0.5">Bangalore</p>
                </div>
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  More laughter, more teasing, more coffee and more beautiful friendship memories.
                </p>
                <p className="font-hand text-2xl text-purpleaccent font-bold pt-2">
                  Hope to see you, Putta Kanda! 🫂
                </p>
              </div>
            </aside>
          </div>
        </div>

        <ChapterNav currentChapter={8} nextLabel="Before That, I Want to Say Sorry..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
