import { WEEKDAY_SHORT, dayOfWeek, formatDay } from '../lib/dates.js';
import { Sticker } from './Emblem.jsx';

const MAX_STARS = 6;

/** Sticker chart: one column per day, a gold star for every chore approved that day. */
export default function WeekStrip({ summary, today }) {
  return (
    <ol className="sticker-chart" aria-label="Gold stars earned each day this week">
      {summary.perDay.map((d) => {
        const shown = Math.min(d.count, MAX_STARS);
        const future = d.date > today;
        return (
          <li key={d.date} className={`chart-day${d.date === today ? ' is-today' : ''}${future ? ' is-future' : ''}`}>
            <span className="chart-label" aria-hidden="true">
              {WEEKDAY_SHORT[dayOfWeek(d.date)]}
            </span>
            <span className="chart-cell" aria-hidden="true">
              {Array.from({ length: shown }, (_, i) => (
                <Sticker key={i} size={26} className={`tilt-${i % 3}`} />
              ))}
              {d.count > MAX_STARS && <span className="chart-more">+{d.count - MAX_STARS}</span>}
            </span>
            <span className="sr-only">
              {formatDay(d.date, { weekday: 'long' })}: {d.count} {d.count === 1 ? 'star' : 'stars'}, {d.points} points
            </span>
          </li>
        );
      })}
    </ol>
  );
}
