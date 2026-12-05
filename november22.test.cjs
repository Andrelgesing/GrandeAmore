const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8');
const workerSource = read('backend/worker.js');
const key = 'tournament:2026-11-22:placement';
const winners = ['Shahrom', 'Hay', 'gabi', 'Frederik', 'Giorgios', 'Paolo (pac)', 'Alexander', 'Iacob'];
const losers = ['Steve Alex', 'Luc', 'Yahya', 'Raul', 'Baraa', 'fabian', 'Ikhsan', 'Christoph'];
const adjustments = Object.fromEntries([...winners.map(name => [name, 20]), ...losers.map(name => [name, -20])]);

test('published November 22 audit survives startup and later duel progress without another Elo application', async () => {
  const { Rankings } = await import('data:text/javascript;base64,' + Buffer.from(workerSource).toString('base64'));
  const before = JSON.parse(vm.runInNewContext(workerSource.split('// Keep membership')[0] + '\nJSON.stringify(seed)'));
  for (const rating of Object.values(before)) rating.calibrationDuels = 7;
  const after = structuredClone(before);
  for (const [name, delta] of Object.entries(adjustments)) after[name].elo += delta;
  const audit = { date: '2026-11-22', rule: 'approved-match-adjustment', adjustments,
    beforeRatings: before, afterRatings: structuredClone(after), beforeRevision: 100, revision: 101, at: 1 };
  const data = new Map([['ratings', after], ['revision', 101], [key, audit],
    ['elo-calibration:v1', true], ['elo-archive-baseline', {}], ['vote:historical', { points: 8 }]]);
  const storage = { get: async name => structuredClone(data.get(name)),
    put: async (name, value) => data.set(name, structuredClone(value)), transaction: fn => fn(storage) };
  async function start() {
    let ready;
    const service = new Rankings({ storage, blockConcurrencyWhile(fn) { ready = fn(); } }, {});
    await ready;
    return service;
  }
  const saved = structuredClone(data);
  const service = await start();
  await start();
  assert.deepEqual(data, saved);
  const result = await (await service.fetch(new Request('https://test/ratings'))).json();
  assert.deepEqual(result.tournamentAdjustments, adjustments);
  assert.deepEqual(await (await service.fetch(new Request('https://test/tournament-placement?date=2026-11-22'))).json(), audit);
  // Represent a duel already stored after publication; verification sends no vote.
  data.get('ratings').Hay.elo += 8;
  data.get('ratings').Loay.elo -= 8;
  data.set('revision', 102);
  const later = structuredClone(data);
  await start();
  assert.deepEqual(data, later);
});

test('November 22 adds one appearance per participant and three points only to the winning team', () => {
  const context = vm.createContext({ RATINGS_API: '', localStorage: { getItem: () => null } });
  vm.runInContext(read('players.js').split('const grid =')[0], context);
  const matches = read('matches.js');
  vm.runInContext(matches.split('function positionCost')[0], context);
  vm.runInContext(matches.slice(matches.indexOf('const november22Standings'), matches.indexOf('function renderMatches')), context);
  vm.runInContext(read('goals.js').split('function combinedContributions')[0], context);
  vm.runInContext(read('season.js').split('function renderSeason')[0], context);
  const get = expression => JSON.parse(vm.runInContext('JSON.stringify(' + expression + ')', context));
  const fixture = get('seasonFixtures.filter(f => f.date === "2026-11-22")');
  assert.equal(fixture.length, 1);
  assert.equal(fixture[0].matchesPlayed, 1);
  const serviceName = name => vm.runInContext(`servicePlayerName(${JSON.stringify(name)})`, context);
  assert.deepEqual(fixture[0].teams.map(team => team.map(serviceName)), [winners, losers]);
  assert.deepEqual(fixture[0].standings, [{ team: 1, points: 3, champions: true }, { team: 2, points: 0 }]);
  const prior = new Map(get('buildSeasonStandings(seasonFixtures.filter(f => f.date !== "2026-11-22"), players)').map(row => [row.player.name, row]));
  const next = get('buildSeasonStandings(seasonFixtures, players)');
  let participants = 0;
  for (const row of next) {
    const old = prior.get(row.player.name) || { points: 0, mp: 0, goals: 0, assists: 0 };
    const name = serviceName(row.player.name);
    const plays = Object.hasOwn(adjustments, name);
    if (plays) participants++;
    assert.equal(row.points, old.points + (winners.includes(name) ? 3 : 0), name);
    assert.equal(row.mp, old.mp + Number(plays), name);
    assert.equal(row.goals, old.goals, name);
    assert.equal(row.assists, old.assists, name);
  }
  assert.equal(participants, 16);
});
