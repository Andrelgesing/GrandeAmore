# Sunday 6 December 2026 — team draft

15:00, Europe/Vienna. Pitch booked. Draft only; not published as the current fixture.

17 participants: two teams of eight on the pitch, with one rotating player in Team 2. Alexandros and Othon stay together; AlexG and Andre are opposite goalkeepers. Othon is a new CM at 1000 Elo / three stars. Captains: Giorgios (Team 1) and Shahrom (Team 2).

| Role | Team 1 | Team 2 |
| --- | --- | --- |
| GK | AlexG | Andre |
| CB | Giorgios, Johny, Alexandros | Darius, Teodor, Baraa |
| CM | Loay, Othon | Omar, fabian |
| ST | Ali, Hay | Shahrom, Lucas |
| Rotating substitute | — | Jack, available before 16:00 |

Jack rotates with Team 2's defenders rather than sitting out the whole first hour. After he leaves, the remaining 16 continue eight versus eight. This assumes his “if before 16” condition means he can attend the 15:00 start and leaves by 16:00.

The live ratings snapshot was revision 2714. Othon's provisional 1000 Elo is added only to the draft calculation. Baseline on-pitch averages are 1118 and 1122 Elo. Exhaustive search over 720 valid primary-position allocations minimized the worst difference while Jack rotates through any of the three defenders, then the baseline difference. The maximum difference during this rotation is 6.375 average Elo. These figures do not model an extra player's fatigue advantage.

`lineups.json` holds the frozen starting lineups, separate rotating substitute, constraints and snapshot metadata. The renderer shows the eight base players per side and Jack's photo in a separate substitute area under Team 2, with his availability before 16:00.

Regenerate figures from the repository root:

```sh
python3 scripts/render-team-figures.py assets/teams/2026-12-06/lineups.json /workspace/output/teams-2026-12-06-preview
```

No results, season totals, existing ratings or tournament adjustments are changed by preparing this draft. Adding Othon to the live ratings store still requires deploying the roster addition; no Cloudflare deployment was performed for this preview.
