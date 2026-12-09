export const add = (a,b) => a.map((v,i)=>v+b[i]);
export const scale = (a,k) => a.map(v=>v*k);
export const sub = (a,b) => add(a,scale(b,-1));
export const norm = a => Math.hypot(...a);
export const alpha = r => Math.exp(-3*(1-r));
export const sigma = r => Math.sqrt(1-alpha(r)**2);

export function statistics(x,r,c) {
  const a=alpha(r);
  const variance=sigma(r)**2+(a*c.spread)**2;
  const means=Array.from({length:c.count},(_,i)=>
    [a*c.gap*(2*i/(c.count-1)-1),a*(i%2===0 ? -.32 : .32)]);
  const scores=means.map(m=>scale(sub(m,x),1/variance));
  const log=means.map(m=>-(norm(sub(x,m))**2)/2/variance);
  const max=Math.max(...log), weights=log.map(v=>Math.exp(v-max));
  const total=weights.reduce((s,w)=>s+w,0);
  const probabilities=weights.map(w=>w/total);
  const score=scores.reduce((s,v,i)=>add(s,scale(v,probabilities[i])),[0,0]);
  const target=c.target==='left'?0:c.count-1;
  const anchor=[c.region,.9];
  // h(x) is the probability of an independent, synthetic Bernoulli response.
  const d=sub(x,anchor);
  const logH=-(norm(d)**2)/3;
  return {score, guide:sub(scores[target],score), other:scale(d,-2/3),
    logP:Math.log(total)+max-Math.log(c.count*2*Math.PI*variance),
    logClass:log[target]-max-Math.log(total), logH, means};
}

export function field(x,r,c) {
  const m=statistics(x,r,c);
  return scale(add(x,add(m.score,add(scale(m.guide,c.weight),scale(m.other,c.extra??0)))),3);
}

export function integrate(start,end,nfe,c,method='heun',begin=0) {
  const steps=method==='heun'?nfe/2:nfe;
  if(!Number.isInteger(steps)||steps<1) throw Error('Invalid evaluation budget');
  const h=(end-begin)/steps;
  let x=start;
  const path=[{x,r:begin}];
  for(let i=0;i<steps;i++){
    const r=begin+i*h, next=r+h, v=field(x,r,c);
    if(method==='heun'){
      x=add(x,scale(add(v,field(add(x,scale(v,h)),next,c)),h/2));
    } else if(method==='dpm'){
      const ratio=alpha(next)/alpha(r);
      const eps=scale(sub(scale(v,1/3),x),-sigma(r));
      x=add(scale(x,ratio),scale(eps,sigma(next)-ratio*sigma(r)));
    } else x=add(x,scale(v,h));
    path.push({x,r:next});
  }
  return path;
}

export function acceleration(x,r,c) {
  const h=.0001, v=field(x,r,c);
  const columns=[[h,0],[0,h]].map(d=>scale(sub(field(add(x,d),r,c),field(sub(x,d),r,c)),.5/h));
  const lo=Math.max(0,r-h), hi=Math.min(1,r+h);
  const time=scale(sub(field(x,hi,c),field(x,lo,c)),1/(hi-lo));
  const a=add(time,add(scale(columns[0],v[0]),scale(columns[1],v[1])));
  const speed=norm(v);
  const curvature=speed>1e-6?Math.abs(v[0]*a[1]-v[1]*a[0])/speed**3:0;
  return {a,v,curvature,jacobian:Math.hypot(...columns.flat())};
}

export function startCloud(c,n=160) {
  let seed=c.seed;
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)+.5)/4294967296;
  return Array.from({length:n},()=>{
    const a=alpha(0), sd=Math.hypot(sigma(0),a*c.spread);
    const means=statistics([0,0],0,c).means;
    const m=means[Math.floor(random()*means.length)];
    const z=Math.sqrt(-2*Math.log(random())), phi=2*Math.PI*random();
    return add(m,scale([z*Math.cos(phi),z*Math.sin(phi)],sd));
  });
}
