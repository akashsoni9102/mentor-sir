import React, { useEffect, useState } from "react";

// Ticket images are private: the backend only serves them to a signed-in owner/admin, so a
// plain <img src> (which can't send the auth header or cookie across domains) won't work.
// This fetches the bytes through the authenticated API client and shows them from a blob URL.
// Loaded images are cached for the session so re-opening a ticket doesn't download again.
const cache = new Map(); // cacheKey -> object URL

export function AuthImage({ fetchImage, id, cacheKey, alt, className = "", onOpen }) {
  const key = cacheKey || id;
  const [src, setSrc] = useState(cache.get(key) || "");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (cache.has(key)) {
      setSrc(cache.get(key));
      return undefined;
    }
    let alive = true;
    setFailed(false);
    fetchImage(id)
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        cache.set(key, url);
        if (alive) setSrc(url);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [fetchImage, id, key]);

  if (failed) {
    return (
      <div className={`flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-500 ${className}`}>
        Image unavailable
      </div>
    );
  }
  if (!src) {
    return <div className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 ${className}`} aria-label="Loading image" />;
  }
  return (
    <button
      type="button"
      onClick={() => onOpen?.(src, alt)}
      className={`block overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 ${className}`}
      aria-label={`Open image ${alt || ""}`.trim()}
    >
      <img src={src} alt={alt || "Attached image"} className="h-full w-full object-cover" />
    </button>
  );
}

export default AuthImage;
