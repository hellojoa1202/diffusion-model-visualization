import './geometry3d.js?v=gallery-synthesis-20261209';
import { statistics, guidanceTerms, field, integrate, acceleration, startCloud, norm, sub, add, scale, alpha, sigma } from './model.js?v=gallery-synthesis-20261209';

export const finish=.985;
export const timingSteps=64;
export const budgets=[8,12,16,24,32,48,64,96];
export const names=['Euler','Heun','DPM-Solver-1'];
const methods=['euler','heun','dpm'];
const G=globalThis.LightGeometry3D;
export const timeFloor=G.timeFloor;
const palette={base:'#2c6687',guide:'#a8444f',waypoint:'#15766e',opposed:'#805aa4',dpm:'#8b601b',ref:'#273746',muted:'#596f7e'};
const solverColors=[palette.base,palette.guide,palette.dpm];
const conditionColors=[palette.guide,palette.waypoint,palette.opposed];
const waypoint=[-.65,1.15];
const cache=new Map();
const start=s=>[s.x,s.y];
const fmt=(x,n=2)=>Number(x).toFixed(n);
const sci=x=>x.toExponential(2);
const end=path=>path.at(-1).x;
const mag2=(a,b)=>a[0]*b[0]+a[1]*b[1];
const clamp=(value,lo,hi)=>Math.max(lo,Math.min(hi,value));
const guide=(target,weight)=>({type:'component',target,weight});
const region=(radius,weight)=>({type:'region',center:waypoint,radius,weight});
function memo(key,signature,compute){
  const id=JSON.stringify(signature);
  if(cache.get(key)?.id!==id)cache.set(key,{id,value:compute()});
  return cache.get(key).value;
}
function at(path,r){
  const first=path[0],last=path.at(-1);
  if(r<=first.r)return first.x;
  if(r>=last.r)return last.x;
  const index=(r-first.r)*(path.length-1)/(last.r-first.r), i=Math.min(path.length-2,Math.floor(index));
  return add(path[i].x,scale(sub(path[i+1].x,path[i].x),index-i));
}
const pathUntil=(path,r)=>[...path.filter(p=>p.r<r).map(p=>p.x),at(path,r)];
const options=(s,conditions=[guide(s.target,s.weight)])=>({...s,conditions});
const sample=(i,s,n)=>memo('noise'+i,s.seed,()=>startCloud(s,n));
const solve=(x,s,conditions,n=128,method='heun')=>integrate(x,finish,n,options(s,conditions),method);
const baseline=[];
const position=x=>[250+x[0]*57,160-x[1]*57];
const coord=x=>x.map(q=>fmt(q,1)).join(',');
const line=(a,b,stroke,width=1,dash='')=>'<line x1="'+fmt(a[0],1)+'" y1="'+fmt(a[1],1)+'" x2="'+fmt(b[0],1)+
  '" y2="'+fmt(b[1],1)+'" stroke="'+stroke+'" stroke-width="'+width+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const poly=(points,stroke,width=2,dash='',opacity=1)=>points.length<2?'':
  '<polyline points="'+points.map(coord).join(' ')+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+
  '" stroke-linejoin="round" stroke-linecap="round" opacity="'+opacity+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const dot=(p,r,fill,stroke='none',opacity=1)=>'<circle cx="'+fmt(p[0],1)+'" cy="'+fmt(p[1],1)+'" r="'+r+
  '" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5" opacity="'+opacity+'"/>';
const text=(x,y,value,fill=palette.muted,align='start')=>'<text x="'+fmt(x,1)+'" y="'+fmt(y,1)+'" fill="'+fill+
  '" text-anchor="'+align+'">'+value+'</text>';
const rect=(x,y,w,h,fill,stroke='none')=>'<rect x="'+fmt(x,1)+'" y="'+fmt(y,1)+'" width="'+fmt(w,1)+
  '" height="'+fmt(h,1)+'" fill="'+fill+'" stroke="'+stroke+'"/>';
function arrow(a,b,color,width=2.5,dash=''){
  const d=sub(b,a), size=norm(d);
  if(size<1.5)return '';
  const u=scale(d,1/size),back=sub(b,scale(u,Math.min(9,size/2))),cross=scale([-u[1],u[0]],Math.min(size/4,4));
  return line(a,b,color,width,dash)+
    '<polygon points="'+[b,add(back,cross),sub(back,cross)].map(coord).join(' ')+'" fill="'+color+'"/>';
}
function sceneGrid(){
  let out=rect(0,0,500,320,'#f6f9fb');
  for(let x=-4;x<=4;x++)out+=line(position([x,-3]),position([x,3]),x?'#e1e9ee':'#c5d2dc');
  for(let y=-2;y<=2;y++)out+=line(position([-5,y]),position([5,y]),y?'#e1e9ee':'#c5d2dc');
  return out;
}
function axisLabels(){
  return text(479,152,'x₁')+text(257,18,'x₂');
}
function map(i,j,markup){
  document.getElementById('plot-'+i+'-'+j).innerHTML=markup;
}
function keys(i,items){
  document.getElementById('key-'+i).innerHTML=items.map(([name,color,kind])=>
    '<span><i class="'+(kind??'')+'" style="--key:'+color+'"></i>'+name+'</span>').join('');
}
function results(i,values){
  document.getElementById('result-'+i).innerHTML=values.map(([label,value,color])=>
    '<div style="--metric:'+(color??palette.ref)+'"><span>'+label+'</span><output>'+value+'</output></div>').join('');
}
function clusters(s,r,t){
  return statistics([0,0],r,s).means.map((p,i)=>{
    const q=position(p);
    return dot(q,4,'#fff','#536a7b')+text(q[0],q[1]+23,i?t('Right','오른쪽'):t('Left','왼쪽'),palette.muted,'middle');
  }).join('');
}
function rate(points,s){
  const inTarget=points.filter(x=>statistics(x,finish,s).logClass>-Math.log(2)), n=inTarget.length;
  const mean=n?scale(inTarget.reduce(add,[0,0]),1/n):[0,0];
  const spread=n?Math.sqrt(inTarget.reduce((sum,x)=>sum+norm(sub(x,mean))**2,0)/n):null;
  return {share:n/points.length,spread};
}
const percent=x=>fmt(x*100,0)+'%';
function groupedEndpoints(points,s){
  const bins=new Map();
  for(const x of points){
    const [px,py]=position(x), right=statistics(x,finish,s).logClass>-Math.log(2);
    const key=[Math.floor(px/14),Math.floor(py/14),right].join(',');
    const bin=bins.get(key)??{x:0,y:0,n:0,right};
    bin.x+=px;
    bin.y+=py;
    bin.n++;
    bins.set(key,bin);
  }
  return [...bins.values()].sort((a,b)=>a.n-b.n).map(bin=>{
    const p=[bin.x/bin.n,bin.y/bin.n], radius=bin.n===1?3:Math.min(16,2.2*Math.sqrt(bin.n));
    return dot(p,radius,bin.right?palette.guide:palette.base,'white',.82)+
      (bin.n>=9?text(p[0],p[1]+4,bin.n,'#fff','middle'):'');
  }).join('');
}
function boundary(s,r){
  const [left,right]=statistics([0,0],r,s).means, mid=scale(add(left,right),.5);
  const normal=sub(right,left), tangent=[-normal[1],normal[0]], step=scale(tangent,6/norm(tangent));
  return line(position(sub(mid,step)),position(add(mid,step)),'#788b98',1.25,'5 5');
}
function probabilityContours(s,r){
  const means=statistics([0,0],r,s).means, mid=scale(add(means[0],means[1]),.5);
  const gradient=scale(statistics(mid,r,s).guide,2), magnitude=norm(gradient);
  const tangent=scale([-gradient[1],gradient[0]],1/magnitude);
  return [.25,.5,.75].map(p=>{
    const spot=add(mid,scale(gradient,Math.log(p/(1-p))/magnitude**2));
    const a=position(sub(spot,scale(tangent,7))), b=position(add(spot,scale(tangent,7)));
    const x=a[0]+(b[0]-a[0])*(43-a[1])/(b[1]-a[1]);
    return line(a,b,'#9baab2',p===.5?1.6:1,p===.5?'5 4':'2 4')+
      (x>31&&x<469?text(x+6,42,percent(p),palette.muted):'');
  }).join('');
}

function renderPaths(s,t){
  const x=start(s), r=s.time, conditions=[guide(s.target,s.weight)];
  const plain=memo('path-plain',x,()=>solve(x,s,baseline,256));
  const guided=memo('path-guided',[x,conditions],()=>solve(x,s,conditions,256));
  const a=at(plain,r),b=at(guided,r);
  const contourLines=memo('space-contours',r,()=>G.contours(x=>Math.exp(statistics(x,r,s).logP),r,3.15,32));
  map(0,0,G.timePaths({
    series:[{path:plain,color:palette.base},{path:guided,color:palette.guide}],
    r,end:finish,current:[a,b],contourLines
  }));
  keys(0,[[t('Base flow','기본 경로'),palette.base],[t('Guided flow','유도 경로'),palette.guide],
    [t('Shared start','공통 출발점'),palette.ref,'ring'],[t('Current time slice','현재 시각 단면'), '#678396','dashed']]);
  results(0,[[t('Generation time r','생성 시각 r'),fmt(r,3)],[t('Distance between current points','현재 두 점 사이 거리'),fmt(norm(sub(a,b)),3)]]);
}
function renderScore(s,t){
  const r=s.time, x=start(s), info=statistics(x,r,s);
  const delta=scale(info.guide,s.weight), total=add(info.score,delta);
  const probability=p=>Math.exp(statistics(p,r,s).logClass);

  const g=Math.min(30,92/Math.max(.01,norm(info.score),norm(delta),norm(total)));
  const origin=position(x), locate=v=>add(origin,[v[0]*g,-v[1]*g]);
  const b=locate(info.score);
  map(1,0,G.surface({density:probability,t:r,bound:2.85,maxDensity:1,n:22,
    color:palette.guide,verticalLabel:'p(c|x,r)',probe:x,filled:true,width:500,pixels:350}));
  map(1,1,sceneGrid()+probabilityContours(s,r)+axisLabels()+
    arrow(origin,locate(total),palette.waypoint,3.5,'6 4')+arrow(origin,b,palette.base,2.8)+
    arrow(b,locate(total),palette.guide,2.8)+dot(origin,4.5,palette.ref,'white'));
  keys(1,[[t('Base score s','기본 score s'),palette.base],[t('Weighted class gradient','가중 조건 기울기'),palette.guide],
    [t('Combined score','합성 score'),palette.waypoint,'dashed'],
    [t('Equal-probability lines','같은 확률을 잇는 선'),'#9baab2','dashed']]);
  results(1,[[t('Target probability at probe','관측점에서의 목표 확률'),percent(Math.exp(info.logClass))],
    [t('Weighted class vector length','가중 조건 벡터 길이'),fmt(norm(delta)),palette.guide]]);
}
function sampleDensity(points){
  const h=.30, coefficient=1/(points.length*2*Math.PI*h*h);
  return ([x,y])=>coefficient*points.reduce((total,[a,b])=>total+Math.exp(-((x-a)**2+(y-b)**2)/(2*h*h)),0);
}
function renderTiming(s,t){
  const starts=sample(2,s,128), conditions=[guide(s.target,s.weight)];
  const split=s.onsetStep, onset=finish*split/timingSteps;
  const early=memo('cloud-early',[s.seed,conditions],
    ()=>starts.map(x=>end(solve(x,s,conditions,2*timingSteps))));
  const late=memo('cloud-late',[s.seed,split,conditions],()=>{
    if(split===0||s.weight===0)return early;
    // Both runs use the same grid. Use one-sided fields across the switch,
    // so neither Heun step evaluates a field from the other interval.
    const plain=memo('cloud-prefix',[s.seed,split],
      ()=>starts.map(x=>end(integrate(x,onset,2*split,options(s,baseline)))));
    if(split===timingSteps)return plain;
    const guided=options(s,conditions);
    return plain.map(x=>end(integrate(x,finish,2*(timingSteps-split),guided,'heun',onset)));
  });
  const surfaces=memo('timing-surfaces',[s.seed,split,conditions,t('en','ko')],()=>{
    const density=[sampleDensity(early),sampleDensity(late)], bound=3;
    let peak=0;
    for(const fn of density)for(let j=0;j<=48;j++)for(let i=0;i<=48;i++){
      peak=Math.max(peak,fn([-bound+2*bound*i/48,-bound+2*bound*j/48]));
    }
    const ceiling=Math.ceil(2*peak+.02)/2;
    return density.map((fn,i)=>G.surface({density:fn,t:finish,bound,maxDensity:ceiling,n:28,
      verticalLabel:t('Density','밀도'),color:palette.guide,points:i===0?early:late,filled:true,width:500,pixels:350}));
  });
  map(2,0,surfaces[0]);
  map(2,1,surfaces[1]);
  const a=rate(early,s),b=rate(late,s);
  const spread=x=>x===null?'—':fmt(x,3);
  results(2,[[t('Target share · early → delayed','목표 영역 비율 · 처음 → 늦게'),percent(a.share)+' → '+percent(b.share),palette.guide],
    [t('Spread in target · early → delayed','목표 영역 산포 · 처음 → 늦게'),spread(a.spread)+' → '+spread(b.spread)]]);
  keys(2,[[t('Estimated endpoint density','도착점의 추정 밀도'),palette.guide],
    [t('One shared vertical scale','두 그림의 세로 눈금 동일'),'#788b98','dashed']]);
}
function conditionsOf(s){
  return [guide('right',s.weight),region(s.radius,s.waypointWeight),guide('left',s.leftWeight)].slice(0,s.conditionCount);
}
function renderConditions(s,t){
  const x=start(s),r=s.time, conditions=conditionsOf(s);
  const terms=guidanceTerms(x,r,options(s,conditions));
  const sum=terms.reduce((v,term)=>add(v,term.vector),[0,0]);
  const partial=terms.reduce((arr,term)=>[...arr,add(arr.at(-1),term.vector)],[[0,0]]);
  const strength=terms.reduce((a,term)=>a+norm(term.vector),0);
  const g=Math.min(27,84/Math.max(.001,...partial.map(norm),...terms.map(term=>norm(term.vector))));
  const origin=position(x), locate=v=>add(origin,[v[0]*g,-v[1]*g]);
  const marks=conditions.length>=2?'<circle cx="'+position(waypoint)[0]+'" cy="'+position(waypoint)[1]+'" r="'+fmt(s.radius*57,1)+
    '" fill="#15766e12" stroke="'+palette.waypoint+'" stroke-width="1.5" stroke-dasharray="5 4"/>'+
    dot(position(waypoint),4,palette.waypoint,'white'): '';
  map(3,0,sceneGrid()+clusters(s,r,t)+marks+
    arrow(origin,locate(sum),palette.ref,4,'6 4')+
    terms.map((term,i)=>arrow(locate(partial[i]),locate(partial[i+1]),conditionColors[i],2.6)).join('')+
    dot(origin,5,palette.ref,'white')+
    (terms.length?line([20,278],[70,278],palette.ref,1.5)+
      text(20,298,t('Scale bar = ','눈금 = ')+fmt(50/g,1)+t(' score units',' (score 단위)')):''));
  const starts=sample(3,s,96);
  const points=memo('compound-cloud',[s.seed,conditions],()=>starts.map(p=>end(solve(p,s,conditions))));
  const plain=memo('compound-baseline',s.seed,()=>starts.map(p=>end(solve(p,s,baseline))));
  const right={...s,target:'right'};
  map(3,1,sceneGrid()+boundary(right,finish)+clusters(s,finish,t)+marks+
    plain.map(p=>dot(position(p),2.8,'none','#8197a6',.62)).join('')+groupedEndpoints(points,right));
  const labels=[t('Right cluster','오른쪽 군집'),t('Waypoint','경유 영역'),t('Left cluster','왼쪽 군집')];
  const termMetrics=terms.map((term,i)=>[labels[i]+' ‖Δs'+['₁','₂','₃'][i]+'‖',fmt(norm(term.vector)),conditionColors[i]]);
  results(3,[...termMetrics,[t('Net ‖Δs‖ / sum of arrow lengths','합성 벡터 길이 / 개별 길이 합'),strength>0?percent(norm(sum)/strength):'—'],
    [t('Endpoints on the right','오른쪽 도착 비율'),percent(rate(points,right).share),palette.guide]]);
  keys(3,[...terms.map((_,i)=>[labels[i],conditionColors[i]]),[t('Resultant guidance','합성 유도 벡터'),palette.ref,'dashed'],
    [t('Unguided endpoints','기본 경로 도착점'),'#8197a6','ring']]);
}
const bendH=.14;
function bendPath(s){
  const x=start(s), conditions=[guide(s.target,s.weight)];
  return memo('bend-guided',[x,conditions],()=>solve(x,s,conditions,512));
}
export const bendPoint=s=>at(bendPath(s),s.time);
function localEuler(path,r,opts){
  const now=at(path,r), exact=at(path,r+bendH), dyn=acceleration(now,r,opts);
  const euler=add(now,scale(dyn.v,bendH));
  return {now,exact,dyn,euler,error:norm(sub(euler,exact)),leading:.5*bendH**2*norm(dyn.a)};
}
function drawBendProfile(profile,current,r,t){
  const maximum=Math.max(.001,...profile.flatMap(p=>[p.error,p.leading]),current.error,current.leading);
  const X=t=>56+t/.84*610, Y=e=>130-100*e/maximum;
  let markup=rect(0,0,700,170,'#f8fafb');
  for(const v of [0,maximum/2,maximum]){
    markup+=line([56,Y(v)],[666,Y(v)],'#d9e3e9')+text(48,Y(v)+4,fmt(v,3),palette.muted,'end');
  }
  for(const v of [0,.21,.42,.63,.84])markup+=text(X(v),153,fmt(v),palette.muted,'middle');
  markup+=text(685,154,'r',palette.muted,'end')+text(56,19,t('Error magnitude','오차 크기'));
  markup+=poly(profile.map(p=>[X(p.r),Y(p.leading)]),palette.muted,1.8,'5 4');
  markup+=poly(profile.map(p=>[X(p.r),Y(p.error)]),palette.dpm,2.4);
  markup+=line([X(r),25],[X(r),130],'#7d8f9e',1.2,'3 4')+
    dot([X(r),Y(current.error)],4.5,palette.dpm,'white')+dot([X(r),Y(current.leading)],4.5,'white',palette.muted);
  map(4,2,markup);
}
function renderBend(s,t){
  const x=start(s), r=s.time, h=bendH, opts=options(s);
  const plain=memo('bend-plain',x,()=>solve(x,s,baseline,512));
  const path=bendPath(s);
  const local=localEuler(path,r,opts), {now,exact,dyn,euler}=local;
  const denominator=mag2(dyn.v,dyn.v);
  const normal=denominator>1e-10?sub(dyn.a,scale(dyn.v,mag2(dyn.a,dyn.v)/denominator)):[0,0];
  const segment=[{x:now,r},...path.filter(p=>p.r>r&&p.r<r+h),{x:exact,r:r+h}];
  map(4,0,G.timePaths({
    series:[{path:plain,color:palette.base},{path,color:palette.guide}],
    r,end:finish,current:[at(plain,r),now],segment,trial:{x:euler,r:r+h}
  }));
  const center=[250,168], extent=Math.max(.04,norm(sub(exact,now)),norm(sub(euler,now)));
  const gain=105/extent, project=p=>add(center,[(p[0]-now[0])*gain,(now[1]-p[1])*gain]);
  const normalScale=Math.min(10,62/Math.max(.001,norm(normal)));
  map(4,1,rect(0,0,500,320,'#f8fafb')+line([36,168],[464,168],'#d9e3e9')+
    line([250,39],[250,291],'#d9e3e9')+
    poly(segment.map(p=>project(p.x)),palette.guide,3.2)+
    arrow(center,project(euler),palette.dpm,2.3,'5 4')+
    line(project(euler),project(exact),palette.ref,1.8,'3 3')+
    arrow(center,add(center,[normalScale*normal[0],-normalScale*normal[1]]),palette.waypoint)+
    dot(center,4.5,palette.ref,'white')+dot(project(exact),5,palette.guide,'white')+
    dot(project(euler),5,'white',palette.dpm)+
    text(18,26,t('Local view · same r+h','선택 지점 확대 · 같은 도착 시각 r+h'))+
    text(18,300,t('Zoom radius ','확대 반경 ')+fmt(extent,3)));
  const profile=memo('bend-profile',[x,opts.conditions],()=>Array.from({length:57},(_,i)=>{
    const time=i*.015;
    return {r:time,...localEuler(path,time,opts)};
  }));
  drawBendProfile(profile,local,r,t);
  results(4,[[t('Current interval','현재 시간 구간'),fmt(r)+' → '+fmt(r+h)],
    [t('Measured Euler error','Euler 실제 오차'),sci(local.error),palette.dpm],
    [t('Leading estimate ½h²‖ẍ‖','가속도로 추정한 오차'),sci(local.leading)],
    [t('Normal acceleration','수직 가속도'),fmt(norm(normal)),palette.waypoint]]);
  keys(4,[[t('Unguided path','기본 경로'),palette.base,'dashed'],[t('Refined guided path','정밀 유도 경로'),palette.guide],
    [t('Euler step and measured error','Euler 스텝과 실제 오차'),palette.dpm],
    [t('Leading error estimate','오차 선도항'),palette.muted,'dashed'],
    [t('Normal acceleration','수직 가속도'),palette.waypoint]]);
}
function renderStep(s,t){
  const x=start(s), r=s.time, h=s.h, next=r+h, opts=options(s);
  const k1=field(x,r,opts), trial=add(x,scale(k1,h)), k2=field(trial,next,opts);
  const second=add(trial,scale(k2,h));
  const points=methods.map((name,i)=>end(integrate(x,next,i===1?2:1,opts,name,r)));
  const ref=end(integrate(x,next,256,opts,'heun',r));
  const errors=points.map(p=>norm(sub(p,ref)));
  const selected=s.stepView, ratio=alpha(next)/alpha(r), scaledPoint=scale(x,ratio);
  const intermediate=selected===1?[trial,second]:selected===2?[scaledPoint]:[];
  const extent=Math.max(.003,...[...points,...intermediate,ref].map(p=>norm(sub(p,x))));
  const center=[235,162], gain=107/extent;
  const project=p=>add(center,[(p[0]-x[0])*gain,(x[1]-p[1])*gain]);
  const landing=project(points[selected]), trialP=project(trial), secondP=project(second);
  const color=solverColors[selected];
  const label=(p,mark,ink=palette.muted,offset=-9)=>text(clamp(p[0]+8,24,443),clamp(p[1]+offset,53,267),mark,ink);
  let diagram=rect(0,0,500,320,'#f8fafb')+line([37,162],[463,162],'#e1e8ed')+
    line([235,45],[235,278],'#e1e8ed')+text(18,26,names[selected],palette.ref);
  if(selected===1){
    diagram+=arrow(center,trialP,palette.base,2.5)+label(trialP,'hk₁',palette.base,21)+
      arrow(trialP,secondP,palette.guide,2.5,'5 4')+label(secondP,'hk₂',palette.guide,-24)+
      line(landing,secondP,'#8795a0',1.4,'3 4')+dot(trialP,4,'white',palette.base)+
      text(18,299,t('Heun advances by the average of the two slopes','두 기울기의 평균으로 한 스텝 이동'));
  }else if(selected===2){
    const intermediateP=project(scaledPoint);
    diagram+=arrow(center,intermediateP,palette.muted,2.3,'5 4')+
      arrow(intermediateP,landing,color,2.4,'5 4')+dot(intermediateP,4,'white',palette.muted)+
      label(intermediateP,'α(r+h) / α(r) · x')+
      text(18,299,t('Linear VP update, then a fixed-noise correction','VP 선형항을 먼저 계산하고 고정 잡음항을 보정'));
  }else{
    diagram+=label(trialP,'hk₁',palette.base)+
      text(18,299,t('Continue along the initial slope for the full step','출발점의 기울기로 구간 전체를 이동'));
  }
  diagram+=arrow(center,landing,color,3)+(selected===1?label(landing,'xₕ',color):'')+
    dot(center,4.5,palette.ref,'white')+dot(landing,4.7,color,'white');
  map(5,0,diagram);
  const magnify=Math.max(1e-7,...errors)*1.18;
  const zoom=p=>[250+(p[0]-ref[0])*115/magnify,160-(p[1]-ref[1])*115/magnify];
  map(5,1,rect(0,0,500,320,'#f6f9fb')+line([112,160],[388,160],'#c5d2dc')+line([250,23],[250,294],'#c5d2dc')+
    points.map((p,i)=>line(zoom(ref),zoom(p),solverColors[i],i===selected?3:1.6)+
      dot(zoom(p),i===selected?6.3:4.3,solverColors[i],'white')).join('')+
    dot(zoom(ref),3,'white',palette.ref)+text(18,26,t('Center = refined endpoint','중앙 = 정밀 적분 끝점'))+
    text(18,298,t('Zoom radius ','확대 반경 ')+sci(magnify)));
  results(5,names.map((name,i)=>[name+' · '+(i===1?'2':'1')+' NFE',sci(errors[i]),solverColors[i]]));
  keys(5,[...names.map((name,i)=>[name,solverColors[i]]),[t('Refined Heun endpoint','정밀 Heun 끝점'),palette.ref,'ring']]);
}
function errorStudy(s,starts,w){
  const opts=options(s,[guide(s.target,w)]);
  const refs=starts.map(x=>integrate(x,finish,1536,opts,'heun'));
  const table=methods.map(method=>budgets.map(n=>starts.map(x=>integrate(x,finish,n,opts,method))));
  const endpointError=table.map(row=>row.map(paths=>rmsAt(paths,refs,finish)));
  return {refs,table,endpointError};
}
function rmsAt(paths,refs,r){
  const error=paths.reduce((sum,path,i)=>sum+norm(sub(at(path,r),at(refs[i],r)))**2,0);
  return Math.sqrt(error/paths.length);
}
function drawErrorTimeline(study,j,t){
  const timeline=Array.from({length:81},(_,i)=>finish*i/80);
  const traces=study.table.map(row=>timeline.map(r=>rmsAt(row[j],study.refs,r)));
  const limit=Math.max(.0001,...traces.flat());
  const X=r=>65+406*r/finish, Y=v=>260-220*v/limit;
  let markup=rect(0,0,500,320,'#f8fafb');
  for(let i=0;i<=4;i++){
    const v=i*limit/4, r=i*finish/4;
    markup+=line([65,Y(v)],[471,Y(v)],'#dbe5eb')+
      text(55,Y(v)+4,fmt(v,3),palette.muted,'end')+text(X(r),282,fmt(r),palette.muted,'middle');
  }
  markup+=text(17,23,t('Position RMSE','위치 RMSE'))+text(470,303,t('Generation time r','생성 시각 r'),palette.muted,'end');
  traces.forEach((trace,i)=>{
    markup+=poly(trace.map((e,k)=>[X(timeline[k]),Y(e)]),solverColors[i],2.3)+
      dot([X(finish),Y(trace.at(-1))],4.5,solverColors[i],'white');
  });
  map(6,1,markup);
}
function renderBudget(s,t){
  const starts=sample(6,s,16);
  const plain=memo('error-baseline',s.seed,()=>errorStudy(s,starts,0));
  const current=s.weight===0?plain:memo('error-guided',[s.seed,s.target,s.weight],()=>errorStudy(s,starts,s.weight));
  const log=x=>Math.log10(Math.max(x,1e-9));
  const logs=[...plain.endpointError.flat(),...current.endpointError.flat()].map(log);
  const lo=Math.floor(Math.min(...logs)),hi=Math.max(lo+1,Math.ceil(Math.max(...logs)));
  const X=n=>66+406*Math.log(n/budgets[0])/Math.log(budgets.at(-1)/budgets[0]);
  const Y=v=>262-219*(v-lo)/(hi-lo);
  let plot=rect(0,0,500,320,'#f8fafb');
  for(let y=lo;y<=hi;y++){
    plot+=line([66,Y(y)],[472,Y(y)],'#dbe5eb')+text(55,Y(y)+4,'1e'+y,palette.muted,'end');
  }
  for(const n of budgets)plot+=text(X(n),283,n,palette.muted,'middle');
  plot+=line([X(s.budget),38],[X(s.budget),262],'#8198a7',1,'4 4')+
    text(17,23,t('Endpoint RMSE','끝점 RMSE'))+text(472,307,'NFE',palette.muted,'end');
  if(s.weight!==0)plain.endpointError.forEach((points,i)=>{
    plot+=poly(points.map((v,j)=>[X(budgets[j]),Y(log(v))]),solverColors[i],1.5,'5 4',.60);
  });
  current.endpointError.forEach((points,i)=>{
    plot+=poly(points.map((v,j)=>[X(budgets[j]),Y(log(v))]),solverColors[i],2.5);
  });
  const j=budgets.indexOf(s.budget);
  current.endpointError.forEach((p,i)=>{plot+=dot([X(s.budget),Y(log(p[j]))],4.3,solverColors[i],'white');});
  map(6,0,plot);
  drawErrorTimeline(current,j,t);
  results(6,names.map((name,i)=>[name+' · '+s.budget+' NFE',sci(current.endpointError[i][j]),solverColors[i]]));
  keys(6,[...names.map((name,i)=>[name,solverColors[i]]),
    ...(s.weight!==0?[[t('ω = 0, left plot','ω = 0 · 왼쪽 그래프'),palette.ref,'dashed']]:[])]);
}
const galleryX=[-2.07,2.07];
const desk=[0,-.03];
const galleryZones=galleryX.map(x=>({left:x-.70,right:x+.70,bottom:1.24,top:2.49}));
const hallOutline=[
  [-3.43,-2.18],[-.9,-2.18],[-.9,-2.62],[.9,-2.62],[.9,-2.18],[3.43,-2.18],
  [3.43,1.63],[2.78,1.63],[2.78,2.51],[1.36,2.51],[1.36,1.63],
  [-1.36,1.63],[-1.36,2.51],[-2.78,2.51],[-2.78,1.63],[-3.43,1.63]
];
function hallRect(left,bottom,right,top,fill,stroke){
  const [x,y]=position([left,top]), [x2,y2]=position([right,bottom]);
  return rect(x,y,x2-x,y2-y,fill,stroke);
}
function galleryCounts(points){
  return galleryZones.map(zone=>points.filter(([x,y])=>
    x>=zone.left&&x<=zone.right&&y>=zone.bottom&&y<=zone.top).length);
}

function galleryPlan(s,t,counts){
  const selected=s.target==='right'?1:0;
  let scene=rect(0,0,500,320,'#f8fafb')+
    '<polygon points="'+hallOutline.map(position).map(coord).join(' ')+'" fill="#fff" stroke="#8294a0" stroke-width="1.5"/>'+
    hallRect(-1.30,-2.16,1.30,-1.42,'#f0f3f5','none')+
    hallRect(-.88,-2.60,.88,-2.20,'#eef3f6','none')+
    line(position([-3.43,-1.42]),position([3.43,-1.42]),'#d7e0e6',1,'4 5');
  galleryZones.forEach((zone,i)=>{
    const [x,y]=position([galleryX[i],2.30]);
    scene+=hallRect(zone.left,zone.bottom,zone.right,zone.top,i===selected?'#eaf0f3':'#f4f6f7','#aebdc6')+
      text(x,y,i?t('Gallery B','전시실 B'):t('Gallery A','전시실 A'),palette.ref,'middle');
    if(counts)scene+=text(x,y+16,counts[i]+t(' inside','명 도착'),palette.muted,'middle');
  });
  const [deskX,deskY]=position(desk);
  scene+=hallRect(-.15,-.13,.15,.09,'#e7ecef','#a9b8c1')+
    text(76,145,t('Information desk','중앙 안내 지점'),palette.muted)+line([190,148],[deskX-11,deskY-2],'#aebdc6');
  if(s.waypoint){
    const color=s.time>.22&&s.time<.82?palette.waypoint:'#afbec7';
    scene+='<circle cx="'+deskX+'" cy="'+fmt(deskY,1)+'" r="'+fmt(s.radius*57,1)+
      '" fill="none" stroke="'+color+'" stroke-dasharray="4 4" stroke-width="1.2"/>';
  }
  return scene+text(76,279,t('Entrance lobby','입구 로비'),palette.ref)+text(250,303,t('Entry','입구'),palette.muted,'middle');
}
function ensembleRms(a,b){
  return Math.sqrt(a.reduce((sum,p,i)=>sum+norm(sub(p,b[i]))**2,0)/a.length);
}
function ensembleSpread(points){
  const mean=scale(points.reduce(add,[0,0]),1/points.length);
  return Math.sqrt(points.reduce((sum,p)=>sum+norm(sub(p,mean))**2,0)/points.length);
}
function renderCrowd(s,t){
  const config={...s,centers:galleryX.map(x=>[x,2.10]),spread:.38};
  const galleryTerm=guide(s.target,s.weight);
  const deskTerm={type:'region',center:desk,radius:s.radius,weight:s.waypointWeight,window:[.22,.82]};
  const directTerms=[galleryTerm],combinedTerms=[galleryTerm,...(s.waypoint?[deskTerm]:[])];
  const starts=memo('synthesis-start',s.seed,()=>startCloud(s,48).map(([x,y])=>
    [clamp(.62*x,-1.29,1.29),clamp(-1.80+.19*y,-2.15,-1.42)]));
  const modelSignature=[s.seed,combinedTerms];
  const directRef=memo('synthesis-gallery-ref',[s.seed,directTerms],()=>starts.map(x=>solve(x,config,directTerms,320)));
  const combinedRef=memo('synthesis-combined-ref',modelSignature,
    ()=>s.waypoint?starts.map(x=>solve(x,config,combinedTerms,320)):directRef);
  const integrationSignature=[modelSignature,s.budget,s.method];
  const approx=memo('synthesis-solver',integrationSignature,()=>starts.map(x=>solve(x,config,combinedTerms,s.budget,s.method)));
  const r=s.time;
  const directAt=directRef.map(p=>at(p,r)),combinedAt=combinedRef.map(p=>at(p,r)),approxAt=approx.map(p=>at(p,r));
  const directOpts=options(config,directTerms),combinedOpts=options(config,combinedTerms);

  let fieldScene=galleryPlan(s,t);
  for(let gx=-2.75;gx<=2.76;gx+=.55)for(let gy=-1.17;gy<=1.16;gy+=.46){
    const x=[gx,gy],base=field(x,r,directOpts),change=sub(field(x,r,combinedOpts),base),anchor=position(x);
    const moved=add(anchor,[12*base[0]/Math.max(2,norm(base)),-12*base[1]/Math.max(2,norm(base))]);
    fieldScene+=arrow(anchor,moved,palette.base,1.1);
    if(norm(change)>.08){
      const displacement=scale(change,12/Math.max(2,norm(change)));
      fieldScene+=arrow(moved,add(moved,[displacement[0],-displacement[1]]),palette.waypoint,1.5);
    }
  }
  map(7,0,fieldScene);

  const counts=galleryCounts(combinedAt),finalCounts=galleryCounts(combinedRef.map(end));
  let ensemble=galleryPlan(s,t,counts);
  const step=2;
  for(let i=0;i<starts.length;i+=8){
    const remaining=combinedRef[i].filter((p,j)=>p.r>r&&j%4===0).map(p=>p.x);
    ensemble+=poly([combinedAt[i],...remaining,end(combinedRef[i])].map(position),palette.waypoint,1,'3 4',.40);
  }
  for(let i=0;i<starts.length;i++){
    if(i%step===0){
      ensemble+=poly(pathUntil(directRef[i],r).map(position),palette.base,1.05,'',.30);
      ensemble+=poly(pathUntil(combinedRef[i],r).map(position),palette.waypoint,1.25,'',.43);
    }
    const direct=position(directAt[i]),combined=position(combinedAt[i]);
    ensemble+=dot(direct,2.3,palette.base,'none',.72)+dot(combined,2.65,palette.waypoint,'white',.90);
  }
  map(7,1,ensemble);

  const timeline=Array.from({length:41},(_,i)=>i*finish/40);
  const history=memo('synthesis-history',integrationSignature,()=>timeline.map(tr=>{
    const direct=directRef.map(p=>at(p,tr)),both=combinedRef.map(p=>at(p,tr)),numeric=approx.map(p=>at(p,tr));
    return {
      conditionEffect:ensembleRms(direct,both),solverError:ensembleRms(numeric,both),
      directSpread:ensembleSpread(direct),combinedSpread:ensembleSpread(both)
    };
  }));
  function plotTimeSeries(node,series,colors,title,yMax){
    const left=66,right=767,top=32,bottom=222;
    const X=x=>left+(right-left)*x/finish;
    const Y=y=>bottom-(bottom-top)*y/yMax;
    let output=rect(0,0,800,270,'#f8fafb');
    for(let k=0;k<=4;k++){
      const y=yMax*k/4, tick=finish*k/4;
      output+=line([left,Y(y)],[right,Y(y)],'#dde6ec',.9)+text(left-9,Y(y)+4,fmt(y,3),palette.muted,'end');
      output+=text(X(tick),245,fmt(tick,2),palette.muted,'middle');
    }
    output+=text(20,21,title,palette.ref)+text(762,260,t('Generation time r','생성 시각 r'),palette.muted,'end');
    const mark=X(r);
    output+=line([mark,top],[mark,bottom],'#98aab6',1,'4 4');
    series.forEach(({key,current},i)=>{
      output+=poly(history.map((row,j)=>[X(timeline[j]),Y(row[key])]),colors[i],2.6);
      output+=dot([mark,Y(current)],4.2,colors[i],'white');
    });
    map(7,node,output);
  }
  const conditionEffect=ensembleRms(directAt,combinedAt),solverError=ensembleRms(approxAt,combinedAt);
  const directSpread=ensembleSpread(directAt),combinedSpread=ensembleSpread(combinedAt);
  plotTimeSeries(2,[{key:'conditionEffect',current:conditionEffect},{key:'solverError',current:solverError}],[palette.waypoint,palette.guide],
    t('RMS distance · desk effect and numerical error','RMS 거리 · 안내 지점 경유 효과와 수치 오차'),
    Math.max(.04,conditionEffect,solverError,...history.flatMap(p=>[p.conditionEffect,p.solverError]))*1.10);
  plotTimeSeries(3,[{key:'directSpread',current:directSpread},{key:'combinedSpread',current:combinedSpread}],[palette.base,palette.waypoint],
    t('Spread · gallery only vs gallery and desk','산포 · 전시실만 선택 vs 안내 지점 경유'),
    Math.max(.2,directSpread,combinedSpread,...history.flatMap(p=>[p.directSpread,p.combinedSpread]))*1.08);
  results(7,[
    [t('Gallery A / B now','현재 전시실 A / B'),counts.join(' / ')+t(' visitors','명')],
    [t('Gallery A / B at r = 0.985','r = 0.985에서 전시실 A / B'),finalCounts.join(' / ')+t(' visitors','명')],
    [t('Desk preference effect (RMS)','안내 지점 경유 효과 (RMS)'),fmt(conditionEffect,4),palette.waypoint],
    [t('Numerical RMSE at fixed conditions','동일 조건의 수치 RMSE'),fmt(solverError,4),palette.guide]
  ]);
  keys(7,[[t('Gallery only','전시실 선호만'),palette.base],
    [t('Gallery and optional desk preference','전시실 및 안내 지점 선호'),palette.waypoint],
    [t('Projected remainder of selected paths','일부 관람객의 남은 경로'),palette.waypoint,'dashed'],
    [t('Numerical error to the matched reference','같은 조건에서의 수치 오차'),palette.guide]]);
}
const renderers=[renderPaths,renderScore,renderTiming,renderConditions,renderBend,renderStep,renderBudget,renderCrowd];
export const render=(i,s,t)=>renderers[i](s,t);
