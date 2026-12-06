# Sunday 6 December 2026 — teams

15:00, Europe/Vienna. Pitch booked. Published as the current fixture in Matches.

17 participants: two teams of eight on the pitch, with one rotating player in Team 2. Alexandros and Othon stay together; AlexG and Andre are opposite goalkeepers. Othon is a new CM at 1000 Elo / three stars. Captains: Giorgios (Team 1) and Shahrom (Team 2).

| Role | Team 1 | Team 2 |
| --- | --- | --- |
| GK | AlexG | Andre |
| CB | Giorgios, Johny, Alexandros | Darius, Teodor, Baraa |
| CM | Loay, Othon | Omar, fabian |
| ST | Ali, Hay | Shahrom, Lucas |
| Rotating substitute | — | Jack, available before 16:00 |

Jack rotates with Team 2's defenders rather than sitting out the whole first hour. After he leaves, the remaining 16 continue eight versus eight. This assumes his “if before 16” condition means he can attend the 15:00 start and leaves by 16:00.

The live ratings snapshot was revision 2714. Othon starts at the approved 1000 Elo. Baseline on-pitch averages are 1118 and 1122 Elo. Exhaustive search over 720 valid primary-position allocations minimized the worst difference while Jack rotates through any of the three defenders, then the baseline difference. The maximum difference during this rotation is 6.375 average Elo. These figures do not model an extra player's fatigue advantage.

`lineups.json` holds the frozen starting lineups, separate rotating substitute, constraints and snapshot metadata. The renderer shows the eight base players per side and Jack's photo in a separate substitute area under Team 2, with his availability before 16:00.

Regenerate figures from the repository root:

```sh
python3 scripts/render-team-figures.py assets/teams/2026-12-06/lineups.json /workspace/output/teams-2026-12-06-preview
```

Publishing this fixture does not add results or alter season totals or existing Elo adjustments. The roster addition merges Othon at 1000 Elo without resetting existing scores.

## 6 December awards

All 17 participants, including Jack, receive one appearance and 3 season points, except Shahrom receives 6 points. Only Shahrom gains 20 Elo. A separate dated application marker prevents this award from running twice. Goals and assists are pending for 7 December; no score or champion has been inferred. See `results.json`.
