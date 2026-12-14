import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const scripts=Array.from(html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g),m=>m[1]);
const core={};
vm.runInNewContext(scripts[0],core);
function near(a,b,tolerance=1e-9) {
  assert.ok(Math.abs(a-b)<=tolerance, a+' differs from '+b);
}
test('single-file app parses and requires no external scripts',()=>{
  assert.equal(scripts.length,2);
  new vm.Script(scripts.join('\n'));
  assert.doesNotMatch(html,/<script[^>]*src=|<link[^>]*stylesheet/i);
});

const {buck}=core;
test('12 V to 5 V reference and capacitor budget',()=>{
  const r=buck(12,5,2,500,10,47,10,20);
  assert.equal(r.mode,'CCM');
  near(r.D,5/12);near(r.delta,7/12);near(r.peak,2+7/24);
  near(r.ripple,8.936170212766);
  near(buck(12,5,2,500,10,r.minCap,10,20).ripple,20);
});
test('exact boundary and light load',()=>{
  const r=buck(12,5,7/24,500,10,47,0,20);
  assert.equal(r.mode,'BCM');near(r.valley,0);
  const d=buck(12,5,0.1,500,10,47,0,20);
  assert.equal(d.mode,'DCM');assert.equal(d.ripple,undefined);near(d.criticalL,29.16666666666);
});
test('ESR alone can exhaust the ripple budget',()=>assert.equal(buck(12,5,2,500,10,47,50,20).minCap,null));
test('reject invalid operating points',()=>{
  for(const bad of [[5,5,1,500,10,47,0,20],[12,5,1,0,10,47,0,20],[12,5,1,500,10,47,-1,20]]) assert.throws(()=>buck(...bad));
});
test('doubling L halves current ripple',()=>near(buck(9,3,2,500,10,47,0,20).delta,2*buck(9,3,2,500,20,47,0,20).delta));
