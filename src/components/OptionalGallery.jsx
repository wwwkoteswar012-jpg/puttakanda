import { useEffect, useState } from 'react';

/**
 * Optional conversation screenshot gallery.
 * Preloads configured image paths and remains completely hidden if empty or missing.
 */
export function OptionalGallery({ items, title, wrapperClassName = '' }) {
  const [loadedItems, setLoadedItems] = useState([]);

  useEffect(() => {
    if (!Array.isArray(items) || items.length === 0) {
      setLoadedItems([]);
      return;
    }

    let cancelled = false;
    items.forEach((item) => {
      if (!item || !item.src) return;
      const img = new Image();
      img.onload = () => {
        if (!cancelled) {
          setLoadedItems((prev) =>
            prev.some((existing) => existing.src === item.src) ? prev : [...prev, item]
          );
        }
      };
      img.onerror = () => {
        // Gracefully ignore missing screenshot files
      };
      img.src = item.src;
    });

    return () => {
      cancelled = true;
    };
  }, [items]);

  if (loadedItems.length === 0) {
    return null;
  }

  return (
    <div className={`optional-gallery-wrap p-4 ${wrapperClassName}`}>
      <p className="text-xs font-medium text-purpleaccent mb-2">{title}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {loadedItems.map((item) => (
          <figure key={item.src} className="rounded-xl overflow-hidden bg-cream/60 p-1">
            <img
              src={item.src}
              alt={item.alt || 'Shared conversation memory screenshot'}
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
