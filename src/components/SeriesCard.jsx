import { useState } from "react";

function SeriesCard({
  title,
  genre,
  startYear,
  creator,
  ended,
  nextYear,
  seasons,
}) {
  const [isSaved, setIsSaved] = useState(false);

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
        <button
          type="button"
          className="btn"
          onClick={() => setIsSaved((prev) => !prev)}
        >
          {isSaved ? "★ שמורה" : "☆ לשמור"}
        </button>
      </div>
    </article>
  );
}
export default SeriesCard;
