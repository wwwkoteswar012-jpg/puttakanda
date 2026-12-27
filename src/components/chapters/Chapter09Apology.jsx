import { ApologyEnvelopeArt } from '../illustrations/ChapterArt';
import { ChapterNav } from '../ChapterNav';

export function Chapter09Apology({ onGoChapter }) {
  return (
    <section
      id="chapter-9"
      className="chapter-section chapter-apology"
      data-chapter="9"
      aria-labelledby="ch9-heading"
    >
      <div className="chapter-container max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <ApologyEnvelopeArt />
          <h2 id="ch9-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            I'm Really Sorry, Putta Kanda 🥺
          </h2>
        </div>

        <article className="letter-paper-card apology-letter space-y-4 text-ink">
          <p className="apology-reveal font-hand text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p className="apology-reveal">I'm really sorry, ra.</p>
          <p className="apology-reveal">I'm sorry for the times my words, actions and unnecessary frustration hurt you.</p>
          <p className="apology-reveal">
            You were always trying to make me feel better, but instead of appreciating your care, I sometimes allowed my negative thoughts and expectations to affect our friendship.
          </p>
          <p className="apology-reveal">
            Whenever I didn't receive the messages I was expecting, I became upset. I know that wasn't fair to you.
          </p>
          <p className="apology-reveal">
            I should have understood your situation, respected your time and appreciated the moments you shared with me.
          </p>
          <p className="apology-reveal">
            You deserve a friend who makes you laugh, comforts you, takes care of you and brings happiness into your life — not someone who adds unnecessary stress.
          </p>
          <p className="apology-reveal">I know I made a mistake, and I take responsibility for it.</p>
          <p className="apology-reveal">
            I don't want to give excuses for my behaviour. I just want to sincerely apologise and make an effort to correct myself.
          </p>
          <p className="apology-reveal">
            I cannot change what has already happened, but I can change how I behave from now on.
          </p>
          <p className="apology-reveal">I don't want to repeat these mistakes again.</p>
          <p className="apology-reveal">
            I want our funny conversations, playful flirting, silly jokes, teasing and beautiful friendship to continue with more understanding and happiness.
          </p>
          <p className="apology-reveal">I'm not expecting you to forget everything immediately. Take your time, ra.</p>
          <p className="apology-reveal">
            I just want you to know that I genuinely regret hurting you and that your friendship means a lot to me.
          </p>
          <p className="apology-reveal font-medium">Once again, I'm really sorry, Putta Kanda. 🫂</p>
          <p className="apology-reveal font-hand text-3xl sm:text-4xl font-bold text-purpleaccent text-right pt-2">
            — Your Kote.
          </p>
        </article>

        <div className="soft-highlight-box text-center my-6">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">Sorry, Putta Kanda.</h3>
          <p className="text-sm sm:text-base text-inksoft">
            I cannot undo my mistakes, but I can learn from them and become a better friend.
          </p>
        </div>

        <blockquote className="highlight-quote my-6">
          “My apology is not just about asking for forgiveness. It's about taking responsibility and making sure my actions reflect my words.”
        </blockquote>

        <ChapterNav currentChapter={9} nextLabel="My Promises to You..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
