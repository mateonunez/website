import assert from 'node:assert/strict';
import test from 'node:test';
import { keyAt } from './keyboard-layout.ts';

test('physical keys follow the selected layout', () => {
  const type = (layout, codes) => codes.map((code) => keyAt(layout, code, false, false)).join('');
  const vim = ['KeyH', 'KeyJ', 'KeyK', 'KeyL'];
  assert.equal(type('Colemak', vim), 'hnei');
  assert.equal(type('QWERTY', vim), 'hjkl');
  assert.equal(type('Colemak', ['KeyC', 'KeyL', 'KeyA', 'Semicolon']), 'ciao');
  assert.equal(keyAt('Colemak', 'KeyP', true, false), ':');
  assert.equal(keyAt('Colemak', 'KeyP', false, true), ';');
  assert.equal(keyAt('Colemak', 'KeyJ', false, true), 'N');
  assert.equal(keyAt('Colemak', 'KeyJ', true, true), 'n');
  assert.equal(keyAt('Colemak', 'ArrowLeft', false, false), undefined);
});
