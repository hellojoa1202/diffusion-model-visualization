import { statistics, guidanceTerms, field, integrate, acceleration, startCloud, norm, sub, add, scale } from './model.js?v=guided-lab-20261209';

export const finish=.985;
export const budgets=[8,12,16,24,32,48,64,96];
export const names=['Euler','Heun','DPM-Solver-1'];
const methods=['euler','heun','dpm'];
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
function densityContours(s,r){
  const columns=48, rows=32;
  const grid=Array.from({length:columns+1},(_,i)=>Array.from({length:rows+1},(_,j)=>{
    const x=i*500/columns, y=j*320/rows;
    return {p:[x,y], density:Math.exp(statistics([(x-250)/57,(160-y)/57],r,s).logP)};
  }));
  const peak=Math.max(...grid.flat().map(q=>q.density));
  return [.16,.38,.68].map(fraction=>{
    const level=peak*fraction;
    let segments='';
    for(let i=0;i<columns;i++)for(let j=0;j<rows;j++){
      const cell=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];
      const edges=[];
      for(let k=0;k<4;k++){
        const a=cell[k],b=cell[(k+1)%4];
        if((a.density>=level)===(b.density>=level))continue;
        edges.push(add(a.p,scale(sub(b.p,a.p),(level-a.density)/(b.density-a.density))));
      }
      for(let k=0;k+1<edges.length;k+=2)segments+='M'+coord(edges[k])+'L'+coord(edges[k+1]);
    }
    return '<path d="'+segments+'" stroke="#9dafbb" stroke-width="1.2" fill="none"/>';
  }).join('');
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
function paintCloud(points,s){
  return points.map(x=>dot(position(x),2.6,statistics(x,finish,s).logClass>-Math.log(2)?palette.guide:palette.base,'none',.54)).join('');
}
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
function scalarHeat(probability){
  let background='';
  for(let y=0;y<320;y+=10)for(let x=0;x<500;x+=10){
    const p=probability([(x+5-250)/57,(160-y-5)/57]);
    const rgb=[Math.round(223+25*p),Math.round(239-18*p),Math.round(247-23*p)];
    background+=rect(x,y,10,10,'rgb('+rgb.join(',')+')');
  }
  return background;
}

function renderPaths(s,t){
  const x=start(s), r=s.time, conditions=[guide(s.target,s.weight)];
  const plain=memo('path-plain',x,()=>solve(x,s,baseline,256));
  const guided=memo('path-guided',[x,conditions],()=>solve(x,s,conditions,256));
  const a=at(plain,r),b=at(guided,r);
  map(0,0,sceneGrid()+memo('density-contours',r,()=>densityContours(s,r))+clusters(s,r,t)+axisLabels()+
    poly(pathUntil(plain,r).map(position),palette.base,3)+poly(pathUntil(guided,r).map(position),palette.guide,3)+
    dot(position(x),5,'white',palette.ref)+dot(position(a),5,palette.base,'white')+dot(position(b),5,palette.guide,'white'));
  keys(0,[[t('Base flow','기본 경로'),palette.base],[t('Guided flow','조건부 유도 경로'),palette.guide],
    [t('Shared start','공통 출발점'),palette.ref,'ring'],[t('Base density contours','기본 밀도 등고선'), '#9dafbb','ring']]);
  results(0,[[t('Generation time r','생성 시각 r'),fmt(r,3)],[t('Distance between current points','현재 두 점 사이 거리'),fmt(norm(sub(a,b)),3)]]);
}
function renderScore(s,t){
  const r=s.time, x=start(s), info=statistics(x,r,s);
  const delta=scale(info.guide,s.weight), total=add(info.score,delta);
  const heat=memo('posterior',[r,s.target],()=>scalarHeat(p=>Math.exp(statistics(p,r,s).logClass)));
  const g=Math.min(30,92/Math.max(.01,norm(info.score),norm(delta),norm(total)));
  const origin=position(x), locate=v=>add(origin,[v[0]*g,-v[1]*g]);
  const b=locate(info.score);
  map(1,0,heat+boundary(s,r)+axisLabels()+
    arrow(origin,locate(total),palette.waypoint,3.5,'6 4')+arrow(origin,b,palette.base,2.8)+
    arrow(b,locate(total),palette.guide,2.8)+dot(origin,4.5,palette.ref,'white'));
  keys(1,[[t('Base score s','기본 score s'),palette.base],[t('Weighted class gradient','가중 조건 기울기'),palette.guide],
    [t('Combined score','합성 score'),palette.waypoint,'dashed']]);
  results(1,[[t('Target probability at probe','관측점에서의 목표 확률'),percent(Math.exp(info.logClass))],
    [t('Class arrow length in score units','조건 기울기의 크기'),fmt(norm(delta)),palette.guide]]);
}
function renderTiming(s,t){
  const starts=sample(2,s,128), conditions=[guide(s.target,s.weight)];
  const early=memo('cloud-early',[s.seed,conditions],()=>starts.map(x=>end(solve(x,s,conditions))));
  const plain=memo('cloud-plain',[s.seed,s.onset],()=>starts.map(x=>
    s.onset===0?x:end(integrate(x,s.onset,Math.max(4,2*Math.ceil(64*s.onset)),options(s,baseline)))));
  const late=memo('cloud-late',[s.seed,s.onset,conditions],()=>plain.map(x=>
    s.onset===finish?x:end(integrate(x,finish,Math.max(4,2*Math.ceil(64*(finish-s.onset))),options(s,conditions),'heun',s.onset))));
  const frame=sceneGrid()+boundary(s,finish)+clusters(s,finish,t);
  map(2,0,frame+paintCloud(early,s));
  map(2,1,frame+paintCloud(late,s));
  const a=rate(early,s),b=rate(late,s);
  const spread=x=>x===null?'—':fmt(x,3);
  results(2,[[t('Target share · early → delayed','목표 영역 비율 · 처음 → 늦게'),percent(a.share)+' → '+percent(b.share),palette.guide],
    [t('Spread in target · early → delayed','목표 영역 산포 · 처음 → 늦게'),spread(a.spread)+' → '+spread(b.spread)]]);
  keys(2,[[t('Target side: posterior > 0.5','목표 쪽 · 목표 확률 > 0.5'),palette.guide],
    [t('Other side','반대쪽'),palette.base],[t('Equal class probability','군집 확률이 같은 경계'),'#788b98','dashed']]);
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
function renderBend(s,t){
  const x=start(s), conditions=[guide(s.target,s.weight)], r=s.time, h=.14;
  const plain=memo('bend-plain',x,()=>solve(x,s,baseline,512));
  const path=memo('bend-guided',[x,conditions],()=>solve(x,s,conditions,512));
  const now=at(path,r), exact=at(path,r+h), dyn=acceleration(now,r,options(s,conditions));
  const denominator=mag2(dyn.v,dyn.v);
  const normal=denominator>1e-10?sub(dyn.a,scale(dyn.v,mag2(dyn.a,dyn.v)/denominator)):[0,0];
  const euler=add(now,scale(dyn.v,h));
  const next=path.filter(p=>p.r>r&&p.r<r+h).map(p=>position(p.x));
  const anchor=position(now), displayScale=Math.min(11,60/Math.max(.001,norm(normal)));
  map(4,0,sceneGrid()+axisLabels()+poly(plain.map(p=>position(p.x)),palette.base,1.7,'5 5',.62)+
    poly(path.map(p=>position(p.x)),palette.guide,2,'',.38)+
    poly(pathUntil(path,r).map(position),palette.guide,2.5)+
    poly([anchor,...next,position(exact)],palette.guide,4)+
    line(anchor,position(euler),palette.dpm,2.7,'5 4')+
    line(position(euler),position(exact),palette.ref,1.6,'3 3')+
    arrow(anchor,add(anchor,[displayScale*normal[0],-displayScale*normal[1]]),palette.waypoint)+
    dot(anchor,4.5,palette.ref,'white')+dot(position(exact),5,palette.guide,'white')+
    dot(position(euler),5,'white',palette.dpm));
  results(4,[[t('At r → r+h','시각 r → r+h'),fmt(r)+' → '+fmt(r+h)],
    [t('Actual Euler displacement error','Euler 한 스텝 실제 오차'),sci(norm(sub(euler,exact))),palette.dpm],
    [t('Leading error ½h²‖ẍ‖','오차 선도항 ½h²‖ẍ‖'),sci(.5*h*h*norm(dyn.a))],
    [t('Normal acceleration','수직 가속도'),fmt(norm(normal)),palette.waypoint]]);
  keys(4,[[t('Unguided path','기본 경로'),palette.base,'dashed'],[t('Refined guided path','정밀 유도 경로'),palette.guide],
    [t('Euler tangent step','Euler 접선 한 스텝'),palette.dpm,'dashed'],[t('Normal acceleration','수직 가속도'),palette.waypoint]]);
}
function renderStep(s,t){
  const x=start(s), r=s.time, h=s.h, next=r+h, opts=options(s);
  const k1=field(x,r,opts), trial=add(x,scale(k1,h)), k2=field(trial,next,opts);
  const second=add(trial,scale(k2,h));
  const points=methods.map((name,i)=>end(integrate(x,next,i===1?2:1,opts,name,r)));
  const ref=end(integrate(x,next,256,opts,'heun',r));
  const errors=points.map(p=>norm(sub(p,ref)));
  const d=Math.max(.003,...[...points,second,ref].map(p=>norm(sub(p,x))));
  const center=[230,164], gain=119/d, project=p=>add(center,[(p[0]-x[0])*gain,(x[1]-p[1])*gain]);
  const trialP=project(trial), secondP=project(second);
  map(5,0,sceneGrid()+arrow(center,trialP,palette.base,3)+arrow(trialP,secondP,palette.guide,2.8,'5 4')+
    arrow(center,project(points[1]),palette.guide,3)+arrow(center,project(points[2]),palette.dpm,2.6)+
    dot(center,4.5,palette.ref,'white')+dot(trialP,4.4,palette.base,'white')+
    text(18,26,t('Start → Euler trial → second slope','출발점 → Euler 시험점 → 두 번째 기울기'))+
    text(clamp(trialP[0]+10,16,462),clamp(trialP[1]-10,40,295),'hk₁',palette.base)+
    text(clamp(secondP[0]+10,16,462),clamp(secondP[1]-9,40,295),'hk₂',palette.guide));
  const magnify=Math.max(1e-7,...errors)*1.18;
  const zoom=p=>[250+(p[0]-ref[0])*115/magnify,160-(p[1]-ref[1])*115/magnify];
  map(5,1,rect(0,0,500,320,'#f6f9fb')+line([112,160],[388,160],'#c5d2dc')+line([250,23],[250,294],'#c5d2dc')+
    points.map((p,i)=>line(zoom(ref),zoom(p),solverColors[i],2)+dot(zoom(p),5,solverColors[i],'white')).join('')+
    dot(zoom(ref),3,'white',palette.ref)+text(18,26,t('Center = refined endpoint','중앙 = 정밀 적분 끝점'))+
    text(18,298,t('Zoom radius ','확대 반경 ')+sci(magnify)));
  results(5,names.map((name,i)=>[name+' · '+(i===1?'2':'1')+' NFE',sci(errors[i]),solverColors[i]]));
  keys(5,names.map((name,i)=>[name,solverColors[i]]));
}
function errorStudy(s,starts,w){
  const opts=options(s,[guide(s.target,w)]);
  const refs=starts.map(x=>end(integrate(x,finish,1536,opts,'heun')));
  return methods.map(method=>budgets.map(n=>Math.sqrt(starts.reduce((sum,x,i)=>
    sum+norm(sub(refs[i],end(integrate(x,finish,n,opts,method))))**2,0)/starts.length)));
}
function renderBudget(s,t){
  const starts=sample(6,s,16);
  const plain=memo('error-baseline',s.seed,()=>errorStudy(s,starts,0));
  const current=s.weight===0?plain:memo('error-guided',[s.seed,s.target,s.weight],()=>errorStudy(s,starts,s.weight));
  const log=x=>Math.log10(Math.max(x,1e-9)), logs=[...plain.flat(),...current.flat()].map(log);
  const lo=Math.floor(Math.min(...logs)),hi=Math.max(lo+1,Math.ceil(Math.max(...logs)));
  const X=n=>66+406*Math.log(n/budgets[0])/Math.log(budgets.at(-1)/budgets[0]);
  const Y=v=>262-219*(v-lo)/(hi-lo);
  let plot=rect(0,0,500,320,'#f6f9fb');
  for(let y=lo;y<=hi;y++){
    plot+=line([66,Y(y)],[472,Y(y)],'#dbe5eb')+text(55,Y(y)+4,'1e'+y,palette.muted,'end');
  }
  for(const n of budgets)plot+=text(X(n),283,n,palette.muted,'middle');
  plot+=line([X(s.budget),38],[X(s.budget),262],'#8198a7',1,'4 4')+
    text(17,23,t('RMS endpoint error','RMS 끝점 오차'))+text(472,307,'NFE',palette.muted,'end');
  for(const [series,dash,width] of [[plain,'5 4',1.6],[current,'',2.6]]){
    series.forEach((points,i)=>{plot+=poly(points.map((v,j)=>[X(budgets[j]),Y(log(v))]),solverColors[i],width,dash);});
  }
  const j=budgets.indexOf(s.budget);
  current.forEach((p,i)=>{plot+=dot([X(s.budget),Y(log(p[j]))],4.3,solverColors[i],'white');});
  map(6,0,plot);
  results(6,names.map((name,i)=>[name+' · '+s.budget+' NFE',sci(current[i][j]),solverColors[i]]));
  keys(6,[...names.map((name,i)=>[name,solverColors[i]]),[t('Unguided baseline ω = 0','기본 모형 ω = 0'),palette.ref,'dashed']]);
}
function renderCrowd(s,t){
  const opts=[guide(s.target,s.weight),...(s.waypoint?[region(.92,.65)]:[])];
  const starts=sample(7,s,38);
  const ref=memo('crowd-reference',[s.seed,opts],()=>starts.map(x=>solve(x,s,opts,512)));
  const paths=memo('crowd-approx',[s.seed,opts,s.budget,s.method],()=>starts.map(x=>solve(x,s,opts,s.budget,s.method)));
  const r=s.time, colors=[palette.base,palette.guide];
  let scene=rect(0,0,500,320,'#edf4f7')+rect(19,20,462,281,'#f9fbfc','#93a8b6');
  const goals=statistics([0,0],finish,s).means;
  goals.forEach((goal,i)=>{
    const p=position(goal),selected=(s.target==='right')===Boolean(i);
    scene+=rect(p[0]-27,p[1]-18,54,36,selected?'#f6dadd':'#e1ecf2',colors[Number(selected)])+
      text(p[0],p[1]+4,i?t('Exit B','출구 B'):t('Exit A','출구 A'),palette.ref,'middle');
  });
  if(s.waypoint){
    const p=position(waypoint);
    scene+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="52" fill="#15766e0f" stroke="'+palette.waypoint+
      '" stroke-dasharray="5 4"/>'+text(p[0],p[1]+4,t('Waypoint','경유 영역'),palette.waypoint,'middle');
  }
  let error=0;
  const current=paths.map((path,i)=>{
    const p=at(path,r),q=at(ref[i],r);
    error+=norm(sub(p,q));
    scene+=poly(pathUntil(path,r).map(position),palette.base,i===0?2.8:.9,'',i===0?1:.26)+
      dot(position(p),i===0?5:2.8,palette.base,'white',i===0?1:.8);
    return p;
  });
  scene+=poly(pathUntil(ref[0],r).map(position),palette.guide,2.1,'5 4')+
    line(position(current[0]),position(at(ref[0],r)),palette.ref,1.8,'3 3')+
    dot(position(at(ref[0],r)),4.5,'white',palette.guide)+dot(position(starts[0]),4,'white',palette.ref);
  map(7,0,scene);
  results(7,[[t('Generation time r','모의 이동 시각 r'),fmt(r,3)],
    [t('Mean position gap from reference','기준 경로와의 평균 위치 차이'),sci(error/starts.length)],
    [t('Final share on preferred exit side','선호 출구 쪽 최종 도착 비율'),percent(rate(paths.map(end),s).share),palette.guide]]);
  keys(7,[[t('Selected solver','선택 적분기'),palette.base],[t('Reference for highlighted walker','강조한 보행자의 기준 경로'),palette.guide,'dashed']]);
}
const renderers=[renderPaths,renderScore,renderTiming,renderConditions,renderBend,renderStep,renderBudget,renderCrowd];
export const render=(i,s,t)=>renderers[i](s,t);
