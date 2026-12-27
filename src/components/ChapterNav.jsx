import { TOTAL_CHAPTERS } from '../data/chapters';

export function ChapterNav({
  currentChapter,
  nextLabel,
  onGoChapter,
  onRestart,
  lightGlass = false,
}) {
  const isFirst = currentChapter <= 1;
  const isLast = currentChapter >= TOTAL_CHAPTERS;

  return (
    <nav
      className={`chapter-nav-footer ${lightGlass ? 'nav-footer-light-glass' : ''}`}
      aria-label={`Chapter ${currentChapter} navigation`}
    >
      <button
        type="button"
        className="nav-btn nav-prev focus-ring"
        disabled={isFirst}
        aria-disabled={isFirst}
        onClick={() => !isFirst && onGoChapter(currentChapter - 1)}
      >
        <span aria-hidden="true">←</span>
        <span>Previous</span>
      </button>

      <div className="nav-progress-dots" role="group" aria-label="Storybook chapter progress">
        {Array.from({ length: TOTAL_CHAPTERS }, (_, idx) => {
          const ch = idx + 1;
          const isActive = ch === currentChapter;
          return (
            <button
              key={ch}
              type="button"
              className={`progress-dot focus-ring ${isActive ? 'is-active' : ''}`}
              aria-label={`Go to chapter ${ch}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => onGoChapter(ch)}
            />
          );
        })}
      </div>

      {isLast ? (
        <button
          type="button"
          className="nav-btn nav-next focus-ring"
          onClick={onRestart}
        >
          <span>{nextLabel}</span>
          <span aria-hidden="true">↺</span>
        </button>
      ) : (
        <button
          type="button"
          className="nav-btn nav-next focus-ring"
          onClick={() => onGoChapter(currentChapter + 1)}
        >
          <span>{nextLabel}</span>
          <span aria-hidden="true">→</span>
        </button>
      )}
    </nav>
  );
}
