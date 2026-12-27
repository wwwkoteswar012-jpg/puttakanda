import { MYSURU_MEMORIES } from '../../data/chapters';
import { MysuruMemoryArt } from '../illustrations/ChapterArt';
import { ChapterNav } from '../ChapterNav';

export function Chapter03Mysuru({ highlighted, onToggleMemory, onGoChapter }) {
  return (
    <section
      id="chapter-3"
      className="chapter-section chapter-mysuru"
      data-chapter="3"
      aria-labelledby="ch3-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="mysuru-hero-card relative overflow-hidden">
          <img
            src="/assets/illustrations/mysuru-skyline.svg"
            alt="Warm decorative Mysuru-inspired heritage arches silhouette"
            className="mysuru-skyline-bg"
          />
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <span className="warm-pill inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs sm:text-sm font-medium mb-3">
              ☕ Where It All Began
            </span>
            <h2 id="ch3-heading" className="font-display text-2xl sm:text-4xl font-bold text-espresso leading-snug">
              A Trip, A Cup of Coffee and A Beautiful Friendship
            </h2>
          </div>
        </div>

        {/* Four Interactive Animated Memory Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 my-6" role="list" aria-label="Mysuru memories">
          {MYSURU_MEMORIES.map((item) => {
            const isHighlighted = Boolean(highlighted[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className={`memory-card coffee-card text-left focus-ring ${isHighlighted ? 'is-highlighted' : ''}`}
                role="listitem"
                aria-pressed={isHighlighted}
                onClick={() => onToggleMemory(item.id)}
              >
                <div className="memory-art" aria-hidden="true">
                  <MysuruMemoryArt id={item.id} />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-espresso">{item.title}</h3>
                  <p className="text-sm sm:text-base text-espresso/85 mt-1">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <article className="warm-story-card space-y-4 text-espresso">
          <p>Putta Kanda, do you remember our Mysuru trip?</p>
          <p>
            The coffee we had, the way I held the pav bhaji, the badam milk we drank and how we roamed around the city together.
          </p>
          <p>Those little moments may seem ordinary, but they are really special to me.</p>
          <p>
            I enjoyed your company so much. Everything felt natural, comfortable and happy. I wish I could experience those moments once again.
          </p>
          <p className="font-medium">Do you know what I regretted after that trip?</p>
          <p>
            I didn't ask for your Instagram ID when we were in Mysuru. I felt really bad afterwards and kept thinking that I should have asked you when I had the opportunity.
          </p>
          <p>But luckily, after a few days, I finally got your Instagram ID.</p>
          <p>And that's when our beautiful conversations began.</p>
          <p>
            Looking back, I never imagined that one Mysuru trip would give me so many beautiful memories and such a wonderful friend.
          </p>
          <p>We may not have photos of those moments, but I still remember them with a smile.</p>
          <p className="font-hand text-2xl sm:text-3xl text-coffee font-semibold">
            Thank you for making those simple moments so special, Putta Kanda. 🫂
          </p>
        </article>

        <blockquote className="highlight-quote-warm my-6">
          “We didn't capture those moments in photographs, but I captured them in my memories.”
        </blockquote>

        <ChapterNav currentChapter={3} nextLabel="Finally, I Got Your Instagram ID!" onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
