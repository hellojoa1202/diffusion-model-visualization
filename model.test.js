import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statistics,field,integrate,norm,sub,startCloud,acceleration} from './model.js';

const c={count:2,gap:1.9,spread:.44,weight:2.4,target:'right',extra:0,region:-.6,seed:91};
const x=[.28,-.2], t=.67;
const dx=.00001;
const finiteDifference=key=>[0,1].map(i=>{
  const a=x.slice(),b=x.slice();
  a[i]+=dx;b[i]-=dx;
  return (statistics(a,t,c)[key]-statistics(b,t,c)[key])/(2*dx);
});

test('analytic score and classifier gradient agree with finite differences',()=>{
  const s=statistics(x,t,c);
  assert.ok(norm(sub(s.score,finiteDifference('logP')))<1e-7);
  assert.ok(norm(sub(s.guide,finiteDifference('logClass')))<1e-7);
});
test('zero guidance removes the target dependence',()=>{
  assert.deepEqual(field(x,t,{...c,weight:0}),field(x,t,{...c,weight:0,target:'left'}));
});
test('Heun and the exponential update consume the stated budgets',()=>{
  assert.equal(integrate(x,.985,24,c,'heun').length,13);
  assert.equal(integrate(x,.985,24,c,'euler').length,25);
  assert.equal(integrate(x,.985,24,c,'dpm').length,25);
  const ref=integrate(x,.985,2048,c).at(-1).x;
  for(const method of ['euler','heun','dpm']){
    const error=n=>norm(sub(integrate(x,.985,n,c,method).at(-1).x,ref));
    assert.ok(error(96)<error(12),method);
  }
});
test('seeded samples and trajectory derivatives are finite and reproducible',()=>{
  assert.deepEqual(startCloud(c,20),startCloud(c,20));
  const {a,curvature}=acceleration(x,t,c);
  assert.ok(a.every(Number.isFinite));
  assert.ok(Number.isFinite(curvature));
});
