// Approved club teams for display only; never used to mutate Fantasy squads or captures.
export const TEAM_ASSIGNMENTS = {
  "date": "2026-12-13",
  "formation": "2\u20133\u20131 + GK",
  "standInGoalkeeper": {
    "team": 4,
    "player": "Damien",
    "note": "Provisional keeper; no fourth registered GK in the attendance list. Confirm a volunteer or rotate this duty."
  },
  "teams": [
    {
      "team": 1,
      "name": "Team 1",
      "captain": "Enil",
      "players": [
        "Andre",
        "Alessandro",
        "Chris",
        "Omar",
        "Enil",
        "Johny",
        "Ronan"
      ],
      "figure": "assets/teams/2026-12-13/team-1.png",
      "alt": "Team 1, captain Enil: Andre, Alessandro, Chris, Omar, Enil, Johny, Ronan"
    },
    {
      "team": 2,
      "name": "Team 2",
      "captain": "Giorgios",
      "players": [
        "AlexG",
        "Giorgios",
        "Darius",
        "Iacob",
        "Teodor",
        "Gleb",
        "Vadim"
      ],
      "figure": "assets/teams/2026-12-13/team-2.png",
      "alt": "Team 2, captain Giorgios: AlexG, Giorgios, Darius, Iacob, Teodor, Gleb, Vadim"
    },
    {
      "team": 3,
      "name": "Team 3",
      "captain": "Davide Polli",
      "players": [
        "Elsio",
        "Nikita",
        "Constantin",
        "Alexandre",
        "Luc",
        "pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5",
        "Davide Polli"
      ],
      "figure": "assets/teams/2026-12-13/team-3.png",
      "alt": "Team 3, captain Davide Polli: Elsio, Nikita, Constantin, Alexandre, Luc, Almog Dash, Davide Polli"
    },
    {
      "team": 4,
      "name": "Team 4",
      "captain": "Loay",
      "players": [
        "Damien",
        "Baraa",
        "Paolo",
        "Loay",
        "Hay",
        "gabi",
        "Ali"
      ],
      "figure": "assets/teams/2026-12-13/team-4.png",
      "alt": "Team 4, captain Loay: Damien, Baraa, Paolo, Loay, Hay, gabi, Ali"
    }
  ]
};

export const teamsForFixture = fixture => fixture.date === TEAM_ASSIGNMENTS.date ? TEAM_ASSIGNMENTS.teams : [];
