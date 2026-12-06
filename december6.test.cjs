const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8');

test('December 6 fixture keeps all 17 players, linked pair, opposite keepers and balanced defensive rotation', () => {
  const fixture = JSON.parse(read('assets/teams/2026-12-06/lineups.json'));
  const [a, b] = fixture.teams;
  assert.equal(a.captain, 'Giorgios');
  assert.equal(b.captain, 'Shahrom');
  const names = team => team.members.map(p => p.name);
  const everyone = [...a.members, ...b.members, ...b.substitutes];
  assert.equal(fixture.status, 'published');
  assert.equal(fixture.date, '2026-12-06');
  assert.equal(everyone.length, 17);
  assert.equal(new Set(everyone.map(p => p.name)).size, 17);
  assert.deepEqual(everyone.map(p => p.name).sort(), ['AlexG','Omar','Shahrom','Giorgios','Jack','Johny','Lucas','Ali','Alexandros','Loay','Othon','fabian','Darius','Teodor','Hay','Baraa','Andre'].sort());
  assert(names(a).includes('Alexandros') && names(a).includes('Othon'));
  assert.equal(a.members.find(p => p.role === 'GK').name, 'AlexG');
  assert.equal(b.members.find(p => p.role === 'GK').name, 'Andre');
  for (const team of fixture.teams) {
    assert.equal(team.members.length, 8);
    assert.deepEqual(['GK','CB','CM','ST'].map(role => team.members.filter(p => p.role === role).length), [1,3,2,2]);
    for (const player of team.members) assert(player.position.split('/').includes(player.role));
    assert.equal(team.averageElo, team.members.reduce((sum,p) => sum+p.elo,0)/8);
  }
  assert.equal(Math.abs(a.averageElo-b.averageElo), 4);
  assert.equal(b.substitutes[0].name, 'Jack');
  assert.equal(fixture.rotation.availableBefore, '16:00');
  for (const name of fixture.rotation.with) {
    const defender = b.members.find(p => p.name === name);
    assert.equal(defender.role, 'CB');
    const rotatingAverage = b.averageElo + (b.substitutes[0].elo-defender.elo)/8;
    assert(Math.abs(a.averageElo-rotatingAverage) <= 6.375);
  }
});

test('Othon starts as CM with three stars and migrates once without resetting existing Elo or event records', async () => {
  const source = read('backend/worker.js');
  const { Rankings, duelEligible } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const context = vm.createContext({ RATINGS_API: '', localStorage: { getItem: () => null } });
  vm.runInContext(read('players.js').split('const grid =')[0], context);
  const player = vm.runInContext('players.find(p => p.name === "Othon")', context);
  assert.equal(player.position, 'CM');
  assert.equal(player.elo, 1000);
  assert.equal(player.rating, 3);
  assert.equal(player.photo, 'players/othon.jpg');
  assert(duelEligible('Othon'));
  const ratings = JSON.parse(vm.runInNewContext(source.split('// Keep membership')[0] + '\nJSON.stringify(seed)'));
  delete ratings.Othon;
  for (const rating of Object.values(ratings)) { rating.elo += 13; rating.calibrationDuels = 6; }
  const old = structuredClone(ratings);
  const event = { date: '2026-11-22', adjustments: { Hay: 20 }, revision: 100 };
  const data = new Map([['ratings', ratings], ['revision', 104], ['elo-calibration:v1', true],
    ['elo-archive-baseline', {}], ['tournament:2026-11-22:placement', event], ['vote:history', { points: 8 }]]);
  const storage = { get: async k => structuredClone(data.get(k)), put: async (k,v) => data.set(k,structuredClone(v)), transaction: fn => fn(storage) };
  async function start() { let ready; new Rankings({ storage, blockConcurrencyWhile(fn) { ready=fn(); } }, {}); await ready; }
  await start();
  assert.deepEqual(data.get('ratings').Othon, { elo: 1000, legendary: false, calibrationDuels: 0 });
  for (const [name, rating] of Object.entries(old)) assert.deepEqual(data.get('ratings')[name], rating);
  assert.equal(data.get('revision'), 104);
  assert.deepEqual(data.get('tournament:2026-11-22:placement'), event);
  assert.deepEqual(data.get('vote:history'), { points: 8 });
  data.get('ratings').Othon.elo += 16;
  data.get('ratings').Othon.calibrationDuels = 1;
  const saved = structuredClone(data);
  await start();
  assert.deepEqual(data, saved);
});
