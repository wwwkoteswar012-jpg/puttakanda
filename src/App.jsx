import { useCallback, useEffect, useRef, useState } from 'react';
import { PROMISES, TOTAL_CHAPTERS } from './data/chapters';
import { AmbientSky } from './components/AmbientSky';
import { MusicControl } from './components/MusicControl';
import { Chapter01Welcome } from './components/chapters/Chapter01Welcome';
import { Chapter02WhyCreated } from './components/chapters/Chapter02WhyCreated';
import { Chapter03Mysuru } from './components/chapters/Chapter03Mysuru';
import { Chapter04Instagram } from './components/chapters/Chapter04Instagram';
import { Chapter05DayTogether } from './components/chapters/Chapter05DayTogether';
import { Chapter06LeavingMysuru } from './components/chapters/Chapter06LeavingMysuru';
import { Chapter07CareMessages } from './components/chapters/Chapter07CareMessages';
import { Chapter08HowIChanged } from './components/chapters/Chapter08HowIChanged';
import { Chapter09Apology } from './components/chapters/Chapter09Apology';
import { Chapter10Promises } from './components/chapters/Chapter10Promises';
import { Chapter11PureFriendship } from './components/chapters/Chapter11PureFriendship';
import { Chapter12FinalHug } from './components/chapters/Chapter12FinalHug';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function App() {
  const [currentChapter, setCurrentChapter] = useState(1);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [highlightedMemories, setHighlightedMemories] = useState({});
  const [oldKoteActive, setOldKoteActive] = useState(false);
  const [expandedPromises, setExpandedPromises] = useState({});
  const [hugReceived, setHugReceived] = useState(false);
  const [storyRunId, setStoryRunId] = useState(0);

  const mainRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const focusChapterHeading = useCallback(() => {
    window.requestAnimationFrame(() => {
      const heading = mainRef.current?.querySelector('h1, h2');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    });
  }, []);

  const goToChapter = useCallback(
    (targetChapter) => {
      const clamped = Math.max(1, Math.min(TOTAL_CHAPTERS, Number(targetChapter) || 1));
      setCurrentChapter(clamped);
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      focusChapterHeading();
    },
    [prefersReducedMotion, focusChapterHeading]
  );

  const restartStory = useCallback(() => {
    setEnvelopeOpened(false);
    setHighlightedMemories({});
    setOldKoteActive(false);
    setExpandedPromises({});
    setHugReceived(false);
    setStoryRunId((prev) => prev + 1);
    setCurrentChapter(1);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    focusChapterHeading();
  }, [prefersReducedMotion, focusChapterHeading]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName || '';
      const isFormControl = ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(tag);
      if (e.altKey || !isFormControl) {
        if (e.key === 'ArrowRight' && currentChapter < TOTAL_CHAPTERS) {
          goToChapter(currentChapter + 1);
        } else if (e.key === 'ArrowLeft' && currentChapter > 1) {
          goToChapter(currentChapter - 1);
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [currentChapter, goToChapter]);

  const toggleMemory = (id) => {
    setHighlightedMemories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePromise = (id) => {
    setExpandedPromises((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllPromises = (openAll) => {
    const next = {};
    PROMISES.forEach((p) => {
      next[p.id] = openAll;
    });
    setExpandedPromises(next);
  };

  const renderChapter = () => {
    switch (currentChapter) {
      case 1:
        return (
          <Chapter01Welcome
            envelopeOpened={envelopeOpened}
            onOpenEnvelope={() => setEnvelopeOpened(true)}
            onGoChapter={goToChapter}
          />
        );
      case 2:
        return <Chapter02WhyCreated onGoChapter={goToChapter} />;
      case 3:
        return (
          <Chapter03Mysuru
            highlighted={highlightedMemories}
            onToggleMemory={toggleMemory}
            onGoChapter={goToChapter}
          />
        );
      case 4:
        return (
          <Chapter04Instagram
            prefersReducedMotion={prefersReducedMotion}
            onGoChapter={goToChapter}
          />
        );
      case 5:
        return <Chapter05DayTogether onGoChapter={goToChapter} />;
      case 6:
        return <Chapter06LeavingMysuru onGoChapter={goToChapter} />;
      case 7:
        return <Chapter07CareMessages onGoChapter={goToChapter} />;
      case 8:
        return (
          <Chapter08HowIChanged
            oldKoteActive={oldKoteActive}
            onToggleOldKote={() => setOldKoteActive((prev) => !prev)}
            onGoChapter={goToChapter}
          />
        );
      case 9:
        return <Chapter09Apology onGoChapter={goToChapter} />;
      case 10:
        return (
          <Chapter10Promises
            expanded={expandedPromises}
            onToggleCard={togglePromise}
            onToggleAll={toggleAllPromises}
            onGoChapter={goToChapter}
          />
        );
      case 11:
        return <Chapter11PureFriendship onGoChapter={goToChapter} />;
      case 12:
        return (
          <Chapter12FinalHug
            hugReceived={hugReceived}
            onReceiveHug={() => setHugReceived(true)}
            prefersReducedMotion={prefersReducedMotion}
            onGoChapter={goToChapter}
            onRestart={restartStory}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <a href="#main-story" className="skip-link">
        Skip to storybook content
      </a>

      <AmbientSky />

      <main id="main-story" ref={mainRef} className="storybook-main" tabIndex={-1}>
        <div key={storyRunId}>{renderChapter()}</div>
      </main>

      <MusicControl />
    </>
  );
}
