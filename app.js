import './geometry3d.js?v=20261209-linked-experiments1';
import {statistics,guidanceTerms,field,integrate,acceleration,startCloud,norm,sub,add,scale} from './model.js?v=20261209-linked-experiments1';
import {labels,formulas,extraFormulas,figTitles,explanations,derivationSteps,summaries} from './content.js?v=20261209-linked-experiments1';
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
  onset:0, additional:i===7?'waypoint':'none', extraWeight:1.4,
  cameraYaw:35,cameraTilt:25,selected:0,backgroundCount:24,stepTime:.68
}));
const playable=new Set([0,2,4,7]);
const termColors=['#ac5156','#327966'];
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
function contours(ctx,fn,levels,color='#80a9bf'){
 const n=38,min=-3,max=3,step=(max-min)/n;
 const grid=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
   const x=[min+i*step,min+j*step];
   return {position:x,value:fn(x)};
 }));
 for(const level of levels){
   const fine=levels.length>1;
   ctx.beginPath();
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const corners=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];
     const cross=[];
     for(let k=0;k<4;k++){
       const a=corners[k],b=corners[(k+1)%4];
       if((a.value>=level)===(b.value>=level))continue;
       cross.push(flat(add(a.position,scale(sub(b.position,a.position),(level-a.value)/(b.value-a.value)))));
     }
     for(let k=0;k+1<cross.length;k+=2){
       ctx.moveTo(...cross[k]);ctx.lineTo(...cross[k+1]);
     }
   }
   ctx.strokeStyle=color;ctx.lineWidth=fine?1:1.6;ctx.stroke();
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
  const xy=(i,v)=>[59+301*Math.log(budgets[i]/budgets[0])/Math.log(budgets.at(-1)/budgets[0]),250-(v-lo)*191/(hi-lo)];
  for(let j=0;j<=4;j++){
    const v=lo+(hi-lo)*j/4;
    line(ctx,[xy(0,v),xy(7,v)]);text(ctx,v.toFixed(1),18,xy(0,v)[1]+4);
  }
  methods.forEach((_,k)=>{
    const points=ys[k].map((v,i)=>xy(i,Math.log10(Math.max(1e-14,v))));
    line(ctx,points,colors[k],2.3);points.forEach((pt,i)=>dot(ctx,pt,colors[k],budgets[i]===budget?5:3));
  });
  budgets.forEach((n,i)=>text(ctx,String(n),xy(i,lo)[0]-6,271));
  text(ctx,'log₁₀ MSE',12,34);text(ctx,'NFE · log',331,288);
}

function control(title,input) {
 return '<label class="guided-control"><span>'+title+'</span>'+input+'</label>';
}
function slider(key,en,kr,min,max,step){
 return control(T(en,kr)+' <output data-value="'+key+'"></output>',
  '<input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'">');
}
function select(key,en,kr,opts){
 return control(T(en,kr),'<select data-key="'+key+'">'+opts.map(([v,e,k])=>'<option value="'+v+'">'+T(e,k)+'</option>').join('')+'</select>');
}
const numberOptions=values=>values.map(n=>[n,n,n]);
const time=()=>slider('r','Time','시각',0,end,.005);
const cameraControls=()=>slider('cameraYaw','Camera rotation','카메라 회전',-180,180,1)+slider('cameraTilt','Camera elevation','카메라 높이',10,65,1);
const pathControls=()=>select('backgroundCount','Background paths','배경 궤적 개수',numberOptions([12,24,48,96]));
const weight=()=>slider('weight','Guidance ω','유도 강도 ω',0,6,.2);
const targetOptions=[['right','Right','오른쪽'],['left','Left','왼쪽']];
const condition=()=>select('target','Target cluster','표적 군집',targetOptions);
const extra=()=>select('additional','Additional condition','추가 조건',[
 ['none','None','없음'],['opposite','Opposing cluster','반대 군집'],['waypoint','Waypoint','경유지']
]);
const extraWeight=()=>slider('extraWeight','Second weight λ','두 번째 조건 강도 λ',0,5,.1);
const nfe=()=>select('budget','Field evaluations (NFE)','속도장 평가 횟수 (NFE)',numberOptions(budgets));
const solver=()=>select('method','Solver','적분기',methods.map((m,i)=>[m,names[i],names[i]]));
const sample=()=>'<button type="button" data-seed>'+T('Resample starts','초기 표본 변경')+'</button>';
const initial=()=>slider('ix','Initial x','출발 x',-3,3,.01)+slider('iy','Initial y','출발 y',-3,3,.01);
const observation=()=>slider('px','Probe x','관측 x',-3,3,.01)+slider('py','Probe y','관측 y',-3,3,.01);
const modelControls=()=>slider('gap','Mean separation','군집 간격',.7,2.4,.1)+slider('spread','Cluster width','군집의 폭',.24,.85,.01);
const controls=[
 [time()+slider('selected','Particle #','선택 입자 #',0,159,1),condition()+weight()+cameraControls()+pathControls()+modelControls()+sample()],
 [condition()+weight(),time()+observation()],
 [weight()+condition(),time()+slider('onset','Guidance onset','유도 시작 시각',0,.95,.025)+sample()],
 [extra(),condition()+weight()+extraWeight()+observation()+time()],
 [weight()+slider('ix','Initial x','출발 x',-3,3,.01),time()+slider('iy','Initial y','출발 y',-3,3,.01)+condition()+nfe()],
 [nfe()+weight(),initial()+condition()+slider('stepTime','Step start','한 스텝의 시작 시각',0,.9,.005)],
 [solver()+weight(),nfe()+condition()+sample()],
 [condition(),extra()+extraWeight()+time()+weight()+solver()+nfe()+sample()]
];

const legend=items=>'<div class="legend">'+items.map(([name,color])=>'<span><i style="background:'+color+'"></i>'+name+'</span>').join('')+'</div>';
const diagram=(i)=>figTitles[i].map(([e,k],j)=>'<figure><figcaption class="graph-note">'+T(e,k)+'</figcaption>'+(i===0?'<svg id="p'+i+j+'" class="space-svg" viewBox="0 0 460 390" role="img" aria-label="'+T(e,k)+'"></svg>':(i===1&&j===0||i===2)?'<svg id="p'+i+j+'" class="surface-svg" viewBox="0 0 900 360" role="img" aria-label="'+T(e,k)+'"></svg>':i===4&&j===0||i===5&&j===0?'<svg id="p'+i+j+'" class="space-svg" viewBox="0 0 460 390" role="img" aria-label="'+T(e,k)+'"></svg>':'<canvas id="p'+i+j+'" width="400" height="300" '+(j===1&&i<2||i===3&&j===0?'data-point="probe"':i===4&&j===0?'data-point="start"':i===6&&j===0?'data-point="budget"':'')+' role="img" aria-label="'+T(e,k)+'"></canvas>')+'</figure>').join('');
function equation(value){
 return '<div class="equation"><math xmlns="http://www.w3.org/1998/Math/MathML">'+value+'</math></div>';
}
function supportingPlot(id,en,kr,captionEn,captionKr){
 return '<figure class="slice-projection"><figcaption class="graph-note">'+T(en,kr)+'</figcaption><canvas id="'+id+
  '" width="800" height="220" role="img" aria-label="'+T(en,kr)+'"></canvas><p class="caption">'+T(captionEn,captionKr)+'</p></figure>';
}
function experimentMarkup([en,kr],i){
 const [quick,manual]=controls[i], [heading,first,second,details]=explanations[i];
 const button=playable.has(i)?'<button type="button" data-play aria-pressed="false">'+T('Play experiment','실험 재생')+'</button>':'';
 const instructions=[
  ['Choose time t, then compare the same starting particle in both 3D plots; use the x-projection to inspect their same-time distributions.','시각 t를 선택하고 두 3D 그래프에서 같은 번호의 입자 경로를 비교한다. x축 투영으로 같은 시각의 분포도 확인한다.'],
  ['Keep the probe fixed and switch the target. Observe which part of the score changes and how its direction relates to the classifier landscape.','관측점을 고정하고 표적 군집을 바꾼다. Score에서 어떤 항이 바뀌는지 Classifier Landscape와 연결해 확인한다.'],
  ['Change strength ω and the onset time. Compare the theoretical tilted density to the cloud transported from the exact same initial samples.','강도 ω와 유도 시작 시점을 바꾼다. 순간 가중 밀도와 동일한 초기 입자가 실제로 이동한 표본을 비교한다.'],
  ['Add an opposing class or waypoint. Observe the weighted vectors at the probe, then the displacement of the paired particle clouds.','반대 조건이나 경유지를 추가한다. 관측점의 가중 벡터를 살펴본 뒤 같은 출발점의 점구름 이동 차이를 확인한다.'],
  ['Track one point in space–time. Compare its velocity, normal acceleration, spatial Jacobian and the leading Euler error term.','시공간에서 입자 하나를 추적한다. 속도, 수직 가속도, 공간 Jacobian 및 Euler 오차 선도항을 비교한다.'],
  ['Set the same NFE, compare colored trajectories to the refined Heun reference, and inspect endpoint offsets in the enlarged panel.','동일한 NFE를 설정하고 Solver별 경로를 정밀 Heun 기준과 비교한다. 확대 패널에서 끝점 차이를 확인한다.'],
  ['Choose a solver, click a strength–NFE cell, and compare the corresponding endpoint error curve.','Solver를 고르고 강도–NFE 칸을 선택한다. 해당 조건에서 적분기별 끝점 오차 곡선을 비교한다.'],
  ['Choose destination and extra waypoint preferences, then inspect trajectory and endpoint errors at fixed NFE.','목적지 및 추가 경유지 조건을 고른 뒤 고정된 NFE에서 경로와 끝점 차이를 비교한다.']
 ][i];
 const subtext=T(...summaries[i]);
 const derivation=derivationSteps[i].map(step=>'<li>'+T(...step)+'</li>').join('');
 const plots=i===0
  ?supportingPlot('projection0','Same-time x projection','같은 시각의 x축 투영','Blue: unconditional · Red: guided · Dashed: analytic unconditional marginal.','파랑은 무조건부, 빨강은 유도 생성, 점선은 해석적 무조건부 주변밀도.')
  :i===2
  ?supportingPlot('cdf2','Do the same-time x marginals agree?','같은 시각의 x축 주변분포 비교','Dashed: CDF of the analytic tilt. Red: empirical CDF of transported samples. The vertical segment marks the largest gap on the integration grid.','점선은 재가중한 밀도의 누적분포, 빨강은 수송 표본의 경험 누적분포다. 세로 선은 수치 격자에서 두 곡선의 차이가 가장 큰 위치를 짚는다.')
  :i===5
  ?supportingPlot('step5','A single step with the same h','같은 시간 간격에서의 한 스텝','Heun averages the slope at the start and at the dashed Euler trial. The right plot magnifies the differences around the reference point. Both single-step plots fix h. The main comparison fixes total NFE.','Heun은 출발점과 점선으로 이은 Euler 시험점의 기울기를 평균한다. 오른쪽은 기준점 주변의 오차를 확대한다. 한 스텝 비교는 시간 간격을, 위의 끝점 비교는 총 NFE를 맞춘다.')
  :'';
 const setting='<details class="demo-settings"><summary>'+T('Controls and derivation','세부 조절과 수식 해설')+
  '</summary><div class="control-callout"><h3>'+T('Individual controls','세부 조절')+'</h3><div class="controls guided-controls">'+manual+
  '</div></div><div class="derivation"><h3>'+T('Derivation','수식 해설')+'</h3><div class="equations">'+
  (extraFormulas[i]?equation(extraFormulas[i]):'')+'</div><p class="math-reading">'+T(...details)+
  '</p><ol class="slice-guide">'+derivation+'</ol></div></details>';
 const visuals='<div class="figure-visuals"><div class="demo-bar guided-controls">'+button+quick+
  '</div><div class="paired experiment-pair">'+diagram(i)+'</div><div id="legend'+i+'"></div><div class="readout" id="read'+i+'"></div>'+plots+setting+'</div>';
 const explanation='<div class="figure-notes"><h3>'+T(...heading)+'</h3><p class="key-point">'+T(...first)+
  '</p><div class="equations">'+equation(formulas[i])+'</div><p class="math-reading">'+T(...second)+
  '</p><p class="plot-guide">'+T(...instructions)+'</p></div>';
 return '<section id="s'+i+'" class="guided-figures narrative-experiment"><div class="section-heading"><span class="number">'+
  (i===7?T('Extension','확장'):String(i+1)+'.')+'</span><div><h2>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+
  '</h2><p class="experiment-summary">'+subtext+'</p></div></div><div class="figure-layout">'+visuals+explanation+'</div></section>';

}

$('#contents').innerHTML=labels.map(([en,kr],i)=>'<a href="#s'+i+'"><span class="index-number">'+(i===7?T('Extension','확장'):String(i+1))+ '</span><span>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+'</span></a>').join('');
$('#main').innerHTML='<p class="eyebrow">'+T('FROM CONDITION TO TRAJECTORY','조건에서 궤적까지')+'</p><h1>'+title+'</h1>'+
 '<p class="intro">'+T('How does guidance reshape a diffusion model\'s vector field, and what does that mean for the numerical integration of its trajectories? This interactive study uses one analytically tractable Gaussian mixture to connect conditional scores, probability transport, trajectory geometry, and solver error.','Guidance는 Diffusion Model의 이동장을 어떻게 바꾸고, 변화한 이동장은 수치 적분에 어떤 영향을 줄까? 하나의 해석적 Gaussian Mixture를 통해 조건부 Score, 확률 수송, 궤적 기하, Solver 오차를 연속된 실험으로 연결한다.')+'</p>'+
 '<div class="project-overview"><h2>'+T('What this project investigates','이 프로젝트에서 확인할 세 가지 질문')+'</h2>'+
 '<div class="overview-grid">'+
 '<article><span>01 · '+T('CONSTRUCTION','구성')+'</span><h3>'+T('Where does guidance come from?','조건은 어떻게 방향이 되는가?')+'</h3><p>'+T('Bayes\' rule turns a class preference into an extra score gradient. Compare the resulting flows using identical noise particles.','Bayes 정리를 통해 조건이 Score Gradient로 바뀌는 과정을 유도하고 동일한 Noise 입자의 이동 경로를 비교한다.')+'</p></article>'+
 '<article><span>02 · '+T('MANIPULATION','변형')+'</span><h3>'+T('What changes as conditions grow stronger?','조건이 강하거나 충돌하면?')+'</h3><p>'+T('Study density reweighting, transported samples, and the vector geometry of competing preferences.','밀도 재가중, 실제 입자 수송, 조건 간 Gradient 충돌을 비교한다.')+'</p></article>'+
 '<article><span>03 · '+T('NUMERICAL DYNAMICS','수치 동역학')+'</span><h3>'+T('How accurately can we follow the flow?','변형된 궤적을 얼마나 정확히 적분할까?')+'</h3><p>'+T('Connect acceleration and the Jacobian to local error, then compare Euler, Heun, and DPM-Solver at equal NFE.','가속도와 Jacobian을 국소 오차에 연결하고 동일 NFE에서 Euler, Heun, DPM-Solver를 비교한다.')+'</p></article>'+
 '</div></div>'+
 '<p class="model-disclosure">'+T('Method: exact 2D VP Gaussian mixture and class posterior; deterministic probability-flow ODE; seeded shared particles; browser-side integration. This is an analytic educational model, not a trained image generator.','실험 모형: 해석적 2D VP Gaussian Mixture와 Class Posterior, 결정론적 Probability Flow ODE, 고정된 초기 입자, 브라우저 수치 적분. 학습된 이미지 생성기가 아닌 수학적 교육용 모형이다.')+'</p>'+
 '<h2 class="roadmap-heading">'+T('Experiment roadmap','실험 순서')+'</h2><ol class="roadmap">'+labels.slice(0,7).map(([en,kr],i)=>'<li><a href="#s'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+T(en,kr)+'</a></li>').join('')+'</ol>'+
 labels.map(experimentMarkup).join('')+
 '<section class="course-references"><details class="reference-list"><summary>'+T('References and implementation','출처와 구현 방법')+'</summary><ul><li>Lecture 6 — Guidance and Controllable Generation</li><li>Lecture 7 — Sophisticated Solvers for Fast Sampling</li><li>Lu et al. (2022), <a href="https://arxiv.org/abs/2206.00927">DPM-Solver</a></li><li>Ho &amp; Salimans (2022), <a href="https://arxiv.org/abs/2207.12598">Classifier-Free Diffusion Guidance</a></li></ul><p>'+T('Analytic toy model, seeded shared samples, and browser-side numerical integration. Codex assisted with implementation and verification.','해석적 모형, 고정된 초기 표본, 브라우저 내 수치 적분. 구현 및 검증에 Codex 활용.')+'</p></details></section>';

function config(state,{weight=state.weight,single=false}={}){
 const conditions=[{type:'component',target:state.target,weight}];
 if(!single && state.additional==='opposite'){
   conditions.push({type:'component',target:state.target==='right'?'left':'right',weight:state.extraWeight});
 }
 if(!single && state.additional==='waypoint'){
   conditions.push({type:'region',center:[-.6,.9],radius:1.2,weight:state.extraWeight});
 }
 return {...state,conditions};
}
const baseline=state=>({...state,conditions:[]});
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
const read=(i,s,time=states[i].r)=>$('#read'+i).textContent=(i===6?'':'t = '+f(time,3)+' · ')+s;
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

function drawMarginalProjection(state,plainPaths,guidedPaths){
 const el=$('#projection0');
 if(!el)return;
 const ctx=el.getContext('2d');
 ctx.clearRect(0,0,800,220);ctx.font='12px system-ui';
 const range=3.5,width=720,offset=48,bottom=185,plotHeight=142,bins=44;
 const X=x=>offset+(x+range)*width/(2*range);
 const plain=cloudAt(plainPaths,state.r).map(q=>q[0]);
 const guided=cloudAt(guidedPaths,state.r).map(q=>q[0]);
 const histogram=values=>{
  const binsArray=Array(bins).fill(0);
  for(const x of values){const idx=Math.floor((x+range)/(2*range)*bins);if(idx>=0&&idx<bins)binsArray[idx]++;}
  return binsArray.map(c=>c/(values.length*(2*range/bins)));
 };
 const bars=[histogram(plain),histogram(guided)];
 const marginal=x=>{
  const m=statistics([0,0],state.r,state).means;
  const aa=Math.exp(-3*(1-state.r)),vv=1-aa*aa+(aa*state.spread)**2;
  return m.reduce((sum,mu)=>sum+Math.exp(-((x-mu[0])**2)/(2*vv))/Math.sqrt(2*Math.PI*vv),0)/m.length;
 };
 const maximum=Math.max(.15,...bars.flat(),...Array.from({length:150},(_,i)=>marginal(-range+2*range*i/149)));
 const Y=y=>bottom-plotHeight*y/maximum;
 line(ctx,[[offset,34],[offset,bottom],[offset+width,bottom]],'#acbcc7',1);
 for(let x=-3;x<=3;x++)text(ctx,String(x),X(x)-4,205,'#688091');
 for(let k=0;k<2;k++){
  const points=[[X(-range),Y(bars[k][0])]];
  for(let j=0;j<bins;j++){
    const xx=-range+2*range*(j+1)/bins;
    points.push([X(xx),Y(bars[k][j])]);
    if(j<bins-1)points.push([X(xx),Y(bars[k][j+1])]);
  }
  line(ctx,points,k===0?'#3e7496':'#ac5156',2);
 }
 ctx.setLineDash([5,4]);
 line(ctx,Array.from({length:180},(_,j)=>{const x=-range+2*range*j/179;return [X(x),Y(marginal(x))];}),'#283e4b',1.6);
 ctx.setLineDash([]);
 text(ctx,T('Unconditional','무조건부'),offset+3,20,'#3e7496');
 text(ctx,T('Guided','유도 생성'),offset+155,20,'#ac5156');
 text(ctx,T('Exact baseline density','정확한 기본 분포'),offset+267,20,'#283e4b');
 text(ctx,'x',770,207,'#688091');
}
function renderParticleTimeSection(i,state){
 const G=globalThis.LightGeometry3D;
 if(!G)throw Error('3D renderer failed to load');
 const opts=config(state),un=baseline(state);
 const samples=draws(i,state).slice(0,192);
 const nfe=96;
 const pathsU=cached('svg-spaceU'+i,key(un),()=>samples.map(x=>trajectory(x,un,'heun',nfe)));
 const pathsG=cached('svg-spaceG'+i,key(opts),()=>samples.map(x=>trajectory(x,opts,'heun',nfe)));
 const idx=Math.max(0,Math.min(nfe/2,Math.round(state.r/end*(nfe/2))));
 const activeTime=idx/(nfe/2)*end;
 const selected=Math.max(0,Math.min(samples.length-1,Math.round(state.selected)));
 const density=(x,r)=>Math.exp(statistics(x,r,state).logP);
 const contourLines=G.contours(density,activeTime,3.2,36);
 for(const [j,histories,color] of [[0,pathsU,'#73b9df'],[1,pathsG,'#ae4c54']]){
  const frame={index:idx,time:activeTime,points:histories.map(path=>path[idx].x)};
  $('#p'+i+j).innerHTML=G.spacetime({
    paths:histories.map(path=>path.map(q=>q.x)),frame,bound:3.2,
    yaw:state.cameraYaw,tilt:state.cameraTilt,count:state.backgroundCount,
    selected,color,density,contourLines,timeInk:'#26734e',timeRange:[0,end]
  });
 }
 drawMarginalProjection({...state,r:activeTime},pathsU,pathsG);
 const target=histories=>cloudAt(histories,activeTime).filter(x=>statistics(x,activeTime,state).logClass>-Math.log(2)).length/histories.length;
 const pU=atTime(pathsU[selected],activeTime).x,pG=atTime(pathsG[selected],activeTime).x;
 read(i,'#'+(selected+1)+' · '+T('baseline target','기본 표적 비율')+' '+f(target(pathsU)*100,1)+'% · '+T('guided target','유도 표적 비율')+' '+f(target(pathsG)*100,1)+'% · '+T('tracked distance','선택 입자 간 거리')+' '+f(norm(sub(pU,pG)),3),activeTime);
}
function renderBaseline(state){
 renderParticleTimeSection(0,state);
}

function renderGeometry(state){
 const pos=probe(state), r=state.r;
 const m=statistics(pos,r,state), g=scale(m.guide,state.weight), sum=add(m.score,g);
 const probability=x=>Math.exp(statistics(x,r,state).logClass);
 $('#p10').innerHTML=globalThis.LightGeometry3D.surface({density:([x,y])=>probability([x,y]),t:r,bound:2.8,maxDensity:1,n:29,yaw:35,tilt:25,verticalLabel:'p(c | x,t)',color:'#639bb9',probe:pos});
 const ctx=plot('11');axes(ctx);
 const anchor=flat(pos), maxIncrement=scale(m.guide,6), gain=vectorGain(m.score,maxIncrement,add(m.score,maxIncrement));
 const corner=arrow(ctx,anchor,m.score,colors[0],gain);
 arrow(ctx,corner,g,colors[1],gain);
 arrow(ctx,anchor,sum,colors[2],gain);
 dot(ctx,anchor,'#24313d',3.5);
 const un=field(pos,r,baseline(state)), guided=field(pos,r,config(state));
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
 const step=.16, bins=64, columnMass=Array(bins).fill(0);
 let mass=0,targetMass=0;
 for(let i=0;i<bins;i++)for(let j=0;j<bins;j++){
   const x=[(i-bins/2+.5)*step,(j-bins/2+.5)*step];
   const y=raw(x);mass+=y;columnMass[i]+=y;
   if(statistics(x,r,state).logClass>-Math.log(2))targetMass+=y;
 }
 let cumulative=0;
 const cdf=[[ -bins*step/2,0],...columnMass.map((weight,i)=>{
   cumulative+=weight;
   return [(i+1-bins/2)*step,cumulative/mass];
 })];
 return {density:x=>raw(x)/(mass*step**2),share:targetMass/mass,cdf};
}
function drawCdf(theory,points){
 const ctx=$('#cdf2').getContext('2d');
 ctx.clearRect(0,0,800,220);ctx.font='13px system-ui';
 const xMin=theory[0][0],xMax=theory.at(-1)[0];
 const pos=([x,p])=>[50+(x-xMin)*714/(xMax-xMin),178-144*p];
 for(const y of [0,.25,.5,.75,1]){
   line(ctx,[pos([xMin,y]),pos([xMax,y])],'#e4ebef');
   text(ctx,f(y,2),19,pos([xMin,y])[1]+4);
 }
 for(let x=-4;x<=4;x+=2)text(ctx,String(x),pos([x,0])[0]-6,199);
 const xValues=points.map(point=>point[0]).sort((a,b)=>a-b);
 const jumps=[[xMin,0]];
 let count=0;
 for(const x of xValues){
   if(x>xMax)break;
   if(x>=xMin)jumps.push([x,count/points.length],[x,(count+1)/points.length]);
   count+=1;
 }
 jumps.push([xMax,count/points.length]);
 line(ctx,jumps.map(pos),colors[1],2.4);
 ctx.setLineDash([5,4]);
 line(ctx,theory.map(pos),colors[0],2);
 ctx.setLineDash([]);
 const observed=x=>xValues.filter(v=>v<=x).length/points.length;
 let gap=0;
 for(const [x,p] of theory)gap=Math.max(gap,Math.abs(p-observed(x)));
 const [x,p]=theory.find(([x,p])=>Math.abs(p-observed(x))===gap);
 const a=pos([x,p]), b=pos([x,observed(x)]);
 line(ctx,[a,b],colors[2],3);dot(ctx,a,colors[2],3);dot(ctx,b,colors[2],3);
 text(ctx,'CDF',15,18);
 text(ctx,T('Grid max CDF gap ','격자 최대 CDF 차이 ')+f(gap),542,20,colors[2]);
 text(ctx,'x₁',771,199);
 return gap;
}
function renderDensity(state){
 const r=state.r, samples=draws(2,state), un=baseline(state), opts=config(state);
 const plain=cached('plain-cloud',key(un),()=>samples.map(x=>trajectory(x,un,'heun',64)));
 const guided=cached('guided-cloud',key(opts)+state.onset,()=>samples.map(x=>switchedPath(x,state)));
 const points=cloudAt(guided,r);
 const density=tiltedDensity(state);
 const bandwidth=.26,normalizer=1/(2*Math.PI*bandwidth**2*points.length);
 const empiricalDensity=([x,y])=>points.reduce((mass,[px,py])=>
   mass+Math.exp(-((x-px)**2+(y-py)**2)/(2*bandwidth**2)),0)*normalizer;
 const G=globalThis.LightGeometry3D,bound=2.8,n=28;
 let peak=0;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
   const x=[bound*(2*i/n-1),bound*(2*j/n-1)];
   peak=Math.max(peak,density.density(x),empiricalDensity(x));
 }
 const sharedPeak=Math.max(.05,Math.ceil(peak*20)/20);
 $('#p20').innerHTML=G.surface({density:density.density,t:r,bound,maxDensity:sharedPeak,n,yaw:35,tilt:25});
 const camera=G.camera({bound:2.8,height:2.8,width:900,pixels:360,yaw:35,tilt:25});
 const dots=points.map(p=>{const q=camera([p[0],p[1],0]);return '<circle cx="'+q[0].toFixed(2)+'" cy="'+q[1].toFixed(2)+'" r="1.4" fill="#b2555b" opacity=".52"/>';}).join('');
 $('#p21').innerHTML=G.surface({density:empiricalDensity,t:r,bound,maxDensity:sharedPeak,n,yaw:35,tilt:25,color:'#ae4c54'})+dots;
 const measure=data=>{
   const center=mean(data);
   const share=data.filter(x=>statistics(x,r,state).logClass>-Math.log(2)).length/data.length;
   const spread=Math.sqrt(data.reduce((s,x)=>s+norm(sub(x,center))**2,0)/data.length);
   return f(100*share,1)+'% / '+f(spread,2);
 };
 drawCdf(density.cdf,points);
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
 const single=config(state,{single:true}), samples=draws(3,state);
 const histories=cached('multi-cloud',key(opts)+key(single),()=>[single,opts].map(o=>samples.map(x=>trajectory(x,o,'heun',80))));
 const a=cloudAt(histories[0],r), b=cloudAt(histories[1],r);
 const cmp=plot('31');cloud(cmp,a,state,{color:'#3e749684'});
 for(let i=0;i<a.length;i+=12){
   if(norm(sub(a[i],b[i]))>.075)line(cmp,[flat(a[i]),flat(b[i])],'#96a9b5');
 }
 cloud(cmp,b,state,{color:'#327966a8',drawAxes:false});
 terms.forEach((term,i)=>{if(term.type==='region')dot(cmp,flat(term.center),termColors[i],5)});
 makeLegend(3,[...terms.map((term,i)=>[(i+1)+'. '+termName(term),termColors[i]]),
   [T('Sum','조건 벡터 합'),colors[2]],[T('Primary only','첫 조건만'),colors[0]],[T('Selected stack','선택한 조건 전체'),colors[3]]]);
 const averageShift=b.reduce((s,x,i)=>s+norm(sub(x,a[i])),0)/b.length;
 const [aVector,bVector]=vectors;
 const product=aVector&&bVector?dotProduct(aVector,bVector):null;
 const denominator=vectors.reduce((total,vector)=>total+norm(vector),0);
 const coherence=product===null||denominator<1e-9?'—':f(norm(sum)/denominator,2);
 const alignment=aVector&&bVector?norm(aVector)*norm(bVector):0;
 const angle=alignment>1e-9?Math.acos(Math.max(-1,Math.min(1,product/alignment)))*180/Math.PI:null;
 const agreement=angle===null?'':(' · '+T('Angle ','벡터 각도 ')+f(angle,0)+'°');
 read(3,T('Conditions ','조건 ')+terms.length+agreement+' · '+T('Retained vector fraction ','합성 후 남은 벡터 비율 ')+coherence+
   ' · '+T('Mean displacement ','표본별 평균 이동 차이 ')+f(averageShift));
}

function escapeSvgText(value){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}
function scientificSpacePaths(items,r,{yaw=35,tilt=25,bound=3.2}={}){
 const G=globalThis.LightGeometry3D,H=bound*2*1.1;
 const project=G.camera({bound,height:H,width:460,pixels:390,yaw,tilt});
 const corners=[[-bound,-bound],[bound,-bound],[bound,bound],[-bound,bound]];
 const svgPath=(nodes,color,width=1,dash='')=>'<path d="'+nodes.map((node,i)=>{const pt=project(node);return(i?'L':'M')+pt[0].toFixed(1)+','+pt[1].toFixed(1)}).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
 let svg='';
 for(const z of [0,H])svg+=svgPath([...corners,corners[0]].map(([x,y])=>[x,y,z]),'#dbe4e9',.8);
 for(const [x,y] of corners)svg+=svgPath([[x,y,0],[x,y,H]],'#dbe4e9',.8);
 svg+=svgPath([...corners,corners[0]].map(([x,y])=>[x,y,H*r/end]),'#4f9188',1.15,'4 4');
 const label=(v,p)=>{const q=project(p);return '<text x="'+q[0].toFixed(1)+'" y="'+q[1].toFixed(1)+'" fill="#667f8e" font-size="10">'+escapeSvgText(v)+'</text>';};
 svg+=label('x',[bound,-bound,0])+label('y',[-bound,bound,0])+label('t',[-bound,-bound,H]);
 for(const [z,tick] of [[0,'0'],[H*.5,'0.5'],[H,end.toFixed(2)]])svg+=label(tick,[-bound,-bound,z]);
 for(const {path,color,label:tag} of items){
   const projectTime=q=>[q.x[0],q.x[1],H*q.r/end];
   const before=path.filter(q=>q.r<=r);
   const now=atTime(path,r);
   const active=[...before.filter((q,i)=>i%Math.max(1,Math.floor(path.length/115))===0),now];
   const after=path.filter((q,i)=>q.r>r&&i%Math.max(1,Math.floor(path.length/80))===0);
   svg+=svgPath([now,...after,path.at(-1)].map(projectTime),color+'45',1,'3 4');
   svg+=svgPath(active.map(projectTime),color,2.1);
   const [cx,cy]=project(projectTime(now));svg+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="4.3" fill="'+color+'" stroke="#fff" stroke-width="1.2"/>';
 }
 svg+='<text x="15" y="372" fill="#26734e" font-size="11">t = '+r.toFixed(3)+'</text>';
 return svg;
}
function renderTrajectories(state){
 const opts=config(state), init=start(state);
 const comparisons=[baseline(state),config(state,{weight:1,single:true}),opts];
 const paths=cached('space-paths',comparisons.map(key).join('')+init,()=>comparisons.map(o=>trajectory(init,o,'heun',512)));
 const sample=atTime(paths[2],state.r), dyn=acceleration(sample.x,state.r,opts);
 $('#p40').innerHTML=scientificSpacePaths(paths.map((path,i)=>({path,color:colors[i]})),state.r);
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

function drawSingleStep(state,opts,reference){
 const ctx=$('#step5').getContext('2d');
 ctx.clearRect(0,0,800,220);ctx.font='13px system-ui';
 const begin=state.stepTime,finish=Math.min(end,begin+end/state.budget);
 const x=atTime(reference,begin).x;
 const outputs=methods.map((method,i)=>endpoint(integrate(x,finish,i===1?2:1,opts,method,begin)));
 const target=endpoint(integrate(x,finish,128,opts,'heun',begin));
 const errors=outputs.map(q=>norm(sub(q,target)));
 const maxShift=Math.max(.001,...outputs.map(q=>norm(sub(q,x))),norm(sub(target,x)));
 const origin=[160,106], projected=q=>{
   const d=sub(q,x);
   return [origin[0]+77*d[0]/maxShift,origin[1]-77*d[1]/maxShift];
 };
 line(ctx,[[40,106],[280,106]],'#dfe8ed');line(ctx,[[160,25],[160,187]],'#dfe8ed');
 ctx.setLineDash([5,4]);line(ctx,[origin,projected(outputs[0])],colors[0],2);ctx.setLineDash([]);
 dot(ctx,origin,'#24313d',4);
 outputs.forEach((q,i)=>dot(ctx,projected(q),colors[i],5));
 const guide=projected(target);
 ctx.beginPath();ctx.arc(...guide,8,0,Math.PI*2);ctx.strokeStyle='#24313d';ctx.lineWidth=1.5;ctx.stroke();
 text(ctx,T('Start ','출발점 ')+pointText(x),40,208);
 text(ctx,'t = '+f(begin)+' → '+f(finish)+' · h = '+f(finish-begin),40,16);
 const zoomOrigin=[443,106], radius=Math.max(1e-12,...errors)*1.16;
 const zoomed=q=>[zoomOrigin[0]+65*(q[0]-target[0])/radius,zoomOrigin[1]-65*(q[1]-target[1])/radius];
 text(ctx,T('Endpoint offsets from the reference','기준점 주변의 끝점 오차'),347,16);
 line(ctx,[[367,106],[519,106]],'#dfe8ed');line(ctx,[[443,31],[443,181]],'#dfe8ed');
 outputs.forEach((q,i)=>{
  line(ctx,[zoomOrigin,zoomed(q)],colors[i],1.5);
  dot(ctx,zoomed(q),colors[i],4);
  dot(ctx,[598,71+i*27],colors[i],4);
  text(ctx,names[i]+'  '+errors[i].toExponential(2),612,75+i*27);
 });
 ctx.beginPath();ctx.arc(...zoomOrigin,3,0,Math.PI*2);ctx.strokeStyle='#24313d';ctx.lineWidth=1.5;ctx.stroke();
 text(ctx,T('Zoom radius ','확대 반경 ')+radius.toExponential(2),347,208);
 text(ctx,T('Reference: black outline','기준점은 검은 테두리'),592,176);
}
function renderSolvers(state){
 const opts=config(state),init=start(state);
 const ref=cached('reference',key(opts)+init,()=>trajectory(init,opts));
 const comparisons=cached('comparison',key(opts)+init+state.budget,()=>methods.map(m=>trajectory(init,opts,m,state.budget)));
 $('#p50').innerHTML=scientificSpacePaths([...comparisons.map((path,i)=>({path,color:colors[i]})),{path:ref,color:'#233948'}],state.r);
 const ends=comparisons.map(endpoint), target=endpoint(ref);
 endpointInset(plot('51'),target,ends);
 drawSingleStep(state,opts,ref);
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
 const mesh=plot('60'),item=budgets.indexOf(state.budget);
 const nearestWeight=Math.round(state.weight);
 const x0=53,y0=32,w=39,h=31;
 for(let j=0;j<weights.length;j++){
   text(mesh,String(weights[j]),37,y0+j*h+19);
   for(let i=0;i<budgets.length;i++){
     const z=logError(sweep[j][active][i]), fraction=(z-lo)/Math.max(1,hi-lo);
     const x=x0+i*w,y=y0+j*h;
     mesh.fillStyle='rgb('+(233-154*fraction)+' '+(244-108*fraction)+' '+(250-69*fraction)+')';
     mesh.fillRect(x,y,w-1,h-1);
     text(mesh,f(z,1),x+6,y+19,fraction>.64?'#fff':'#244961');
     if(i===item&&j===nearestWeight){
       mesh.strokeStyle='#835700';mesh.lineWidth=2;
       mesh.strokeRect(x+.5,y+.5,w-2,h-2);
     }
   }
 }
 budgets.forEach((n,i)=>text(mesh,String(n),x0+i*w+8,271));
 text(mesh,'ω',13,20);text(mesh,'NFE',350,287);
 text(mesh,names[active]+' · log₁₀ MSE',53,20);
 chart(plot('61'),slice,state.budget);
 const rates=slice.map(errors=>(logError(errors[4])-logError(errors[7]))/(2*Math.log10(budgets[7]/budgets[4])));
 read(6,'ω = '+f(state.weight,1)+' · NFE '+state.budget+' · '+names.map((n,i)=>n+' '+slice[i][item].toExponential(2)).join('  /  ')+
   ' · '+T('Observed RMS order (32–96) ','RMS 관측 차수 (32–96) ')+rates.map(rate=>f(rate,2)).join(' / '));
}

function renderHall(state){
 const opts=config(state), samples=draws(7,state).slice(0,38);
 const walkers=cached('hall',key(opts)+state.method+state.budget,()=>samples.map(x=>[
   trajectory(x,opts,state.method,state.budget),trajectory(x,opts,'heun',256)
 ]));
 const hall=plot('70'),check=plot('71');
 const doors=statistics([0,0],end,opts).means;
 for(const ctx of [hall,check]){
   ctx.fillStyle='#f7fafb';ctx.fillRect(27,28,346,244);
   line(ctx,[[27,28],[373,28],[373,272],[27,272],[27,28]],'#9eb1bf',1.6);
   ctx.setLineDash([4,5]);
   line(ctx,[[200,32],[200,268]],'#d7e1e7');
   ctx.setLineDash([]);
   doors.forEach((point,i)=>{
     const [x,y]=flat(point);
     ctx.fillStyle='#f6efdd';ctx.fillRect(x-24,y-23,48,46);
     text(ctx,T('Goal ','목적지 ')+(i+1),x-23,y-30);
     dot(ctx,[x,y],colors[2],5);
   });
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
 [T('Guided score','guided score'),colors[2]]]);
pairLegend(2,[['Other components','그 외 군집'],['Target component','표적 군집']]);
makeLegend(4,[['ω = 0',colors[0]],['ω = 1',colors[1]],[T('Selected conditions','선택한 조건'),colors[2]],
 [T('Normal acceleration (map)','수직 가속도 (열지도)'),colors[3]]]);
makeLegend(5,[...solverLegend,[T('Heun reference','Heun 기준'),'#233948']]);
makeLegend(6,solverLegend);
pairLegend(7,[['Walkers','보행자'],['Numerical gap','수치 오차 선'],['Destinations','목적지'],['Refined samples','기준 표본']]);

function updateSettings(i){
 const section=sections[i],state=states[i];
 for(const element of section.querySelectorAll('[data-key]')){
   const key=element.dataset.key;
   element.value=state[key];
   if(key==='extraWeight')element.closest('label').hidden=state.additional==='none';
 }
 for(const output of section.querySelectorAll('[data-value]')){
   output.value=Number(state[output.dataset.value]).toFixed(2);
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
 if(!button)return;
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
 const duration=6100;
 function tick(now){
   if(playing.get(i)!==clock)return;
   const progress=Math.min(1,(now-clock.start)/duration);
   if(now-clock.last>=85||progress===1){
     state.r=end*progress;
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
 section.querySelector('.demo-settings').addEventListener('toggle',event=>{
   if(event.currentTarget.open)stop(i);
 });
 section.addEventListener('input',event=>{
   const input=event.target,k=input.dataset.key;
   if(!k)return;
   stop(i);
   state[k]=['target','method','additional'].includes(k)?input.value:Number(input.value);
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
     if(element.dataset.point==='budget'){
       const ix=Math.floor((x-53)/39), iy=Math.floor((y-32)/31);
       if(ix<0||ix>=budgets.length||iy<0||iy>=weights.length)return;
       state.budget=budgets[ix];
       state.weight=weights[iy];
     }else if(element.dataset.point==='probe'){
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
