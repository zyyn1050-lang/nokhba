import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRADE9_CHEMISTRY_EXPERIMENTS,
  getExperimentOutcome,
  getExperimentObservation
} from './grade9ChemistryExperiments.js';

const byId = Object.fromEntries(GRADE9_CHEMISTRY_EXPERIMENTS.map((item) => [item.id, item]));

test('catalog contains exactly five Grade 9 simulations', () => {
  assert.equal(GRADE9_CHEMISTRY_EXPERIMENTS.length, 5);
  for (const item of GRADE9_CHEMISTRY_EXPERIMENTS) {
    assert.ok(item.title);
    assert.ok(item.lesson);
    assert.ok(item.equation);
    assert.ok(item.explanation);
    assert.ok(Array.isArray(item.supported) && item.supported.length > 0);
  }
});

test('salt dissolving only accepts water and salt together', () => {
  assert.equal(getExperimentOutcome(byId.solution, ['water', 'salt']), 'supported');
  assert.equal(getExperimentOutcome(byId.solution, ['salt']), 'unsupported');
  assert.equal(getExperimentOutcome(byId.solution, ['water', 'salt', 'acid']), 'unsupported');
});

test('indicator outcomes distinguish changed and unchanged litmus strips', () => {
  const cases = [
    [['acid', 'blueLitmus'], 'يتحول لون ورقة تباع الشمس الزرقاء إلى الأحمر'],
    [['acid', 'redLitmus'], 'تبقى ورقة تباع الشمس الحمراء حمراء'],
    [['base', 'redLitmus'], 'يتحول لون ورقة تباع الشمس الحمراء إلى الأزرق'],
    [['base', 'blueLitmus'], 'تبقى ورقة تباع الشمس الزرقاء زرقاء'],
    [['neutral', 'blueLitmus'], 'لا يتغير لون ورقة تباع الشمس الزرقاء'],
    [['neutral', 'redLitmus'], 'لا يتغير لون ورقة تباع الشمس الحمراء']
  ];

  for (const [selection, expectedText] of cases) {
    assert.equal(getExperimentOutcome(byId.indicators, selection), 'supported');
    assert.ok(getExperimentObservation(byId.indicators, selection).includes(expectedText));
  }
  assert.equal(getExperimentOutcome(byId.indicators, ['acid', 'base']), 'unsupported');
});

test('neutralization, carbonate reaction, and acid-rain model only accept documented sets', () => {
  assert.equal(getExperimentOutcome(byId.neutralization, ['acid', 'base', 'universalIndicator']), 'supported');
  assert.equal(getExperimentOutcome(byId.neutralization, ['acid', 'base']), 'unsupported');
  assert.equal(getExperimentOutcome(byId.carbonate, ['vinegar', 'carbonate']), 'supported');
  assert.equal(getExperimentOutcome(byId.carbonate, ['water', 'carbonate']), 'unsupported');
  assert.equal(getExperimentOutcome(byId['acid-rain'], ['sulfurDioxide', 'water', 'universalIndicator']), 'supported');
  assert.equal(getExperimentOutcome(byId['acid-rain'], ['sulfurDioxide', 'water']), 'unsupported');
});
