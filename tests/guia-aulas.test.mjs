import test from 'node:test';
import assert from 'node:assert/strict';
import {demoContent} from '../public/data.js';
import {lessonHelp,teamRows,teamSheet} from '../public/guia-aulas.js';
import {fichas} from '../public/fichas-equipe.js';
import {images} from '../public/lift-references.js';
import {templates} from '../public/treinos.js';
test('Aulas e bônus oferecem instruções por nome e não pela posição',()=>{
 const all=demoContent.flatMap(w=>w.exercises||[]);
 assert.equal(all.length,44);
 for(const e of all)assert.match(lessonHelp(e.name),/<ol><li>/,e.name);
 assert.equal(lessonHelp('Outro exercício'),'');
 assert.match(lessonHelp(all[0].name),/standing-hip-circle.jpg/);
 assert.match(lessonHelp('Afundo búlgaro com pé elevado'),/dumbbell-bulgarian-split-squat.jpg/);
 for(const path of Object.values(images))assert.match(path,/^https:\/\/liftmanual\.com\/wp-content\/uploads\//);
});
test('16 fichas nos três meses e níveis, inclusive descanso e instruções',()=>{
 assert.equal(Object.keys(fichas).length,16);
 for(const t of templates){
  assert.deepEqual(fichas[t.key].map(r=>r[0]),t.items.map(r=>r[0]));
  for(let m=1;m<=3;m++)for(let l=0;l<3;l++){
   const html=teamRows(m,l,t.key);
   assert.ok(!html.includes('undefined'));
   assert.equal(html.match(/<ol>/g).length,t.items.length);
   for(const [,title,...levels] of fichas[t.key]){
    for(const value of [title,levels[l][m-1],levels[l][3]])assert.ok(value&&html.includes(value));
   }
  }
 }
 assert.match(teamSheet(3,{level:'Avançado',frequency:5}),/selected>Avançado/);
});
test('As marcações da equipe são independentes por dia, mês e ficha',()=>{
 const date='2026-12-22', id='equipe:'+date+':1:ca-fb-a:agachamento-goblet';
 const progress={date,checks:{[id]:true}};
 assert.ok(teamRows(1,0,'ca-fb-a',progress).includes('data-exercise="'+id+'" checked'));
 assert.ok(!teamRows(2,0,'ca-fb-a',progress).includes(' checked'));
 assert.ok(!teamRows(1,0,'ac-fb-a',progress).includes(' checked'));
});
