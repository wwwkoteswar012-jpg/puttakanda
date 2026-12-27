import { APPRECIATION_ITEMS, OPTIONAL_ASSETS, ORIGINAL_MESSAGES } from '../../data/chapters';
import { OptionalGallery } from '../OptionalGallery';
import { ChapterNav } from '../ChapterNav';

export function Chapter07CareMessages({ onGoChapter }) {
  return (
    <section
      id="chapter-7"
      className="chapter-section chapter-care"
      data-chapter="7"
      aria-labelledby="ch7-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch7-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            Three Words I'll Never Forget — “You Have Me” 🫂
          </h2>
        </div>

        {/* Realistic WhatsApp-Style Conversation Card (Exact Verbatim Messages, No Timestamps/Receipts) */}
        <div className="wa-chat-frame mx-auto max-w-xl mb-8" role="region" aria-label="Original messages from Putta Kanda">
          <div className="wa-chat-header flex items-center gap-3 px-4 py-3">
            <div className="wa-avatar" aria-hidden="true">🫂</div>
            <div>
              <p className="font-semibold text-base text-white leading-tight">Putta Kanda 🫂</p>
            </div>
          </div>

          <div className="wa-chat-body p-4 sm:p-5 space-y-4">
            <div className="wa-bubble wa-incoming wa-reveal-1">
              <p className="text-sm sm:text-base leading-relaxed text-ink">{ORIGINAL_MESSAGES[0]}</p>
            </div>

            <div className="wa-bubble wa-incoming wa-reveal-2">
              <p className="text-sm sm:text-base leading-relaxed text-ink">{ORIGINAL_MESSAGES[1]}</p>
            </div>
          </div>

          <OptionalGallery
            items={OPTIONAL_ASSETS.careScreenshots}
            title="Saved Message Memories"
            wrapperClassName="bg-cream/90"
          />
        </div>

        {/* Glowing "You have me." Centerpiece */}
        <div className="you-have-me-glow text-center py-6 px-4 my-6">
          <h3 className="font-display text-4xl sm:text-5xl font-bold glowing-words mb-2">
            “You have me.”
          </h3>
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent">
            Three simple words. So much comfort.
          </p>
        </div>

        <article className="paper-card space-y-4 text-ink mb-8 care-reflection-pause">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>Do you remember sending me these messages?</p>
          <p>
            When I was feeling low, struggling with negative thoughts and getting frustrated over everything, you noticed the changes in me.
          </p>
          <p>You noticed that I wasn't as cheerful, active or relaxed as I used to be.</p>
          <p>
            You didn't just ask me what happened. You tried to comfort me, encouraged me to think positively and reminded me that I could share my feelings with you.
          </p>
          <p>And when you said, “You have me,” those three words gave me so much comfort.</p>
          <p>Knowing that someone genuinely cares about how I'm feeling means a lot to me.</p>
          <p>
            You reminded me of the old Kote — the one who used to laugh, tease you, flirt playfully and take things lightly.
          </p>
          <p>Even when I wasn't being myself, you wanted me to be happy again.</p>
          <p>That's something I truly appreciate about you.</p>
          <p>Thank you for noticing my sadness.</p>
          <p>Thank you for listening to me.</p>
          <p>Thank you for trying to understand me.</p>
          <p>Thank you for being patient with me.</p>
          <p>And most importantly, thank you for reminding me that I have a wonderful friend like you.</p>
          <p className="font-medium">
            Your care and concern mean more to me than I have ever properly expressed, Putta Kanda. 🫂
          </p>
        </article>

        {/* Six Animated Appreciation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-8">
          {APPRECIATION_ITEMS.map((item) => (
            <div key={item.text} className="appreciation-card">
              <span className="appreciation-icon" aria-hidden="true">{item.icon}</span>
              <p className="font-display font-semibold text-ink">{item.text}</p>
            </div>
          ))}
        </div>

        <blockquote className="highlight-quote my-6">
          “A genuine friend doesn't just notice your smile; they also notice when your smile is missing.”
        </blockquote>

        <ChapterNav currentChapter={7} nextLabel="But Somewhere Along the Way, I Changed..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
