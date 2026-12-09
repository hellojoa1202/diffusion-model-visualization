import {statistics,field,integrate,acceleration,startCloud,norm,sub,add,scale} from './model.js';
const ko=document.documentElement.lang==='ko';
const T=(en,kr)=>ko?kr:en;
document.documentElement.lang=ko?'ko':'en';
const title=T('Geometry and Numerical Dynamics of Guided Diffusion','유도 확산의 궤적과 수치 적분');
document.title=title;
document.querySelector('#title').textContent=title;
document.querySelector(ko?'#language-ko':'#language-en').setAttribute('aria-current','page');
const c={count:2,gap:1.9,spread:.44,weight:2.4,target:'right',extra:1.4,region:-.6,seed:91};
let r=.72, p=[.38,.5], initial=[-.12,.22], budget=24, method='heun', playing=false;
const end=.985;
const colors=['#3e7496','#ac5156','#987020','#327966'];
const names=['Euler','Heun','DPM-Solver-1'];
const methods=['euler','heun','dpm'];
const labels=[
 ['Unconditional Density and Velocity','무조건부 밀도와 속도장'],
 ['Geometry of Guidance','유도 벡터와 속도장'],
 ['Tilted Density and Transported Samples','조건으로 가중한 밀도와 생성 표본'],
 ['Multi-Condition Guidance','다중 조건 유도'],
 ['Geometry of Guided Trajectories','생성 궤적의 속도와 굽음'],
 ['Numerical Solver Comparison','수치 적분기 비교'],
 ['Guidance–Solver Interaction','유도 강도와 수치 오차'],
 ['Extension · Guided Crowd Flow','확장 · 목적지 선호와 군중 이동']
];
const copy=[
 ['The height is mixture density at one time. Drag the probe on the right. The blue arrow is the score; the red arrow is the actual velocity toward data. Both are evaluated at the same position.',
  '왼쪽 높이는 한 시각의 혼합 밀도다. 오른쪽 관측점을 옮기면 파란 score와 붉은 생성 속도가 같은 위치에서 어떻게 다른지 확인할 수 있다.'],
 ['The classifier is the exact posterior component probability. At a fixed probe, changing the class changes the added vector while the unconditional score stays fixed. The right panel builds the guided score tip to tail.',
  '분류기는 현재 위치와 잡음 수준에서 군집에 속할 사후확률이다. 조건을 바꾸면 기본 score는 유지되고 더해지는 벡터가 달라진다. 오른쪽에서 벡터를 머리와 꼬리로 이어 더한다.'],
 ['Left is the normalized tilt at one time. Right is a fixed cloud transported from the shared noisy marginal by the guided ODE. A stronger tilt can concentrate the target region; the transported cloud has its own history. The classifier rate and spread are empirical readouts.',
  '왼쪽은 한 시각의 가중 밀도, 오른쪽은 같은 초기 표본을 guided ODE로 이동시킨 결과다. 강한 유도에서는 두 결과가 달라질 수 있다. 표적 군집 비율과 표본 산포를 함께 읽는다.'],
 ['A component preference and a soft spatial preference act at the same position. The dot product diagnoses alignment, opposition or near orthogonality. The second term defines a synthetic condition; the combined field visualizes weighted scores.',
  '군집 선호와 부드러운 영역 선호가 같은 위치에 작용한다. 벡터 내적으로 두 방향의 협력·충돌을 읽는다. 영역 선호는 별도로 정의한 조건이며 두 항을 가중 합성한다.'],
 ['All paths share the draggable initial point. The marked time is synchronized with the earlier sections. The acceleration perpendicular to the velocity bends the spatial path. The heatmap displays the spatial Jacobian norm at the current time.',
  '세 경로의 출발점은 같다. 표시 시각은 앞의 패널과 연결된다. 속도에 수직인 가속도 성분이 공간 궤적의 방향을 바꾼다. 열지도는 현재 시각의 공간 Jacobian 노름을 보여준다.'],
 ['All three methods integrate the same guided field from the same start. The endpoint inset magnifies the differences. Euler and DPM-Solver-1 use one evaluation per step; Heun uses two. The reference is Heun with 1,024 evaluations.',
  '같은 출발점과 같은 유도 속도장에서 세 방법을 비교한다. 삽입 그림에서 끝점 차이를 확대한다. Euler와 DPM-Solver-1은 스텝당 1회, Heun은 2회 평가한다. 기준은 1,024회 평가한 Heun이다.'],
 ['Each cell compares a solver with the refined Heun endpoint at the same guidance strength and uses the same 20 seeded starting points. Height encodes log mean squared endpoint error. The point in the table corresponds to the current selection.',
  '각 칸은 같은 유도 강도의 Heun 기준점과 비교하며, 20개의 동일한 초기 표본을 사용한다. 높이는 끝점 평균제곱오차의 로그다. 표에는 현재 설정의 값이 표시된다.'],
 ['The dots are independent walkers in a stylized two-exit hall. The destination preference borrows the component guidance field and the soft waypoint borrows the second gradient. Thin lines compare approximate walker endpoints with the refined integration.',
  '점들은 두 출구가 있는 홀을 움직이는 독립 보행자다. 목적지 선호는 군집 유도장, 경유지 선호는 영역 기울기에 대응한다. 얇은 선으로 근사 끝점과 기준 적분의 차이를 비교한다.']
];
const formulas=[
 '<msub><mi>v</mi><mi>gen</mi></msub><mo>=</mo><mn>3</mn><mo>(</mo><mi>x</mi><mo>+</mo><msub><mi>s</mi><mi>t</mi></msub><mo>)</mo>',
 '<msub><mi>s</mi><mi>g</mi></msub><mo>=</mo><msub><mi>s</mi><mi>u</mi></msub><mo>+</mo><mi>ω</mi><mo>∇</mo><mi>log</mi><mi>p</mi><mo>(</mo><mi>c</mi><mo>|</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo>',
 '<msub><mi>p̃</mi><mi>t</mi></msub><mo>∝</mo><msub><mi>p</mi><mi>t</mi></msub><mo>·</mo><msup><mrow><mi>p</mi><mo>(</mo><mi>c</mi><mo>|</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo></mrow><mi>ω</mi></msup>',
 '<msub><mi>s</mi><mi>g</mi></msub><mo>=</mo><msub><mi>s</mi><mi>u</mi></msub><mo>+</mo><mi>ω</mi><mo>∇</mo><mi>log</mi><mi>p</mi><mo>(</mo><mi>c</mi><mo>|</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo><mo>+</mo><mi>λ</mi><mo>∇</mo><mi>log</mi><mi>h</mi>',
 '<mi>ẍ</mi><mo>=</mo><msub><mo>∂</mo><mi>t</mi></msub><mi>v</mi><mo>+</mo><msub><mi>J</mi><mi>v</mi></msub><mi>v</mi>',
 '<mtable columnalign="left"><mtr><mtd><mtext>Euler</mtext></mtd><mtd><mi>x</mi><mo>+</mo><mi>h</mi><mi>v</mi></mtd></mtr><mtr><mtd><mtext>Heun</mtext></mtd><mtd><mi>x</mi><mo>+</mo><mfrac><mi>h</mi><mn>2</mn></mfrac><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo></mtd></mtr></mtable>',
 '<mi>MSE</mi><mo>(</mo><mi>ω</mi><mo>,</mo><mi>N</mi><mo>)</mo><mo>=</mo><mi>mean</mi><msup><mrow><mo>‖</mo><msub><mi>x</mi><mi>solver</mi></msub><mo>−</mo><msub><mi>x</mi><mi>ref</mi></msub><mo>‖</mo></mrow><mn>2</mn></msup>',
 '<msub><mi>v</mi><mi>hall</mi></msub><mo>=</mo><msub><mi>v</mi><mi>base</mi></msub><mo>+</mo><mn>3</mn><mi>ω</mi><mo>∇</mo><mi>log</mi><mi>p</mi><mo>+</mo><mn>3</mn><mi>λ</mi><mo>∇</mo><mi>log</mi><mi>h</mi>'
];
const figTitles=[
 [['Density height','밀도 높이'],['Score and generation velocity','Score와 생성 속도']],
 [['Classifier probability','군집 사후확률'],['Score and guidance vectors','Score와 유도 벡터']],
 [['Instantaneous tilted density','시각별 가중 밀도'],['Transported samples','ODE로 이동한 표본']],
 [['Two guidance directions','두 유도 방향'],['Single vs combined condition','단일·복합 조건의 표본']],
 [['Shared-start trajectories','같은 출발점의 시공간 궤적'],['Spatial Jacobian norm','공간 Jacobian 노름']],
 [['Solver trajectories','적분기별 궤적'],['Endpoint comparison','끝점 확대']],
 [['Error surface over ω and NFE','유도 강도·평가 횟수별 오차'],['Equal-budget error','같은 평가 예산의 오차']],
 [['Two-exit hall and soft waypoint','두 출구와 경유지'],['Numerical endpoints in the hall','수치 적분 끝점']]
];
const $=s=>document.querySelector(s);
function slider(key,en,kr,min,max,step,value) {
  return '<label>'+T(en,kr)+' <output data-value="'+key+'"></output><input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
}
function select(key,en,kr,opts){
  return '<label>'+T(en,kr)+'<select data-key="'+key+'">'+opts.map(([v,e,k])=>'<option value="'+v+'">'+T(e,k)+'</option>').join('')+'</select></label>';
}
const time=()=>slider('r','Generation time','생성 시각',0,end,.005,r);
const weight=()=>slider('weight','Guidance ω','유도 강도 ω',0,6,.2,c.weight);
const condition=()=>select('target','Target component','표적 군집',[['right','Right','오른쪽'],['left','Left','왼쪽']]);
const nfe=()=>select('budget','Field evaluations','속도장 평가 횟수',[8,12,16,24,32,48,64,96].map(n=>[n,n,n]));
const solver=()=>select('method','Solver','적분기',methods.map((m,i)=>[m,names[i],names[i]]));
const play=()=>'<button type="button" data-play>'+T('Play experiment','실험 재생')+'</button>';
const initialControls=()=>slider('ix','Initial x','출발 x',-3,3,.05,initial[0])+slider('iy','Initial y','출발 y',-3,3,.05,initial[1]);
const probeControls=()=>slider('px','Probe x','관측 x',-3,3,.05,p[0])+slider('py','Probe y','관측 y',-3,3,.05,p[1]);
const modelControls=()=>slider('count','Components','군집 수',2,4,1,c.count)+slider('gap','Mean separation','군집 평균 간격',.7,2.4,.1,c.gap)+slider('spread','Component spread','군집 표준편차',.24,.85,.01,c.spread);
const multi=()=>slider('extra','Waypoint weight λ','경유지 가중치 λ',0,5,.2,c.extra)+slider('region','Waypoint x','경유지 x',-2,2,.05,c.region);
const controls=[
 [play(),time()+modelControls()+probeControls()+initialControls()],
 [condition()+weight(),time()+probeControls()],
 [play()+weight(),time()+condition()+'<button data-seed>'+T('New initial cloud','초기 점구름 변경')+'</button>'],
 [weight()+multi(),condition()+time()+probeControls()],
 [play()+weight(),time()+initialControls()],
 [nfe()+weight(),initialControls()+condition()],
 [solver()+nfe()+weight(),condition()],
 [play()+solver(),weight()+multi()+nfe()+condition()]
];
const notes=[
 T('VP schedule with α(t) = exp[−3(1−t)] in the generation clock. At t = 0 the mixture is close to Gaussian; its exact noisy marginal seeds the comparison. The field shown is the time-reversed probability-flow velocity.', '생성 시계에서 α(t) = exp[−3(1−t)]인 VP 스케줄을 사용한다. t = 0에서는 분포가 가우시안에 가깝고, 비교에는 정확한 초기 주변분포를 쓴다. 그림의 벡터는 생성 방향의 확률 흐름 속도다.'),
 T('The posterior gradient is the target component score minus the unconditional mixture score. The same guidance term enters generation velocity multiplied by 3.', '사후확률의 로그 기울기는 표적 군집의 score에서 혼합분포의 score를 뺀 값이다. 생성 속도에는 이 유도 항이 3배로 들어간다.'),
 T('The two panels share one time and spatial extent. Instantaneous exponential tilting and continuous transport are distinct operations. Strong guidance need not transport the entire tilted family through time.', '두 패널의 시각과 공간 범위는 같다. 시각별 밀도 재가중과 시간에 따른 수송을 각각 계산한다. 강한 유도는 가중 밀도 전체를 시간에 따라 정확히 수송한다는 보장을 주지 않는다.'),
 T('The soft preference is h(x) = exp(−‖x−a‖²/3). A negative dot product indicates locally opposing gradients; cancellation also depends on their weights and magnitudes.', '영역 선호는 h(x) = exp(−‖x−a‖²/3)로 둔다. 내적이 음수이면 국소적으로 서로 반대 성분이 있으며, 상쇄 정도는 가중치와 크기에 달려 있다.'),
 T('Spatial and temporal derivatives are estimated by centered finite differences in the interior. Curvature is measured in xy space. At very low speed it is excluded from the readout.', '내부 시각에서는 중앙차분으로 공간·시간 미분을 추정한다. 곡률은 xy 평면에서 계산하고, 속력이 매우 작으면 표시를 생략한다.'),
 T('DPM-Solver-1 holds the VP noise prediction fixed over the step and integrates the linear part analytically. This is the first-order exponential update; the other solvers use the velocity directly.', 'DPM-Solver-1은 한 구간에서 VP 잡음 예측을 고정하고 선형 부분을 해석적으로 적분한다. 나머지 적분기는 속도장을 직접 사용한다.'),
 T('The surface uses fixed grids of guidance weights and budgets. The readout computes the exact chosen setting on the same starts. Model guidance stays fixed between a numerical result and its reference.', '표면은 고정된 강도·평가 횟수 격자를 사용한다. 숫자는 선택한 조건을 같은 초기점에서 다시 계산한다. 각 계산과 기준점은 같은 유도장을 사용한다.'),
 T('The example illustrates a prescribed transport field for independent walkers. Walls are visual boundaries; the model includes destination and waypoint preferences.', '독립 보행자의 주어진 수송장을 그린 예시다. 벽은 시각적 경계이며, 모형에는 목적지와 경유지 선호를 적용한다.')
];
function legend(items){return '<div class="legend">'+items.map(([text,color])=>'<span><i style="background:'+color+'"></i>'+text+'</span>').join('')+'</div>'}
$('#contents').innerHTML=labels.map(([en,kr],i)=>'<a href="#s'+i+'"><span class="index-number">'+(i===7?T('Extension','확장'):String(i+1))+ '</span><span>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+'</span></a>').join('');
$('#main').innerHTML='<p class="eyebrow">'+T('DIFFUSION GEOMETRY','확산의 기하')+'</p><h1>'+title+'</h1><p class="intro">'+T('An analytic Gaussian mixture for Chapters 6–7. Follow how conditioning changes a vector, where the resulting flow carries a sample, and how accurately a solver computes that endpoint.','6–7장의 유도 생성과 수치 샘플링을 하나의 해석적 가우시안 혼합 모형에서 비교한다. 조건이 벡터를 바꾸고, 그 벡터가 경로를 바꾸며, 적분기가 도착점을 얼마나 정확히 계산하는지 살펴본다.')+'</p><ol class="roadmap">'+labels.slice(0,7).map(([en,kr],i)=>'<li><a href="#s'+i+'">'+T(en,kr)+'</a></li>').join('')+'</ol>'+
labels.map(([en,kr],i)=>'<section id="s'+i+'" class="guided-figures"><div class="section-heading"><span class="number">'+(i===7?T('Extension','확장'):String(i+1)+'.')+'</span><div><h2>'+T(en,kr).replace(/^Extension · |^확장 · /,'')+'</h2></div></div><div class="figure-layout"><div class="figure-visuals"><div class="demo-bar">'+([1,3].includes(i)?play():'')+controls[i][0]+'</div><div class="paired">'+figTitles[i].map(([e,k],j)=>'<figure><figcaption class="graph-note">'+T(e,k)+'</figcaption><canvas id="p'+i+j+'" width="400" height="300" '+(j===1&&i<2?'data-point="probe"':i===4&&j===0?'data-point="start"':'')+' role="img" aria-label="'+T(e,k)+'"></canvas></figure>').join('')+'</div><div id="legend'+i+'"></div><div class="readout" id="read'+i+'"></div><details class="demo-settings"><summary>'+T('Controls and derivation','세부 조절과 수식 해설')+'</summary><div class="control-callout"><h3>'+T('Experiment settings','세부 조절')+'</h3><div class="controls">'+controls[i][1]+'</div></div><p class="math-reading derivation">'+notes[i]+'</p></details></div><div class="figure-notes"><p class="key-point">'+T(...copy[i])+'</p><div class="equations"><div class="equation"><math xmlns="http://www.w3.org/1998/Math/MathML">'+formulas[i]+'</math></div></div></div></div></section>').join('')+
'<section class="course-references"><details class="reference-list"><summary>'+T('References and implementation','출처와 구현 방법')+'</summary><ul><li>Lecture 6 — Guidance and Controllable Generation</li><li>Lecture 7 — Sophisticated Solvers for Fast Sampling</li><li>Lu et al. (2022), <a href="https://arxiv.org/abs/2206.00927">DPM-Solver</a></li><li>Ho &amp; Salimans (2022), <a href="https://arxiv.org/abs/2207.12598">Classifier-Free Diffusion Guidance</a></li></ul><p>'+T('Analytic toy model, seeded shared samples, and browser-side numerical integration. Codex assisted with implementation and verification.','해석적 장난감 모형, 시드가 고정된 초기 표본, 브라우저 내 수치 적분. 구현 및 검증에 Codex 활용.')+'</p></details></section>';
const base=()=>({...c,weight:0,extra:0});
const config=(w=c.weight,l=0)=>({...c,weight:w,extra:l});
const fixedCloud=()=>startCloud(c);
const key=()=>JSON.stringify(c);
const memo=new Map();
function cached(name,k,make){
  if(memo.get(name)?.k!==k) memo.set(name,{k,value:make()});
  return memo.get(name).value;
}
const endpoint=path=>path.at(-1).x;
const path=(point,options,method='heun',n=1024,t=end)=>integrate(point,t,n,options,method);
const f=(x,n=3)=>Number(x).toFixed(n);
const pointText=x=>'('+x.map(v=>f(v,2)).join(', ')+')';
const read=(i,s)=>(document.getElementById('read'+i).textContent=s);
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
function surface(ctx,fn,n=20,scaleZ=110,range=2.8){
  const at=i=>range*(2*i/n-1);
  const rows=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
    const point=[at(i),at(j)];return {pos:iso(point,scaleZ*fn(point)),value:fn(point)};
  }));
  axes(ctx,iso);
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
function trails(ctx,list,project,boundary=false){
  axes(ctx,xy=>project({x:xy,r:0}));
  for(const [samples,color] of list){
    const points=samples.filter((_,i)=>i%Math.max(1,Math.floor(samples.length/120))===0).map(project);
    points.push(project(samples.at(-1)));
    line(ctx,points,color,2);
    dot(ctx,points[0],'#213545',3);
    dot(ctx,points.at(-1),color,4);
    if(!boundary){
      const nearest=samples.reduce((a,b)=>Math.abs(b.r-r)<Math.abs(a.r-r)?b:a);
      dot(ctx,project(nearest),color,5);
    }
  }
}
function cloudPlot(ctx,points,options){
  axes(ctx);
  for(const x of points){
    const {logClass}=statistics(x,r,c);
    dot(ctx,flat(x),Math.exp(logClass)>.5?'#ad5158a0':'#3e74969c',2.4);
  }
  statistics([0,0],r,c).means.forEach(x=>dot(ctx,flat(x),'#1b344d',3.3));
  if(options?.extra)dot(ctx,flat([c.region,.9]),colors[3],6);
}
const density=x=>Math.exp(statistics(x,r,c).logP);
const lean=x=>{ const m=statistics(x,r,c);return Math.exp(m.logP+c.weight*m.logClass); };
function tiltNormalizer(){
  const step=.12;let sum=0;
  for(let i=-50;i<50;i++)for(let j=-50;j<50;j++)sum+=lean([(i+.5)*step,(j+.5)*step]);
  return sum*step**2;
}
function endpointInset(ctx,reference,results){
  const range=Math.max(.008,...results.map(x=>norm(sub(x,reference))))*1.25;
  const proj=x=>[200+105*(x[0]-reference[0])/range,150-105*(x[1]-reference[1])/range];
  line(ctx,[[65,150],[335,150]]);line(ctx,[[200,25],[200,270]]);
  results.forEach((x,i)=>{line(ctx,[proj(reference),proj(x)],colors[i],2);dot(ctx,proj(x),colors[i],6)});
  dot(ctx,proj(reference),'#1a303f',5);
  text(ctx,T('Inset radius ','확대 반경 ')+f(range,4),16,284);
}
const budgets=[8,12,16,24,32,48,64,96], weights=[0,1,2,3,4,5,6];
function errorAt(w,n,m,starts,ref){
  const options=config(w);
  return starts.reduce((sum,x,i)=>sum+norm(sub(endpoint(path(x,options,m,n)),ref[i]))**2,0)/starts.length;
}
function rmsGrid(starts){
  const refs=weights.map(w=>starts.map(x=>endpoint(path(x,config(w)))));
  return methods.map(m=>weights.map((w,i)=>budgets.map(n=>errorAt(w,n,m,starts,refs[i]))));
}
function chart(ctx,ys){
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
function render(){
  const m=statistics(p,r,c);
  const peak=Math.max(...m.means.map(density));
  surface(plot('00'),x=>density(x)/peak,21,98);
  surface(plot('10'),x=>Math.exp(statistics(x,r,c).logClass),18,100);
  text($('#p00').getContext('2d'), 'pₜ · '+T('height scale ','높이 환산 ')+f(peak),13,20);
  text($('#p10').getContext('2d'), 'p(c | x,t) · [0,1]',13,20);
  const un=plot('01');axes(un);
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)arrow(un,flat([i,j]),field([i,j],r,base()),'#a9bfce',11);
  const baseline=cached('baseline',key()+initial,()=>path(initial,base(),'heun',240));
  line(un,baseline.map(q=>flat(q.x)),'#627b8e',1.4);
  const baselinePoint=baseline.reduce((a,b)=>Math.abs(b.r-r)<Math.abs(a.r-r)?b:a);
  dot(un,flat(baselinePoint.x),'#627b8e',3);
  dot(un,flat(p),'#213545');arrow(un,flat(p),m.score,colors[0]);arrow(un,flat(p),field(p,r,base()),colors[1]);
  read(0,T('Probe ','관측점 ')+pointText(p)+' · pₜ = '+f(Math.exp(m.logP))+' · ‖score‖ = '+f(norm(m.score)));
  const geo=plot('11');axes(geo);
  const anchor=flat(p), gain=Math.min(30,65/Math.max(1,norm(m.score),norm(scale(m.guide,c.weight))));
  const corner=arrow(geo,anchor,m.score,colors[0],gain);
  arrow(geo,corner,scale(m.guide,c.weight),colors[1],gain);
  arrow(geo,anchor,add(m.score,scale(m.guide,c.weight)),colors[2],gain);
  dot(geo,anchor,'#213545');
  read(1,'p(c | x,t) = '+f(Math.exp(m.logClass))+' · ‖ω ∇ log p(c | x,t)‖ = '+f(norm(m.guide)*c.weight)+' · v = '+pointText(field(p,r,config())));
  const starts=cached('starts',key(),fixedCloud);
  const clouds=cached('clouds',key()+r,()=>[config(),config(c.weight,c.extra),base()].map(o=>
    starts.map(x=>endpoint(path(x,o,'heun',64,r)))));
  const normTilt=tiltNormalizer(), d=plot('20');
  heat(d,x=>lean(x)/normTilt,.34);axes(d);
  cloudPlot(plot('21'),clouds[0]);
  const stats=points=>{
    const mean=scale(points.reduce(add,[0,0]),1/points.length);
    const share=points.filter(x=>Math.exp(statistics(x,r,c).logClass)>.5).length/points.length;
    const spread=Math.sqrt(points.reduce((s,x)=>s+norm(sub(x,mean))**2,0)/points.length);
    return f(100*share,1)+'% / '+f(spread);
  };
  read(2,T('Target rate / RMS spread · baseline ','표적 분류 비율 / RMS 산포 · 기본 ')+stats(clouds[2])+' · '+T('guided ','유도 ')+stats(clouds[0]));
  const multiPanel=plot('30');axes(multiPanel);
  const v1=scale(m.guide,c.weight),v2=scale(m.other,c.extra);
  arrow(multiPanel,anchor,v1,colors[1]);arrow(multiPanel,anchor,v2,colors[3]);arrow(multiPanel,anchor,add(v1,v2),colors[2]);
  dot(multiPanel,flat([c.region,.9]),colors[3],5);
  const mix=plot('31');axes(mix);
  clouds[0].forEach(x=>dot(mix,flat(x),'#ad51588c',2.1));
  clouds[1].forEach(x=>dot(mix,flat(x),'#3279668c',2.1));
  read(3,T('Weighted gradient dot product ','가중 기울기 내적 ')+f(v1[0]*v2[0]+v1[1]*v2[1])+' · ‖∑‖ = '+f(norm(add(v1,v2))));
  const bundles=cached('paths',key()+initial,()=>[config(0),config(1),config()].map(o=>path(initial,o,'heun',512)));
  const frame=bundles[2].reduce((a,b)=>Math.abs(b.r-r)<Math.abs(a.r-r)?b:a);
  const dynamics=acceleration(frame.x,r,config());
  const space=plot('40'), project=q=>iso(q.x,q.r*139);
  trails(space,bundles.map((a,i)=>[a,colors[i]]),project);
  line(space,[iso([-3,-3]),iso([-3,-3],142)],'#94aaba');
  text(space,'t',...iso([-3,-3],151));
  const jac=plot('41');
  heat(jac,x=>acceleration(x,r,config()).jacobian,18);axes(jac);
  const where=flat(frame.x);dot(jac,where,'#24313d');arrow(jac,where,dynamics.v,colors[2]);arrow(jac,where,dynamics.a,colors[1],12);
  read(4,T('Speed ','속력 ')+f(norm(dynamics.v))+' · '+T('Spatial curvature ','공간 곡률 ')+(norm(dynamics.v)<1e-6?'—':f(dynamics.curvature))+' · ‖J‖F = '+f(dynamics.jacobian));
  const reference=cached('reference',key()+initial,()=>path(initial,config()));
  const comparisons=cached('comparison',key()+initial+budget,()=>methods.map(m=>path(initial,config(),m,budget)));
  trails(plot('50'),[...comparisons.map((a,i)=>[a,colors[i]]),[reference,'#233948']],q=>flat(q.x),true);
  const ends=comparisons.map(endpoint);
  endpointInset(plot('51'),endpoint(reference),ends);
  read(5,names.map((n,i)=>n+' · '+f(norm(sub(ends[i],endpoint(reference))),5)).join('   /   '));
  if(!playing){
    const study=starts.slice(0,20);
    const gridKey=JSON.stringify([c.count,c.gap,c.spread,c.target,c.seed]);
    const grids=cached('grid',gridKey,()=>rmsGrid(study));
    const active=methods.indexOf(method), grid=grids[active];
    const logs=grids.flat(2).map(v=>Math.log10(Math.max(1e-14,v)));
    const min=Math.floor(Math.min(...logs)), max=Math.ceil(Math.max(...logs));
    const errorSurface=plot('60');
    surface(errorSurface,([x,y])=>{
      const i=Math.round((x+2.8)/5.6*6),j=Math.round((y+2.8)/5.6*7);
      return (Math.log10(Math.max(1e-14,grid[i][j]))-min)/Math.max(1,max-min);
    },28,125);
    text(errorSurface,'ω',344,251);text(errorSurface,'NFE',85,248);
    text(errorSurface,'log₁₀ MSE · '+min+' … '+max,15,19);
    const refs=cached('gridref',gridKey+c.weight,()=>study.map(x=>endpoint(path(x,config()))));
    const slice=cached('slice',gridKey+c.weight,()=>methods.map(m=>budgets.map(n=>errorAt(c.weight,n,m,study,refs))));
    chart(plot('61'),slice);
    read(6,'ω = '+f(c.weight,1)+' · NFE '+budget+' · '+names.map((n,i)=>n+' '+slice[i][budgets.indexOf(budget)].toExponential(2)).join('   /   '));
  }
  const hallConfig={...config(c.weight,c.extra),count:2};
  const hallStarts=cached('hallstarts',key(),()=>startCloud(hallConfig,38));
  const walkers=cached('hall',key()+r+method+budget,()=>hallStarts.map(x=>[
    path(x,hallConfig,method,budget,r),endpoint(path(x,hallConfig,'heun',256,r))
  ]));
  const hall=plot('70'), check=plot('71');
  for(const ctx of [hall,check]){
    axes(ctx);
    line(ctx,[flat([-3,-2.8]),flat([-3,2.8]),flat([3,2.8]),flat([3,-2.8]),flat([-3,-2.8])],'#8297a7',1.4);
    statistics([0,0],end,hallConfig).means.forEach(x=>dot(ctx,flat(x),colors[2],6));
    dot(ctx,flat([c.region,.9]),colors[3],6);
  }
  walkers.forEach(([a,b])=>{
    line(hall,a.map(q=>flat(q.x)),'#3e74966e',1);dot(hall,flat(endpoint(a)),colors[0],2.4);
    line(check,[flat(endpoint(a)),flat(b)],colors[1],1);dot(check,flat(b),colors[3],2.4);
  });
  read(7,T('Walkers ','보행자 ')+walkers.length+' · '+names[methods.indexOf(method)]+' · NFE '+budget+' · '+T('Mean endpoint gap ','평균 끝점 차이 ')+f(walkers.reduce((s,[a,b])=>s+norm(sub(endpoint(a),b)),0)/walkers.length,5));
}
const enLegends=[['Score','Velocity'],['Base score','Guidance increment','Sum'],['Other components','Target component'],['','Component','Sum','Waypoint'],['ω = 0','ω = 1','Selected ω'],names,names,['Walkers','Endpoint gap','','Reference']];
const koLegends=[['Score','속도'],['기본 score','유도 벡터','합'],['그 외 군집','표적 군집'],['','군집','합','경유지'],['ω = 0','ω = 1','선택 ω'],names,names,['보행자','끝점 차이','','기준']];
for(let i=0;i<8;i++)$('#legend'+i).innerHTML=legend(T(enLegends,koLegends)[i].map((n,j)=>[n,colors[j]]).filter(([n])=>n));
let requested=false;
function schedule(){
  if(requested)return;
  requested=true;requestAnimationFrame(()=>{requested=false;render()});
}
function sync(){
  const data={...c,r,budget,method,ix:initial[0],iy:initial[1],px:p[0],py:p[1]};
  document.querySelectorAll('[data-key]').forEach(node=>node.value=data[node.dataset.key]);
  document.querySelectorAll('[data-value]').forEach(node=>node.value=f(data[node.dataset.value],2));
}
function stop(){
  playing=false;
  document.querySelectorAll('[data-play]').forEach(btn=>{btn.textContent=T('Play experiment','실험 재생');btn.setAttribute('aria-pressed','false')});
}
document.addEventListener('input',e=>{
  const k=e.target.dataset.key;
  if(!k)return;
  stop();
  const val=e.target.value,n=Number(val);
  if(k==='r')r=n;
  else if(k==='budget')budget=n;
  else if(k==='method')method=val;
  else if(k==='target')c.target=val;
  else if(k==='ix'||k==='iy')initial[k==='ix'?0:1]=n;
  else if(k==='px'||k==='py')p[k==='px'?0:1]=n;
  else c[k]=n;
  sync();schedule();
});
document.querySelectorAll('[data-point]').forEach(el=>{
  const move=e=>{
    const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)*400/rect.width,y=(e.clientY-rect.top)*300/rect.height;
    if(el.dataset.point==='probe')p=[(x-200)/53,(150-y)/43];
    else {
      const a=x-200,b=y-217;
      initial=[(13*a+24*b)/795,(-12*a+39*b)/795].map(v=>Math.max(-3,Math.min(3,v)));
    }
    stop();sync();schedule();
  };
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);move(e)};
  el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)};
});
document.addEventListener('click',e=>{
  if(e.target.hasAttribute('data-seed')){c.seed+=1;schedule();return}
  if(!e.target.hasAttribute('data-play'))return;
  if(playing){stop();schedule();return}
  playing=true;
  document.querySelectorAll('[data-play]').forEach(btn=>{btn.textContent=T('Pause','실험 멈춤');btn.setAttribute('aria-pressed','true')});
  const start=performance.now();let last=-100;
  function step(now){
    if(!playing)return;
    if(now-last>=105){
      r=Math.min(end,(now-start)/6100*end);
      if(r===end)stop();
      sync();schedule();last=now;
    }
    if(playing)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});
const sections=[...document.querySelectorAll('section[id]')];
function selectSection(){
  const active=sections.findLast(section=>section.getBoundingClientRect().top<innerHeight*.35)??sections[0];
  document.querySelectorAll('#contents a').forEach(a=>{
    if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',selectSection,{passive:true});
selectSection();
new ResizeObserver(()=>document.documentElement.style.setProperty('--project-header-height',$('header').offsetHeight+'px')).observe($('header'));
sync();schedule();
