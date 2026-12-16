import test from 'node:test';
import assert from 'node:assert/strict';
import {international,movements,recipeCredit} from '../public/fontes.js';
import {exerciseLibrary} from '../public/treinos.js';
test('Every imported exercise renders with attribution and search field',async()=>{
 global.document={addEventListener(){}};
 const {movementView}=await import('../public/colecoes.js');
 const html=movementView(true);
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
test('Treinos opens the full gallery with direct paths to classes and exercises',async()=>{
 global.document={addEventListener(){}};
 const {movementView}=await import('../public/colecoes.js');
 const html=movementView();
 for(const route of ['training','aulas','exercicios','ficha']) assert.ok(html.includes('href="#'+route+'"'));
 const {existsSync}=await import('node:fs');
 const paths=[...html.matchAll(/(?:src|poster)="(\/assets\/[^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(paths.filter(p=>p.endsWith('.mp4'))).size,15);
 assert.equal((html.match(/poster="/g)||[]).length,15);
 assert.ok(html.includes('data-films="home"') && html.includes("Em casa (3)"));
 const home=html.split('data-films-group="home"')[1].split("</section>")[0];
 assert.equal(home.match(/<video /g).length,3);
 assert.ok(home.includes("Mixkit") && home.includes("casa-alongamento.mp4"));
 for(const path of paths) assert.ok(existsSync(new URL('../public'+path,import.meta.url)),path);
});

test('All recipe cards and details have a local image',async()=>{
 global.document={addEventListener(){}};
 const {demoContent}=await import('../public/data.js');
 const {meals,mealImage}=await import('../public/colecoes.js');
 const {existsSync}=await import('node:fs');
 for(const recipe of [...demoContent.filter(c=>c.kind==='recipe'),...meals,...international]){
  const path=mealImage(recipe).match(/src="([^"]+)"/)?.[1];
  assert.ok(path&&existsSync(new URL('../public'+path,import.meta.url)),recipe.title);
  assert.ok(mealImage(recipe,true).includes(path));
  if(recipe.id==='r3'||recipe.id.startsWith('orc-plwb:')) assert.match(mealImage(recipe,true),/creativecommons.org/);
 }
});
