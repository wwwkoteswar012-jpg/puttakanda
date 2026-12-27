import { useState } from 'react';
import { OPTIONAL_ASSETS, VIBE_CARDS } from '../../data/chapters';
import { OptionalGallery } from '../OptionalGallery';
import { ChapterNav } from '../ChapterNav';

export function Chapter04Instagram({ prefersReducedMotion, onGoChapter }) {
  const [bursts, setBursts] = useState([]);

  const triggerBurst = () => {
    if (prefersReducedMotion) return;
    const emojis = ['😜', '🤭', '😂', '✨', '🫂', '😄'];
    const batchId = Date.now();
    const nextParticles = Array.from({ length: 10 }, (_, idx) => ({
      key: `${batchId}-${idx}`,
      emoji: emojis[idx % emojis.length],
      left: `${20 + Math.random() * 60}%`,
      tx: `${(Math.random() - 0.5) * 140}px`,
      ty: `${-45 - Math.random() * 75}px`,
    }));

    setBursts((prev) => [...prev, ...nextParticles]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((p) => !p.key.startsWith(`${batchId}-`)));
    }, 1400);
  };

  return (
    <section
      id="chapter-4"
      className="chapter-section chapter-instagram"
      data-chapter="4"
      aria-labelledby="ch4-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <div className="floating-laugh-row" aria-hidden="true">
            <span className="emoji-float e1">😄</span>
            <span className="emoji-float e2">😂</span>
            <span className="emoji-float e3">🤭</span>
            <span className="emoji-float e4">😜</span>
          </div>
          <h2 id="ch4-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            From Instagram Messages to Endless Laughter 😄
          </h2>
        </div>

        {/* Strongest Visual Emphasis: Playful Flirting Centerpiece */}
        <div className="flirting-spotlight-card relative overflow-hidden mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <span className="spotlight-pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold">
              ✨ Special Chapter Highlight
            </span>
            <span className="text-2xl sm:text-3xl bouncing-emoji" aria-hidden="true">🤭😜😂</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3">
            Our Playful Flirting 🤭
          </h3>
          <p className="text-base sm:text-lg text-ink leading-relaxed mb-2">
            How can I forget those funny flirting moments, teasing you and enjoying your reactions?
          </p>
          <p className="text-base sm:text-lg font-medium text-purpleaccent mb-5">
            More teasing. More laughter. More silly conversations. Less overthinking.
          </p>
          <button
            type="button"
            id="mischievous-kote-btn"
            className="bouncing-text-badge inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-hand text-2xl font-bold focus-ring"
            onClick={triggerBurst}
          >
            <span>Bring back the old mischievous Kote! 😜</span>
          </button>
          <div id="flirting-burst-zone" className="burst-zone" aria-hidden="true">
            {bursts.map((p) => (
              <span
                key={p.key}
                className="burst-particle"
                style={{ left: p.left, top: '0px', '--tx': p.tx, '--ty': p.ty }}
              >
                {p.emoji}
              </span>
            ))}
          </div>
        </div>

        {/* Instagram-Style Conversation Interface (Personal reflections only — zero fictional messages from Shambhavi) */}
        <div className="ig-chat-frame mx-auto max-w-xl mb-8" aria-label="Instagram memories showcase">
          <div className="ig-chat-header flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="ig-avatar" aria-hidden="true">PK</div>
              <div>
                <p className="font-semibold text-sm text-ink">Putta Kanda 🫂</p>
                <p className="text-xs text-inksoft">Where our funny talks began</p>
              </div>
            </div>
            <span className="text-lg" aria-hidden="true">💬</span>
          </div>

          <div className="ig-chat-body space-y-3 p-4">
            <div className="ig-reflection-note text-center text-xs text-inksoft mb-2">
              My favourite memories from when our Instagram chats started
            </div>
            <div className="ig-bubble ig-bubble-outgoing ig-bubble-anim-1">
              Finally got your Instagram ID a few days after returning from Mysuru — I was genuinely so happy! 😊
            </div>
            <div className="ig-bubble ig-bubble-outgoing ig-bubble-anim-2">
              Funny talks, silly jokes, teasing each other &amp; playful flirting that turned ordinary days into endless laughter 😂🤭
            </div>
            <div className="ig-bubble ig-bubble-outgoing ig-bubble-anim-3">
              No overthinking, no frustration — just pure friendship &amp; mischievous Kote vibes 😜🫂
            </div>
          </div>

          <OptionalGallery
            items={OPTIONAL_ASSETS.instagramScreenshots}
            title="Saved Conversation Memories"
            wrapperClassName="pt-0"
          />
        </div>

        {/* Four Animated Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {VIBE_CARDS.map((card) => (
            <div key={card.title} className="vibe-card text-center">
              <span className="vibe-emoji" aria-hidden="true">{card.emoji}</span>
              <h3 className="font-display font-semibold text-sm sm:text-base text-ink">{card.title}</h3>
            </div>
          ))}
        </div>

        <article className="paper-card space-y-4 text-ink">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>
            After returning from Mysuru, I kept regretting that I hadn't asked for your Instagram ID. But after a few days, when I finally got it, I was genuinely happy.
          </p>
          <p>And that's when our beautiful conversations began.</p>
          <p>
            Do you remember our funny talks, silly jokes, endless laughter, teasing each other and, most importantly, our playful flirting? 🤭
          </p>
          <p>Honestly, our flirting was one of my favourite parts of our conversations.</p>
          <p>
            Those funny flirting lines, teasing you just to see your reaction and turning ordinary conversations into something entertaining — I really enjoyed all of it.
          </p>
          <p>
            I miss how freely we used to talk, how silly we could be and how comfortably we could tease each other without taking everything seriously.
          </p>
          <p>
            Our playful flirting made our conversations even more fun. It was part of the comfortable bond we shared as friends.
          </p>
          <p>
            There was no overthinking, no frustration and no unnecessary expectations. Just funny talks, playful flirting, laughter and a beautiful friendship.
          </p>
          <p>
            I miss being that funny, cheerful and mischievous Kote who used to tease you and flirt with you just for fun.
          </p>
          <p>I really want to bring back that version of myself, Putta Kanda.</p>
          <p className="font-medium">
            Because our friendship deserves more laughter, more funny conversations, more playful teasing and fewer worries. 🫂
          </p>
        </article>

        <blockquote className="highlight-quote my-6">
          “I don't just miss our conversations. I miss the cheerful version of myself that came out whenever we talked.”
        </blockquote>

        <ChapterNav currentChapter={4} nextLabel="More Beautiful Memories" onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
