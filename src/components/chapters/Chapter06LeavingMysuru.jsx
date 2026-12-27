import { SunsetJourneyArt } from '../illustrations/ChapterArt';
import { ChapterNav } from '../ChapterNav';

export function Chapter06LeavingMysuru({ onGoChapter }) {
  return (
    <section
      id="chapter-6"
      className="chapter-section chapter-leaving"
      data-chapter="6"
      aria-labelledby="ch6-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch6-heading" className="font-display text-2xl sm:text-4xl font-bold text-espresso">
            I Wish I Could Have Stayed a Little Longer
          </h2>
        </div>

        <div className="sunset-journey-card mb-8">
          <SunsetJourneyArt />
          <div className="text-center">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-espresso mb-1">
              Leaving With Beautiful Memories
            </h3>
            <p className="text-sm sm:text-base text-inksoft">
              Some goodbyes feel difficult because the moments before them were so beautiful.
            </p>
          </div>
        </div>

        <article className="paper-card-twilight space-y-4">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>Do you know what the hardest part of that beautiful day was?</p>
          <p className="font-medium text-lg">Leaving Mysuru.</p>
          <p>
            I came to Mysuru with so much excitement and happiness because I was going to meet you. But when it was time to leave, I felt really sad.
          </p>
          <p>
            After spending the entire day with you, laughing, talking and enjoying every little moment, I didn't want the day to end.
          </p>
          <p>
            I wished I could stay a little longer, talk a little more, tease you a little more and share a few more laughs with you.
          </p>
          <p>While returning to Bangalore, I kept remembering the beautiful time we spent together.</p>
          <p>
            The same journey that brought me so much excitement while coming to Mysuru felt completely different while returning.
          </p>
          <p>
            It wasn't just Mysuru that I was missing. I was missing your company, our conversations, our funny moments and the happiness I felt that day.
          </p>
          <p>I realised how much I genuinely enjoy spending time with you.</p>
          <p>
            I hope we get to spend many more beautiful days together, without worries, frustration or unnecessary expectations.
          </p>
          <p className="font-medium">Just two good friends enjoying each other's company. 🫂</p>
        </article>

        <blockquote className="highlight-quote-night my-6">
          “I came to Mysuru with excitement, spent the day with happiness and returned with beautiful memories and the feeling of missing your company.”
        </blockquote>

        <ChapterNav
          currentChapter={6}
          nextLabel="When I Was Low, You Were There..."
          onGoChapter={onGoChapter}
          lightGlass
        />
      </div>
    </section>
  );
}
