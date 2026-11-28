import Header from "./components/Header";
import SeriesList from "./components/SeriesList";
import { platform, series } from "./data/series.js";
import { useState } from "react";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);

  // Derive the displayed list on each render without mutating the original array
  let displayedSeries = onlyRunning
    ? series.filter((item) => !item.ended)
    : [...series];

  if (sortByYear) {
    displayedSeries = [...displayedSeries].sort(
      (a, b) => a.startYear - b.startYear,
    );
  }

  return (
    <>
      <Header platform={platform} count={series.length} />

      <main className="page">
        <div className="toolbar">
          <button
            type="button"
            className={`btn ${onlyRunning ? "btn--active" : ""}`}
            onClick={() => setOnlyRunning((prev) => !prev)}
          >
            רק סדרות משודרות
          </button>

          <button
            type="button"
            className={`btn ${sortByYear ? "btn--active" : ""}`}
            onClick={() => setSortByYear((prev) => !prev)}
          >
            מיון לפי שנה
          </button>
        </div>

        <h2 className="page__title">הסדרות ({displayedSeries.length})</h2>
        <SeriesList series={displayedSeries} />
      </main>
    </>
  );
}

export default App;
