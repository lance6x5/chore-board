import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import { Badge, Sticker } from './Emblem.jsx';
import { href } from '../hooks.js';
import { balance, currentStreak } from '../lib/points.js';
import { choresForKid } from '../lib/schedule.js';

/** Kid picker: one felt pennant per kid. */
export default function Home({ state, today }) {
  if (state.kids.length === 0) return <Welcome hasPin={Boolean(state.settings.pinHash)} />;

  return (
    <section aria-labelledby="who-title" className="home">
      <h1 id="who-title" className="home-title">
        Who's helping today?
      </h1>
      <ul className="pennant-row">
        {state.kids.map((kid) => {
          const items = choresForKid(state, kid.id, today);
          const done = items.filter((i) => i.status === 'approved').length;
          const waiting = items.filter((i) => i.status === 'pending').length;
          const left = items.length - done - waiting;
          const streak = currentStreak(state, kid.id, today);
          const pts = balance(state, kid.id);
          let line;
          if (items.length === 0) line = 'No chores today';
          else if (left === 0 && waiting === 0) line = 'All done today!';
          else if (left === 0) line = 'All tapped! Waiting for a grown-up';
          else line = `${left} to do`;
          return (
            <li key={kid.id}>
              <a
                className="pennant"
                href={href(`kid/${kid.id}`)}
                style={{ '--kid': kid.color }}
                aria-label={`${kid.name}: ${pts} points. ${line}.`}
              >
                <span className="pennant-felt" aria-hidden="true" />
                <Avatar kid={kid} size="xl" />
                <span className="name-tape">{kid.name}</span>
                <span className="pennant-stats" aria-hidden="true">
                  <span className="pennant-stat">
                    <Sticker size={26} /> {pts}
                  </span>
                  {streak > 0 && (
                    <span className="pennant-stat">
                      <Icon name="flame" size={20} /> {streak}
                    </span>
                  )}
                </span>
                {items.length > 0 && (
                  <span className="pennant-dots" aria-hidden="true">
                    {items.map((i) => (
                      <span key={i.chore.id} className={`dot dot-${i.status}`} />
                    ))}
                  </span>
                )}
                <span className="pennant-line" aria-hidden="true">
                  {line}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Welcome({ hasPin }) {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome-badges" aria-hidden="true">
        <Badge value="🛏️" size={96} className="tilt-l" />
        <Badge value="🐶" size={124} />
        <Badge value="🪴" size={96} className="tilt-r" />
        <Sticker size={48} className="welcome-sticker" />
      </div>
      <h1 id="welcome-title">Earn a badge for every job well done</h1>
      <p className="welcome-lede">
        Kids tap the chores they finish. A grown-up checks them, a gold star presses on, and the badges collect on
        each kid's sash.
      </p>
      <ol className="welcome-steps">
        <li>
          <span className="step-num" aria-hidden="true">1</span>
          <span>{hasPin ? 'Open Parent mode with your PIN.' : 'Open Parent mode and pick a PIN.'}</span>
        </li>
        <li>
          <span className="step-num" aria-hidden="true">2</span>
          <span>Add your kids, then tap a few starter chores and rewards.</span>
        </li>
        <li>
          <span className="step-num" aria-hidden="true">3</span>
          <span>Hand over the tablet and let the champs get to work.</span>
        </li>
      </ol>
      <a className="btn primary big" href={href('parent')}>
        <Icon name="key" /> Set up in Parent mode
      </a>
    </section>
  );
}
