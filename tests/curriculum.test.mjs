import assert from 'node:assert/strict';
import {test} from 'node:test';
import {COURSE} from '../course-content.js';

const levels = ['a1', 'a2', 'b1', 'b2', 'c1'];

for (const level of levels) {
  test(`${level.toUpperCase()} speaking and writing tasks are complete`, () => {
    for (const skill of ['speaking', 'writing']) {
      const set = COURSE[`${level}_${skill}`];
      assert.ok(set, `Missing ${level}_${skill}`);
      assert.ok(Array.isArray(set.tasks) && set.tasks.length >= 4, `${level}_${skill} needs at least four tasks`);
      for (const [index, task] of set.tasks.entries()) {
        assert.ok(task.title?.trim(), `${level}_${skill} task ${index + 1}: title missing`);
        assert.ok(task.prompt?.trim(), `${level}_${skill} task ${index + 1}: prompt missing`);
        assert.ok(Array.isArray(task.steps) && task.steps.length >= 2, `${level}_${skill} task ${index + 1}: steps missing`);
        assert.ok(Array.isArray(task.phrases) && task.phrases.length >= 2, `${level}_${skill} task ${index + 1}: useful phrases missing`);
        assert.ok(task.sample?.trim(), `${level}_${skill} task ${index + 1}: sample answer missing`);
      }
    }
  });
}

for (const level of ['a2', 'b1', 'b2', 'c1']) {
  for (const skill of ['grammar', 'reading', 'listening']) {
    test(`${level.toUpperCase()} ${skill} question bank is valid`, () => {
      const set = COURSE[`${level}_${skill}`];
      assert.ok(set, `Missing ${level}_${skill}`);
      assert.ok(Array.isArray(set.questions) && set.questions.length >= 6, `${level}_${skill} needs at least six questions`);
      for (const [index, question] of set.questions.entries()) {
        assert.ok(Array.isArray(question) && question.length >= 4, `${level}_${skill} question ${index + 1}: invalid shape`);
        assert.ok(typeof question[0] === 'string' && question[0].trim(), `${level}_${skill} question ${index + 1}: prompt missing`);
        assert.ok(Array.isArray(question[1]) && question[1].length >= 3, `${level}_${skill} question ${index + 1}: options missing`);
        assert.ok(Number.isInteger(question[2]) && question[2] >= 0 && question[2] < question[1].length, `${level}_${skill} question ${index + 1}: correct option invalid`);
        assert.ok(typeof question[3] === 'string' && question[3].trim(), `${level}_${skill} question ${index + 1}: explanation missing`);
      }
    });
  }
}

import {readFileSync} from 'node:fs';
const vocabulary = JSON.parse(readFileSync(new URL('../vocab.json', import.meta.url), 'utf8'));
const minimumWords = {A2:100, B1:80, B2:90, C1:60};

for (const [level, minimum] of Object.entries(minimumWords)) {
  test(`${level} vocabulary contains at least ${minimum} entries with examples`, () => {
    assert.ok(Array.isArray(vocabulary[level]) && vocabulary[level].length >= minimum);
    for (const [index, word] of vocabulary[level].entries()) {
      assert.ok(Array.isArray(word) && word.length >= 3, `${level} word ${index + 1}: invalid entry`);
      assert.ok(word[0]?.trim() && word[1]?.trim() && word[2]?.trim(), `${level} word ${index + 1}: missing word, translation, or example`);
    }
  });
}
