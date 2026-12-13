# 13 December 2026 — approved teams

15:00 Europe/Vienna. Four teams of seven, each with a GK and a 2–3–1 outfield formation. The approved figures appear in the club Matches page; Fantasy Matchday groups the same existing player identities by real team. These are display assignments, separate from coaches' saved Fantasy lineups.

| Role | Team 1 | Team 2 | Team 3 | Team 4 |
| --- | --- | --- | --- | --- |
| GK | Andre | AlexG | Elsio | Damien (covering) |
| CB | Alessandro, Chris | Giorgios, Darius | Nikita, Constantin | Baraa, Paolo |
| CM | Omar, Enil, Johny (covering) | Iacob, Teodor, Gleb | Alexandre, Luc (covering), Almog Dash | Loay, Hay, gabi |
| ST | Ronan | Vadim | Davide Polli | Ali |
| Proposed captain | Enil | Giorgios | Davide Polli | Loay |
| Average Elo | 1083.142857 | 1083 | 1083 | 1083 |

The confirmed attendance list contains three registered goalkeepers. Damien is only a provisional fourth keeper: confirm a volunteer or rotate this duty before approving the teams. Asterisks on the figures mark all covering roles. Registered secondary positions count as eligible positions, so they have no asterisk.

Required pairs are Teodor/Gleb, Constantin/Elsio and Ronan/Omar. Andre, AlexG and Elsio are separated. The old Alexandros/Othon constraint is not used; neither is in today's attendance. Constantin is the existing card referred to as “Constanti”; Almog Dash keeps his existing account-created player ID. Withdrawn players are not included.

Inputs: the handoff branch's `upcoming.js` attendance and shared public ratings revision **3360**, with current public card names, positions and photos from the existing account service. Only public participant information is retained in this draft; there are no account/session or Fantasy squad exports. The app domain is blocked by this environment's current network settings, so the existing backing account/ratings service was used for these read-only data requests.

The optimization first minimizes role mismatch (primary position cost 0, second listed position 1, third 2, unfamiliar midfield 10, other unfamiliar outfield 20, stand-in GK 50). Each team has at least two natural defenders and at most two natural forwards; the three registered GKs are fixed to separate teams. Among assignments with minimum position cost **74**, a second mixed-integer solve minimizes the maximum minus minimum team Elo total. Both stages reached proven optimality. Team totals differ by only **one Elo point**, or 0.142857 average Elo. Ratings alone do not measure experience or willingness to keep goal, so the provisional keeper still needs review.

Captain selection prefers the highest-rated Legendary player on each team, otherwise the team's highest-rated player. Thus Giorgios is proposed over the slightly higher-rated AlexG in Team 2; Enil and Davide Polli also have permanent Legendary status. Loay has the highest Elo in Team 4.

Figures are generated with the existing green pitch renderer and frozen inputs. Regenerate from `grande-amore-v2/`:

```sh
python3 scripts/render-team-figures.py assets/teams/2026-12-13/lineups.json assets/teams/2026-12-13
node --test checks/dec13-team-draft.test.mjs
```

No live attendance, Fantasy prices, squads, player ratings, points or kickoff captures were changed. The `upcoming.js` attendance and kickoff fields are unchanged. Display assignments live in `team-assignments.js`; the Fantasy backend does not import it. Publication needs only the main app Worker, not the storage owner.
