# Grande Amore app handoff

Prepared 2026-12-13 (Europe/Vienna). Start here in a new Codex chat, including on a phone.

## Repository and working directory

- Repository: `Andrelgesing/GrandeAmore` on GitHub.
- App maintenance branch: `codex/grande-amore-app-handoff`.
- App source: `grande-amore-v2/` within that branch. Run app commands from that directory.
- The repository root contains the legacy GitHub Pages website. Its existing files are preserved by this handoff. Do not overwrite root `index.html`, change the Pages branch, or replace root website files with the PWA.
- No automatic Cloudflare deployment or GitHub Actions workflow is introduced. A Git commit does not deploy the app. Keep future changes on app branches and deploy explicitly.
- This handoff is a source snapshot, not a production database backup. No user/account database, votes, session tokens, cloud squad export or credentials belong in Git.

Suggested first message in a new chat: “Use repository Andrelgesing/GrandeAmore, branch codex/grande-amore-app-handoff. Read APP-HANDOFF.md and grande-amore-v2/AGENTS.md. Work in grande-amore-v2. Preserve the legacy website and all existing Cloudflare storage.”

## Addresses and installation

| Purpose | Address |
| --- | --- |
| Main PWA | https://grande-amore-app.andrelgesing.workers.dev/ |
| Storage-owning previous preview | https://grande-amore-v2-preview.andrelgesing.workers.dev/ |
| Existing Google/account service | https://grande-amore-pilot.andrelgesing.workers.dev/ |
| Existing ratings/Duels service | https://grande-amore-ratings.andrelgesing.workers.dev/ |
| Legacy fallback | https://andrelgesing.github.io/GrandeAmore/?legacy=1 |

On iPhone, open the main address in Safari → Share → Add to Home Screen; enable Open as Web App when offered. This is an installable PWA. Existing preview icons can forward to the main app, but reinstalling from the main address gives the correct standalone origin. Google-linked squads persist online; device-local feedback does not move between origins.

## Source map

All paths below are under `grande-amore-v2/` unless stated otherwise.

| Paths | Responsibility |
| --- | --- |
| `index.html`, `app.js`, `app.css` | Club shell, routes, Matches/Standings/Stats, menu, refresh and installation |
| `players.js`, `fight.js`, `goals.js`, `matches.js`, `season.js`, `match-awards.json` | Club cards, Duels eligibility, historical records and stats |
| `upcoming.js` | One attendance/deadline source for club Matches, Fantasy market priority and matchday |
| `account.js`, `profile.js`, `club.js` | Shared Google account UI, own-card editor, public profile/photo projection |
| `weekly-mvp.js`, `weekly-mvp.css`, `templates/weekly-mvp.html` | Existing MVP ballot presentation |
| `fantasy/ui.js`, `fantasy/fantasy.css`, `fantasy/art/` | Separate Fantasy environment and artwork |
| `fantasy/engine.mjs` | Pure scoring, prices, squad rules and historical replay |
| `fantasy/data.js` | Static Fantasy roster and historical fixtures; preserve player IDs |
| `server/worker.mjs` | Worker API routing, authentication gates, static assets |
| `server/auth.mjs`, `server/login.mjs` | Cookie session bridge, PKCE handoff, short-lived login Durable Object |
| `server/profile.mjs`, `server/club.mjs` | Validated profile edits and same-origin club/ratings/MVP proxy |
| `server/league.mjs` | SQLite Fantasy Durable Object, server validation, idempotency, privacy and kickoff alarm |
| `wrangler.jsonc`, `wrangler.production.jsonc` | Storage owner/preview and main app deployment configurations |
| `build.py`, `serve.py`, `service-worker.js`, `manifest.webmanifest`, `_headers` | Allowlisted public build, local static server, offline assets and security headers |
| `roster-service/worker.mjs`, `roster-service/wrangler.jsonc` | Current self-contained deployed account service source/config, including roster additions and main-app login handoff |
| `ratings-count/worker.mjs`, `ratings-count/wrangler.jsonc` | Current self-contained ratings service source/config including aggregate Duel count |
| `auth-service/worker-v2-handoff.mjs`, `ratings-service/`, `*/before.mjs`, `roster-service/addition.txt`, `ratings-count/route.txt` | Source-only regression fixtures. Not alternate deploy targets or database backups |
| `checks/`, `vitest.config.mjs` | Unit, local Cloudflare runtime and browser checks |
| `assets/teams/<date>/`, `roster-additions-2026-12-13.json`, `docs/WEEKLY-MATCHDAY.md` | Dated club inputs and weekly workflow reference |
| `deployment.json`, `source-snapshot.json`, `requirements.json` | Deployment provenance, initial upstream baseline, design decisions; engine/current config take precedence over old prose |

The account/ratings service files are bundled JavaScript modules retrieved during earlier maintenance, not a newly invented replacement backend. They include embedded legacy assets and third-party card image code. Existing root `online/`/`backend/` files, where present, may be older than these deployed modules. Do not rebuild/deploy those old sources over current services without reconciling login handoffs and roster changes.

## Architecture and data boundaries

Vanilla JavaScript/CSS PWA + Cloudflare Worker static assets and same-origin APIs. Google identity and player-card ownership remain in the existing account service; Fantasy creates a coach from that linked card. No self-discount or separate team name. Fantasy header uses the same account dialog as the club header, not the old preview-coach picker.

`/auth/*` and `/account-api/*` bridge the existing account service. Main-only `/shared-ratings/*` and `/club-api/*` project approved shared club data; API responses use no-store. Profile photos are resolved from saved public profiles in Matches and Fantasy and refreshed on profile updates. Do not cache authentication or mutation responses.

The Fantasy DO stores `league_state`, request-id deduplication and immutable `fixture_captures`. Server revision checks prevent stale writes. Other coaches' draft squads, budgets, captains and snapshots are redacted; aggregate readiness is public through GET `/fantasy-api/fixture`. Do not add public admin/database endpoints.

### Production bindings: keep these exact identities

Cloudflare account ID is recorded in Wrangler configs. Resource names/IDs are configuration, not secrets.

| Worker | Binding | Existing target |
| --- | --- | --- |
| `grande-amore-app` | `ASSETS` | Main built public assets |
| `grande-amore-app` | `ACCOUNTS` | `SquadAccounts` in `grande-amore-pilot` |
| `grande-amore-app` | `ACCOUNT_SERVICE` | service `grande-amore-pilot` |
| `grande-amore-app` | `FANTASY` | `FantasyLeague` in **`grande-amore-v2-preview`** |
| `grande-amore-app` | `LOGIN` | `PreviewLogin` in **`grande-amore-v2-preview`** |
| `grande-amore-v2-preview` | `ACCOUNTS`, `ACCOUNT_SERVICE` | Same existing account service |
| `grande-amore-v2-preview` | `FANTASY`, `LOGIN` | Own original SQLite classes; migration tag `fantasy-v1` |
| `grande-amore-app` | `MVP` | `MvpPoll` in **`grande-amore-v2-preview`** |
| `grande-amore-v2-preview` | `MVP` | New separate SQLite `MvpPoll`; migration tag `mvp-v1` |
| `grande-amore-pilot` | `ACCOUNTS` | Own `SquadAccounts`; existing migration tag `v1` |
| `grande-amore-pilot` | `LIVE_RANKINGS`, `LIVE_RATINGS` | `Rankings` DO and service in `grande-amore-ratings` |
| `grande-amore-ratings` | `RANKINGS` | Own original `Rankings` SQLite class; existing migration tag `v1` |
| `grande-amore-ratings` | `ACCOUNTS` | Existing `SquadAccounts` in `grande-amore-pilot`; read-only public-photo lookup for Duel eligibility |

Main vars: `APP_ORIGIN` is the fixed main URL and `PUBLIC_APP=1`. `config.js` also recognizes the exact main hostname for live club UI; a new hostname requires explicit origin/config/OAuth work.

**Do not delete the preview Worker:** it owns real main-app Fantasy/login storage. The production config intentionally has no migrations/new classes. DO names are `ga-v2-shared-test-league-v1` for the league and `grande-amore-pilot` for accounts. Keep these keys, class names and script ownership; renaming creates empty state rather than moving data.

### Secrets and credentials: names only

Main/preview PWA Workers do not require new Google secrets; they use service bindings. Existing account Worker settings include `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SIGN_IN_ALERT_SECRET`, `SIGN_IN_ALERT_URL` and optional restricted-access `PILOT_EMAILS`. Provision through the Cloudflare dashboard/secret store, not source. `PUBLIC_SITE` is a public flag.

For deployment in a new cloud environment, use securely configured `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, or interactive `npx wrangler login` where available. Never put credential values in this document, Git, chat messages, shell arguments or logs. Existing Cloudflare secrets are not recoverable from this repository. Do not replace/delete them during a routine deploy. The sanitized account config omits the alert URL value; reconcile/preserve the existing setting securely before any account-service deployment.

## Current Fantasy rules

- €125,000,000 starting budget. €120M was discussed, but not applied.
- Seven starters total: six outfield players plus one free goalkeeper; no substitute.
- Outfield formations: 2-3-1, 3-2-1, 2-2-2, plus GK.
- Shared ownership; all coaches buy/sell at the same market price, including themselves. Unlimited draft transfers.
- Official points use each player’s most offensive eligible Fantasy position (ST, then CM, CB, GK), independent of the saved slot. Slots still validate lineup eligibility. Historical test replays keep their old slot-based rule. CB/CM/ST map to engine DEF/MID/FWD.
- Captain gets 1.5× points, including a GK captain; no automatic replacement if absent/missing.
- Participation +2 per real match. Confirmed result bonus +3 win/+1 draw, using recorded tournament totals when supplied. Confirmed goalkeeper clean sheets add 8 points each; AlexG has 2 confirmed on 13 December. No invented clean sheets or own-goal penalties.

| Saved position | Per goal | Per assist |
| --- | ---: | ---: |
| GK | 8 | 6 |
| CB / DEF | 6 | 4 |
| CM / MID | 5 | 3 |
| ST / FWD | 4 | 2 |

Absent players score zero. Incomplete teams are retained and score filled eligible slots; empty/invalid slots score zero, duplicated players cannot score twice, and missing captain means no multiplier. Owned but unassigned players retain market value updates but do not earn lineup points.

Initial outfield price: `16M × 2^((Elo−1000)/400)`, rounded to €0.01M; GK is free. Existing initialized prices are preserved when roster metadata/duel Elo changes. After official settlement, attending outfield prices move by `5% × (points−expected)/expected`, capped ±5%; expected per real match is `clamp(4 + (frozen pre-match Elo−1000)/200, 2, 8)`. Official price and score performance use the most offensive eligible Fantasy role; historical test replays retain their earlier rules. Absent players keep price. GK remains free. Saved cash is not reset when a market price changes.

No manual Lock Lineup action. Server alarm captures saved teams at kickoff, including incomplete teams, owned-player lists and prices. A post-kickoff mutation captures first if the alarm was late. Subsequent transfers do not rewrite that snapshot. Current fixture: **2026-12-13 15:00 Europe/Vienna**, ISO `2026-12-13T15:00:00+01:00`.

Sunday attendance is 28: Alessandro replaces Raul; Paolo (@pac) replaces Abdi. Withdrawn players remain in the roster and existing coaches' squads; do not silently sell them. Alessandro starts CB, 3 stars/Elo 1000, and remains unclaimed for him to claim after Google sign-in. Elsio is GK-only in Fantasy but GK/CB/CM for club/matches. Almog reuses the existing account-created card; Vadym maps to Vadim. The December 13 results are published: Team 2 (AlexG) champions with 7 points, Team 4 (Loay) 5, Team 3 (Davide) 4, Team 1 (Enil) 0; each attendee adds 3 season MP.

## Install, develop and test

Prerequisites: Git, Node 24, npm, Python 3.11+; browser tests additionally need Playwright Chromium.

```sh
git clone --branch codex/grande-amore-app-handoff https://github.com/Andrelgesing/GrandeAmore.git
cd GrandeAmore/grande-amore-v2
npm ci
npm test
npm run test:runtime
npm run build:production
npm run dev
```

Open http://127.0.0.1:4173. `serve.py` is static only, rejects writes and does not provide production login. It does not expose a production API proxy. It cannot be opened via the phone's localhost address. Cloudflare runtime tests use isolated local Miniflare DOs, not the production namespaces.

For local authenticated UI fixtures, run `npx wrangler dev --config checks/wrangler.auth-test.jsonc --port 4174` (test-only identities; never deploy this config to production). For browser checks:

```sh
python3 -m venv .venv
. .venv/bin/activate
pip install playwright
python3 -m playwright install chromium
# Keep npm run dev running in another terminal
python3 checks/profile-photo-browser-check.py
python3 checks/fantasy-browser-check.py
```

Some historical browser scripts assume specific localhost ports and temporary fixtures. `main-signed-in-ui-check.py` expects a separately generated synthetic state fixture; do not supply a real private league export. Live checks are optional read-only verification and may require output directories: `mkdir -p output/main-launch`. Never run transfer/replay checks against real user sessions. Refer to each script's URLs before executing it.

## Preview and production deployment

From `grande-amore-v2/`, after checks and with authorized Cloudflare credentials:

```sh
# Builds are invoked by Wrangler's config
npx wrangler deploy --config wrangler.jsonc --dry-run
npx wrangler deploy --config wrangler.production.jsonc --dry-run

# Backend/data/fixture changes: storage owner FIRST
npx wrangler deploy --config wrangler.jsonc
# Then the public main app
npx wrangler deploy --config wrangler.production.jsonc

curl -fsS https://grande-amore-app.andrelgesing.workers.dev/fantasy-api/fixture
```

The “preview” deployment is **not an isolated staging database**. It owns production Fantasy/login classes. Changes to `server/league.mjs`, `server/login.mjs`, `fantasy/data.js`, or `upcoming.js` must reach it before main; external bindings execute the owner's code. Frontend-only main changes can deploy production alone. Before a deploy, compare the targeted service's latest deployed version to `deployment.json` and reconcile any intervening changes from another chat.

For genuinely isolated staging, create a separate Worker with its own local DO classes/object keys and separate auth configuration; do not bind staging writes to the production classes. Copying production bindings is not isolation.

Account and ratings service deploys are exceptional, not required for normal UI/Fantasy updates. After reconciling current deployed source/config, preserving all settings/secrets, and testing the intended change, their explicit commands are:

```sh
npx wrangler deploy --config roster-service/wrangler.jsonc
npx wrangler deploy --config ratings-count/wrangler.jsonc
```

Account config in Git is intentionally sanitized. Restore its missing alert configuration from the existing secure Cloudflare setting before deploying it. Do not use any `before.mjs` or historical fixture as a deploy entrypoint. Preserve all Elo migration flags and cron schedules in the ratings config; replaying old one-time corrections can damage real ratings.

Bump the service-worker cache release for public asset changes. Add intended new offline assets to its allowlist; `build.py` copies only public directories/files and must continue to exclude server, source fixtures, credentials and database exports. Verify on a phone-width viewport, then use More → Refresh app or reopen online. Never clear browser data as a routine upgrade.

## Data migration and rollback procedure

1. Identify exact Worker/class/object keys and current code version; take a private, access-controlled storage backup using supported Cloudflare export/backup tooling before a real schema/data migration. This repository does not contain such backups or a generic restore script. Confirm restore suitability before changing schema.
2. Prefer additive schema changes (`CREATE TABLE IF NOT EXISTS`, new columns with compatible defaults) and idempotent migrations. Test locally using synthetic fixtures. Preserve users, Google subject IDs, player associations, profiles, votes, coaches, prices, cash, transfers, histories and kickoff snapshots.
3. Keep existing DO migration tags. Add a new tag only for an intentional Cloudflare class migration; never reset `fantasy-v1`/`v1`, recreate namespaces, delete classes or change object names to “fix” empty state. A class rename requires an explicit migration plan, not a binding rename.
4. Roster additions initialize only missing prices; do not recalculate existing market values from current Elo. Budget adjustments must record a migration version and apply once; the existing upgrade tops old budgets up to €125M and must not run as a generic reset. Avoid copying any one coach's draft to another identity.
5. Deploy the storage owner first, main second. Verify the fixture endpoint and a legitimate account's own view; inspect aggregate health without exposing draft teams. Keep snapshots immutable even after deadline corrections; make retrospective fixes explicit and auditable.
6. Roll back code using a known prior Cloudflare deployment version only after checking schema compatibility. Code rollback does not roll back DO data. Never restore an old account bundle blindly over subsequent auth/roster fixes. Keep legacy `?legacy=1` available.

For `GA` team/MVP/results/stats/Elo work, read `docs/WEEKLY-MATCHDAY.md` and use dated inputs. The copied workflow refers to the legacy site's root-relative scripts and `online/` pipeline; reconcile these with current app source before executing them. Keep lineup preparation separate from publication and explicit Elo application. Do not fabricate goals/assists/results.

## Installation guidance

The mobile Home banner and More → Install app adapt to iPhone/iPad, Android, Samsung Internet and embedded browsers. Two icon-based pickers select iOS/Android, then a supported browser, initialized from detection. Each guide has three compact steps with bold tap targets, including iPhone Chrome’s Share → View More → Add to Home Screen flow and a Safari fallback hint. Native installation is offered only after `beforeinstallprompt` and a user tap. Standalone/appinstalled detection hides installation entries; it cannot detect every installation from a regular browser tab. Dismissal is stored in `ga-install-dismissed`; More remains available. Offline state prevents the native install action. No account or Fantasy state is changed.

## Johny Elo correction — 13 December

Owner approved setting Johny to 775 (not a match-result adjustment). Ratings Worker constructor applies `APPLY_JOHNY_775_20261213` once, with key `elo-correction:2026-12-13:johny-775:v1`. The atomic audit stores the original Johny record for rollback, the new record, revision and timestamp. Preserve that marker and flag on future deploys; later Duel changes must survive. No dated lineups, historical Elo, Fantasy prices or kickoff snapshots are rewritten. `checks/johny-rating-correction.test.mjs` verifies isolation and one-time behavior. Deployment status is recorded in `deployment.json`.

## December 13 results and Elo

Dated `assets/teams/2026-12-13/results.json` and `elo-input.json` preserve approved results and frozen pre-kickoff revision 3360. Final Elo per player: Team 2 +30, Team 4 +10, Team 3 −10, Team 1 −30, explicitly overriding the standard formula. `APPLY_TOURNAMENT_20261213` applies once under `tournament:2026-12-13:placement`, after the separate Johny-to-775 correction. Audit includes before/after live ratings, revisions, initializations, frozen input, calculation, final awards and season points. Keep both dated markers and all prior migration flags. Ranking annotations use only the latest tournament awards, not Johny’s manual reset. Stats ranking requires >4 season MP and cycles 10/20/40; other player lists remain complete. All 28 attendees gain 3 MP and their team’s 7/5/4/0 season points. Goals and assists have since been reported and published provisionally (16 reported goals, 20 assists); MVP is still pending. Existing figures and kickoff snapshots remain frozen. Official Fantasy publication is described below; all market prices and squads remain unchanged.

## Duel policy — 14 December

Regular Duel K is now 8 (equal-rating established players ±4), prospective only. Calibration stays K=64 for the first 3 Duels, K=32 through Duel 10, then K=8; existing counters and vote records are preserved. Browser preview and live defaults match. `duel-policy.js` is shared by the browser and ratings Worker, with distinct attendance-day counts through December 13 and saved photo fallbacks. Exclude an otherwise active player only when they have exactly one recorded matchday AND no photo. For that group the server checks uploaded photos through the existing account namespace; client-supplied photo claims are ignored. Previously excluded repeat attendees restored: Dejan, Chris, Martin, Yahya, Raul, Ahmed. Other earlier exclusions remain; roster/substitute labels and season eligibility are independent of this Duel pool. Update/review policy attendance when adding a future fixture; its consistency test detects stale counts. No Elo, calibration, votes, awards, Fantasy data or archives are reset by changing K or the pool.

## Fantasy point display

My Team displays the latest approved fixture’s base player points on the pitch and in the owned-player list. These badges exclude captain multipliers and describe the current draft’s players, not credited coach totals; official team totals still use immutable kickoff snapshots. Matchday lists participation, team-result, goal, assist and clean-sheet point components plus the captain multiplier. Vadim’s December 13 base total is 6 participation + 7 team result = 13, with no reported goals/assists.

## Official Fantasy publication — 14 December

Owner authorized publishing the December 13 goals/assists, player Fantasy points and coach standings, without market-value changes. Facts are in `assets/teams/2026-12-13/results.json` and the versioned public feed `fantasy/official-data.js`. Mykyta is confirmed as Nikita. Partial reports: 16 goals, 20 assists; never fill missing reports with invented contributions. Captain multiplier remains 1.5×; AlexG receives 2 × 8 clean-sheet points. Multi-position players score by their most offensive eligible position. Historical tests stay separate from official season totals.

The preview storage-owner Worker must deploy before main. `FantasyLeague.publishOfficial()` scores only stored `fixture_captures`, never current squads. Before each results revision, the same storage transaction inserts an immutable, private copy of the complete previous `league_state` at `official_result_audits(fixture,revision)`, then updates only official coach history/result metadata and the revision. The original snapshots, transfers, calibration, account records, prices, balances and price history are untouched. This recovery copy stays inside the access-controlled DO, not Git or a public API. Runtime tests verify exact recovery-copy round trips, privacy, immutability and idempotence. No existing DO migration tags, namespaces, object names or tables are replaced.

Once results are approved, an absent kickoff snapshot is an explicit `missing-capture` condition: never synthesize one from a later draft. A coach not present in the kickoff capture gets no entry/points for that date. Partial valid lineups score only their filled eligible slots. Publication is repeat-safe; later corrections must change the feed revision and replace that date’s official history entry, preserving past test results and all other dates. Never reuse a revision with changed facts. These rules apply to saved capture identities, not coach names.

For rollback, an earlier code deployment does not undo scores. Preserve the private audit and captures. If reverting scores after later transfers, restore only the affected official-history/result fields from the audit; do not blindly replace the entire league state and discard subsequent squad changes. A full before-state recovery copy is available for a reviewed, revision-safe restoration. No generic public backup/admin endpoint exists.

Official market values are frozen pending the owner’s price-policy decision. Do not invoke historical `settleRound` for official fixtures, because that routine also changes prices. Main verification may still be blocked externally by Cloudflare error 1010; deployment versions, bindings and synthetic runtime/browser checks remain verifiable through the management API/local tests.

## Official market activation — 14 December

Owner approved applying the performance price policy to the reported December 13 results, including the still-partial scorer reports. `fantasy/market.mjs` applies `performance-v1`: expected points = 4 × real matches; change = 5% × (base official Fantasy points − expected) / expected, capped at ±5%, rounded to €0.01M within the cap. Base points use the most offensive eligible position and exclude captain multipliers. Goalkeepers stay free; absent players keep their price. Existing cash, squads, transfers, capture prices and historical-test records are preserved.

`officialMarkets[date]` stores the complete original price baseline, revision/fingerprint and changes. Repeated publication is a no-op. A corrected revision recomputes from that same baseline and replaces only the fixture’s official price-history entry, rather than compounding the percentage. A correction predating a later applied market fixture is blocked until its downstream baselines are explicitly reconciled. Do not edit the recorded baseline. Pricing is independent of coach capture availability; coach scoring still requires the immutable kickoff snapshot.

Private `official_result_audits` backups now distinguish scores/market stages in their revision keys, so a market-only publication followed by restored/available scoring captures retains separate recovery copies. Owner-first deployment remains required. These rules supersede the earlier market-freeze notes above. The first active feed revision is `2026-12-14-market-v1`.

HQ’s Total team value is owned-player current market value plus unspent cash. My Team and Market continue to show Budget left. Market gains/losses change the value of holdings without charging/refunding the cash balance. Other coaches’ private squads and balances remain redacted.

## Elo-aware market and current Legendary status — 14 December

The active market policy is now `performance-elo-v1`, feed revision `2026-12-14-market-elo-v1`. This supersedes the fixed four-point expectation above. Expected points per real match = clamp(4 + (pre-match Elo − 1000) / 200, 2, 8), multiplied by real matches played. December 13 uses the immutable published lineup Elo at revision 3360, copied to the public official feed, never current Duel ratings. The ±5% limit, €0.01M rounding, most-offensive scoring role, free goalkeepers and unchanged absent players/cash remain. Replacing the earlier market revision recalculates from its stored original baseline, not already adjusted prices. No Elo or match-result awards are replayed. Saved kickoff snapshots remain unchanged.

`legendary-policy.js` is shared by browser and ratings Worker. Legendary requires current Elo >=1350, except Shahrom, Giorgios and Inca, who are permanently Legendary. This supersedes earlier lifetime-honor behavior. Player cards and public-profile projections derive status from current Elo; stale saved Legendary flags cannot override it. The ratings constructor normalizes only current status flags and stores the original changed flags privately at `legendary-policy:2026-12-14:v1`; Elo, calibration counters, votes, dated awards and archived snapshots are preserved. Future Duels can both award and remove the status at the threshold. Historical figures retain their original dated appearance.

Deploy reconciled ratings first, then Fantasy storage owner, then main. No account-service deployment or binding/migration changes are needed. Cache release 23 includes the shared policy. Unit/runtime and phone/desktop synthetic checks cover threshold crossings, permanent exceptions, frozen expectations and original-price recalculation.

## Known issues and unfinished work

- The current homepage also has an anonymous matchday MVP poll. Read `grande-amore-v2/docs/MVP-VOTING.md`. Its new `MVP` binding is a separate `MvpPoll` class owned by the preview Worker, with additive migration tag `mvp-v1`. Preserve it along with the existing Fantasy/login storage. The new poll does not use or replace the old sign-in MVP votes.

- Official Fantasy results are now versioned in `fantasy/official-data.js` and scored from immutable kickoff captures by `fantasy/official.mjs` and the owning league Worker. See the official-publication section below. Historical `settle` remains deliberately disabled in the live competition; never enable historical replay as an official-scoring shortcut. Further match facts still need explicit owner approval and a source update; there is no public settlement/admin endpoint.
- Existing historical test points are retained but filtered from official season totals. Do not erase them or reinterpret them as official points.
- Match date strings in some Fantasy headings and filters are hardcoded for December 13. Update these together with `upcoming.js` for the next fixture. December 13 team assignments and results are published.
- Account and ratings source modules include embedded legacy assets. Their older editable build pipeline is not automatically reconciled with all current deployed changes; avoid blind rebuilds.
- Browser-local feedback/export, arcade preview data and old-origin storage are not cloud-synced. Authentication/shared saves require internet. Static offline caching is not offline mutation support.
- `config.js` and auth origin allowlists are hostname-specific. A custom domain needs a deliberate auth/origin/PWA migration.
- Price calibration and a €120M future-round budget were discussed; current value is €125M. Do not retroactively shrink existing teams without a new instruction.
- Some historical source fixtures and metadata describe the old preview. Current engine, live/main config and this handoff supersede those descriptions.

## Handoff verification

Run the pinned installation, pure tests, local runtime tests and production build in this branch. Check that Git's change list adds only this document and `grande-amore-v2/` paths relative to the legacy base. Do not commit generated `dist/`, `node_modules/`, `.wrangler/`, database exports, settings dumps, `.dev.vars`, local account-linking tools, or private account email lists. Report the resulting branch and full commit SHA in the completing chat; the commit cannot embed its own SHA.
