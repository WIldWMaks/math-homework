import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {geometryReview, functionsIntro} from '../review-homework.js';
import {newHomework} from '../new-homework.js';
import {lesson3} from '../lesson3.js';
import {isCorrect} from '../checker.js';

test('merged geometry preserves15 original task identities, answers and drawings',()=>{
 const old=new Map([...newHomework.geometry,...newHomework.geometry2,...lesson3.geometry].map(t=>[t.id,t]));
 assert.equal(old.size,30);assert.equal(geometryReview.length,15);
 assert.equal(new Set(geometryReview.map(t=>t.id)).size,15);
 for(const t of geometryReview){
  assert.deepEqual(t.answer,old.get(t.id).answer);
  assert.equal(t.images.length,1);
  const image=fs.readFileSync(new URL('../'+t.images[0],import.meta.url));
  if(t.images[0].endsWith('.svg')){assert.match(image.toString(),/<svg /);assert.match(image.toString(),/<text /);}
  else assert.equal(image.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 }
 assert.deepEqual(geometryReview.find(t=>t.id==='l3g3').images,old.get('l3g3').images);
 assert.deepEqual(geometryReview.find(t=>t.id==='l3g9').images,old.get('l3g9').images);
});

test('function exercise keys include exact fractions, forbidden arguments and graph reading',()=>{
 const expected=[-33,93,17,-3,12/5,16,27,7,-3,-2/5,-94/5,10,216/5,360,7];
 assert.equal(functionsIntro.length,15);
 assert.equal(new Set(functionsIntro.map(t=>t.id)).size,15);
 functionsIntro.forEach((t,i)=>{
  assert.ok(isCorrect(String(expected[i]),t.answer),t.id);
  assert.equal(isCorrect('999',t.answer),false,t.id);
 });
 assert.ok(isCorrect('12/5',functionsIntro[4].answer));
 assert.ok(isCorrect('−0,4',functionsIntro[9].answer));
 assert.ok(fs.existsSync(new URL('../'+functionsIntro[14].images[0],import.meta.url)));
});
