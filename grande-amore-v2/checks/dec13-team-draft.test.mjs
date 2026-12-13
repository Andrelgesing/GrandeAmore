import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { UPCOMING } from '../upcoming.js';

const draft = JSON.parse(readFileSync(new URL('../assets/teams/2026-12-13/lineups.json', import.meta.url)));

test('December 13 draft includes all attendees once and respects the requested groups and formation', () => {
  assert.equal(draft.status, 'draft');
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
