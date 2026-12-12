import { useEffect, useState } from 'react';
import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import WeekStrip from './WeekStrip.jsx';
import PinDialog from './PinDialog.jsx';
import { Badge, EmblemGlyph, Sticker } from './Emblem.jsx';
import { href } from '../hooks.js';
import { choresForKid } from '../lib/schedule.js';
import {
  badgeCounts,
  balance,
  currentStreak,
  formatMoney,
  pendingPoints,
  pointsToMoney,
  weeklySummary,
} from '../lib/points.js';
import { markDone, requestReward, requestedPoints, undoDone } from '../lib/actions.js';
import { loadSeen, saveSeen, unseenApprovals } from '../lib/stickers.js';
import { formatDay } from '../lib/dates.js';

const STATUS = {
  todo: { text: 'Tap when done', icon: 'tap' },
  pending: { text: 'Waiting for a grown-up', icon: 'hourglass' },
  approved: { text: 'Badge earned!', icon: 'checkCircle' },
  rejected: { text: 'Not yet. Try again', icon: 'redo' },
};

const LEVEL_TEXT = { felt: '', bronze: 'bronze ring', silver: 'silver ring', gold: 'gold ring' };

/** A kid's board: today's chores as merit badges, their sash, prizes and sticker chart. */
export default function KidBoard({ state, update, today, notify, celebrate, kid }) {
  const [pinFor, setPinFor] = useState(null); // reward id awaiting parent PIN
  const [seen] = useState(() => loadSeen());
  const items = choresForKid(state, kid.id, today);
  const pts = balance(state, kid.id);
  const reserved = requestedPoints(state, kid.id);
  const available = pts - reserved;
  const waiting = pendingPoints(state, kid.id);
  const streak = currentStreak(state, kid.id, today);
  const summary = weeklySummary(state, kid.id, today);
  const sash = badgeCounts(state, kid.id);
  const { settings } = state;
  const earned = items.filter((i) => i.status === 'approved').length;
  const allDone = items.length > 0 && items.every((i) => i.status === 'approved' || i.status === 'pending');
  const fresh = unseenApprovals(items, seen);
  const freshKey = fresh.join(',');

  // Remember the new gold stars once they've pressed on.
  useEffect(() => {
    if (!freshKey) return;
    const next = new Set(seen);
    freshKey.split(',').forEach((id) => next.add(id));
    saveSeen(next);
  }, [freshKey, seen]);

  function tap(item) {
    if (item.status === 'todo' || item.status === 'rejected') {
      update((s) => markDone(s, item.chore.id, kid.id, today));
      notify(`Nice work! "${item.chore.name}" is waiting for a grown-up to check.`);
    }
  }

  function ask(reward) {
    let error = null;
    update((s) => {
      const r = requestReward(s, reward.id, kid.id, false);
      error = r.error;
      return r.state;
    });
    notify(error || `Asked for "${reward.name}". A grown-up will check soon!`);
  }

  function redeemWithPin() {
    const reward = state.rewards.find((r) => r.id === pinFor);
    setPinFor(null);
    if (!reward) return;
    let error = null;
    update((s) => {
      const r = requestReward(s, reward.id, kid.id, true);
      error = r.error;
      return r.state;
    });
    if (error) notify(error);
    else celebrate(`${kid.name} got "${reward.name}"!`);
  }

  return (
    <div className="kid-board" style={{ '--kid': kid.color }}>
      <section className="kid-banner" aria-labelledby="kid-name">
        <span className="banner-felt" aria-hidden="true" />
        <Avatar kid={kid} size="xl" />
        <div className="banner-text">
          <h1 id="kid-name" className="name-tape name-tape-big">
            {kid.name}
          </h1>
          <p className="banner-date">{formatDay(today, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
        <dl className="patch-row">
          <div className="patch">
            <dt>Points</dt>
            <dd>
              <Sticker size={30} /> {pts}
            </dd>
          </div>
          {waiting > 0 && (
            <div className="patch">
              <dt>Waiting</dt>
              <dd>
                <Icon name="hourglass" /> {waiting}
              </dd>
            </div>
          )}
          <div className="patch">
            <dt>Streak</dt>
            <dd>
              <Icon name="flame" /> {streak} {streak === 1 ? 'day' : 'days'}
            </dd>
          </div>
          {settings.allowanceEnabled && (
            <div className="patch">
              <dt>Allowance</dt>
              <dd>
                <Icon name="coin" /> {formatMoney(pointsToMoney(pts, settings), settings)}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <section aria-labelledby="today-title" className="board-section">
        <div className="section-head">
          <h2 id="today-title">Today&apos;s badges</h2>
          {items.length > 0 && (
            <p className="section-meta">
              {earned} of {items.length} earned
            </p>
          )}
        </div>
        {fresh.length > 0 && (
          <p className="fresh-note" role="status">
            <Sticker size={28} /> {fresh.length === 1 ? 'A new gold star pressed on!' : `${fresh.length} new gold stars pressed on!`}
          </p>
        )}
        {items.length === 0 ? (
          <p className="empty-note">
            <Icon name="sparkle" /> No chores today. Enjoy your free time!
          </p>
        ) : (
          <>
            {allDone && (
              <p className="champ-note" role="status">
                <Icon name="badge" size={28} /> All of today&apos;s chores are done. You&apos;re a champ!
              </p>
            )}
            <ul className="badge-grid">
              {items.map((item) => {
                const st = STATUS[item.status];
                const isNew = item.completion && fresh.includes(item.completion.id);
                return (
                  <li key={item.chore.id} className="badge-cell">
                    <button
                      type="button"
                      className={`chore-badge status-${item.status}${isNew ? ' is-new' : ''}`}
                      onClick={() => tap(item)}
                      aria-disabled={item.status === 'pending' || item.status === 'approved'}
                      aria-label={`${item.chore.name}, ${item.chore.points} points. ${st.text}`}
                    >
                      <span className="badge-wrap">
                        <Badge value={item.chore.icon} size={132} />
                        <span className="points-tab">+{item.chore.points}</span>
                        {item.status === 'approved' && <Sticker size={58} className="badge-sticker" />}
                        {item.status === 'pending' && (
                          <span className="wait-tag" aria-hidden="true">
                            <Icon name="hourglass" size={18} />
                          </span>
                        )}
                      </span>
                      <span className="chore-name">{item.chore.name}</span>
                      <span className="chore-status">
                        <Icon name={st.icon} size={20} /> {st.text}
                      </span>
                    </button>
                    {item.status === 'pending' && (
                      <button
                        type="button"
                        className="btn quiet small undo"
                        onClick={() => update((s) => undoDone(s, item.completion.id))}
                      >
                        Oops, undo
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <section aria-labelledby="sash-title" className="board-section sash-section">
        <div className="section-head">
          <h2 id="sash-title">{kid.name}&apos;s sash</h2>
          {sash.length > 0 && (
            <p className="section-meta">
              {sash.length} {sash.length === 1 ? 'badge' : 'badges'}
            </p>
          )}
        </div>
        <div className="sash">
          {sash.length === 0 ? (
            <p className="sash-empty">Your first badge gets sewn on here when a grown-up approves a chore.</p>
          ) : (
            <ul className="sash-list">
              {sash.map((b) => (
                <li key={b.chore.id} className={`sash-badge level-${b.level}`}>
                  <span className="sash-badge-art">
                    <Badge value={b.chore.icon} size={76} />
                  </span>
                  <span className="sash-name">{b.chore.name}</span>
                  <span className="sash-count">
                    &times;{b.count}
                    {LEVEL_TEXT[b.level] && <span className="sr-only">, {LEVEL_TEXT[b.level]}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="sash-key">A badge earns a bronze ring at 5, silver at 10 and gold at 25.</p>
      </section>

      <section aria-labelledby="rewards-title" className="board-section">
        <div className="section-head">
          <h2 id="rewards-title">Prize shelf</h2>
          {reserved > 0 && <p className="section-meta">{available} points free to spend</p>}
        </div>
        {state.rewards.length === 0 ? (
          <p className="empty-note">
            <Icon name="gift" /> No prizes yet. Ask a grown-up to add some!
          </p>
        ) : (
          <ul className="prize-grid">
            {state.rewards.map((reward) => {
              const requested = state.redemptions.some(
                (r) => r.kidId === kid.id && r.rewardId === reward.id && r.status === 'requested',
              );
              const canAfford = available >= reward.cost;
              const pct = Math.min(100, Math.round((Math.max(0, available) / reward.cost) * 100));
              return (
                <li key={reward.id} className={`prize-tag${canAfford ? ' is-ready' : ''}`}>
                  <span className="tag-eyelet" aria-hidden="true" />
                  <span className="prize-art" aria-hidden="true">
                    <EmblemGlyph value={reward.icon} size={44} />
                  </span>
                  <span className="prize-name">{reward.name}</span>
                  <span className="prize-cost">{reward.cost} points</span>
                  <span
                    className="stitch-track"
                    role="progressbar"
                    aria-label={`Progress toward ${reward.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                  >
                    <span style={{ width: `${pct}%` }} />
                  </span>
                  {requested ? (
                    <span className="pill waiting">
                      <Icon name="clock" size={18} /> Asked! A grown-up will check
                    </span>
                  ) : canAfford ? (
                    <div className="prize-actions">
                      <button type="button" className="btn primary" onClick={() => ask(reward)}>
                        <Icon name="gift" size={20} /> Ask for it
                      </button>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => {
                          if (!settings.pinHash) notify('A grown-up needs to set a PIN in Parent mode first.');
                          else setPinFor(reward.id);
                        }}
                      >
                        Grown-up here? Hand it out now
                      </button>
                    </div>
                  ) : (
                    <span className="prize-togo">{reward.cost - Math.max(0, available)} more points to go</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="week-title" className="board-section chart-section">
        <div className="section-head">
          <h2 id="week-title">My sticker chart</h2>
          <p className="section-meta">
            {summary.choresApproved} {summary.choresApproved === 1 ? 'star' : 'stars'} ·{' '}
            {summary.pointsEarned + summary.bonusPoints} points this week
          </p>
        </div>
        <WeekStrip summary={summary} today={today} />
      </section>

      <p className="board-back">
        <a className="btn quiet" href={href('')}>
          <Icon name="back" /> Back to all kids
        </a>
      </p>

      <PinDialog
        open={pinFor !== null}
        title="Parent PIN needed"
        message="A grown-up enters the PIN to hand out this prize now."
        settings={settings}
        onCancel={() => setPinFor(null)}
        onVerified={redeemWithPin}
      />
    </div>
  );
}
