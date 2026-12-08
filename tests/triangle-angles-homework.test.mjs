import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {triangleAnglesHomework as tasks} from '../triangle-angles-homework.js';
import {parallelHomework} from '../parallel-homework.js';
import {geometryReview} from '../review-homework.js';
import {gradeVpr} from '../vpr-grade.js';

test('third geometry homework adds 15 distinct textbook exercises without replacing earlier IDs',()=>{
 assert.equal(tasks.length,15);
 const old=new Set([...parallelHomework,...geometryReview].map(t=>t.id));
 assert.equal(new Set(tasks.map(t=>t.id)).size,15);
 for(const t of tasks){
  assert.ok(!old.has(t.id));
  assert.match(t.prompt,/^№\d+/);
  for(const image of t.images)assert.ok(fs.existsSync(new URL('../'+image,import.meta.url)));
 }
 const dashboard=fs.readFileSync(new URL('../dashboard.js',import.meta.url),'utf8');
 assert.match(dashboard,/geometry3:.*tasks:triangleAnglesHomework/);
 assert.doesNotMatch(dashboard,/if\(key==='geometry3'\)return 'geometry'/);
});

test('angle sums, repeated angles and bisectors have correct ordered answers',()=>{
 const values={1:'58',2:'26',3:'40;60;80',7:'36;72;72',8:'45;45;90',9:'60;60;60',10:'40;40;100',11:'105',12:'103'};
 for(const [number,input] of Object.entries(values)){
  const task=tasks[Number(number)-1];
  assert.equal(gradeVpr(input,task.key),true,task.id);
  assert.equal(gradeVpr('999',task.key),false,task.id);
 }
 assert.equal(gradeVpr('72;36;72',tasks[6].key),false);
 assert.equal(gradeVpr('36;72',tasks[6].key),false);
 assert.equal(gradeVpr('75',tasks[10].key),false);
 assert.equal(gradeVpr('77',tasks[11].key),false);
});

test('proofs and two-case task retain written answers for teacher review',()=>{
 for(const n of [4,5,6,13,14,15]){
  assert.equal(tasks[n-1].key.manual,true);
  assert.equal(gradeVpr('произвольный ответ',tasks[n-1].key),null);
 }
});
