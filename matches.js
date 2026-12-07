// Approved Sunday lineups stay fixed; displayed stars and Elo follow live ratings.
const sundayMatch = {
  "date": "2026-10-11",
  "unavailable": [
    "Shahrom",
    "Damien",
    "@~❄️"
  ],
  "rankingRevision": 349,
  "teams": [
    [
      "Hay",
      "Omar",
      "Daniel",
      "Paolo",
      "Jack",
      "Takunda",
      "AlexG"
    ],
    [
      "Samu",
      "Iacob",
      "Levi",
      "Nikita",
      "Dejan",
      "davideb",
      "Andre"
    ],
    [
      "Ali",
      "Loay",
      "Andreeas",
      "Danilo",
      "Darius",
      "Enil",
      "Milan"
    ],
    [
      "Lucas",
      "gabi",
      "fabian",
      "Mohamed",
      "Baraa",
      "Valentin",
      "Fabien"
    ]
  ]
};
// Completed tournaments remain the source for season points and historical lineups.
const october18Match = {
  "date": "2026-10-18",
  "rankingRevision": 1302,
  "teams": [
    [
      "Vasilis",
      "fabian",
      "Iacob",
      "Giorgios",
      "Alexandre",
      "Mostafa",
      "Andreeas"
    ],
    [
      "Ronaldo",
      "Manuel",
      "Levi",
      "Jack",
      "Nikita",
      "Yahya",
      "gabi"
    ],
    [
      "Shahrom",
      "Raul",
      "Momo",
      "Ali",
      "Paolo",
      "davideb",
      "Lucas"
    ],
    [
      "Hay",
      "Loay",
      "David",
      "Martin",
      "Marco",
      "Johny",
      "Chris"
    ]
  ],
  "captains": [
    "Giorgios",
    "Jack",
    "Shahrom",
    "Loay"
  ]
};
// Final points for 18 October; equal points share the same placing.
const october18Standings = [
  { team: 4, points: 7, champions: true },
  { team: 2, points: 4 },
  { team: 1, points: 3 },
  { team: 3, points: 3 }
];
const october25Match = {
  "date": "2026-10-25",
  "rankingRevision": 1608,
  "teams": [
    [
      "Ahmad",
      "Inca",
      "Levi",
      "Samu",
      "Baraa",
      "Ali",
      "3rd GK"
    ],
    [
      "Hay",
      "Carlo",
      "Omar Johny",
      "Steve Alex",
      "Johny",
      "Leo",
      "Andre"
    ],
    [
      "Ronaldo",
      "davideb",
      "Enil",
      "Paolo",
      "Darius",
      "Mauro",
      "AlexG"
    ],
    [
      "Obaida",
      "Omar",
      "gabi",
      "Alexandre",
      "Takunda",
      "Danilo",
      "Loay"
    ]
  ],
  "captains": [
    "Inca",
    "Andre",
    "AlexG",
    "Loay"
  ]
};
// Final results for 25 October 2026; team numbers and players stay fixed.
const october25Standings = [
  { team: 1, points: 7, champions: true },
  { team: 4, points: 6 },
  { team: 3, points: 4 },
  { team: 2, points: 0 }
];
const currentMatch = {
  "date": "2026-11-01",
  "rankingRevision": 1678,
  "roles": [
    "ST",
    "ST",
    "CM",
    "CM",
    "CB",
    "CB",
    "CB",
    "GK"
  ],
  "showRatings": false,
  "teams": [
    [
      "Ali",
      "Teodor",
      "fabian",
      "Omar B",
      "Baraa",
      "Paolo",
      "Ahmed",
      "Wesam"
    ],
    [
      "Steve Alex",
      "Hay",
      "davideb",
      "Andreeas",
      "Takunda",
      "Nikita",
      "Johny",
      "Luka"
    ]
  ],
  "captains": []
};
// Final result, 1 November: Team 2 won 11–6.
const currentMatchStandings = [
  { team: 1, points: 0, goalsFor: 6 },
  { team: 2, points: 3, goalsFor: 11, champions: true }
];
const matchRoles = ['ST', 'CM', 'CM', 'CB', 'CB', 'CB', 'GK'];
const november8Match = {
  date: '2026-11-08',
  roles: matchRoles,
  showRatings: false,
  bench: 'Iacob',
  teams: [
    ['Vadim', 'Ali K', 'Ahmed', 'Teodor', 'Nikita', 'Cedo', 'Obaida'],
    ['Samu', 'gabi', 'Daniel', 'Dejan', 'Alexandros', 'Takunda', 'Baraa'],
    ['Saad', 'Laurenz', 'Alexandre', 'Giorgios', 'Jack', 'Ali', 'Levi'],
    ['Hay', 'Loay', 'Omar', 'Martin', 'Chris', 'Johny', 'Shahrom']
  ]
};
// Final 8 November results. Preserve team numbers and the Alexandros / Teodor switch.
const november8Standings = [
  { team: 2, points: 9, champions: true },
  { team: 4, points: 6 },
  { team: 3, points: 3 },
  { team: 1, points: 0 }
];

// Results affect display order only; the approved team numbers and lineups stay fixed.
const november15Match = {"date": "2026-11-15", "teams": [["Shahrom", "Loay", "Iacob", "Darius", "Giorgios", "Teodor", "Hay"], ["Philipp", "Daniel", "Steve Alex", "Takunda", "Ado", "Danilo", "Lucas"], ["Vadim", "fabian", "Andreeas", "Davide Polli", "Nikita", "Baraa", "Laurenz"], ["Obaida", "Alexandros", "Momo", "Alex (Samuel)", "Mostafa", "Jack", "Samu"]]};
const november15Standings = [{"team": 3, "points": 7, "champions": true}, {"team": 1, "points": 4}, {"team": 2, "points": 4}, {"team": 4, "points": 1}];

const matchStandings = [
  { team: 3, points: 7, champions: true },
  { team: 4, points: 4 },
  { team: 1, points: 3 },
  { team: 2, points: 3 }
];

function positionCost(player, role) {
  const positions = player.position.split('/');
  if (positions[0] === role) return 0;
  if (positions[1] === role) return 1;
  // Keep every specialist goalkeeper in goal, on a separate team.
  if (positions.includes('GK')) return Infinity;
  if (positions.includes('CM')) return role === 'GK' ? (positions.includes('ST') ? 4 : 3) : 2;
  return role === 'GK' ? 6 : 4;
}

function recommendTeams(available) {
  if (available.length !== 28) throw new Error('Sunday requires 28 available players.');
  const slots = Array.from({ length: 4 }, (_, team) => matchRoles.map(role => ({ team, role }))).flat();
  const priority = { GK: 0, ST: 1, CB: 2, CM: 3 };
  const fillingOrder = slots.map((slot, index) => index).sort((a, b) => priority[slots[a].role] - priority[slots[b].role] || (a % 7) - (b % 7) || a - b);
  const compositionFits = assignment => [0, 1, 2, 3].every(team => {
    const members = assignment.slice(team * 7, team * 7 + 7);
    return members.filter(player => player.position.split('/').includes('CB')).length >= 2
      && members.filter(player => player.position.split('/')[0] === 'ST').length <= 1;
  });
  const strength = assignment => {
    const totals = [0, 0, 0, 0];
    assignment.forEach((player, index) => { totals[slots[index].team] += player.elo; });
    const mean = totals.reduce((sum, total) => sum + total, 0) / 4;
    return totals.reduce((sum, total) => sum + (total - mean) ** 2, 0);
  };
  let best;
  for (let attempt = 1; attempt <= 16; attempt++) {
    let seed = attempt * 11026;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const pool = [...available].sort((a, b) => a.rosterOrder - b.rosterOrder);
    const assignment = Array(28);
    for (const index of fillingOrder) {
      const candidates = pool.map(player => ({ player, cost: positionCost(player, slots[index].role), tie: random() }))
        .sort((a, b) => a.cost - b.cost || a.tie - b.tie);
      assignment[index] = candidates[0].player;
      pool.splice(pool.indexOf(assignment[index]), 1);
    }
    let cost = assignment.reduce((sum, player, index) => sum + positionCost(player, slots[index].role), 0);
    let balance = strength(assignment);
    // Improve position fit first, then minimize the spread of team Elo totals.
    for (let pass = 0; pass < 40; pass++) {
      let move = null;
      let nextCost = cost, nextBalance = balance;
      for (let a = 0; a < 28; a++) for (let b = a + 1; b < 28; b++) {
        const swappedCost = cost - positionCost(assignment[a], slots[a].role) - positionCost(assignment[b], slots[b].role)
          + positionCost(assignment[a], slots[b].role) + positionCost(assignment[b], slots[a].role);
        if (!Number.isFinite(swappedCost) || swappedCost > nextCost) continue;
        [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
        const swappedBalance = compositionFits(assignment) ? strength(assignment) : Infinity;
        [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
        if (!Number.isFinite(swappedBalance)) continue;
        if (swappedCost < nextCost || (swappedCost === nextCost && swappedBalance < nextBalance - 0.001)) {
          move = [a, b]; nextCost = swappedCost; nextBalance = swappedBalance;
        }
      }
      if (!move) break;
      const [a, b] = move;
      [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
      cost = nextCost; balance = nextBalance;
    }
    if (!best || cost < best.cost || (cost === best.cost && balance < best.balance)) best = { assignment, cost, balance };
  }
  return Array.from({ length: 4 }, (_, team) => slots.flatMap((slot, index) => slot.team === team ? [{ player: best.assignment[index], role: slot.role }] : []));
}

function matchPlayer({ player, role }, match, captains) {
  const item = document.createElement('div');
  item.className = 'pitch-player';
  const portrait = document.createElement('button');
  portrait.type = 'button';
  portrait.setAttribute('aria-haspopup', 'dialog');
  portrait.setAttribute('aria-label', `View ${player.name} player card`);
  portrait.addEventListener('click', () => openPlayerCard(player));
  portrait.className = `match-portrait ${cardStyle(player)}`;
  if (player.photo) {
    const image = document.createElement('img');
    image.src = player.photo; image.alt = player.name; image.loading = 'lazy';
    if (player.name === match.mvp) portrait.setAttribute('data-current-mvp', '');
    portrait.append(image);
  } else {
    portrait.textContent = Array.from(player.name.replace(/^@/, ''))[0].toUpperCase();
    portrait.title = 'Photo coming soon';
  }
  const name = document.createElement('span');
  name.className = 'match-player-name'; name.textContent = player.name;
  const position = document.createElement('span');
  position.className = 'match-position';
  const covering = !player.position.split('/').includes(role);
  position.textContent = !role ? 'Substitute' : covering ? `${role} · covering (${player.position})` : role;
  const photo = document.createElement('div'); photo.className = 'match-photo';
  photo.append(portrait);
  if (captains.includes(player.name)) {
    const captain = document.createElement('span'); captain.className = 'match-captain';
    captain.textContent = 'C'; captain.setAttribute('aria-label', 'Captain'); photo.append(captain);
  }
  item.append(photo, name);
  if (match.showRatings !== false) item.append(stars(player.rating));
  item.append(position);
  return item;
}

const matchFingerprints = new Map();
function renderMatch(match, standings, gridId) {
  if (!document.querySelector("#" + gridId)) return;
  const byName = new Map(players.map(player => [player.name, player]));
  const teams = match.teams.map(names => names.map((name, index) => {
    const player = byName.get(name);
    if (!player) throw new Error(`Missing tournament player: ${name}`);
    return { player, role: match.roles[index] };
  }));
  const available = teams.flat().map(entry => entry.player);
  const substitute = byName.get(match.bench);
  if (substitute) available.push(substitute);
  const fingerprint = JSON.stringify(available.map(player => [player.name, player.elo, player.rating, player.photo, player.status]));
  if (fingerprint === matchFingerprints.get(gridId)) return;
  const grid = document.querySelector('#' + gridId);
  matchFingerprints.set(gridId, fingerprint);
  grid.replaceChildren();
  if (substitute) {
    document.querySelector('#' + (match.benchId || 'november-8-bench')).replaceChildren(matchPlayer({ player: substitute }, match, []));
  }
  standings.forEach(standing => {
    const index = standing.team - 1;
    const team = teams[index];
    const captain = match.captains ? null : team.map(entry => entry.player).sort((a, b) =>
      Number(b.status === 'Legendary') - Number(a.status === 'Legendary') || b.elo - a.elo
    )[0];
    const captains = match.captains ?? [captain.name];
    const averageStars = team.reduce((sum, entry) => sum + entry.player.rating, 0) / team.length;
    const averageElo = team.reduce((sum, entry) => sum + entry.player.elo, 0) / team.length;
    const card = document.createElement('article');
    card.className = `match-team match-team-${index + 1}`;
    if (standing.champions) {
      card.className += ' match-team-champions';
      const banner = document.createElement('div'); banner.className = 'match-champions';
      banner.textContent = 'Champions'; card.append(banner);
    }
    const heading = document.createElement('div'); heading.className = 'match-team-heading';
    const name = document.createElement('h2'); name.id = `${gridId}-team-${index + 1}`; name.textContent = `Team ${index + 1}`;
    const average = document.createElement('div'); average.className = 'match-average';
    const value = document.createElement('strong'); value.textContent = `${averageStars.toFixed(2)} / 5`;
    const label = document.createElement('span'); label.textContent = `Average stars · ${averageElo.toFixed(1)} Elo`;
    average.append(stars(Math.round(averageStars * 2) / 2), value, label);
    heading.append(name);
    if (standing.points !== null) {
      const points = document.createElement('strong'); points.className = 'match-points';
      points.textContent = `${standing.points} pts`; heading.append(points);
    }
    if (match.showRatings !== false) heading.append(average);
    const pitch = document.createElement('div'); pitch.className = 'match-pitch';
    pitch.setAttribute('aria-labelledby', name.id);
    const center = document.createElement('div'); center.className = 'pitch-center'; center.setAttribute('aria-hidden', 'true');
    pitch.append(center);
    for (const role of ['ST', 'CM', 'CB', 'GK']) {
      const row = document.createElement('div'); row.className = `pitch-row pitch-row-${role.toLowerCase()}`;
      team.filter(entry => entry.role === role).forEach(entry => row.append(matchPlayer(entry, match, captains)));
      pitch.append(row);
    }
    card.append(heading, pitch); grid.append(card);
  });
}
const november22Standings = [{team: 1, points: 3, champions: true}, {team: 2, points: 0}];
const november22Match = {
  date: '2026-11-22',
  roles: ['ST', 'ST', 'CM', 'CM', 'CB', 'CB', 'CB', 'GK'],
  teams: [
    ['Shahrom', 'Hay', 'gabi', 'Frederik', 'Giorgios', 'Paolo', 'Alexandre', 'Iacob'],
    ['Steve Alex', 'Luc', 'Yahya', 'Raul', 'Baraa', 'fabian', 'Ikhsan', 'Christoph']
  ],
  captains: ['Giorgios', 'Raul'],
  mvp: 'fabian'
};

const december6Match = {
  date: '2026-12-06',
  roles: ['ST', 'ST', 'CM', 'CM', 'CB', 'CB', 'CB', 'GK'],
  teams: [
    ['Ali', 'Hay', 'Loay', 'Othon', 'Giorgios', 'Johny', 'Alexandros', 'AlexG'],
    ['Shahrom', 'Lucas', 'Omar', 'fabian', 'Darius', 'Teodor', 'Baraa', 'Andre']
  ],
  captains: ['Giorgios', 'Shahrom'],
  bench: 'Jack',
  benchId: 'december-6-bench'
};

function renderMatches() {
  renderMatch(december6Match, [{ team: 1, points: null }, { team: 2, points: null }], 'december-6-teams');
  renderMatch(november22Match, november22Standings, 'november-22-teams');
  renderMatch(november8Match, november8Standings, 'november-8-teams');
  renderMatch(currentMatch, [...currentMatchStandings].reverse(), 'match-teams');
}
document.addEventListener('ratings-updated', renderMatches);
renderMatches();
