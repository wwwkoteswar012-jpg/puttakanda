/**
 * YOU HAVE ME, TOO — Interactive Friendship Storybook Controller
 *
 * Pure Vanilla JavaScript (zero tracking, zero analytics, zero network calls).
 * Handles:
 *  - 12-chapter navigation, progress tracking, chapter drawer, keyboard accessibility
 *  - Chapter 1 animated welcome envelope reveal
 *  - Chapter 3 Mysuru memory card highlights
 *  - Chapter 4 playful flirting burst animation
 *  - Chapter 8 Old Kote transformation toggle
 *  - Chapter 10 independent accessible promise cards
 *  - Chapter 12 friendship hug, gentle confetti, floating emojis & story restart
 *  - Optional screenshot loading with graceful hiding when missing
 *  - Optional local instrumental background music with low volume & missing-file fallback
 */

(function () {
  'use strict';

  /**
   * OPTIONAL ASSETS CONFIGURATION
   * -------------------------------------------------------------------------
   * To show real conversation screenshots:
   * 1. Save your image files inside `assets/screenshots/`
   * 2. Add objects below like:
   *    { src: 'assets/screenshots/instagram-1.png', alt: 'Our funny Instagram chat' }
   *
   * Any missing or unavailable image is ignored automatically, and empty
   * gallery sections stay hidden gracefully.
   */
  const OPTIONAL_ASSETS = {
    instagramScreenshots: [
      // Example:
      // { src: 'assets/screenshots/instagram-1.png', alt: 'Funny Instagram chat memory' },
    ],
    careScreenshots: [
      // Example:
      // { src: 'assets/screenshots/care-1.png', alt: 'Comforting message from Putta Kanda' },
    ],
  };

  const DEFAULT_MUSIC_VOLUME = 0.22;

  const state = {
    currentChapter: 1,
    totalChapters: 12,
    envelopeOpened: false,
    hugReceived: false,
  };

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  // DOM References
  const sections = Array.from(document.querySelectorAll('.chapter-section'));

  // Chapter 1 Envelope
  const envelopeBtn = document.getElementById('welcome-envelope-btn');
  const envelopeHint = document.getElementById('envelope-tap-hint');
  const welcomeRevealCard = document.getElementById('welcome-letter-reveal');

  // Chapter 4 Playful Flirting
  const mischievousBtn = document.getElementById('mischievous-kote-btn');
  const flirtingBurstZone = document.getElementById('flirting-burst-zone');

  // Chapter 8 Transformation
  const transformBtn = document.getElementById('transform-kote-btn');
  const comparisonGrid = document.getElementById('kote-comparison-grid');

  // Chapter 10 Promises
  const promiseCards = Array.from(document.querySelectorAll('[data-promise-card]'));
  const toggleAllPromisesBtn = document.getElementById('toggle-all-promises-btn');

  // Chapter 12 Hug & Confetti
  const hugCard = document.getElementById('hug-surprise-card');
  const receiveHugBtn = document.getElementById('receive-hug-btn');
  const hugRevealBox = document.getElementById('hug-reveal-message');
  const confettiLayer = document.getElementById('confetti-layer');
  const hugFloatingZone = document.getElementById('hug-floating-zone');

  // Optional Background Music
  const musicWrap = document.getElementById('music-control-wrap');
  const musicAudio = document.getElementById('bg-music-audio');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicStatusLabel = document.getElementById('music-status-label');

  /**
   * Build clickable progress dots dynamically in every chapter's footer nav.
   */
  function initNavigationUI() {
    document.querySelectorAll('[data-chapter-dots]').forEach((container) => {
      container.innerHTML = '';
      for (let i = 1; i <= state.totalChapters; i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'progress-dot focus-ring';
        dot.dataset.dotChapter = String(i);
        dot.setAttribute('aria-label', `Go to chapter ${i}`);
        dot.addEventListener('click', () => goToChapter(i, { focusHeading: true }));
        container.appendChild(dot);
      }
    });
  }

  /**
   * Navigate to a specific chapter (1–12), scroll to top, and update UI state.
   */
  function goToChapter(targetChapter, options = { focusHeading: true }) {
    const num = Math.max(1, Math.min(state.totalChapters, Number(targetChapter) || 1));
    state.currentChapter = num;

    let activeSection = null;
    sections.forEach((sec) => {
      const secNum = Number(sec.dataset.chapter);
      if (secNum === num) {
        sec.classList.remove('hidden');
        // Restart CSS entrance animation cleanly
        sec.classList.remove('is-active');
        void sec.offsetWidth;
        sec.classList.add('is-active');
        activeSection = sec;
      } else {
        sec.classList.add('hidden');
        sec.classList.remove('is-active');
      }
    });

    // Update progress dots
    document.querySelectorAll('.progress-dot').forEach((dot) => {
      const isActive = Number(dot.dataset.dotChapter) === num;
      dot.classList.toggle('is-active', isActive);
      if (isActive) {
        dot.setAttribute('aria-current', 'step');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    // Move smoothly to the beginning of the new chapter
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });

    if (options.focusHeading && activeSection) {
      const heading = activeSection.querySelector('h1, h2');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }
  }

  /**
   * Chapter 1: Open / Reset Welcome Envelope
   */
  function openWelcomeEnvelope() {
    if (!envelopeBtn || !welcomeRevealCard) return;
    state.envelopeOpened = true;
    envelopeBtn.classList.add('is-open');
    envelopeBtn.setAttribute('aria-expanded', 'true');
    if (envelopeHint) {
      envelopeHint.textContent = 'Message unlocked below 💌';
    }
    welcomeRevealCard.classList.remove('is-collapsed');
    welcomeRevealCard.classList.add('is-revealed');
    welcomeRevealCard.setAttribute('aria-hidden', 'false');
  }

  function resetWelcomeEnvelope() {
    if (!envelopeBtn || !welcomeRevealCard) return;
    state.envelopeOpened = false;
    envelopeBtn.classList.remove('is-open');
    envelopeBtn.setAttribute('aria-expanded', 'false');
    if (envelopeHint) {
      envelopeHint.textContent = 'Tap the envelope to open 💌';
    }
    welcomeRevealCard.classList.add('is-collapsed');
    welcomeRevealCard.classList.remove('is-revealed');
    welcomeRevealCard.setAttribute('aria-hidden', 'true');
  }

  /**
   * Chapter 3: Interactive Memory Cards
   */
  function initMemoryCards() {
    document.querySelectorAll('[data-memory-card]').forEach((card) => {
      card.addEventListener('click', () => {
        const isActive = card.classList.toggle('is-highlighted');
        card.setAttribute('aria-pressed', String(isActive));
      });
    });
  }

  /**
   * Chapter 4: Playful Flirting Emoji Burst
   */
  function triggerFlirtingBurst() {
    if (!flirtingBurstZone || prefersReducedMotion()) return;
    const emojis = ['😜', '🤭', '😂', '✨', '🫂', '😄'];
    for (let i = 0; i < 10; i += 1) {
      const span = document.createElement('span');
      span.className = 'burst-particle';
      span.textContent = emojis[i % emojis.length];
      span.style.left = `${20 + Math.random() * 60}%`;
      span.style.top = '0px';
      span.style.setProperty('--tx', `${(Math.random() - 0.5) * 140}px`);
      span.style.setProperty('--ty', `${-45 - Math.random() * 75}px`);
      flirtingBurstZone.appendChild(span);
      window.setTimeout(() => span.remove(), 1400);
    }
  }

  /**
   * Chapter 8: Old Kote Transformation Toggle
   */
  function initTransformationToggle() {
    if (!transformBtn || !comparisonGrid) return;
    transformBtn.addEventListener('click', () => {
      const active = comparisonGrid.classList.toggle('is-old-kote-active');
      transformBtn.setAttribute('aria-pressed', String(active));
      transformBtn.querySelector('span').textContent = active
        ? 'The Cheerful Old Kote is Back! 😄✨'
        : 'Shift Back to the Old Kote ✨';
    });
  }

  /**
   * Chapter 10: Interactive Promise Cards (Independent & Accessible)
   */
  function setPromiseState(card, expand) {
    const trigger = card.querySelector('.promise-trigger');
    const body = card.querySelector('.promise-body');
    if (!trigger || !body) return;
    card.classList.toggle('is-expanded', expand);
    trigger.setAttribute('aria-expanded', String(expand));
    body.hidden = !expand;
  }

  function updateToggleAllLabel() {
    if (!toggleAllPromisesBtn) return;
    const allOpen = promiseCards.every((card) => card.classList.contains('is-expanded'));
    toggleAllPromisesBtn.textContent = allOpen ? 'Close All Promises' : 'Open All Promises';
  }

  function initPromiseCards() {
    promiseCards.forEach((card) => {
      const trigger = card.querySelector('.promise-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const nextState = !card.classList.contains('is-expanded');
        setPromiseState(card, nextState);
        updateToggleAllLabel();
      });
    });

    if (toggleAllPromisesBtn) {
      toggleAllPromisesBtn.addEventListener('click', () => {
        const allOpen = promiseCards.every((card) => card.classList.contains('is-expanded'));
        promiseCards.forEach((card) => setPromiseState(card, !allOpen));
        updateToggleAllLabel();
      });
    }
  }

  /**
   * Chapter 12: Friendship Hug, Pastel Confetti & Floating Emojis
   */
  function launchConfettiAndEmojis() {
    if (prefersReducedMotion()) return;

    if (confettiLayer) {
      const colors = ['#E8DDF5', '#DCEAF7', '#FFF4DF', '#F8E5A9', '#75648F', '#F3B89C'];
      for (let i = 0; i < 36; i += 1) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.animationDelay = `${Math.random() * 0.45}s`;
        piece.style.setProperty('--dur', `${2.1 + Math.random() * 1.2}s`);
        confettiLayer.appendChild(piece);
        window.setTimeout(() => piece.remove(), 3600);
      }
    }

    if (hugFloatingZone) {
      const symbols = ['🫂', '💛', '😊', '✨', '🌟', '🌻'];
      for (let i = 0; i < 12; i += 1) {
        const el = document.createElement('span');
        el.className = 'hug-float-emoji';
        el.textContent = symbols[i % symbols.length];
        el.style.left = `${12 + Math.random() * 76}%`;
        el.style.top = '0px';
        el.style.animationDelay = `${i * 0.08}s`;
        hugFloatingZone.appendChild(el);
        window.setTimeout(() => el.remove(), 2600);
      }
    }
  }

  function triggerFriendshipHug() {
    if (!hugCard || !receiveHugBtn || !hugRevealBox) return;
    state.hugReceived = true;
    hugCard.classList.add('is-hugging');
    receiveHugBtn.setAttribute('aria-expanded', 'true');
    hugRevealBox.classList.remove('hidden');
    launchConfettiAndEmojis();
  }

  function resetStoryState() {
    resetWelcomeEnvelope();

    // Reset Chapter 8 toggle
    if (comparisonGrid && transformBtn) {
      comparisonGrid.classList.remove('is-old-kote-active');
      transformBtn.setAttribute('aria-pressed', 'false');
      transformBtn.querySelector('span').textContent = 'Shift Back to the Old Kote ✨';
    }

    // Reset Chapter 10 promises
    promiseCards.forEach((card) => setPromiseState(card, false));
    updateToggleAllLabel();

    // Reset Chapter 12 hug state
    state.hugReceived = false;
    if (hugCard && receiveHugBtn && hugRevealBox) {
      hugCard.classList.remove('is-hugging');
      receiveHugBtn.setAttribute('aria-expanded', 'false');
      hugRevealBox.classList.add('hidden');
      if (confettiLayer) confettiLayer.innerHTML = '';
      if (hugFloatingZone) hugFloatingZone.innerHTML = '';
    }

    goToChapter(1, { focusHeading: true });
  }

  /**
   * Optional Conversation Screenshots Loader
   * Gracefully skips missing images and keeps empty galleries hidden.
   */
  function loadOptionalGallery(items, wrapperId, gridId) {
    const wrapper = document.getElementById(wrapperId);
    const grid = document.getElementById(gridId);
    if (!wrapper || !grid || !Array.isArray(items) || items.length === 0) {
      if (wrapper) wrapper.classList.add('hidden');
      return;
    }

    let loadedCount = 0;
    items.forEach((item) => {
      if (!item || !item.src) return;
      const img = new Image();
      img.alt = item.alt || 'Shared conversation memory screenshot';
      img.loading = 'lazy';
      img.addEventListener('load', () => {
        loadedCount += 1;
        const fig = document.createElement('figure');
        fig.className = 'rounded-xl overflow-hidden bg-cream/60 p-1';
        fig.appendChild(img);
        grid.appendChild(fig);
        if (loadedCount > 0) {
          wrapper.classList.remove('hidden');
        }
      });
      img.addEventListener('error', () => {
        // Gracefully ignore missing screenshot files without showing broken placeholders
      });
      img.src = item.src;
    });
  }

  /**
   * Optional Floating Background Music Controller
   * Never autoplays; starts only on user click; hides gracefully if missing.
   */
  function initBackgroundMusic() {
    if (!musicWrap || !musicAudio || !musicToggleBtn || !musicStatusLabel) return;

    musicAudio.volume = DEFAULT_MUSIC_VOLUME;

    function hideUnavailableMusic() {
      musicWrap.classList.add('hidden');
      musicWrap.setAttribute('aria-hidden', 'true');
      musicToggleBtn.disabled = true;
    }

    function updateMusicUI(isPlaying) {
      musicToggleBtn.setAttribute('aria-pressed', String(isPlaying));
      musicToggleBtn.setAttribute(
        'aria-label',
        isPlaying
          ? 'Pause gentle instrumental background music'
          : 'Play gentle instrumental background music'
      );
      musicStatusLabel.textContent = isPlaying ? 'Music: On' : 'Music: Off';
    }

    const sourceEl = musicAudio.querySelector('source');
    if (sourceEl) {
      sourceEl.addEventListener('error', hideUnavailableMusic);
    }
    musicAudio.addEventListener('error', hideUnavailableMusic);

    musicToggleBtn.addEventListener('click', async () => {
      if (musicAudio.error) {
        hideUnavailableMusic();
        return;
      }

      if (musicAudio.paused) {
        try {
          await musicAudio.play();
          updateMusicUI(true);
        } catch (_err) {
          // If playback fails due to missing/unsupported audio source, hide gracefully
          if (musicAudio.error || musicAudio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            hideUnavailableMusic();
          } else {
            updateMusicUI(false);
          }
        }
      } else {
        musicAudio.pause();
        updateMusicUI(false);
      }
    });
  }

  /**
   * Subtle IntersectionObserver enhancement for scroll-triggered section cards
   */
  function initScrollReveal() {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.highlight-quote, .highlight-quote-warm, .highlight-quote-night');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    targets.forEach((el) => {
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
  }

  /**
   * Wire Event Listeners
   */
  function bindEvents() {
    // Chapter navigation buttons across all chapters
    document.querySelectorAll('[data-go-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.goChapter);
        if (target >= 1 && target <= state.totalChapters) {
          goToChapter(target, { focusHeading: true });
        }
      });
    });

    // Keyboard shortcuts (Alt+Arrows or neutral Arrows navigate chapters)
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const isFormControl = ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag);
      if (e.altKey || !isFormControl) {
        if (e.key === 'ArrowRight' && state.currentChapter < state.totalChapters) {
          goToChapter(state.currentChapter + 1, { focusHeading: true });
        } else if (e.key === 'ArrowLeft' && state.currentChapter > 1) {
          goToChapter(state.currentChapter - 1, { focusHeading: true });
        }
      }
    });

    // Chapter 1 Envelope trigger
    if (envelopeBtn) {
      envelopeBtn.addEventListener('click', openWelcomeEnvelope);
    }

    // Chapter 4 Playful burst
    if (mischievousBtn) {
      mischievousBtn.addEventListener('click', triggerFlirtingBurst);
    }

    // Chapter 12 Hug & Restart triggers
    if (receiveHugBtn) {
      receiveHugBtn.addEventListener('click', triggerFriendshipHug);
    }

    const restartBtn = document.getElementById('restart-story-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', resetStoryState);
    }
    document.querySelectorAll('[data-restart-story]').forEach((btn) => {
      btn.addEventListener('click', resetStoryState);
    });
  }

  /**
   * Initialize Storybook Application
   */
  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    initNavigationUI();
    initMemoryCards();
    initTransformationToggle();
    initPromiseCards();
    initBackgroundMusic();
    initScrollReveal();
    bindEvents();

    loadOptionalGallery(
      OPTIONAL_ASSETS.instagramScreenshots,
      'instagram-screenshots-wrapper',
      'instagram-screenshots-grid'
    );
    loadOptionalGallery(
      OPTIONAL_ASSETS.careScreenshots,
      'care-screenshots-wrapper',
      'care-screenshots-grid'
    );

    // Ensure initial progress state is synchronized
    goToChapter(1, { focusHeading: false });
  });
})();
