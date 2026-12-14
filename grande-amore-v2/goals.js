// Goals scored in the 11 October 2026 tournament. Names match the player roster.
const tournamentGoals = [
 ['Enil', 6], ['Daniel', 3],
 ['Andreeas', 2], ['Loay', 2], ['Mohamed', 2], ['Iacob', 2],
 ['gabi', 2], ['Nikita', 2], ['Ali', 2], ['Takunda', 2],
 ['Jack', 1], ['davideb', 1], ['fabian', 1]
];
const tournamentAssists = [
 ['Enil', 2], ['Nikita', 2], ['gabi', 2], ['Ali', 1], ['Daniel', 1],
 ['fabian', 3], ['Andreeas', 4], ['Loay', 5]
];
// Contributions from 18 October 2026.
const currentTournamentGoals = [
    ['Shahrom', 1], ['Nikita', 1], ['davideb', 1], ['Ali', 1],
    ['fabian', 1], ['Jack', 1], ['Chris', 1],
    ['Iacob', 3], ['Raul', 3], ['Andreeas', 3], ['David', 3],
    ['Ronaldo', 4], ['Loay', 4], ['gabi', 4], ['Mostafa', 2], ['Yahya', 5]
  ];
const currentTournamentAssists = [
    ['Mostafa', 1], ['Iacob', 1], ['davideb', 1], ['Chris', 1],
    ['Raul', 1], ['Andreeas', 1],
    ['Ronaldo', 2], ['Levi', 2], ['gabi', 2], ['Jack', 2], ['Shahrom', 2],
    ['Loay', 3], ['Nikita', 3], ['Yahya', 3]
  ];
// Confirmed contributions from 25 October 2026.
const october25Goals = [
 ['Levi', 2], ['Samu', 2], ['Omar', 2], ['Baraa', 2],
 ['Alexandre', 1], ['gabi', 1], ['Ali', 1],
 ['Enil', 5], ['Loay', 5], ['Ronaldo', 4]
];
const october25Assists = [
 ['Carlo', 1], ['davideb', 1], ['Alexandre', 1],
 ['Samu', 2], ['Loay', 2], ['Levi', 3], ['gabi', 3], ['Enil', 4]
];
// Supplied scorers for 1 November: 12 of 17 goals attributed so far.
const november1Goals = [['Baraa', 1], ['Luka', 1], ['Andreeas', 3], ['fabian', 3], ['Nikita', 4]];
const november1Assists = [['Andreeas', 1], ['Takunda', 1], ['Baraa', 3], ['Nikita', 3]];
// Confirmed poll contributions from 8 November 2026.
const november8Goals = [
 ['Samu', 6], ['Loay', 6], ['Chris', 3], ['Giorgios', 3], ['gabi', 3],
 ['Daniel', 2], ['Shahrom', 2], ['Alexandre', 2], ['Nikita', 2],
 ['Dejan', 1], ['Takunda', 1], ['Ali', 1]
];
const november8Assists = [
 ['Samu', 5], ['Baraa', 3], ['Giorgios', 3], ['Loay', 3], ['gabi', 3],
 ['Chris', 2], ['Shahrom', 2], ['Takunda', 1], ['Ali K', 1], ['Alexandre', 1], ['Nikita', 1]
];
// Confirmed contributions from 15 November 2026.
const november15Goals = [["fabian", 4], ["Philipp", 4], ["Loay", 3], ["Shahrom", 3], ["Iacob", 2], ["Samu", 2], ["Daniel", 2], ["Davide Polli", 2], ["Baraa", 1]];
const november15Assists = [["Davide Polli", 5], ["Mostafa", 4], ["Iacob", 3], ["Loay", 2], ["Takunda", 2], ["Giorgios", 2], ["Andreeas", 1], ["Shahrom", 1], ["Philipp", 1], ["Baraa", 1], ["Jack", 1]];
// Reported contributions from the 6 December polls.
const december6Goals = [['Shahrom', 4], ['Loay', 2], ['Baraa', 2], ['fabian', 2], ['Jack', 1], ['Ali', 1]];
const december6Assists = [['Loay', 3], ['fabian', 3], ['Shahrom', 1]];
const december13Goals = [["Davide Polli", 3], ["Nikita", 2], ["Loay", 2], ["gabi", 2], ["Baraa", 2], ["Iacob", 2], ["Gleb", 1], ["pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5", 1], ["Giorgios", 1]];
const december13Assists = [["Alexandre", 3], ["Loay", 3], ["Iacob", 3], ["Davide Polli", 2], ["Nikita", 2], ["gabi", 2], ["Giorgios", 2], ["Gleb", 1], ["Enil", 1], ["Baraa", 1]];
function combinedContributions(...fixtures) {
 const totals = new Map();
 for (const entries of fixtures) for (const [name, count] of entries) totals.set(name, (totals.get(name) || 0) + count);
 return [...totals];
}
const contributionLimits = { goals: 10, assists: 10 };
function renderContributions(selector, contributions, unit, limit = 10) {
 const list = document.querySelector(selector);
 list.replaceChildren();
 for (const [name, count] of [...contributions].sort((a, b) => b[1] - a[1]).slice(0, limit)) {
  const player = players.find(player => player.name === name) || {name, position: name === 'pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5' ? 'CB/CM/ST' : '', rating: 2.5, photo: name === 'pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5' ? 'assets/teams/2026-12-13/almog-dash-profile.jpg' : null};
  const display = globalThis.localCardProfile?.(player) || player;
  const row = document.createElement('div');
  row.className = `goal-row player-card ${cardStyle(player)}`;
  const portrait = document.createElement('span'); portrait.className = 'goal-photo';
  if (display.photo) {
   const image = document.createElement('img'); image.src = display.photo; image.alt = ''; image.loading = 'lazy'; if (player.name === 'fabian') portrait.setAttribute('data-current-mvp', '');
    portrait.append(image);
  } else portrait.textContent = name.slice(0, 1).toUpperCase();
  const label = document.createElement('span'); label.className = 'goal-name'; label.textContent = display.name === 'pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5' ? 'Almog Dash' : display.name;
  const score = document.createElement('span'); score.className = 'goal-count'; score.textContent = `${count} ${unit}${count === 1 ? '' : 's'}`;
  row.append(portrait, label, score); list.append(row);
 }
}
function renderGoals() {
 renderContributions('#goals-list', combinedContributions(tournamentGoals, currentTournamentGoals, october25Goals, november1Goals, november8Goals, november15Goals, december6Goals, december13Goals), 'goal', contributionLimits.goals);
 renderContributions('#assists-list', combinedContributions(tournamentAssists, currentTournamentAssists, october25Assists, november1Assists, november8Assists, november15Assists, december6Assists, december13Assists), 'assist', contributionLimits.assists);
}
for (const key of ['goals', 'assists']) {
 const toggle = document.querySelector(`#${key}-toggle`);
 toggle.addEventListener('click', () => {
  contributionLimits[key] = contributionLimits[key] === 10 ? 20 : 10;
  toggle.textContent = contributionLimits[key] === 10 ? 'Show top 20' : 'Show top 10';
  toggle.setAttribute('aria-expanded', String(contributionLimits[key] === 20));
  renderGoals();
 });
}
renderGoals();
document.addEventListener('ratings-updated', renderGoals);

addEventListener("club-profiles-updated", renderGoals);
