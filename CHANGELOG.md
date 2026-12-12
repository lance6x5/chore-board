# Changelog

All notable changes to Chore Champs are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.4.0] - 2026-12-11

### Added
- **Merit badges.** Every chore is now a round embroidered badge with its own stitched emblem, instead of an emoji. When a grown-up approves it, a gold star sticker presses onto the badge the next time the kid opens their board, with a "new gold star" note.
- **Badge sash.** Each kid has a felt sash where a badge is sewn on for every chore they have had approved, with a count. Badges earn a bronze ring at 5, silver at 10 and gold at 25.
- **Starter chores.** Parent > Chores offers a dozen common chores (make your bed, brush teeth, feed the pet, take out the bins and more) that add for every kid in one tap. You can edit them afterwards.
- **Getting started checklist** in Parent mode until a family has kids, chores and rewards, with a link to each step. Parent mode now opens on the Kids tab when no kids exist yet.

### Changed
- New look: warm canvas, felt and thread, with tomato, sunflower, grass-green and sky badges. Dark mode is a campfire night with the same badge colors. Headings use Baloo 2 and body text uses Andika, a typeface designed for early readers; both are bundled with the app and work offline.
- The home screen shows each kid as a felt pennant with their patch, points, streak and a row of dots for today's chores.
- The kid board has bigger badges and clearer status labels ("Tap when done", "Waiting for a grown-up", "Badge earned!", "Not yet. Try again").
- Rewards are now a prize shelf of paper tags. A prize you can't afford yet shows how many points are left instead of greyed-out buttons, and "Redeem now (PIN)" is now a quieter "Grown-up here? Hand it out now" link under "Ask for it".
- "My week" is now a sticker chart with a gold star for each approved chore per day; the weekly summary uses it too.
- Kid avatars and chore and reward icons are drawn as stitched patches and emblems. Your saved choices map to the matching drawing, so existing data and backups load unchanged. Icon pickers now have readable names for screen readers.
- Parent mode is calmer: plainer panels, icons on every tab and action, "Reject" is now "Send back" and "Redeem" is now "Hand it out". Empty lists explain what to do next.
- New app icon and logo: a merit badge with a gold star.
- Tooling: added tests for badge counts, starter chores and the sticker memory; the service worker now precaches the bundled fonts; added THIRD-PARTY-NOTICES.md for the fonts.

## [1.3.1] - 2026-12-02

### Security
- Upgraded development build/test tooling to close all open Dependabot alerts (nothing here ships in the app): vite ^5.4.11 -> ^7.3.8 (esbuild 0.28), vitest ^2.1.8 -> ^5.1.2 (also updates @vitest/mocker and drops tinypool), vite-plugin-pwa ^0.21.1 -> ^1.3.0, @vitejs/plugin-react ^4.3.4 -> ^5.2.0. Runtime dependencies (react, react-dom) unchanged.
- Fixed: vitest GHSA-5xrq-8626-4rwp and tinypool GHSA-5gmw-xhrv-c9v3 / GHSA-85c8-ppgw-ccpr (critical); vite GHSA-587h-7wmj-h5pm (high), GHSA-rq7h-c2jc-7f22, GHSA-r825-w8mm-5pxw, GHSA-698v-4r3x-3vcv, GHSA-v6wh-96g9-6wx3, GHSA-fx2h-pf6j-xcff, GHSA-4w7w-66w2-5vf9, GHSA-9jrq-w75r-8gcw; vitest / @vitest/mocker GHSA-82fw-gwwq-j7x9 and GHSA-qxg6-89mg-rqv8; esbuild GHSA-67mh-4wv8-2f99; minimatch GHSA-g3hv-75wg-m249.
- Added an npm `overrides` entry pinning the transitive `glob` (via vite-plugin-pwa -> workbox-build) to ^14.0.7, which pulls minimatch 11.0.10 (patched for GHSA-g3hv-75wg-m249) and also fixes glob GHSA-3g3m-2fjr-6pw4. A blanket minimatch override was not used because glob 11 cannot match files with minimatch 11 (the service worker precache came out empty). `npm audit` now reports 0 vulnerabilities.

## [1.3.0] - 2026-11-27

### Added
- "Install app" button in the header. It appears only when the browser can install the app and it isn't installed yet (Chrome, Edge, Android), shows "Share > Add to Home Screen" steps on iPhone/iPad, and disappears once installed.

## [1.2.1] - 2026-11-27

### Changed
- Footer studio credit now uses the Silverlight DevTech company mark (the "47 Ag" periodic-table tile), replacing the interim crescent mark.

## [1.2.0] - 2026-11-27

### Added
- `LICENSE.md`: Chore Champs is now source-available under the PolyForm Noncommercial License 1.0.0.
- Studio credit in the footer: Silverlight DevTech mark, copyright, a link to the license, and a "More apps"
  link to the apps homepage (https://lance6x5.github.io/).
- `author` / `copyright` meta tags, plus README License and Trademarks sections and a contribution licensing note.

### Changed
- Licensed under PolyForm Noncommercial 1.0.0 (`license` / `author` fields in `package.json`). Previous
  versions shipped without a license file (all rights reserved); this is the first license.

## [1.1.0] - 2026-11-27

### Added
- Anonymous visit counter in the footer (open-source Abacus counter, no signup): one count per browser
  session, skipped on localhost and when Do Not Track / Global Privacy Control is on, never cached by the
  service worker, and hidden if the counter can't be reached.
- README visits badge and a "Privacy & analytics" section.

### Changed
- Reworded "Data stays on this device" / "Nothing is sent to a server" to mention the anonymous visit count.

## [1.0.0] - 2026-11-27

### Added
- Kid profiles with emoji avatars and colors.
- Parent mode protected by a 4-6 digit PIN (stored only as a salted SHA-256 hash).
- Chores with point values, assigned kids, and daily / specific weekdays / weekly / one-time schedules.
- Kid board with big tap-to-complete chore cards; completions wait for parent approval.
- Parent approvals queue with approve, reject, optional bonus points and "approve all".
- Rewards with point costs; kids can request a reward or redeem it on the spot with the parent PIN.
- Optional allowance conversion (points per currency unit) with running balance and cash-out.
- Daily streaks (current and best), confetti celebration on approval, and weekly summary per kid.
- JSON export / import, reset-all-data with confirmation, IndexedDB storage with localStorage fallback.
- Installable offline PWA, light and dark themes, hash routing.
- In-app feedback: "Report a bug" / "Request a feature" links that open pre-filled GitHub issue forms.
- GitHub issue templates (bug report, feature request) and a contributing / triage guide.

### Changed
- Nothing yet (first release).

### Fixed
- Nothing yet (first release).

[Unreleased]: https://github.com/lance6x5/chore-board/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/lance6x5/chore-board/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/lance6x5/chore-board/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/lance6x5/chore-board/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/lance6x5/chore-board/compare/v1.2.0...v1.2.1
[1.1.0]: https://github.com/lance6x5/chore-board/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/lance6x5/chore-board/releases/tag/v1.0.0
