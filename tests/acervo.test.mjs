import test from 'node:test';
import assert from 'node:assert/strict';
import {international,movements,recipeCredit} from '../public/fontes.js';
import {exerciseLibrary} from '../public/treinos.js';
test('Every imported exercise renders with attribution and search field',async()=>{
 global.document={addEventListener(){}};
 const {movementView}=await import('../public/colecoes.js');
 const html=movementView();
 assert.equal(html.match(/data-term=/g).length,Object.keys(exerciseLibrary).length+movements.length);
 assert.equal(new Set(movements.map(m=>m.id)).size,movements.length);
 for(const m of movements){
  assert.ok(m.author&&m.name&&m.body&&m.source.startsWith('https://wger.de/'));
  assert.ok(html.includes(m.source));
 }
});
test('Recipes retain credit, quantities and instructions',()=>{
 assert.equal(new Set(international.map(m=>m.id)).size,international.length);
 for(const r of international){
  assert.ok(r.steps.length&&r.ingredients.length&&r.minutes>0);
  assert.ok(r.source.startsWith('https://pl.wikibooks.org/')&&recipeCredit(r.id).includes(r.source));
  assert.ok(!JSON.stringify(r).includes('undefined'));
 }
});
