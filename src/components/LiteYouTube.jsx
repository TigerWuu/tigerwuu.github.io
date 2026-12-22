import React, { useState } from 'react';

export default function LiteYouTube({ videoId, title = 'YouTube video' }) {
  const [activated, setActivated] = useState(false);

  if (activated) {
    return (
      <div className="lite-yt">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="lite-yt"
      onClick={() => setActivated(true)}
      aria-label={`Play video: ${title}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt={title}
        loading="lazy"
        decoding="async"
      />
      <span className="lite-yt-play" aria-hidden="true">
        <i className="fa-solid fa-play" />
      </span>
    </button>
  );
}
