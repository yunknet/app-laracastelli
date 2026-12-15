import test from 'node:test';
import assert from 'node:assert/strict';
import {blankState,dateKey,weekDays} from '../public/data.js';
import {focusView,recordSet,toggleDay} from '../public/firmeza.js';
test('regional views resolve every exercise and reject invalid records',()=>{
 for(let i=0;i<6;i++){
   global.location={hash:'#firmeza?regiao='+i};
   const html=focusView(blankState());
   assert.equal(html.match(/class="lc-move"/g).length,4);
   assert.ok(!html.includes('undefined'));
 }
 assert.throws(()=>recordSet({},'unknown',5,12));
 assert.throws(()=>recordSet({},'rosca-direta',-1,10));
 assert.throws(()=>recordSet({},'rosca-direta',4,2.5));
});
test('weekly challenge and set history preserve the original profile and program',()=>{
 const original={name:'Ana',frequency:6,trainingProgram:{local:'Casa'}};
 const today=weekDays().findIndex(d=>d.key===dateKey());
 let profile=toggleDay(original,today);
 for(let i=1;i<=14;i++)profile=recordSet(profile,'rosca-direta',i,8);
 assert.equal(profile.laraStrength['rosca-direta'].length,12);
 assert.deepEqual(profile.laraWeek,[dateKey()]);
 assert.deepEqual(toggleDay(profile,today).laraWeek,[]);
 assert.equal(profile.trainingProgram,original.trainingProgram);
 assert.equal(profile.frequency,6);
 assert.equal(original.laraStrength,undefined);
 assert.throws(()=>toggleDay(original,today+1));
});
