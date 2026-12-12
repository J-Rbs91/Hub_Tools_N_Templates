import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../outils/demande-ordonnance/index.html', import.meta.url), 'utf8');
const values = {};
const context = {
  document: {
    querySelector(selector) {
      const key = selector.match(/^\[data-k="([^"]+)"\]$/)?.[1];
      return Object.hasOwn(values, key) ? { value: values[key] } : null;
    }
  }
};
function extract(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert.ok(a >= 0 && b > a, start);
  return html.slice(a, b);
}
runInNewContext(
  extract('  function val(k)', '  function fieldLabel(k)') +
  extract('  function eyeLine(p,eye)', '  function acuLine(p)') +
  extract('  function eyeLineTxt(p,eye)', '  function acuLineTxt(p)'),
  context
);

test('dates compactes, collées, incomplètes et invalides', () => {
  for (const [raw, expected] of [
    ['01011991', '01/01/1991'], ['02062026', '02/06/2026'],
    ['1/2/2026', '01/02/2026'], ['01/02/', '01/02'],
    ['01/02/2026', '01/02/2026'], ['', ''],
    ['1/203/2026', '1/203/2026'], ['2026-02-01', '2026-02-01'],
    ['123456789', '123456789']
  ]) assert.equal(context.formatDate(raw), expected, raw);
  assert.equal(context.isValidDate('29/02/2024'), true);
  assert.equal(context.isValidDate('29/02/2000'), true);
  for (const raw of ['29/02/2026', '29/02/1900', '31/04/2026', '00/12/2026', '01/13/2026', '01/02', '1/203/2026']) {
    assert.equal(context.isValidDate(raw), false, raw);
  }
});

test('saisie progressive, effacement et collage des dates', () => {
  const el = { value: '', selectionStart: 0, setSelectionRange(start) { this.selectionStart = start; } };
  for (const digit of '01011991') {
    el.value += digit;
    el.selectionStart = el.value.length;
    context.formatDateInput(el, { inputType: 'insertText' });
    if (el.value === '01/' || el.value === '01/01/') assert.equal(el.selectionStart, el.value.length);
  }
  assert.equal(el.value, '01/01/1991');
  el.value = '01'; el.selectionStart = 2;
  context.formatDateInput(el, { inputType: 'deleteContentBackward' });
  assert.equal(el.value, '01');
  el.value = '0101/1991'; el.selectionStart = 2;
  context.formatDateInput(el, { inputType: 'deleteContentBackward' });
  assert.equal(el.value, '01/01/1991');
  assert.equal(el.selectionStart, 2);
  el.value = '1/203/2026'; el.selectionStart = el.value.length;
  context.formatDateInput(el, { inputType: 'insertFromPaste' });
  assert.equal(el.value, '1/203/2026');
  el.value = '1/2/2026'; el.selectionStart = el.value.length;
  context.formatDateInput(el, { inputType: 'insertFromPaste' });
  assert.equal(el.value, '01/02/2026');
});

test('puissances à deux décimales sans modification de valeur', () => {
  for (const [raw, expected] of [
    ['+2', '+2,00'], ['-1', '-1,00'], ['-0.5', '-0,50'],
    ['+2,5', '+2,50'], ['3', '3,00'], ['1.25', '1,25'],
    ['0', '0,00'], ['', ''], ['plan', 'plan'], ['-.25', '-0,25'],
    ['2.000', '2,00'], ['0.251', '0.251'], ['-1,125', '-1,125']
  ]) assert.equal(context.formatDiopter(raw), expected, raw);
  for (const raw of ['0.251', '-1,125', '1.1']) assert.equal(context.isOffStep(raw), true, raw);
  for (const raw of ['-1,75', '+2', '0', '2.000', 'plan', '']) assert.equal(context.isOffStep(raw), false, raw);
});

test('mêmes valeurs dans les deux rendus Gmail et pour les deux yeux', () => {
  values.p_ne = '01011991'; values.i_date = '02062026';
  assert.equal(context.val('p_ne'), '01/01/1991');
  assert.equal(context.val('i_date'), '02/06/2026');
  for (const phase of ['i_', 'm_']) {
    for (const eye of ['od', 'og']) {
      const p = phase + eye + '_';
      Object.assign(values, { [p+'sph']: '+2', [p+'cyl']: '-1', [p+'axe']: '58', [p+'add']: '3' });
      assert.equal(context.eyeLine(phase, eye), '+2,00 (-1,00) 58° &nbsp;Add 3,00');
      assert.equal(context.eyeLineTxt(phase, eye), '+2,00 (-1,00) 58° Add 3,00');
      assert.equal(context.val(p+'axe'), '58');
    }
    values[phase+'ac_odg'] = '16';
    assert.equal(context.val(phase+'ac_odg'), '16');
  }
  assert.equal(context.val('absent'), '');
});

test('normalisation avant impression et copie Gmail', () => {
  assert.match(html, /window\.addEventListener\('beforeprint',normalizePrescriptionFields\)/);
  assert.match(html, /function copyForGmail\(\)\{\s*normalizePrescriptionFields\(\);/);
});
