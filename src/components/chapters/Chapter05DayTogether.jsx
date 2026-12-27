import { MovingClockArt } from '../illustrations/ChapterArt';
import { ChapterNav } from '../ChapterNav';

export function Chapter05DayTogether({ onGoChapter }) {
  return (
    <section
      id="chapter-5"
      className="chapter-section chapter-day"
      data-chapter="5"
      aria-labelledby="ch5-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch5-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            The Happiness of Spending Time With You 🫂
          </h2>
        </div>

        {/* Animated Clock + Morning-Afternoon-Evening Timeline */}
        <div className="day-timeline-panel paper-card mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6 justify-between mb-6">
            <div className="clock-box flex items-center gap-4">
              <MovingClockArt />
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">One Day. Countless Memories.</h3>
                <p className="text-sm sm:text-base text-inksoft">Time passed so quickly, but the happiness stayed with me.</p>
              </div>
            </div>

            <div className="floating-day-icons flex gap-3 text-2xl" aria-hidden="true">
              <span className="day-icon-bob d1">💬</span>
              <span className="day-icon-bob d2">😄</span>
              <span className="day-icon-bob d3">🚶</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="timeline-stage stage-morning">
              <svg viewBox="0 0 80 54" className="w-16 h-11 mb-2" role="img" aria-label="Morning sunrise illustration">
                <path d="M8 42 H72" stroke="#75648F" strokeWidth="2" strokeLinecap="round" />
                <path d="M22 42 A18 18 0 0 1 58 42" fill="#F8E5A9" stroke="#D19A45" strokeWidth="2" />
                <path d="M40 12 V18 M20 20 L25 25 M60 20 L55 25" stroke="#D19A45" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p className="font-hand text-2xl text-purpleaccent font-semibold">Morning</p>
              <p className="text-sm text-inksoft">Genuinely happy to finally meet you in Mysuru</p>
            </div>

            <div className="timeline-stage stage-afternoon">
              <svg viewBox="0 0 80 54" className="w-16 h-11 mb-2" role="img" aria-label="Afternoon bright sun illustration">
                <circle cx="40" cy="27" r="12" fill="#F8E5A9" stroke="#D19A45" strokeWidth="2" />
                <path d="M40 7 V11 M40 43 V47 M20 27 H24 M56 27 H60 M26 13 L29 16 M51 38 L54 41 M54 13 L51 16 M29 38 L26 41" stroke="#D19A45" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p className="font-hand text-2xl text-purpleaccent font-semibold">Afternoon</p>
              <p className="text-sm text-inksoft">Talking, laughing &amp; roaming around together</p>
            </div>

            <div className="timeline-stage stage-evening">
              <svg viewBox="0 0 80 54" className="w-16 h-11 mb-2" role="img" aria-label="Evening warm sunset illustration">
                <path d="M8 42 H72" stroke="#75648F" strokeWidth="2" strokeLinecap="round" />
                <path d="M24 42 A16 16 0 0 1 56 42" fill="#F3B89C" stroke="#75648F" strokeWidth="2" />
                <circle cx="62" cy="16" r="2.2" fill="#75648F" />
                <circle cx="18" cy="18" r="1.8" fill="#75648F" />
              </svg>
              <p className="font-hand text-2xl text-purpleaccent font-semibold">Evening</p>
              <p className="text-sm text-inksoft">Wishing I could slow down time just a little</p>
            </div>
          </div>
        </div>

        <article className="paper-card space-y-4 text-ink">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>When I came to Mysuru to meet you, I was genuinely so happy.</p>
          <p>
            After all those conversations, funny talks, teasing and playful flirting, spending time with you in person felt really special.
          </p>
          <p>I enjoyed spending the entire day with you. It was so awesome.</p>
          <p>
            Talking, laughing, roaming around and simply enjoying your company made that day beautiful.
          </p>
          <p>
            For a while, I forgot my worries, stress and overthinking. I was just enjoying the present moment.
          </p>
          <p>I felt like the old Kote again — cheerful, relaxed and happy.</p>
          <p>
            I wish I could have slowed down time that day because I didn't want those beautiful moments to end.
          </p>
          <p>
            Sometimes, you don't need extraordinary plans to have a wonderful day. Spending time with someone whose company you genuinely enjoy is enough.
          </p>
          <p>Thank you for spending your valuable time with me, Putta Kanda.</p>
          <p className="font-medium">
            That day in Mysuru will always remain one of my favourite memories of our friendship.
          </p>
        </article>

        <blockquote className="highlight-quote my-6">
          “If I could relive one day, I would happily choose that beautiful day in Mysuru with you.”
        </blockquote>

        <ChapterNav currentChapter={5} nextLabel="But Then, It Was Time to Leave..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
