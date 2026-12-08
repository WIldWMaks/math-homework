import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parallelHomework} from '../parallel-homework.js';
import {gradeVpr} from '../vpr-grade.js';
test('parallel lines preserve textbook proof tasks and require manual review',()=>{
 assert.equal(parallelHomework.length,15);
 assert.equal(new Set(parallelHomework.map(t=>t.id)).size,15);
 for(const t of parallelHomework){assert.ok(fs.existsSync(new URL('../'+t.images[0],import.meta.url)));}
 for(const t of parallelHomework.slice(0,6)){
  assert.equal(t.key.manual,true);assert.equal(gradeVpr('любое предположение',t.key),null);
 }
});
test('parallel angle results, unordered alternatives and ordered multi-part answers are checked correctly',()=>{
 const examples=['1','3,4','105','a,c','30;150','55;125','92','65;115','135;45;135'];
 examples.forEach((v,i)=>{const t=parallelHomework[i+6];assert.equal(gradeVpr(v,t.key),true,t.id);assert.equal(gradeVpr('999',t.key),false,t.id);});
 assert.equal(gradeVpr('4,3',parallelHomework[7].key),true);
 assert.equal(gradeVpr('3',parallelHomework[7].key),false);
 assert.equal(gradeVpr('а,с',parallelHomework[9].key),true);
 assert.equal(gradeVpr('45;135;135',parallelHomework[14].key),false);
});
