import { href } from '../hooks.js';
import Icon from '../components/Icon.jsx';
import Approvals from './Approvals.jsx';
import Chores from './Chores.jsx';
import Kids from './Kids.jsx';
import Rewards from './Rewards.jsx';
import Summary from './Summary.jsx';
import Settings from './Settings.jsx';

const TABS = [
  { id: 'approvals', label: 'Approvals', icon: 'checkCircle', Component: Approvals },
  { id: 'chores', label: 'Chores', icon: 'badge', Component: Chores },
  { id: 'kids', label: 'Kids', icon: 'people', Component: Kids },
  { id: 'rewards', label: 'Rewards', icon: 'gift', Component: Rewards },
  { id: 'summary', label: 'Weekly summary', icon: 'chart', Component: Summary },
  { id: 'settings', label: 'Settings', icon: 'gear', Component: Settings },
];

/** Steps a new family still has to do, in order. Empty once set up. */
export function setupSteps(state) {
  return [
    { id: 'kids', label: 'Add your kids', done: state.kids.length > 0 },
    { id: 'chores', label: 'Add chores (starter chores take one tap)', done: state.chores.length > 0 },
    { id: 'rewards', label: 'Add a few rewards to save up for', done: state.rewards.length > 0 },
  ];
}

/** Parent admin dashboard with tabbed sections (hash routed). */
export default function ParentArea(props) {
  const { state, tab } = props;
  const current = TABS.find((t) => t.id === tab) || TABS[0];
  const pendingCount =
    state.completions.filter((c) => c.status === 'pending').length +
    state.redemptions.filter((r) => r.status === 'requested').length;
  const steps = setupSteps(state);
  const showSetup = steps.some((s) => !s.done);
  const { Component } = current;

  return (
    <div className="parent">
      <nav className="tabs" aria-label="Parent sections">
        {TABS.map((t) => (
          <a key={t.id} href={href(`parent/${t.id}`)} className="tab" aria-current={t.id === current.id ? 'page' : undefined}>
            <Icon name={t.icon} size={20} /> <span>{t.label}</span>
            {t.id === 'approvals' && pendingCount > 0 && (
              <span className="count-badge" aria-label={`${pendingCount} waiting`}>
                {pendingCount}
              </span>
            )}
          </a>
        ))}
      </nav>
      {showSetup && (
        <section className="setup" aria-labelledby="setup-title">
          <h2 id="setup-title">Getting started</h2>
          <ol className="setup-steps">
            {steps.map((s) => (
              <li key={s.id} className={s.done ? 'is-done' : undefined}>
                <span className="setup-mark" aria-hidden="true">
                  {s.done && <Icon name="check" size={18} />}
                </span>
                {s.done ? (
                  <span>
                    {s.label}
                    <span className="sr-only"> (done)</span>
                  </span>
                ) : (
                  <a href={href(`parent/${s.id}`)}>{s.label}</a>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}
      <section className="parent-panel" aria-labelledby="panel-title">
        <h1 id="panel-title">{current.label}</h1>
        <Component {...props} />
      </section>
    </div>
  );
}
