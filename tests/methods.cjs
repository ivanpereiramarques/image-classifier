const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');

const root = path.resolve(__dirname, '..');
const reference = fs.readFileSync(path.join(root, 'originals', '32e3da1cb854d59c7ac5b122836e2202.txt'));
const current = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');

test('original snapshot bytes', () => {
  assert.equal(createHash('sha256').update(reference).digest('hex'),
    '3d69fc92872ba6a694dbe7a22d16dd3f199db7dfecf1f3201ac4a86b246b919d');
});

// Return the hoisted functions before either script can create a map or contact Earth Engine.
function methods(source, original, locale) {
  const exported = 'return {metricasMatriz, quantidadeTreino, conferirPixels, dividirPorClasse};';
  const setup = exported;
  if (original) return vm.runInNewContext('(function(){' + setup + '\n' + source + '\n})()');
  const opening = 'function startApp(locale) {';
  assert.ok(source.includes(opening));
  const program = source.replace(opening, opening + '\n' + setup);
  return vm.runInNewContext(program.replace(/startApp\("en"\);\s*$/, 'startApp(' + JSON.stringify(locale) + ');'));
}

function evaluate(methods) {
  const rows = Array.from({length: 20}, (_, i) => [String(i), i % 2 + 1]);
  const classes = [{id: 1, nome: 'A', treinoPct: 65}, {id: 2, nome: 'B', treinoPct: 70}];
  return [
    methods.metricasMatriz([[4, 1], [2, 5]]), methods.quantidadeTreino(4, 70),
    methods.quantidadeTreino(3, 70),
    methods.conferirPixels([['a', 1, 'treino'], ['a', 1, 'treino']], true),
    methods.dividirPorClasse(rows, classes, 42)
  ];
}

test('scientific outputs match the archived snapshot in both languages', () => {
  const expected = JSON.stringify(evaluate(methods(reference.toString('utf8'), true)));
  for (const locale of ['en', 'pt-BR']) {
    assert.equal(JSON.stringify(evaluate(methods(current, false, locale))), expected, locale);
  }
});
