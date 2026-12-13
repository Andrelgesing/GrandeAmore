# Anonymous matchday MVP

The December 13 ballot is open immediately, with no opening or closing timer and no sign-in requirement. It uses the 28 approved identities in `team-assignments.js`, grouped by real team. The homepage banner follows the club hero and sits directly above the existing Duels section. Public profile photos are used when available; initials are the fallback.

## Storage and boundaries

- `server/mvp.mjs` defines a dedicated `MvpPoll` SQLite Durable Object owned by `grande-amore-v2-preview`, with binding `MVP`. Main references that same class externally.
- The additive migration `mvp-v1` creates only this new class. The existing `fantasy-v1` migration, Fantasy/login object keys, account service and ratings service are unchanged. No existing database schema is altered or copied.
- One object per poll: `mvp-2026-12-13`. Eligible identities/configuration are frozen when that object is first created. Votes use an SQLite primary key on a random browser voting ID, so retries and competing second choices retain the first vote.
- Browser voting IDs are stored per poll in localStorage (sessionStorage fallback). This limits repeat voting from that browser's saved storage, not one vote per person. Clearing storage or using another browser permits another vote. No account IDs, IP addresses or private Fantasy squads are stored in the poll.
- Old account-authenticated MVP polls and their routes remain separate and untouched. The new UI uses `/mvp-api/config` and `/mvp-api/poll` exclusively.
- GET config/results do not require authentication. POST is same-origin, bounded JSON, with server-side poll/player/ID validation. API responses are no-store and the service worker excludes all `/mvp-api/` requests. Public results contain aggregate totals; a browser can retrieve its own choice with its random ID.
- Voting does not award Elo, declare a final winner, change season totals, select Fantasy captains, modify squads, or rewrite kickoff snapshots.

## Maintenance

Keep poll IDs stable to preserve votes. Do not delete the storage owner or the MVP binding. To close voting manually, set `MVP_POLL.closed` in `server/mvp.mjs` to true, test, then deploy the storage owner first and main second. No deadline is inferred from match kickoff. A subsequent dated poll uses a new object; existing records remain stored. A mid-poll eligibility change requires an explicit reviewed migration, not merely editing the team list.

For UI-only changes, deploy main alone. For poll backend/config changes, compare current deployment versions with `deployment.json`, deploy the storage owner first, and then main. Preserve existing variables, migration tags and bindings. No account/ratings service deployment is needed.

Checks:

```sh
npm test
npm run test:runtime
# With the local static server running (no real authentication or production writes):
python3 checks/mvp-browser-check.py
```

The browser check mocks all poll/profile API calls and verifies photos, team tabs, cancel/confirm, retry deduplication, persistence after reload and the Duels placement. Local runtime tests exercise the real SQLite class, concurrency, validation and the unauthenticated route without touching production.
