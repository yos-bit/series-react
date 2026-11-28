import { useState } from "react";
import SeasonList from "./SeasonList";

function SeriesCard({
  title,
  genre,
  startYear,
  creator,
  ended,
  nextYear,
  seasons,
  isSaved,
  onToggleSaved,
}) {
  const [showEpisodes, setShowEpisodes] = useState(false);

  return (
    <article className={`series-card ${isSaved ? "series-card--saved" : ""}`}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={`badge ${ended ? "badge--ended" : "badge--running"}`}>
          {ended ? "הסתיימה" : "משודרת"}
        </span>
      </div>

      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>

      <p className="series-card__meta">
        {seasons.length > 0 ? `${seasons.length} עונות` : "עוד אין עונות"}
      </p>

      {nextYear && <p className="series-card__next">עונה חדשה ב-{nextYear}</p>}

      <div className="series-card__actions">
        <button type="button" className="btn" onClick={onToggleSaved}>
          {isSaved ? "★ שמורה" : "☆ לשמור"}
        </button>

        <button
          type="button"
          className="btn"
          onClick={() => setShowEpisodes((prev) => !prev)}
        >
          {showEpisodes ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>

      {/* Conditionally render the colleague's SeasonList component when open */}
      {showEpisodes && <SeasonList seasons={seasons} />}
    </article>
  );
}
export default SeriesCard;
