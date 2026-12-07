const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8');
const results = JSON.parse(read('assets/teams/2026-12-06/results.json'));

test('December 6 season awards cover 17 participants, give Shahrom six points and include confirmed contributions and two appearances', () => {
  const context = vm.createContext({ RATINGS_API: '', localStorage: { getItem: () => null } });
  vm.runInContext(read('players.js').split('const grid =')[0], context);
  const matches = read('matches.js');
  vm.runInContext(matches.split('function positionCost')[0], context);
  vm.runInContext(matches.slice(matches.indexOf('const november22Standings'), matches.indexOf('function renderMatches')), context);
  vm.runInContext(read('goals.js').split('function combinedContributions')[0], context);
  vm.runInContext(read('season.js').split('function renderSeason')[0], context);
  const get = expression => JSON.parse(vm.runInContext('JSON.stringify(' + expression + ')', context));
  const fixture = get('seasonFixtures.filter(f => f.date === "2026-12-06")');
  assert.equal(fixture.length, 1);
  assert.equal(fixture[0].matchesPlayed, 2);
  assert.deepEqual(Object.fromEntries(fixture[0].goals), results.goals);
  assert.deepEqual(Object.fromEntries(fixture[0].assists), results.assists);


  const before = new Map(get('buildSeasonStandings(seasonFixtures.filter(f => f.date !== "2026-12-06"), players)').map(p => [p.player.name, p]));
  const after = get('buildSeasonStandings(seasonFixtures, players)');
  let totalPoints = 0, appearances = 0;
  for (const row of after) {
    const old = before.get(row.player.name) || { points: 0, mp: 0, goals: 0, assists: 0 };
    const points = results.playerPoints[row.player.name] || 0;
    assert.equal(row.points-old.points, points, row.player.name);
    assert.equal(row.mp-old.mp, 2 * Number(results.participants.includes(row.player.name)), row.player.name);
    assert.equal(row.goals-old.goals, results.goals[row.player.name] || 0);
    assert.equal(row.assists-old.assists, results.assists[row.player.name] || 0);
    totalPoints += row.points-old.points;
    appearances += row.mp-old.mp;
  }
  assert.equal(results.participants.length, 17);
  assert.equal(totalPoints, 54);
  assert.equal(appearances, 34);
  assert.equal(results.playerPoints.Shahrom, 6);
  assert.equal(results.playerPoints.Jack, 3);
});

test('December 6 Elo award is gated, audited, applied once, and preserves every other player and later progress', async () => {
  const source = read('backend/worker.js');
  const { Rankings } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const ratings = JSON.parse(vm.runInNewContext(source.split('// Keep membership')[0] + '\nJSON.stringify(seed)'));
  for (const rating of Object.values(ratings)) { rating.elo += 31; rating.calibrationDuels = 4; }
  const before = structuredClone(ratings);
  const oldAudit = { date: '2026-11-22', adjustments: { Hay: 20 }, revision: 90 };
  const data = new Map([['ratings', ratings], ['revision', 100], ['elo-calibration:v1', true],
    ['elo-archive-baseline', {}], ['tournament:2026-11-22:placement', oldAudit], ['vote:history', { points: 8 }]]);
  const storage = { get: async k => structuredClone(data.get(k)), put: async (k,v) => data.set(k,structuredClone(v)),
    async transaction(fn) { const saved = structuredClone(data); try { return await fn(storage); } catch (e) { data.clear(); for (const entry of saved) data.set(...entry); throw e; } } };
  async function start(enabled) {
    let ready;
    const service = new Rankings({ storage, blockConcurrencyWhile(fn) { ready=fn(); } }, { APPLY_MATCH_20261206: String(enabled) });
    await ready;
    return service;
  }
  const original = structuredClone(data);
  await start(false);
  assert.deepEqual(data, original);
  const service = await start(true);
  for (const [name, old] of Object.entries(before)) {
    assert.deepEqual(data.get('ratings')[name], { ...old, elo: old.elo+(name === 'Shahrom' ? 20 : 0) });
  }
  assert.equal(data.get('revision'), 101);
  const key = 'tournament:2026-12-06:placement', audit = structuredClone(data.get(key));
  assert.deepEqual(audit.beforeRatings, before);
  assert.deepEqual(audit.afterRatings, data.get('ratings'));
  assert.deepEqual(audit.adjustments, results.eloAdjustments);
  assert.deepEqual(audit.seasonPoints, results.playerPoints);
  assert.equal(audit.contributionsPending, true);
  assert.deepEqual(data.get('tournament:2026-11-22:placement'), oldAudit);
  assert.deepEqual(data.get('vote:history'), { points: 8 });
  const api = await (await service.fetch(new Request('https://test/ratings'))).json();
  assert.deepEqual(api.tournamentAdjustments, results.eloAdjustments);
  assert.deepEqual(await (await service.fetch(new Request('https://test/tournament-placement?date=2026-12-06'))).json(), audit);
  data.get('ratings').Shahrom.elo += 7;
  data.get('ratings').Loay.elo -= 7;
  data.set('revision', 102);
  const later = structuredClone(data);
  await start(true);
  assert.deepEqual(data, later);
  await start(false);
  assert.deepEqual(data, later);
});
