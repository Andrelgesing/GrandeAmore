import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { UPCOMING } from '../upcoming.js';
import { TEAM_ASSIGNMENTS, teamsForFixture } from '../team-assignments.js';

const draft = JSON.parse(readFileSync(new URL('../assets/teams/2026-12-13/lineups.json', import.meta.url)));

test('December 13 draft includes all attendees once and respects the requested groups and formation', () => {
  assert.equal(draft.status, 'published');
  assert.equal(draft.date, UPCOMING.date);
  assert.equal(draft.teams.length, 4);
  const everyone = draft.teams.flatMap(team => team.members);
  assert.equal(everyone.length, 28);
  assert.equal(new Set(everyone.map(player => player.id)).size, 28);
  assert.deepEqual(everyone.map(player => player.id).sort(), [...UPCOMING.players].sort());
  const teamOf = id => draft.teams.findIndex(team => team.members.some(player => player.id === id));
  for (const [a,b] of [['Teodor','Gleb'],['Constantin','Elsio'],['Ronan','Omar']]) assert.equal(teamOf(a), teamOf(b));
  assert.equal(new Set(['Andre','AlexG','Elsio'].map(teamOf)).size, 3);
  for (const team of draft.teams) {
    assert.equal(team.members.length, 7);
    assert.deepEqual(['GK','CB','CM','ST'].map(role => team.members.filter(player => player.role === role).length), [1,2,3,1]);
    assert(team.members.filter(player => player.position.split('/')[0] === 'CB').length >= 2);
    assert(team.members.filter(player => player.position.split('/')[0] === 'ST').length <= 2);
  }
});

test('Draft uses frozen ratings, explicit covering roles and appropriate proposed captains', () => {
  const averages = [];
  for (const team of draft.teams) {
    const average = team.members.reduce((sum, player) => sum + player.elo, 0) / 7;
    assert.equal(team.averageElo, average);
    averages.push(average);
    const legendary = team.members.filter(player => player.legendary);
    const candidates = legendary.length ? legendary : team.members;
    const best = [...candidates].sort((a,b) => b.elo-a.elo)[0];
    assert.equal(team.captain, best.name);
    for (const player of team.members) if (player.photo) assert(existsSync(new URL('../'+player.photo, import.meta.url)));
  }
  assert(Math.max(...averages)-Math.min(...averages) < 0.15);
  const covering = draft.teams.flatMap(team => team.members.filter(player => !player.position.split('/').includes(player.role)));
  assert.equal(covering.length, 3);
  assert.equal(covering.filter(player => player.role === 'GK').length, 1);
  assert.equal(draft.standInGoalkeeper.player, 'Damien');
  assert.equal(draft.teams[3].members.find(player => player.role === 'GK').name, 'Damien');
});

test('Club figures and Fantasy groups use the same approved identities without changing attendance or the deadline', () => {
  assert.equal(UPCOMING.kickoffAt, '2026-12-13T15:00:00+01:00');
  const teams = teamsForFixture(UPCOMING);
  assert.equal(teams.length, 4);
  assert.equal(TEAM_ASSIGNMENTS.formation, '2–3–1 + GK');
  assert.deepEqual(teams.flatMap(team => team.players).sort(), [...UPCOMING.players].sort());
  for (const [index, team] of teams.entries()) {
    assert.deepEqual(team.players, draft.teams[index].members.map(player => player.id));
    assert.equal(team.captain, draft.teams[index].captain);
    assert(existsSync(new URL('../'+team.figure, import.meta.url)));
  }
  assert.deepEqual(teamsForFixture({ ...UPCOMING, date: '2026-12-20' }), []);
});
