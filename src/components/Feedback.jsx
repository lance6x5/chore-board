import Icon from './Icon.jsx';
import { buildIssueUrl } from '../lib/feedback.js';

/** Footer feedback links that open pre-filled GitHub issue forms. */
export default function Feedback() {
  const info = {
    version: __APP_VERSION__,
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  };
  return (
    <details className="feedback">
      <summary>Feedback</summary>
      <div className="feedback-body">
        <ul className="row wrap feedback-links" aria-label="Feedback options">
          <li>
            <a className="btn quiet small" href={buildIssueUrl('bug', info)} target="_blank" rel="noopener noreferrer">
              <Icon name="bug" size={18} /> Report a bug<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="btn quiet small" href={buildIssueUrl('feature', info)} target="_blank" rel="noopener noreferrer">
              <Icon name="bulb" size={18} /> Request a feature<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <p className="small muted">Opens GitHub. A free GitHub account is required. Don&apos;t include personal data.</p>
      </div>
    </details>
  );
}
