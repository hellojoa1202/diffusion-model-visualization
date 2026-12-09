import {statistics,guidanceTerms,field,integrate,acceleration,startCloud,norm,sub,add,scale} from './model.js';
import {labels,formulas,extraFormulas,figTitles,explanations} from './content.js';
const ko=document.documentElement.lang==='ko';
const T=(en,kr)=>ko?kr:en;
document.documentElement.lang=ko?'ko':'en';
const title=T('Geometry and Numerical Dynamics of Guided Diffusion','Guidance의 기하학과 수치적 동역학');
document.title=title;
document.querySelector('#title').textContent=title;
document.querySelector(ko?'#language-ko':'#language-en').setAttribute('aria-current','page');
const end=.985;
const budgets=[8,12,16,24,32,48,64,96];
const weights=[0,1,2,3,4,5,6];
const states=Array.from({length:8},(_,i)=>({
  count:2,gap:1.9,spread:.44,weight:2.4,target:'right',seed:91,
  r:i===5?end:.72, px:.38,py:.5,ix:-.12,iy:.22,budget:24,method:'heun',
  onset:0,conditionCount:i===3||i===7?2:1,
  extra:[
    {type:'region',target:'left',weight:1.4,center:[-.6,.9],radius:1.2},
    {type:'component',target:'left',weight:.8,center:[.9,1.25],radius:.8},
    {type:'region',target:'right',weight:.7,center:[.3,-1.1],radius:1.4}
  ]
}));
const termColors=['#ac5156','#327966','#72568a','#267a9a'];
const colors=['#3e7496','#ac5156','#987020','#327966'];
const names=['Euler','Heun','DPM-Solver-1'];
const methods=['euler','heun','dpm'];
const $=s=>document.querySelector(s);
const plot=id=>{
  const el=$('#p'+id), ctx=el.getContext('2d');
  ctx.clearRect(0,0,400,300);
  ctx.font='12px system-ui';
  ctx.lineJoin='round';
  return ctx;
};
const flat=([x,y])=>[200+x*53,150-y*43];
const iso=([x,y],z=0)=>[200+39*x-24*y,217+12*x+13*y-z];
function line(ctx,points,color='#cbd9e1',width=1){
  ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
}
function dot(ctx,pos,color,radius=4){
  ctx.beginPath();ctx.arc(...pos,radius,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
}
function text(ctx,value,x,y,color='#4f677b'){ctx.fillStyle=color;ctx.fillText(value,x,y)}
function axes(ctx,project=flat){
  for(let j=-3;j<=3;j++){
    line(ctx,[project([-3,j]),project([3,j])],j?'#e4ecf0':'#afc0ce');
    line(ctx,[project([j,-3]),project([j,3])],j?'#e4ecf0':'#afc0ce');
  }
  text(ctx,'x',...project([3.24,0]));text(ctx,'y',...project([0,3.28]));
}
function arrow(ctx,start,v,color,gain=30){
  const vlen=norm(v), stop=add(start,scale([v[0],-v[1]],Math.min(gain,90/Math.max(.01,vlen))));
  line(ctx,[start,stop],color,2);
  const angle=Math.atan2(stop[1]-start[1],stop[0]-start[0]);
  if(vlen>.014) for(const d of [-.55,.55])
    line(ctx,[stop,add(stop,[-7*Math.cos(angle+d),-7*Math.sin(angle+d)])],color,1.5);
  return stop;
}
function heat(ctx,fn,max=1){
  for(let i=0;i<40;i++)for(let j=0;j<30;j++){
    const value=Math.max(0,Math.min(1,fn([(10*i+5-200)/53,(150-(10*j+5))/43])/max));
    ctx.fillStyle='rgba(50,117,157,'+(.85*Math.sqrt(value))+')';
    ctx.fillRect(i*10,j*10,10,10);
  }
}
function surface(ctx,fn,n=20,scaleZ=110,range=2.8,showAxes=true){
  const at=i=>range*(2*i/n-1);
  const rows=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
    const point=[at(i),at(j)],value=fn(point);return {pos:iso(point,scaleZ*value),value};
  }));
  if(showAxes)axes(ctx,iso);
  const faces=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)faces.push([i,j]);
  faces.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);
  for(const [i,j] of faces){
    const points=[rows[i][j],rows[i+1][j],rows[i+1][j+1],rows[i][j+1]];
    const value=Math.max(0,Math.min(1,points[0].value));
    ctx.beginPath();points.forEach(({pos},k)=>k?ctx.lineTo(...pos):ctx.moveTo(...pos));ctx.closePath();
    ctx.fillStyle='rgb('+(224-105*value)+' '+(239-58*value)+' '+(245-31*value)+')';ctx.fill();
    ctx.strokeStyle='#83a7bd';ctx.lineWidth=.45;ctx.stroke();
  }
}
function endpointInset(ctx,reference,results){
  const range=Math.max(.008,...results.map(x=>norm(sub(x,reference))))*1.25;
  const proj=x=>[200+105*(x[0]-reference[0])/range,150-105*(x[1]-reference[1])/range];
  line(ctx,[[65,150],[335,150]]);line(ctx,[[200,25],[200,270]]);
  results.forEach((x,i)=>{line(ctx,[proj(reference),proj(x)],colors[i],2);dot(ctx,proj(x),colors[i],6)});
  dot(ctx,proj(reference),'#1a303f',5);
  text(ctx,T('Inset radius ','확대 반경 ')+f(range,4),16,284);
}
function chart(ctx,ys,budget){
  const log=ys.flat().map(v=>Math.log10(Math.max(1e-14,v)));
  const lo=Math.floor(Math.min(...log)),hi=Math.ceil(Math.max(...log))+.01;
  const xy=(i,v)=>[59+i*43,250-(v-lo)*191/(hi-lo)];
  for(let j=0;j<=4;j++){
    const v=lo+(hi-lo)*j/4;
    line(ctx,[xy(0,v),xy(7,v)]);text(ctx,v.toFixed(1),18,xy(0,v)[1]+4);
  }
  methods.forEach((_,k)=>{
    const points=ys[k].map((v,i)=>xy(i,Math.log10(Math.max(1e-14,v))));
    line(ctx,points,colors[k],2.3);points.forEach((pt,i)=>dot(ctx,pt,colors[k],budgets[i]===budget?5:3));
  });
  budgets.forEach((n,i)=>text(ctx,String(n),51+i*43,271));
  text(ctx,'log₁₀ MSE',12,34);text(ctx,'NFE',344,287);
}

const controlsHelp={
  r:['Moves the time slice and markers.','현재 단면과 경로의 관측점을 옮깁니다.'],
  weight:['Scales the primary classifier gradient.','기본 군집 조건의 기울기를 몇 배 더할지 정합니다.'],
  target:['Changes which component is preferred.','어느 군집 방향을 선호할지 바꿉니다.'],
  conditionCount:['Adds or removes weighted gradients.','속도장에 합산할 조건 벡터의 개수를 바꿉니다.'],
  onset:['Delays guidance along the same initial cloud.','같은 초기 표본에서 유도를 시작하는 시각을 바꿉니다.'],
  budget:['Equal field calls for every solver.','적분기마다 동일한 속도장 평가 횟수를 사용합니다.'],
  method:['Changes the viewed solver or walker integration.','표시할 적분기 또는 군중 계산법을 바꿉니다.'],
  count:['Changes how many Gaussian components form the density.','혼합 밀도를 구성하는 가우시안 군집 수를 바꿉니다.'],
  gap:['Moves the clean component means apart or together.','깨끗한 데이터에서 군집 평균 사이의 간격을 바꿉니다.'],
  spread:['Changes each component’s clean standard deviation.','깨끗한 데이터에서 군집별 표준편차를 바꿉니다.'],
  seed:['Draws a new cloud for all comparisons in this experiment.','이 실험 안의 모든 비교에 사용할 초기 표본을 다시 뽑습니다.'],
  ix:['Moves the initial point horizontally.','출발점의 가로 위치를 바꿉니다.'],
  iy:['Moves the initial point vertically.','출발점의 세로 위치를 바꿉니다.'],
  px:['Moves the vector probe horizontally.','벡터를 계산할 관측점의 가로 위치를 바꿉니다.'],
  py:['Moves the vector probe vertically.','벡터를 계산할 관측점의 세로 위치를 바꿉니다.'],
  'term-type':['Switches between a class posterior and a spatial preference.','군집 사후확률 또는 공간 위치 선호를 선택합니다.'],
  'term-target':['Sets the preferred component for this condition.','이 조건이 선호할 군집을 선택합니다.'],
  'term-weight':['Scales this contribution before addition.','합산하기 전에 이 조건의 벡터에 곱하는 크기입니다.'],
  'term-x':['Moves the center of the preferred region along x.','선호 영역 중심의 가로 위치를 바꿉니다.'],
  'term-y':['Moves the center of the preferred region along y.','선호 영역 중심의 세로 위치를 바꿉니다.'],
  'term-radius':['A smaller radius changes the score faster with distance.','폭이 작을수록 중심에서 멀어질 때 기울기가 더 빠르게 커집니다.']
};
const help=key=>'<small class="control-help">'+T(...controlsHelp[key])+'</small>';
function control(key,title,input,caption=key){
  return '<label class="guided-control"><span>'+title+'</span>'+input+help(caption)+'</label>';
}
function slider(key,en,kr,min,max,step,caption){
  return control(key,T(en,kr)+' <output data-value="'+key+'"></output>',
    '<input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'">',caption);
}
function select(key,en,kr,opts,caption){
  return control(key,T(en,kr),'<select data-key="'+key+'">'+opts.map(([v,e,k])=>'<option value="'+v+'">'+T(e,k)+'</option>').join('')+'</select>',caption);
}
const numberOptions=values=>values.map(n=>[n,n,n]);
const time=()=>slider('r','Generation time','생성 시각',0,end,.005);
const weight=()=>slider('weight','Primary guidance ω','기본 유도 강도 ω',0,6,.2);
const targetOptions=[['right','Rightmost','가장 오른쪽'],['left','Leftmost','가장 왼쪽'],...Array.from({length:4},(_,i)=>[i+1,'Component '+(i+1),'군집 '+(i+1)])];
const condition=()=>select('target','Target component','표적 군집',targetOptions);
const conditionCount=()=>select('conditionCount','Number of conditions','조건 개수',numberOptions([0,1,2,3,4]));
const nfe=()=>select('budget','Field evaluations (NFE)','속도장 평가 횟수 (NFE)',numberOptions(budgets));
const solver=()=>select('method','Displayed solver','표시 적분기',methods.map((m,i)=>[m,names[i],names[i]]));
const sample=()=>'<div class="guided-control"><button type="button" data-seed>'+T('New initial cloud','초기 표본 다시 뽑기')+'</button>'+help('seed')+'</div>';
const initialControls=()=>slider('ix','Initial x','출발 x',-3,3,.05)+slider('iy','Initial y','출발 y',-3,3,.05);
const probeControls=()=>slider('px','Probe x','관측 x',-3,3,.05)+slider('py','Probe y','관측 y',-3,3,.05);
const modelControls=()=>slider('count','Components','군집 수',2,4,1)+slider('gap','Mean separation','군집 평균 간격',.7,2.4,.1)+slider('spread','Component spread','군집 표준편차',.24,.85,.01);
const onset=()=>slider('onset','Guidance start time','유도 시작 시각',0,.95,.025);
function termSettings(){
 return Array.from({length:3},(_,i)=>{
   const key='term-'+i+'-';
   return '<fieldset class="condition-editor" data-term-row="'+i+'"><legend style="color:'+termColors[i+1]+'">'+T('Condition ','조건 ')+(i+2)+'</legend><div class="controls">'
     +select(key+'type','Type','조건 종류',[['component','Component preference','군집 선호'],['region','Region preference','영역 선호']],'term-type')
     +slider(key+'weight','Weight','가중치',0,5,.1,'term-weight')
     +select(key+'target','Preferred component','선호 군집',targetOptions,'term-target')
     +slider(key+'x','Center x','중심 x',-2.5,2.5,.05,'term-x')
     +slider(key+'y','Center y','중심 y',-2.5,2.5,.05,'term-y')
     +slider(key+'radius','Region width','영역 폭',.55,2,.05,'term-radius')+'</div></fieldset>';
 }).join('');
}
const controls=[
 [modelControls(),time()+probeControls()+initialControls(),false],
 [condition()+weight(),time()+probeControls()+modelControls(),false],
 [condition()+weight()+onset(),time()+sample(),false],
 [conditionCount()+condition()+weight(),time()+probeControls()+modelControls()+sample(),true],
 [condition()+weight()+conditionCount(),time()+initialControls()+nfe(),false],
 [nfe()+weight()+condition(),time()+initialControls()+conditionCount(),false],
 [solver()+nfe()+weight()+conditionCount(),condition()+sample(),false],
 [solver()+nfe()+condition()+weight()+conditionCount(),time()+sample(),false]
];

const legend=items=>'<div class="legend">'+items.map(([name,color])=>'<span><i style="background:'+color+'"></i>'+name+'</span>').join('')+'</div>';
const diagram=(i)=>figTitles[i].map(([e,k],j)=>'<figure><figcaption class="graph-note">'+T(e,k)+'</figcaption><canvas id="p'+i+j+'" width="400" height="300" '+(j===1&&i<2||i===3&&j===0?'data-point="probe"':i===4&&j===0?'data-point="start"':'')+' role="img" aria-label="'+T(e,k)+'"></canvas></figure>').join('');
const usesStack=i=>i>=3;
function experimentMarkup([en,kr],i){
 const [quick,manual,visibleTerms]=controls[i], [heading,first,second,details]=explanations[i];
 return '<section id="s'+i+'" class="guided-figures"><div class="section-heading"><span class="number">'+
   (i===7?T('Extension','확장'):String(i+1)+'.')+'</span><div><h2>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+
   '</h2></div></div><div class="figure-layout"><div class="figure-visuals"><div class="demo-bar guided-controls"><div class="guided-control"><button type="button" data-play aria-pressed="false">'+T('Play experiment','실험 재생')+
   '</button><small class="control-help">'+(i===6?T('Sweeps NFE in this section.','이 번호의 NFE를 차례로 바꿉니다.'):T('Replays this experiment only.','이 번호만 처음부터 재생합니다.'))+
   '</small></div>'+quick+'</div>'+(visibleTerms?'<div class="condition-stack">'+termSettings()+'</div>':'')+
   '<div class="paired">'+diagram(i)+'</div><div id="legend'+i+'"></div><div class="readout" id="read'+i+'"></div>'+
   (i===3?'<div class="condition-evidence" id="condition-evidence"></div>':'')+
   '<details class="demo-settings"><summary>'+T('Controls and derivation','세부 조절과 수식 해설')+
   '</summary><div class="control-callout"><h3>'+T('Experiment settings','세부 조절')+'</h3><div class="controls guided-controls">'+manual+
   '</div>'+(usesStack(i)&&!visibleTerms?termSettings():'')+'</div><p class="math-reading derivation">'+T(...details)+
   '</p></details></div><div class="figure-notes"><h3>'+T(...heading)+'</h3><p class="key-point">'+T(...first)+
   '</p><div class="equations"><div class="equation"><math xmlns="http://www.w3.org/1998/Math/MathML">'+formulas[i]+
   '</math></div>'+(extraFormulas[i]?'<div class="equation"><math xmlns="http://www.w3.org/1998/Math/MathML">'+extraFormulas[i]+'</math></div>':'')+
   '</div><p class="math-reading">'+T(...second)+'</p></div></div></section>';
}

$('#contents').innerHTML=labels.map(([en,kr],i)=>'<a href="#s'+i+'"><span class="index-number">'+(i===7?T('Extension','확장'):String(i+1))+ '</span><span>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+'</span></a>').join('');
$('#main').innerHTML='<p class="eyebrow">'+T('DIFFUSION GEOMETRY','확산의 기하')+'</p><h1>'+title+'</h1><p class="intro">'+T('An analytic Gaussian mixture for Chapters 6–7. Follow how conditioning changes a vector, where the resulting flow carries a sample, and how accurately a solver computes that endpoint.','6–7장의 유도 생성과 수치 샘플링을 하나의 해석적 가우시안 혼합 모형에서 비교한다. 조건이 벡터를 바꾸고, 그 벡터가 경로를 바꾸며, 적분기가 도착점을 얼마나 정확히 계산하는지 살펴본다.')+'</p><ol class="roadmap">'+labels.slice(0,7).map(([en,kr],i)=>'<li><a href="#s'+i+'">'+T(en,kr)+'</a></li>').join('')+'</ol>'+
labels.map(experimentMarkup).join('')+
'<section class="course-references"><details class="reference-list"><summary>'+T('References and implementation','출처와 구현 방법')+'</summary><ul><li>Lecture 6 — Guidance and Controllable Generation</li><li>Lecture 7 — Sophisticated Solvers for Fast Sampling</li><li>Lu et al. (2022), <a href="https://arxiv.org/abs/2206.00927">DPM-Solver</a></li><li>Ho &amp; Salimans (2022), <a href="https://arxiv.org/abs/2207.12598">Classifier-Free Diffusion Guidance</a></li></ul><p>'+T('Analytic toy model, seeded shared samples, and browser-side numerical integration. Codex assisted with implementation and verification.','해석적 장난감 모형, 시드가 고정된 초기 표본, 브라우저 내 수치 적분. 구현 및 검증에 Codex 활용.')+'</p></details></section>';

function config(state,{weight=state.weight,count=state.conditionCount}={}){
 const {extra,...model}=state;
 const conditions=[{type:'component',target:state.target,weight},...extra].slice(0,count);
 return {...model,conditions};
}
const baseline=state=>config(state,{count:0});
const key=opts=>JSON.stringify([opts.count,opts.gap,opts.spread,opts.seed,opts.conditions]);
const cache=new Map();
function cached(name,k,make){
  if(cache.get(name)?.k!==k) cache.set(name,{k,value:make()});
  return cache.get(name).value;
}
const endpoint=path=>path.at(-1).x;
const trajectory=(point,opts,method='heun',n=1024)=>integrate(point,end,n,opts,method);
const f=(n,d=3)=>Number(n).toFixed(d);
const pointText=x=>'('+x.map(v=>f(v,2)).join(', ')+')';
const read=(i,s)=>$('#read'+i).textContent=(i===6?'':'t = '+f(states[i].r,3)+' · ')+s;
const makeLegend=(i,items)=>$('#legend'+i).innerHTML=legend(items);
const pairLegend=(i,items)=>makeLegend(i,items.map(([en,kr],j)=>[T(en,kr),colors[j]]));
const solverLegend=names.map((name,i)=>[name,colors[i]]);
function atTime(path,t){
  if(t<=path[0].r)return path[0];
  const last=path.at(-1);
  if(t>=last.r)return last;
  let lo=0,hi=path.length-1;
  while(hi-lo>1){
    const mid=(lo+hi)>>1;
    if(path[mid].r<=t)lo=mid;else hi=mid;
  }
  const a=path[lo],b=path[hi];
  return {r:t,x:add(a.x,scale(sub(b.x,a.x),(t-a.r)/(b.r-a.r)))};
}
function trail(ctx,path,project,color,r){
  const stride=Math.max(1,Math.floor(path.length/140));
  const points=path.filter((q,i)=>q.r<r&&i%stride===0).map(project);
  const current=project(atTime(path,r));
  line(ctx,[...points,current],color,2);
  dot(ctx,project(path[0]),'#24313d',3);
  dot(ctx,current,color,4.4);
}
function cloud(ctx,points,state,{color,drawAxes=true}={}){
  if(drawAxes){
    axes(ctx);
    statistics([0,0],state.r,state).means.forEach(x=>dot(ctx,flat(x),'#1b344d',3.1));
  }
  for(const x of points){
    const ink=color??(statistics(x,state.r,state).logClass>-Math.log(2)?'#ad5158aa':'#3e749698');
    dot(ctx,flat(x),ink,2.4);
  }
}
const probe=state=>[state.px,state.py];
const start=state=>[state.ix,state.iy];
const draws=(i,state)=>cached('draws'+i,key(baseline(state)),()=>startCloud(state));
const mean=x=>scale(x.reduce(add,[0,0]),1/x.length);
const cloudAt=(paths,r)=>paths.map(path=>atTime(path,r).x);
const dotProduct=(a,b)=>a[0]*b[0]+a[1]*b[1];
const vectorGain=(...vectors)=>Math.min(38,75/Math.max(1,...vectors.map(norm)));

function renderBaseline(state){
 const pos=probe(state), m=statistics(pos,state.r,state), opts=baseline(state);
 const density=x=>Math.exp(statistics(x,state.r,state).logP);
 const peak=Math.max(...m.means.map(density));
 const surfacePanel=plot('00');
 surface(surfacePanel,x=>density(x)/peak,21,98);
 dot(surfacePanel,iso(pos,98*density(pos)/peak),'#24313d',4);
 text(surfacePanel,'pₜ · '+T('height scale ','높이 환산 ')+f(peak),13,20);
 const ctx=plot('01');axes(ctx);
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)arrow(ctx,flat([i,j]),field([i,j],state.r,opts),'#a9bfce',11);
 const init=start(state);
 const history=cached('base-path',key(opts)+init,()=>trajectory(init,opts,'heun',240));
 trail(ctx,history,q=>flat(q.x),'#627b8e',state.r);
 const velocity=field(pos,state.r,opts);
 const gain=vectorGain(m.score,velocity);
 arrow(ctx,flat(pos),m.score,colors[0],gain);
 arrow(ctx,flat(pos),velocity,colors[1],gain);
 dot(ctx,flat(pos),'#24313d',3.5);
 read(0,T('Probe ','관측점 ')+pointText(pos)+' · pₜ = '+f(density(pos))+' · ‖score‖ = '+f(norm(m.score))+' · v = '+pointText(velocity));
}

function renderGeometry(state){
 const pos=probe(state), r=state.r;
 const m=statistics(pos,r,state), g=scale(m.guide,state.weight), sum=add(m.score,g);
 const surfacePanel=plot('10');
 surface(surfacePanel,x=>Math.exp(statistics(x,r,state).logClass),20,105);
 dot(surfacePanel,iso(pos,105*Math.exp(m.logClass)),'#24313d',4);
 text(surfacePanel,'p(c | x,t) · [0,1]',13,20);
 const ctx=plot('11');axes(ctx);
 const anchor=flat(pos), gain=vectorGain(m.score,g,sum);
 const corner=arrow(ctx,anchor,m.score,colors[0],gain);
 arrow(ctx,corner,g,colors[1],gain);
 arrow(ctx,anchor,sum,colors[2],gain);
 dot(ctx,anchor,'#24313d',3.5);
 const un=field(pos,r,baseline(state)), guided=field(pos,r,config(state));
 const inset=[100,251], vScale=vectorGain(un,guided);
 ctx.fillStyle='#fffdf5';ctx.fillRect(10,211,175,80);
 text(ctx,T('Generation velocity','생성 속도'),16,230);
 arrow(ctx,inset,un,'#8295a4',vScale);arrow(ctx,inset,guided,colors[3],vScale);
 read(1,'p(c | x,t) = '+f(Math.exp(m.logClass))+' · ‖'+T('guidance','유도 항')+'‖ = '+f(norm(g))+' · '+T('velocity ','속도 ')+pointText(un)+' → '+pointText(guided));
}

function switchedPath(x,state){
 const opts=config(state), begin=state.onset;
 if(begin<=0)return trajectory(x,opts,'heun',64);
 const plain=integrate(x,begin,Math.max(2,2*Math.ceil(begin*32)),baseline(state));
 const guided=integrate(endpoint(plain),end,Math.max(2,2*Math.ceil((end-begin)*32)),opts,'heun',begin);
 return [...plain,...guided.slice(1)];
}
function tiltedDensity(state){
 const {r,onset,weight}=state;
 const active=r>=onset?weight:0;
 const raw=x=>{
   const m=statistics(x,r,state);
   return Math.exp(m.logP+active*m.logClass);
 };
 const step=.16;
 let mass=0,targetMass=0;
 for(let i=-32;i<32;i++)for(let j=-32;j<32;j++){
   const x=[(i+.5)*step,(j+.5)*step];
   const y=raw(x);mass+=y;
   if(statistics(x,r,state).logClass>-Math.log(2))targetMass+=y;
 }
 return {density:x=>raw(x)/(mass*step**2),share:targetMass/mass};
}
function renderDensity(state){
 const r=state.r, samples=draws(2,state), un=baseline(state), opts=config(state);
 const plain=cached('plain-cloud',key(un),()=>samples.map(x=>trajectory(x,un,'heun',64)));
 const guided=cached('guided-cloud',key(opts)+state.onset,()=>samples.map(x=>switchedPath(x,state)));
 const points=cloudAt(guided,r);
 const density=tiltedDensity(state), left=plot('20');
 const peak=Math.max(.35,...statistics([0,0],r,state).means.map(density.density));
 surface(left,x=>density.density(x)/peak,22,96);
 text(left,'p̃ₜ · '+T('height scale ','높이 환산 ')+f(peak),13,20);
 cloud(plot('21'),points,state);
 const measure=data=>{
   const center=mean(data);
   const share=data.filter(x=>statistics(x,r,state).logClass>-Math.log(2)).length/data.length;
   const spread=Math.sqrt(data.reduce((s,x)=>s+norm(sub(x,center))**2,0)/data.length);
   return f(100*share,1)+'% / '+f(spread,2);
 };
 read(2,T('Tilted target mass ','가중 밀도의 표적 질량 ')+f(100*density.share,1)+'% · '+
   T('Target rate / RMS spread · baseline ','표적 표본 / RMS 산포 · 기본 ')+measure(cloudAt(plain,r))+' · '+T('guided ','유도 ')+measure(points));
}

function termName(term){
 if(term.type==='region')return T('Region ','영역 ')+pointText(term.center);
 const entry=targetOptions.find(([value])=>String(value)===String(term.target));
 return T(entry[1],entry[2]);
}
function renderMulti(state){
 const r=state.r,pos=probe(state),opts=config(state);
 const terms=guidanceTerms(pos,r,opts), vectors=terms.map(t=>t.vector);
 const sum=vectors.reduce(add,[0,0]),ctx=plot('30');
 axes(ctx);
 const origin=flat(pos), gain=vectorGain(...vectors,sum);
 terms.forEach((term,i)=>{
   if(term.type==='region')dot(ctx,flat(term.center),termColors[i],5);
   arrow(ctx,origin,term.vector,termColors[i],gain);
 });
 arrow(ctx,origin,sum,colors[2],gain);dot(ctx,origin,'#24313d',3.5);
 const single=config(state,{count:1}), samples=draws(3,state);
 const histories=cached('multi-cloud',key(opts)+key(single),()=>[single,opts].map(o=>samples.map(x=>trajectory(x,o,'heun',80))));
 const a=cloudAt(histories[0],r), b=cloudAt(histories[1],r);
 const cmp=plot('31');cloud(cmp,a,state,{color:'#3e749684'});
 cloud(cmp,b,state,{color:'#3279669c',drawAxes:false});
 terms.forEach((term,i)=>{if(term.type==='region')dot(cmp,flat(term.center),termColors[i],5)});
 makeLegend(3,[...terms.map((term,i)=>[(i+1)+'. '+termName(term),termColors[i]]),
   [T('Sum','조건 벡터 합'),colors[2]],[T('Primary only','첫 조건만'),colors[0]],[T('Selected stack','선택한 조건 전체'),colors[3]]]);
 const averageShift=b.reduce((s,x,i)=>s+norm(sub(x,a[i])),0)/b.length;
 read(3,T('Conditions ','조건 ')+terms.length+' · ‖∑‖ = '+f(norm(sum))+' · '+T('Mean matched-particle displacement ','표본별 평균 위치 차이 ')+f(averageShift));
 const pairs=[];
 for(let i=0;i<vectors.length;i++)for(let j=i+1;j<vectors.length;j++){
   const dot=dotProduct(vectors[i],vectors[j]);
   const mag=norm(vectors[i])*norm(vectors[j]);
   const cos=mag>1e-8?dot/mag:0;
   pairs.push((i+1)+'·'+(j+1)+' '+f(dot)+' (cos θ '+(mag<1e-8?'—':f(cos,2))+')'+(mag<1e-8?'':cos>.1?T(' aligned',' 협력'):cos<-.1?T(' opposed',' 충돌'):T(' near perpendicular',' 거의 직교')));
 }
 $('#condition-evidence').textContent=pairs.length?T('Weighted dot products · ','가중 벡터 내적 · ')+pairs.join(' / '):
   T('Enable at least two conditions to compare their directions.','조건을 두 개 이상 켜면 방향 사이의 내적이 표시됩니다.');
}

function renderTrajectories(state){
 const opts=config(state), init=start(state);
 const comparisons=[baseline(state),config(state,{weight:1,count:1}),opts];
 const paths=cached('space-paths',comparisons.map(key).join('')+init,()=>comparisons.map(o=>trajectory(init,o,'heun',512)));
 const sample=atTime(paths[2],state.r), dyn=acceleration(sample.x,state.r,opts);
 const space=plot('40'),project=q=>iso(q.x,q.r*139);
 axes(space,iso);
 line(space,[iso([-3,-3]),iso([-3,-3],142)],'#94aaba');text(space,'t',...iso([-3,-3],151));
 const slice=[[-2.8,-2.8],[2.8,-2.8],[2.8,2.8],[-2.8,2.8],[-2.8,-2.8]];
 space.setLineDash([4,4]);
 line(space,slice.map(x=>project({x,r:state.r})),'#9fb6be');
 space.setLineDash([]);
 for(let i=0;i<paths.length;i++)trail(space,paths[i],project,colors[i],state.r);
 const jac=plot('41');
 heat(jac,x=>acceleration(x,state.r,opts).jacobian,18);axes(jac);
 const origin=flat(sample.x),speed=norm(dyn.v);
 const tangent=speed>1e-6?scale(dyn.v,dotProduct(dyn.a,dyn.v)/speed**2):[0,0];
 const normal=sub(dyn.a,tangent);
 const gain=vectorGain(dyn.v,tangent,normal);
 arrow(jac,origin,dyn.v,colors[2],gain);arrow(jac,origin,tangent,colors[1],gain);arrow(jac,origin,normal,colors[3],gain);
 dot(jac,origin,'#24313d',3);
 read(4,T('Speed ','속력 ')+f(speed)+' · '+T('Spatial curvature ','공간 곡률 ')+(speed<1e-6?'—':f(dyn.curvature))+
   ' · ‖J‖F = '+f(dyn.jacobian)+' · '+T('normal acceleration ','수직 가속도 ')+f(norm(normal))+
   ' · '+T('Euler local term ','Euler 국소 오차 선도항 ')+f(.5*(end/state.budget)**2*norm(dyn.a),6));
}

function renderSolvers(state){
 const opts=config(state),init=start(state);
 const ref=cached('reference',key(opts)+init,()=>trajectory(init,opts));
 const comparisons=cached('comparison',key(opts)+init+state.budget,()=>methods.map(m=>trajectory(init,opts,m,state.budget)));
 const canvas=plot('50');axes(canvas);
 comparisons.forEach((history,i)=>trail(canvas,history,q=>flat(q.x),colors[i],state.r));
 trail(canvas,ref,q=>flat(q.x),'#233948',state.r);
 const ends=comparisons.map(endpoint), target=endpoint(ref);
 endpointInset(plot('51'),target,ends);
 read(5,'NFE '+state.budget+' · '+T('Final endpoint error ','최종 끝점 오차 ')+names.map((n,i)=>n+' '+f(norm(sub(ends[i],target)),5)).join('  /  '));
}

function meanError(options,n,method,starts,reference){
 return starts.reduce((sum,x,i)=>sum+norm(sub(endpoint(trajectory(x,options,method,n)),reference[i]))**2,0)/starts.length;
}
function errorSlice(options,starts){
 const reference=starts.map(x=>endpoint(trajectory(x,options)));
 return methods.map(m=>budgets.map(n=>meanError(options,n,m,starts,reference)));
}
const logError=e=>Math.log10(Math.max(1e-14,e));
function renderInteraction(state){
 const study=draws(6,state).slice(0,20), k=key(config(state,{weight:0}));
 const sweep=cached('sweep',k,()=>weights.map(weight=>errorSlice(config(state,{weight}),study)));
 const slice=cached('slice',k+state.weight,()=>errorSlice(config(state),study));
 const values=sweep.flat(2).map(logError), lo=Math.floor(Math.min(...values)), hi=Math.ceil(Math.max(...values));
 const active=methods.indexOf(state.method);
 const score=(a,b)=>{
   const i=Math.min(5,Math.floor(a)), j=Math.min(6,Math.floor(b)), p=a-i, q=b-j;
   const row=(w)=>logError(sweep[w][active][j])*(1-q)+logError(sweep[w][active][j+1])*q;
   return (row(i)*(1-p)+row(i+1)*p-lo)/Math.max(1,hi-lo);
 };
 const mesh=plot('60');
 surface(mesh,([x,y])=>score((x+2.8)/5.6*6,(y+2.8)/5.6*7),28,125,2.8,false);
 const item=budgets.indexOf(state.budget), a=state.weight;
 dot(mesh,iso([-2.8+5.6*a/6,-2.8+5.6*item/7],125*score(a,item)),'#987020',4);
 text(mesh,'ω',345,233);text(mesh,'NFE',77,220);
 text(mesh,names[active]+' · log₁₀ MSE · '+lo+' … '+hi,15,19);
 chart(plot('61'),slice,state.budget);
 read(6,'ω = '+f(state.weight,1)+' · '+T('Conditions ','조건 ')+state.conditionCount+' · NFE '+state.budget+' · '+names.map((n,i)=>n+' '+slice[i][item].toExponential(2)).join('  /  '));
}

function renderHall(state){
 const opts=config(state), samples=draws(7,state).slice(0,38);
 const walkers=cached('hall',key(opts)+state.method+state.budget,()=>samples.map(x=>[
   trajectory(x,opts,state.method,state.budget),trajectory(x,opts,'heun',256)
 ]));
 const hall=plot('70'),check=plot('71');
 for(const ctx of [hall,check]){
   axes(ctx);
   line(ctx,[flat([-3,-2.8]),flat([-3,2.8]),flat([3,2.8]),flat([3,-2.8]),flat([-3,-2.8])],'#8297a7',1.4);
   statistics([0,0],end,opts).means.forEach(x=>dot(ctx,flat(x),colors[2],6));
   guidanceTerms([0,0],state.r,opts).forEach((term,i)=>{if(term.type==='region')dot(ctx,flat(term.center),termColors[i],5)});
 }
 let gap=0;
 for(const [approx,ref] of walkers){
   const a=atTime(approx,state.r).x,b=atTime(ref,state.r).x;
   line(hall,[...approx.filter(q=>q.r<state.r).map(q=>flat(q.x)),flat(a)],'#3e74966e',1);
   dot(hall,flat(a),colors[0],2.5);
   line(check,[flat(a),flat(b)],colors[1],1.2);dot(check,flat(b),colors[3],2.4);
   gap+=norm(sub(a,b));
 }
 read(7,names[methods.indexOf(state.method)]+' · NFE '+state.budget+' · '+T('Mean gap at this time ','현재 시각 평균 오차 ')+f(gap/walkers.length,5));
}

const renderers=[renderBaseline,renderGeometry,renderDensity,renderMulti,renderTrajectories,renderSolvers,renderInteraction,renderHall];
const sections=[...document.querySelectorAll('section[id]')];
pairLegend(0,[['Score','Score'],['Generation velocity','생성 속도']]);
makeLegend(1,[[T('Base score','기본 score'),colors[0]],[T('Weighted increment','가중 유도 벡터'),colors[1]],
 [T('Guided score','guided score'),colors[2]],[T('Guided velocity (inset)','유도 속도 (삽입 그림)'),colors[3]],[T('Base velocity (inset)','기본 속도 (삽입 그림)'),'#8295a4']]);
pairLegend(2,[['Other components','그 외 군집'],['Target component','표적 군집']]);
makeLegend(4,[['ω = 0',colors[0]],['ω = 1',colors[1]],[T('Selected conditions','선택한 조건'),colors[2]],
 [T('Normal acceleration (map)','수직 가속도 (열지도)'),colors[3]]]);
makeLegend(5,[...solverLegend,[T('Heun reference','Heun 기준'),'#233948']]);
makeLegend(6,solverLegend);
pairLegend(7,[['Walkers','보행자'],['Numerical gap','수치 오차 선'],['Destinations','목적지'],['Refined samples','기준 표본']]);

function decodeTerm(k){
 const m=/^term-(\d+)-(type|target|weight|x|y|radius)$/.exec(k);
 return m?[Number(m[1]),m[2]]:null;
}
function valueFor(state,k){
 const address=decodeTerm(k);
 if(!address)return state[k];
 const [i,field]=address;
 const term=state.extra[i];
 if(field==='x'||field==='y')return term.center[field==='x'?0:1];
 return term[field];
}
function updateSettings(i){
 const section=sections[i], state=states[i];
 for(const element of section.querySelectorAll('[data-key]')){
   const k=element.dataset.key;
   element.value=valueFor(state,k);
   if(element instanceof HTMLSelectElement && k.endsWith('target')){
     for(const option of element.options){
       const unavailable=Number(option.value)>state.count;
       option.hidden=unavailable;
       option.disabled=unavailable;
     }
   }
   const key=decodeTerm(k);
   if(key){
     const [j,field]=key, kind=state.extra[j].type;
     element.closest('label').hidden=(field==='target'&&kind!=='component')||
       (['x','y','radius'].includes(field)&&kind!=='region');
   }
 }
 for(const output of section.querySelectorAll('[data-value]')){
   const value=valueFor(state,output.dataset.value);
   output.value=Number(value).toFixed(output.dataset.value==='count'?0:2);
 }
 for(const row of section.querySelectorAll('[data-term-row]')){
   row.hidden=Number(row.dataset.termRow)+2>state.conditionCount;
 }
}
const pending=new Set();
let paint=0;
function schedule(i){
 pending.add(i);
 if(paint)return;
 paint=requestAnimationFrame(()=>{
   paint=0;
   for(const j of pending) renderers[j](states[j]);
   pending.clear();
 });
}
const playing=new Map();
function stop(i){
 const clock=playing.get(i);
 if(clock)cancelAnimationFrame(clock.frame);
 playing.delete(i);
 const button=sections[i].querySelector('[data-play]');
 button.textContent=T('Play experiment','실험 재생');
 button.setAttribute('aria-pressed','false');
}
function playExperiment(i){
 if(playing.has(i)){stop(i);return;}
 const state=states[i], button=sections[i].querySelector('[data-play]');
 const clock={start:performance.now(),last:-Infinity,frame:0};
 playing.set(i,clock);
 button.textContent=T('Pause','실험 멈춤');
 button.setAttribute('aria-pressed','true');
 const duration=i===6?4900:6100;
 function tick(now){
   if(playing.get(i)!==clock)return;
   const progress=Math.min(1,(now-clock.start)/duration);
   if(now-clock.last>=85||progress===1){
     if(i===6)state.budget=budgets[Math.min(budgets.length-1,Math.floor(progress*budgets.length))];
     else state.r=end*progress;
     updateSettings(i);schedule(i);
     clock.last=now;
   }
   if(progress<1)clock.frame=requestAnimationFrame(tick);
   else stop(i);
 }
 clock.frame=requestAnimationFrame(tick);
}
sections.forEach((section,i)=>{
 const state=states[i];
 section.addEventListener('input',event=>{
   const input=event.target,k=input.dataset.key;
   if(!k)return;
   stop(i);
   const term=decodeTerm(k);
   if(term){
     const [j,field]=term, condition=state.extra[j];
     if(field==='x'||field==='y')condition.center[field==='x'?0:1]=Number(input.value);
     else condition[field]=(field==='type'||field==='target')?input.value:Number(input.value);
   } else {
     state[k]=(k==='target'||k==='method')?input.value:Number(input.value);
     if(k==='count'){
       if(Number(state.target)>state.count)state.target='right';
       for(const item of state.extra)if(Number(item.target)>state.count)item.target='right';
     }
   }
   updateSettings(i);schedule(i);
 });
 section.addEventListener('click',event=>{
   const button=event.target.closest('button');
   if(button?.hasAttribute('data-play'))playExperiment(i);
   if(button?.hasAttribute('data-seed')){
     stop(i);state.seed+=1;schedule(i);
   }
 });
 for(const element of section.querySelectorAll('[data-point]')){
   function move(event){
     const rect=element.getBoundingClientRect();
     const x=(event.clientX-rect.left)*400/rect.width, y=(event.clientY-rect.top)*300/rect.height;
     const bound=value=>Math.max(-3,Math.min(3,value));
     if(element.dataset.point==='probe'){
       state.px=bound((x-200)/53);state.py=bound((150-y)/43);
     }else{
       const a=x-200,b=y-217;
       state.ix=bound((13*a+24*b)/795);state.iy=bound((-12*a+39*b)/795);
     }
     stop(i);updateSettings(i);schedule(i);
   }
   element.addEventListener('pointerdown',event=>{element.setPointerCapture(event.pointerId);move(event);});
   element.addEventListener('pointermove',event=>{if(element.hasPointerCapture(event.pointerId))move(event);});
 }
 updateSettings(i);
 schedule(i);
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)for(const i of playing.keys())stop(i);
});

function selectSection(){
 const active=sections.findLast(section=>section.getBoundingClientRect().top<innerHeight*.35)??sections[0];
 for(const link of document.querySelectorAll('#contents a')){
   if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
 }
}
window.addEventListener('scroll',selectSection,{passive:true});
selectSection();
new ResizeObserver(()=>document.documentElement.style.setProperty('--project-header-height',$('header').offsetHeight+'px')).observe($('header'));
