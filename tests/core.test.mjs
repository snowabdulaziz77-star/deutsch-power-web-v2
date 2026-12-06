import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {test} from 'node:test';
import {verifyInitData, tashkentDay, nextStreak, RULES, grant} from '../core.js';

const TOKEN = '123456:TEST-TOKEN-FAKE-1234567890';
function sign(fields, token = TOKEN) {
  const data = Object.entries(fields).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
    .map(([key, value]) => `${key}=${value}`).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(token).digest();
  const hash = createHmac('sha256', secret).update(data).digest('hex');
  return new URLSearchParams({...fields, hash}).toString();
}
const now = 1_800_000_000;
const user = JSON.stringify({id: 777, first_name: 'Ali'});
const userData = () => ({user, auth_date: String(now), query_id: 'q1'});
const defaults = {streak: 0, best: 0, freeze: 1, last_day: null};

test('accepts valid Telegram initData', async () => {
  assert.equal((await verifyInitData(sign(userData()), TOKEN, {nowSec: now + 10})).id, 777);
});
test('rejects a changed user payload', async () => {
  await assert.rejects(verifyInitData(sign(userData()).replace('Ali', 'Eve'), TOKEN, {nowSec: now}), /bad_hash/);
});
test('rejects a different bot token', async () => {
  await assert.rejects(verifyInitData(sign(userData(), '999:OTHER'), TOKEN, {nowSec: now}), /bad_hash/);
});
test('rejects expired and future-dated initData', async () => {
  await assert.rejects(verifyInitData(sign(userData()), TOKEN, {nowSec: now + 3601}), /expired/);
  await assert.rejects(verifyInitData(sign(userData()), TOKEN, {nowSec: now - 61}), /expired/);
});
test('rejects missing hash, missing token, and duplicate parameters', async () => {
  await assert.rejects(verifyInitData('user=%7B%7D&auth_date=1', TOKEN), /no_hash/);
  await assert.rejects(verifyInitData(sign(userData()), ''), /missing_bot_token/);
  const signed = sign(userData());
  await assert.rejects(verifyInitData(signed + '&auth_date=' + now, TOKEN, {nowSec: now}), /duplicate_parameter/);
});
test('requires a valid positive Telegram user id', async () => {
  const invalid = {...userData(), user: JSON.stringify({id: -4})};
  await assert.rejects(verifyInitData(sign(invalid), TOKEN, {nowSec: now}), /no_user/);
});
test('Tashkent day changes at UTC 19:00', () => {
  assert.equal(tashkentDay(Date.UTC(2026, 10, 20, 18, 59)), '2026-11-20');
  assert.equal(tashkentDay(Date.UTC(2026, 10, 20, 19, 0)), '2026-11-21');
});
test('streak starts at one and increments once per day', () => {
  assert.equal(nextStreak({...defaults}, '2026-11-20').streak, 1);
  assert.equal(nextStreak({...defaults, streak: 4, best: 4, last_day: '2026-11-19'}, '2026-11-20').streak, 5);
  assert.equal(nextStreak({...defaults, streak: 4, best: 4, last_day: '2026-11-20'}, '2026-11-20').first, false);
});
test('freeze covers one missed day and resets after a longer gap', () => {
  const covered = nextStreak({...defaults, streak: 4, best: 4, last_day: '2026-11-18'}, '2026-11-20');
  assert.deepEqual([covered.streak, covered.freeze], [5, 0]);
  assert.equal(nextStreak({...defaults, freeze: 0, streak: 4, last_day: '2026-11-18'}, '2026-11-20').streak, 1);
});
test('awards a freeze every seventh streak day', () => {
  assert.equal(nextStreak({...defaults, freeze: 0, streak: 6, best: 6, last_day: '2026-11-19'}, '2026-11-20').freeze, 1);
});
test('enforces XP daily caps', () => {
  assert.equal(grant(RULES.learn_word, 0), 3);
  assert.equal(grant(RULES.learn_word, 149), 1);
  assert.equal(grant(RULES.learn_word, 150), 0);
  assert.equal(grant(RULES.game_finish, -5), 15);
  assert.equal(grant(RULES.game_finish, 89), 1);
  assert.equal(grant(RULES.game_finish, 90), 0);
});
