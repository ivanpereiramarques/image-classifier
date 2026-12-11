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

test('zero survives sample import, class selection and stratified training', () => {
  const hook = "var classes=[{id:20},{id:0}], CORES=Array(20).fill('2474ff'), opcoesPercentuais=['70'];" +
    "return {interpretarAmostras, classePorId, proximoIdClasse, dividirPorClasse};";
  const api=vm.runInNewContext(current.replace('function startApp(locale) {', 'function startApp(locale) {'+hook));
  const point = id => ({type:'Feature',geometry:{type:'Point',coordinates:[-43.17,-22.91]},properties:{class:id}});
  const parse = ids => api.interpretarAmostras({type:'FeatureCollection',features:ids.map(point)},'class');
  assert.deepEqual(Array.from(parse([0,'1',20]).pontos,p=>p.classe),[0,1,20]);
  assert.match(parse([0]).classes[0].cor,/^[0-9a-f]{6}$/i);
  assert.equal(api.classePorId(null),null);
  assert.equal(api.classePorId('0').id,0);
  assert.equal(api.proximoIdClasse(),1);
  for(const id of [null,'',-1,65535,1.5]) assert.throws(()=>parse([id]));
  const rows=Array.from({length:12},(_,i)=>[String(i),i%2]);
  const split=api.dividirPorClasse(rows,[{id:0,treinoPct:70},{id:1,treinoPct:70}],123);
  assert.deepEqual(Array.from(split.resumo, c=>[c.id,c.validos,c.treino,c.validacao]),[[0,6,4,2],[1,6,4,2]]);
});

test('the UInt16 task carries the same missing value as the raster and CSVs', () => {
  const tasks=[];
  const env={ui:{Button:(label,click)=>({click})},ee:{Geometry:{Rectangle:bounds=>bounds}},
    Export:{image:{toDrive:spec=>tasks.push(spec)}}};
  const prepare=vm.runInNewContext(current.replace('function startApp(locale) {',
    'function startApp(locale) {var resultado={setValue(){}}; return addNoDataExport;'),env);
  const image={}; let button;
  prepare({add:b=>{button=b;}},image,{name:'binary',crs:'EPSG:32723',crs_transform:[30,0,180,0,-30,240],dimensions:[3,2]});
  assert.equal(tasks.length,0);button.click();
  assert.equal(tasks[0].image,image);
  assert.equal(tasks[0].formatOptions.noData,65535);
  assert.deepEqual(Array.from(tasks[0].region),[180,180,270,240]);
  assert.match(current,/unmask\(CLASS_NODATA,false\)/);
  assert.equal((current.match(/nodata:CLASS_NODATA/g)||[]).length,2);
});
