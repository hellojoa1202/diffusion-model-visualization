import './vendor/katex-0.19.1/katex.min.js';
import { lectureNotes } from './lecture-notes.js?v=visual-review';
import { chapters, figureCues, researchQuestions, title } from './content.js?v=final-review';
import { render, budgets, finish, timingSteps, timingOnset, names, timeFloor, bendPoint } from './plots.js?v=final-review';

const ko=document.documentElement.lang==='ko';
const t=(en,kr)=>ko?kr:en;
const $=selector=>document.querySelector(selector);
const state=chapters.map((_,i)=>({
  count:2,gap:1.9,spread:.44,seed:91,target:'right',
  weight:i===2?.6:i===7?.18:1.6,time:i===0?.82:i===7?.80:.69, onsetStep:53,
  x:i===0?-.5:i===4?.12:-.17, y:i===0?.78:i===4?.85:.46,
  conditionCount:2, radius:i===7?.90:.92, waypointWeight:i===7?.80:.65, leftWeight:1.2, waypoint:true,
  h:.22,budget:24,method:'heun',stepView:1,densityView:'map'
}));
Object.assign(state[1],{y:1.15});
Object.assign(state[5],{x:-.8,y:2,time:.78,h:.18});
const playable=new Set([0,7]);
const digit=i=>i===7?t('Extension','확장'):String(i+1).padStart(2,'0');
const targets=[['right','Right cluster','오른쪽 군집'],['left','Left cluster','왼쪽 군집']];
const destinations=[['right','Gallery B','전시실 B'],['left','Gallery A','전시실 A']];
function field(label,control,hint) {
  const name=hint?' id="'+hint.id+'-label"':'';
  const attrs=hint?' aria-labelledby="'+hint.id+'-label" aria-describedby="'+hint.id+'"':'';
  const description=hint?'<small id="'+hint.id+'" class="field-help">'+hint.text+'</small>':'';
  return '<label class="field"><span'+name+'>'+label+'</span>'+control(attrs)+description+'</label>';
}
const range=(key,en,kr,min,max,step,hint)=>field(t(en,kr)+'<output data-value="'+key+'"></output>',attrs=>
 '<input type="range" data-key="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'"'+attrs+'>',hint);
const select=(key,en,kr,choices,hint)=>field(t(en,kr),attrs=>'<select data-key="'+key+'"'+attrs+'>'+
 choices.map(([value,left,right])=>'<option value="'+value+'">'+t(left,right)+'</option>').join('')+'</select>',hint);
const time=(en='Time r',kr='시각 r',min=0,max=finish)=>range('time',en,kr,min,max,.005);
const weight=hint=>range('weight','Guidance strength ω','유도 강도 ω',0,4,.1,hint);
const target=()=>select('target','Target cluster','목표 군집',targets);
const budgetSteps=n=>t('Euler and DPM-Solver-1 take '+n+' steps. Heun takes '+n/2+'.',
 'Euler와 DPM-Solver-1은 '+n+'스텝, Heun은 '+n/2+'스텝입니다.');
const budget=hint=>select('budget','Evaluations per path (NFE)','경로당 속도장 평가 횟수 (NFE)',budgets.map(n=>[n,n,n]),hint);
const xy=(en,kr,bound=2.8)=>range('x',en+' x',kr+' x',-bound,bound,.001)+range('y',en+' y',kr+' y',-bound,bound,.001);
const conditionChoices=[['Base','기본'],['Right cluster','오른쪽 군집'],
  ['Right + waypoint','오른쪽 + 경유'],['Right + waypoint + left','오른쪽 + 경유 + 왼쪽']];
const count=()=>'<fieldset class="condition-control"><legend>'+t('Active conditions','적용할 조건')+'</legend><div class="number-buttons">'+
 conditionChoices.map((label,n)=>'<button type="button" data-count="'+n+'" aria-pressed="false">'+t(...label)+'</button>').join('')+'</div></fieldset>';
function primaryControls(i) {
  switch(i) {
    case 0: return target()+time('Generation time r','생성 시각 r')+weight();
    case 1: return target()+weight({id:'score-strength-help',
      text:t('0 uses the base score. At 1 the score equals the target class score.',
        '0에서는 기본 score, 1에서는 목표 군집의 score와 같아집니다.')});
    case 2: return weight()+range('onsetStep','Delayed onset r','유도 시작 시각 r',0,timingSteps,1,{id:'timing-onset-help',
      text:t('The delayed run follows the base field up to this time.',
        '늦게 시작하는 경로는 이 시각까지 기본 속도장을 따릅니다.')})+
      select('densityView','Density view','밀도 보기',[['map','Density map','밀도 지도'],['surface','3D surface','3D 표면']]);
    case 3: return count();
    case 4: return time('Point on path r','경로의 관측 시각 r',0,.84)+weight();
    case 5: return range('h','Step length h','한 스텝 간격 h',.03,.36,.01)+time('Step start r','한 스텝 시작 시각 r',0,.84);
    case 6: return weight()+budget({id:'budget-steps-help',text:budgetSteps(state[i].budget)});
    case 7: return select('target','Preferred gallery','선호 전시실',destinations)+
      '<label class="check-field"><input type="checkbox" data-key="waypoint" aria-describedby="desk-toggle-help">'+
      '<span>'+t('Add desk preference','안내 지점 선호 추가')+'<small class="field-help" id="desk-toggle-help">'+
      t('Off makes the two reference routes coincide.','끄면 두 정밀 경로가 겹칩니다.')+'</small></span></label>';
  }
}
function advancedControls(i) {
  switch(i) {
    case 0: return xy('Start','출발점');
    case 1: return xy('Probe','관측점')+time();
    case 2: return target();
    case 6: return '';
    case 3: return xy('Probe','관측점');
    case 4: return xy('Start','출발점');
    case 5: return xy('Step start','스텝 출발점',4);
    case 7: return time()+budget()+select('method','Solver','적분기',
      names.map((name,j)=>[['euler','heun','dpm'][j],name,name]));
  }
}
const conditionSettings=()=>'<div class="condition-settings">'+
 '<div data-min-count="1">'+range('weight','01 · Right cluster weight','01 · 오른쪽 군집 강도',0,4,.1)+'</div>'+
 '<div data-min-count="2">'+range('waypointWeight','02 · Waypoint weight','02 · 경유 조건 강도',0,2,.05)+
 range('radius','Waypoint radius ρ','경유 영역 반경 ρ',.45,1.5,.01,{id:'waypoint-radius-help',
   text:t('At the same weight, a smaller radius strengthens the pull.',
     '강도가 같을 때 반경이 작을수록 경유점 쪽으로 더 강하게 끌립니다.')})+'</div>'+
 '<div data-min-count="3">'+range('leftWeight','03 · Left cluster weight','03 · 왼쪽 군집 강도',0,4,.1)+'</div></div>';
const secondFig={
  1:['Score vectors at the probe','관측점에서의 score 벡터 합성'],
  4:['Two endpoints at the same time','같은 시각에 도착한 두 점'],
  2:['Delayed guidance','선택한 시각부터 유도'],
  3:['Endpoints from shared noise','같은 초기 잡음에서 나온 도착점'],
  5:['Endpoint error, magnified','정밀 기준점 주변의 오차 확대'],
  6:['Error along the same generation run','생성 시간에 따른 위치 오차'],
  7:['Paired position gaps over time','생성 시각에 따른 두 위치 차이']
};
const leftFig={
  1:['3D target probability','3차원 목표 군집 확률'],
  4:['3D space–time path','3차원 시공간 경로'],
  2:['Guidance from the start','처음부터 유도'],
  3:['Vector addition at the probe','관측점에서의 벡터 합성'],
  5:['Step construction','적분기별 한 스텝의 계산'],
  6:['Final error versus evaluation budget','총 속도장 평가 횟수와 최종 오차'],
  7:['Guidance directions on the same floor plan','같은 평면도에서 본 전시실·안내 지점 유도 방향']
};
function renderMath(source,displayMode=false) {
  return globalThis.katex.renderToString(source,{displayMode,throwOnError:false});
}
const typeset=prose=>prose.replace(/\$([^$\n]+)\$/g,(_,math)=>renderMath(math));
const short=['Paired paths|경로 비교','Guidance vectors|유도 벡터','Timing and density|유도 시점과 분포',
 'Multiple conditions|다중 조건','Path geometry|경로 기하','A solver step|한 스텝 비교',
 'Error and budget|수치 오차','Gallery routes|전시장 이동'];
function figure(i,j,label) {
  const space=j===0&&[0,4].includes(i);
  const threeD=space||i===2||(i===1&&j===0);
  const interactive=(j===0&&[0,3].includes(i))||(j===1&&i===1);
  const hint=interactive?t('. Click to set the point. Coordinates are also available below.','. 클릭으로 점을 옮길 수 있으며 아래 좌표 조절도 가능합니다.'):'';
  const cue=figureCues[i]?.[j];
  const cueId='cue-'+i+'-'+j;
  return '<figure><figcaption>'+label+'</figcaption><svg class="experiment-plot'+(threeD?' three-d':'')+
   '" id="plot-'+i+'-'+j+'" viewBox="0 0 500 '+(threeD?350:320)+'" role="img" aria-label="'+label+hint+'"'+
   (cue?' aria-describedby="'+cueId+'"':'')+
   (interactive?' data-map="'+(space?'floor':'plane')+'"':'')+'></svg>'+
   (cue?'<p class="figure-cue" id="'+cueId+'">'+typeset(t(...cue))+'</p>':'')+'</figure>';
}
function explanationBlock(block) {
  const math=(block.equations??[]).map(formula=>'<div class="study-equation" dir="ltr">'+renderMath(formula,true)+'</div>').join('');
  const method=Number.isInteger(block.method);
  return '<section class="study-block"'+(method?' data-method-explanation="'+block.method+'"':'')+
    '><h4>'+t(...block.title)+(method?' <span class="method-cost">'+t(...block.cost)+'</span>'+
    ' <span class="shown-method" hidden>'+t('Shown above','현재 그림')+'</span>':'')+
    '</h4>'+math+'<p>'+typeset(t(...block.text))+'</p></section>';
}
function settings(i) {
  const controls=advancedControls(i), notes=lectureNotes[i];
  const label=controls?t('Additional settings and derivation','추가 설정과 수식 해설'):t('Derivation and lecture references','수식 해설과 강의 출처');
  return '<details class="demo-settings"><summary>'+label+'</summary>'+
    (controls?'<div class="control-callout"><h3>'+t('Additional settings','추가 설정')+
      '</h3><div class="toolbar controls">'+controls+'</div>'+(i===3?conditionSettings():'')+'</div>':'')+
    '<div class="derivation"><h3>'+t('Equations and methods','수식 및 방법 설명')+'</h3>'+
    (notes.intro?'<p class="study-intro">'+typeset(t(...notes.intro))+'</p>':'')+
    notes.blocks.map(explanationBlock).join('')+'<p class="lecture-source">'+t(...notes.source)+'</p></div></details>';
}
const stepViews=()=>'<div class="step-views" role="group" aria-label="'+t('Method drawn in the left plot','왼쪽 그림에 표시할 적분기')+'">'+
  names.map((name,i)=>'<button type="button" data-step-view="'+i+'" aria-pressed="false">'+name+'</button>').join('')+'</div>';
function section(chapter,i) {
  const paired=Boolean(secondFig[i]);
  const primary=primaryControls(i);
  const play=playable.has(i)?'<div class="playback"><button type="button" data-play aria-pressed="false">'+t('Play','재생')+'</button>'+
    (i===7?'<span>'+t('Time r','시각 r')+' <output data-value="time"></output></span>':'')+'</div>':'';
  const schedule=i===2?'<figure class="timing-schedule"><figcaption>'+
    t('When guidance acts in the two runs','두 실험에서 유도가 적용되는 구간')+
    '</figcaption><svg class="experiment-plot" id="plot-2-2" viewBox="0 0 520 115" role="img" aria-label="'+
    t('Shared generation time showing when each run switches to guidance','공통 생성 시각에서 두 실험의 유도 적용 구간')+
    '"></svg></figure>':'';
  const profile=i===4?'<figure class="error-profile"><figcaption>'+t('Local error at each start time','출발 시각별 Euler 한 스텝 오차')+
    '</figcaption><svg class="experiment-plot" id="plot-4-2" viewBox="0 0 700 170" role="img" aria-label="'+
    t('Euler local error along the path','경로를 따라 본 Euler의 한 스텝 오차')+'"></svg><p class="figure-cue">'+
    t('The solid line measures the endpoint gap. The dashed line gives the leading Taylor estimate.','실선은 두 끝점 사이의 실제 거리, 점선은 Taylor 전개의 선도항으로 추정한 거리입니다.')+'</p></figure>':'';
  const synthesis=i===7?'<details class="demo-settings extension-analysis"><summary>'+t('Field directions and visitor spread','속도장과 관람객 산포')+'</summary><div class="figure-grid pair">'+
    figure(i,0,t(...leftFig[i]))+figure(i,3,t('Spread around each group’s mean','각 경로 집단의 평균 주위 산포'))+'</div></details>':'';
  const next=i===4?'<button class="continue-study" type="button" data-compare-step>'+
    t('Compare this step in §6 →','이 지점의 한 스텝을 6번에서 비교 →')+'</button>':'';
  const figures=i===7?figure(i,1,t('Visitor routes from the same lobby','같은 로비에서 출발한 관람객 경로'))+figure(i,2,t(...secondFig[i])):figure(i,0,t(...(leftFig[i]??chapter.plot)))+
    (paired?figure(i,1,t(...secondFig[i])):'');
  return '<section class="experiment" id="s'+i+'" aria-labelledby="heading-'+i+'">'+
   '<div class="section-heading"><span class="chapter-number">'+digit(i)+'</span>'+
   '<h2 id="heading-'+i+'">'+t(...chapter.name)+'</h2><p class="chapter-purpose">'+typeset(t(...chapter.purpose))+'</p></div>'+
   '<div class="experiment-layout"><div class="visual"><div class="experiment-panel">'+
   '<div class="experiment-controls"><div class="toolbar">'+primary+play+'</div>'+
   (i===5?stepViews():'')+'</div>'+
   schedule+'<div class="figure-grid'+(paired?' pair':'')+'">'+figures+'</div>'+profile+
   '<div class="plot-key" id="key-'+i+'"></div><div class="result" id="result-'+i+'"></div>'+synthesis+'</div>'+
   '<div class="figure-guide"><div><h3>'+t('Reading the comparison','조작과 비교')+'</h3><p>'+typeset(t(...chapter.guide))+'</p>'+next+'</div>'+
   '<div><h3>'+t('Interpretation','결과 해석')+'</h3><p>'+typeset(t(...chapter.evidence))+'</p></div></div>'+
   settings(i)+'</div>'+
   '<div class="explanation"><h3>'+t('Equation behind the figure','수식과 그림의 관계')+'</h3><div class="formula" dir="ltr">'+
   renderMath(chapter.formula,true)+'</div><p>'+typeset(t(...chapter.note))+'</p></div></div></section>';

}
$('#title').textContent=t(...title);
document.title=t(...title);
$(ko?'#language-ko':'#language-en').setAttribute('aria-current','page');
$('#contents').innerHTML=short.map((label,i)=>'<a href="#s'+i+'"><span>'+digit(i)+'</span>'+
 t(...label.split('|'))+'</a>').join('');
$('#main').innerHTML='<div class="opening"><h1>'+t(...title)+'</h1><p class="intro">'+
 t('A class label enters a diffusion sampler as a change in the score at each position and time. The figures follow that change from the direction of a single arrow to the paths of particles and the distribution of their endpoints. The final comparisons show how closely three numerical solvers follow the same guided flow at a given evaluation budget.',
 '확산 모델에 목표 군집을 지정하면 위치와 시각마다 score에 더해지는 방향이 달라집니다. 한 점에서 바뀐 화살표가 입자 경로와 도착 분포에 어떻게 이어지는지 그림에서 볼 수 있습니다. 마지막에는 같은 유도 속도장을 세 적분기로 계산해, 주어진 평가 횟수에서 각 방법이 기준 경로를 얼마나 정확히 따라가는지 비교합니다.')+
 '</p><div class="research-overview" aria-labelledby="research-heading"><h2 id="research-heading">'+
 t('Experiment sequence','실험의 흐름')+'</h2><ol class="research-questions">'+
 researchQuestions.map(item=>'<li><a href="#s'+item.start+'"><span class="question-range">'+t(...item.range)+
 '<span aria-hidden="true">↗</span></span><h3>'+t(...item.title)+'</h3><p>'+t(...item.body)+'</p></a></li>').join('')+
 '</ol></div><div class="model-setup"><h2>'+t('Common experimental setup','실험의 공통 기준')+'</h2><p>'+
 typeset(t('The model adds Gaussian noise to an equally weighted mixture of two Gaussians. Its density, score and class probabilities are available analytically. The lecture uses forward noise time $t$. Here $r=1-t$ increases from the noisy starting time $r=0$ to the displayed endpoint $r=0.985$. Condition comparisons share initial positions, and each solver is compared with a finer Heun solution of its own field.',
 '두 가우시안 성분이 같은 비율로 섞인 분포에 가우시안 잡음을 더합니다. 밀도, score, 군집 사후확률은 혼합분포에서 직접 계산합니다. 강의의 정방향 잡음 시각 $t$를 $r=1-t$로 뒤집어 생성 시각을 표시합니다. 잡음이 큰 $r=0$에서 시작해 $r=0.985$까지 계산합니다. 조건끼리는 같은 출발점에서 비교하고, 적분기 오차는 같은 속도장을 더 촘촘히 푼 Heun 결과를 기준으로 잽니다.'))+
 '</p></div></div>'+chapters.map(section).join('')+
 '<footer><details class="demo-settings"><summary>'+t('References and implementation','출처와 구현 방법')+
 '</summary><ul><li>Lecture 3 — Score SDE and Probability Flow ODE</li><li>Lecture 6 — Guidance and Controllable Generation</li><li>Lecture 7 — Sophisticated Solvers for Fast Sampling</li>'+
 '<li>Song et al. (2021), <a href="https://arxiv.org/abs/2011.13456">Score-Based Generative Modeling through Stochastic Differential Equations</a></li>'+
 '<li>Lecture A — Ordinary and Stochastic Differential Equations</li>'+
 '<li>Lu et al. (2022), <a href="https://arxiv.org/abs/2206.00927">DPM-Solver</a></li>'+
 '<li>'+t('Course visualization example','수업에서 제공한 시각화 예시')+
 ' · <a href="https://the-principles-of-diffusion-models.github.io/#/blog">Tracing the Principles Behind Modern Diffusion Models</a></li></ul><p>'+
 t('Analytic mixture and posteriors, seeded noise samples, browser-side numerical integration. Codex assisted with implementation and verification.',
 '해석적 혼합분포와 사후확률, 고정 시드 초기 표본, 브라우저 내 수치 적분. 구현과 검증에 Codex 활용.')+
 '</p></details></footer>';

const sections=[...document.querySelectorAll('.experiment')];
const pending=new Set();
let frame=0;
function requestPlot(i) {
  pending.add(i);
  if(frame)return;
  frame=requestAnimationFrame(()=>{
    frame=0;
    for(const index of pending)render(index,state[index],t);
    pending.clear();
  });
}
const playing=new Map();
function stop(i) {
  const clock=playing.get(i);
  if(!clock)return;
  cancelAnimationFrame(clock.frame);
  playing.delete(i);
  const button=sections[i].querySelector('[data-play]');
  button.setAttribute('aria-pressed','false');
  button.textContent=t('Play','재생');
}
function play(i) {
  if(playing.has(i)){stop(i);return;}
  const clock={start:performance.now(),last:-Infinity};
  const button=sections[i].querySelector('[data-play]');
  button.setAttribute('aria-pressed','true');
  button.textContent=t('Pause','멈춤');
  playing.set(i,clock);
  function tick(now) {
    const progress=Math.min(1,(now-clock.start)/5200);
    if(now-clock.last>80||progress===1){
      state[i].time=finish*progress;
      update(i);
      requestPlot(i);
      clock.last=now;
    }
    if(progress<1)clock.frame=requestAnimationFrame(tick);
    else stop(i);
  }
  clock.frame=requestAnimationFrame(tick);
}
const stepLimit=r=>Math.min(.36,Math.floor((finish-r)*100)/100);
function update(i) {
  const current=state[i], section=sections[i];
  for(const input of section.querySelectorAll('[data-key]')){
    if(i===5&&input.dataset.key==='h')input.max=stepLimit(current.time);
    if(i===2&&input.dataset.key==='onsetStep')input.setAttribute('aria-valuetext','r = '+timingOnset(current.onsetStep).toFixed(3));
    if(input.type==='checkbox')input.checked=current[input.dataset.key];
    else input.value=current[input.dataset.key];
  }
  for(const label of section.querySelectorAll('[data-value]')){
    const key=label.dataset.value;
    label.value=key==='onsetStep'?timingOnset(current.onsetStep).toFixed(3):
      current[key].toFixed(key==='time'?3:2);
  }
  if(i===6)section.querySelector('#budget-steps-help').textContent=budgetSteps(current.budget);
  for(const button of section.querySelectorAll('[data-step-view]')){
    button.setAttribute('aria-pressed',String(Number(button.dataset.stepView)===current.stepView));
  }
  for(const item of section.querySelectorAll('[data-method-explanation]')){
    item.querySelector('.shown-method').hidden=Number(item.dataset.methodExplanation)!==current.stepView;
  }
  for(const button of section.querySelectorAll('[data-count]')){
    button.setAttribute('aria-pressed',String(Number(button.dataset.count)===current.conditionCount));
  }
  for(const panel of section.querySelectorAll('[data-min-count]'))panel.hidden=Number(panel.dataset.minCount)>current.conditionCount;
}
sections.forEach((section,i)=>{
  section.addEventListener('input',event=>{
    const input=event.target, key=input.dataset.key;
    if(!key)return;
    stop(i);
    state[i][key]=input.type==='checkbox'?input.checked:
      ['target','method','densityView'].includes(key)?input.value:Number(input.value);
    if(i===5&&key==='time')state[i].h=Math.min(state[i].h,stepLimit(state[i].time));
    update(i);
    requestPlot(i);
  });
  section.addEventListener('click',event=>{
    const button=event.target.closest('button');
    const map=event.target.closest('svg[data-map]');
    if(button?.hasAttribute('data-play'))play(i);
    if(button?.hasAttribute('data-step-view')){
      state[i].stepView=Number(button.dataset.stepView);
      update(i);
      requestPlot(i);
    }
    if(button?.hasAttribute('data-compare-step')){
      const current=state[i];
      const [x,y]=bendPoint(current);
      Object.assign(state[5],{x,y,h:.14,time:current.time,target:current.target,weight:current.weight});
      update(5);
      requestPlot(5);
      location.hash='s5';
    }
    if(button?.hasAttribute('data-count')){
      state[i].conditionCount=Number(button.dataset.count);
      update(i);
      requestPlot(i);
    }
    if(map){
      const lens=map.getScreenCTM();
      if(!lens)return;
      const p=new DOMPoint(event.clientX,event.clientY).matrixTransform(lens.inverse());
      const [x,y]=map.dataset.map==='floor'?timeFloor(p.x,p.y):[(p.x-250)/57,(160-p.y)/57];
      if(map.dataset.map==='floor'&&(Math.abs(x)>3.15||Math.abs(y)>3.15))return;
      state[i].x=Math.round(Math.max(-2.8,Math.min(2.8,x))*100)/100;
      state[i].y=Math.round(Math.max(-2.3,Math.min(2.3,y))*100)/100;
      stop(i);
      update(i);
      requestPlot(i);
    }
  });
  update(i);
});
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    requestPlot(sections.indexOf(entry.target));
    observer.unobserve(entry.target);
  }
},{rootMargin:'650px 0px'});
sections.forEach(section=>observer.observe(section));
function markCurrent(){
  const active=sections.findLast(section=>section.getBoundingClientRect().top<innerHeight*.30);
  for(const link of document.querySelectorAll('#contents a')){
    if(active&&link.hash==='#'+active.id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',$('header').offsetHeight+'px')).observe($('header'));
window.addEventListener('scroll',markCurrent,{passive:true});
window.addEventListener('hashchange',markCurrent);
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const i of playing.keys())stop(i);});
if(location.hash){
  const active=document.getElementById(location.hash.slice(1));
  if(active)requestAnimationFrame(()=>active.scrollIntoView({behavior:'instant'}));
}
markCurrent();
