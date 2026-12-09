export const labels=[
 ['Unconditional Density and Velocity','무조건부 밀도와 속도장'],
 ['Geometry of Guidance','유도 벡터와 속도장'],
 ['Tilted Density and Transported Samples','조건으로 가중한 밀도와 생성 표본'],
 ['Multi-Condition Guidance','다중 조건 유도'],
 ['Geometry of Guided Trajectories','생성 궤적의 속도와 굽음'],
 ['Numerical Solver Comparison','수치 적분기 비교'],
 ['Guidance–Solver Interaction','유도 강도와 수치 오차'],
 ['Extension · Guided Crowd Flow','확장 · 목적지 선호와 군중 이동']
];
export const formulas=[
 '<msub><mi>v</mi><mi>gen</mi></msub><mo>=</mo><mn>3</mn><mo>(</mo><mi>x</mi><mo>+</mo><msub><mi>s</mi><mi>t</mi></msub><mo>)</mo>',
 '<msub><mi>s</mi><mi>g</mi></msub><mo>=</mo><msub><mi>s</mi><mi>u</mi></msub><mo>+</mo><mi>ω</mi><mo>∇</mo><mi>log</mi><mi>p</mi><mo>(</mo><mi>c</mi><mo>|</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo>',
 '<msub><mi>p̃</mi><mi>t</mi></msub><mo>∝</mo><msub><mi>p</mi><mi>t</mi></msub><mo>·</mo><msup><mrow><mi>p</mi><mo>(</mo><mi>c</mi><mo>|</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo></mrow><mi>ω</mi></msup>',
 '<msub><mi>s</mi><mi>g</mi></msub><mo>=</mo><msub><mi>s</mi><mi>u</mi></msub><mo>+</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><mo>∇</mo><mi>log</mi><msub><mi>h</mi><mi>i</mi></msub><mo>(</mo><mi>x</mi><mo>,</mo><mi>t</mi><mo>)</mo>',
 '<mi>ẍ</mi><mo>=</mo><msub><mo>∂</mo><mi>t</mi></msub><mi>v</mi><mo>+</mo><msub><mi>J</mi><mi>v</mi></msub><mi>v</mi>',
 '<mtable columnalign="left"><mtr><mtd><mtext>Euler</mtext></mtd><mtd><mi>x</mi><mo>+</mo><mi>h</mi><mi>v</mi></mtd></mtr><mtr><mtd><mtext>Heun</mtext></mtd><mtd><mi>x</mi><mo>+</mo><mfrac><mi>h</mi><mn>2</mn></mfrac><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo></mtd></mtr></mtable>',
 '<mi>MSE</mi><mo>(</mo><mi>ω</mi><mo>,</mo><mi>N</mi><mo>)</mo><mo>=</mo><mi>mean</mi><msup><mrow><mo>‖</mo><msub><mi>x</mi><mi>solver</mi></msub><mo>−</mo><msub><mi>x</mi><mi>ref</mi></msub><mo>‖</mo></mrow><mn>2</mn></msup>',
 '<msub><mi>v</mi><mi>hall</mi></msub><mo>=</mo><msub><mi>v</mi><mi>base</mi></msub><mo>+</mo><mn>3</mn><msub><mo>∑</mo><mi>i</mi></msub><msub><mi>w</mi><mi>i</mi></msub><mo>∇</mo><mi>log</mi><msub><mi>h</mi><mi>i</mi></msub>'
];
export const extraFormulas=["<msub><mi>s</mi><mi>t</mi></msub><mo>=</mo><mo>∇</mo><mi>log</mi><msub><mi>p</mi><mi>t</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo>","<msub><mi>s</mi><mi>g</mi></msub><mo>=</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>ω</mi><mo>)</mo><msub><mi>s</mi><mi>u</mi></msub><mo>+</mo><mi>ω</mi><msub><mi>s</mi><mi>c</mi></msub>","<msub><mo>∂</mo><mi>t</mi></msub><mi>q</mi><mo>=</mo><mo>−</mo><mo>∇</mo><mo>·</mo><mo>(</mo><mi>q</mi><msub><mi>v</mi><mi>g</mi></msub><mo>)</mo>","<mi>cos</mi><mi>θ</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>·</mo><mi>b</mi></mrow><mrow><mo>‖</mo><mi>a</mi><mo>‖</mo><mo>‖</mo><mi>b</mi><mo>‖</mo></mrow></mfrac>","<msub><mi>e</mi><mi>local</mi></msub><mo>≈</mo><mfrac><msup><mi>h</mi><mn>2</mn></msup><mn>2</mn></mfrac><mi>ẍ</mi>","<msub><mi>x</mi><mi>next</mi></msub><mo>=</mo><mfrac><msub><mi>α</mi><mi>next</mi></msub><msub><mi>α</mi><mi>now</mi></msub></mfrac><mi>x</mi><mo>+</mo><mo>(</mo><msub><mi>σ</mi><mi>next</mi></msub><mo>−</mo><mfrac><msub><mi>α</mi><mi>next</mi></msub><msub><mi>α</mi><mi>now</mi></msub></mfrac><msub><mi>σ</mi><mi>now</mi></msub><mo>)</mo><msub><mi>ε̂</mi><mi>now</mi></msub>","<mi>NFE</mi><mo>=</mo><mi>steps</mi><mo>×</mo><mi>evaluations</mi><mo>/</mo><mi>step</mi>",""];

export const figTitles=[
 [['Density height','밀도 높이'],['Score and generation velocity','Score와 생성 속도']],
 [['Classifier probability','군집 사후확률'],['Score and guidance vectors','Score와 유도 벡터']],
 [['Instantaneous tilted density (3D)','시각별 가중 밀도 (3D)'],['Transported samples','ODE로 이동한 표본']],
 [['Weighted condition directions','가중 조건 벡터'],['Single vs combined condition','단일·복합 조건의 표본']],
 [['Shared-start trajectories','같은 출발점의 시공간 궤적'],['Spatial Jacobian norm','공간 Jacobian 노름']],
 [['Solver trajectories','적분기별 궤적'],['Endpoint comparison','끝점 확대']],
 [['Error surface over ω and NFE','유도 강도·평가 횟수별 오차'],['Equal-budget error','같은 평가 예산의 오차']],
 [['Two-exit hall and soft waypoint','두 출구와 경유지'],['Numerical endpoints in the hall','수치 적분 끝점']]
];
export const explanations=[
 [
  ['Density, score, and velocity','밀도, score, 속도'],
  ['Height gives pₜ(x) on the left. A peak has high density, and its very top can have a near-zero score. The blue arrow measures the local slope of log density. It grows where density changes quickly relative to its value.',
   '왼쪽에서 높이는 pₜ(x)다. 꼭대기는 밀도가 높아도 기울기가 거의 0일 수 있다. 파란 화살표는 로그 밀도의 국소 기울기다. 밀도가 현재 값에 비해 빠르게 달라지는 곳에서 길어진다.'],
  ['The ODE also contains a term proportional to position. In our reverse clock, t increases toward data and v = 3x + 3sₜ. The red arrow includes both terms. Follow the dark marker as it moves along that field. The probe can be moved independently.',
   'ODE에는 위치에 비례하는 항도 있다. 생성 시각이 증가하는 좌표를 쓰면 v = 3x + 3sₜ이고, 붉은 화살표가 두 항을 모두 더한 실제 이동 속도다. 어두운 점은 그 속도장을 따라 움직이고, 관측점은 별도로 옮길 수 있다.'],
  ['For the VP forward process, drift is −3x and diffusion has variance rate 6. Reversing the probability-flow clock gives the equation shown. The initial particles come from the exact noisy mixture for this schedule.',
   '정방향 VP 과정의 drift는 −3x, 확산의 분산 증가 계수는 6이다. 확률 흐름 ODE의 시계 방향을 뒤집으면 위 식이 된다. 초기 표본은 이 스케줄의 정확한 잡음 혼합분포에서 뽑는다.']
 ],
 [
  ['The arrows at the probe','관측점의 화살표 읽기'],
  ['The surface is the probability of the selected class given the current noisy position. A high posterior means the class is already plausible. The local slope of its logarithm tells the sampler which displacement would increase that probability.',
   '왼쪽 높이는 현재 잡음 상태와 위치를 보고 계산한 표적 군집의 사후확률이다. 이미 높은 확률과, 확률을 가장 빨리 높이는 방향은 서로 다른 정보다. 오른쪽의 조건 벡터는 그 확률의 로그 기울기다.'],
  ['Blue is the base score, red is the weighted increment, and gold is their tip-to-tail sum. At a fixed point, switching the target changes the red and gold arrows. The score change enters generation velocity with a factor of 3.',
   '파랑은 기본 score, 빨강은 가중한 조건 벡터, 금색은 머리와 꼬리를 이어 더한 결과다. 위치를 고정하고 표적만 바꾸어 보면 빨강과 금색의 방향이 달라진다. score의 변화는 생성 속도에 3배로 반영된다.'],
  ['Bayes’ rule gives ∇ log p(c | x,t) = sₜ(x | c) − sₜ(x). With ω = 1 the resulting score is the conditional score. At ω > 1 the increment extrapolates past that score. With exact conditional and unconditional scores, this is the same algebra as classifier-free guidance.',
   '베이즈 법칙으로 ∇ log p(c | x,t) = sₜ(x | c) − sₜ(x)를 얻는다. ω = 1일 때는 조건부 score가 되고, ω > 1일 때는 그만큼 더 같은 방향으로 외삽한다. 정확한 조건부 score와 무조건부 score를 갖고 있다면 CFG의 조합식과 같다.']
 ],
 [
  ['One time slice and a history of motion','한 시각의 밀도와 누적된 이동'],
  ['The left panel multiplies the base density at the displayed time by the class posterior raised to ω and normalizes the result. The vertical height shows where that instantaneous distribution assigns density.',
   '왼쪽은 현재 시각의 기본 밀도에 표적 사후확률의 ω제곱을 곱하고 전체 질량이 1이 되도록 정규화한 그림이다. 표면이 높은 곳일수록 그 시각에 가중한 밀도가 높다.'],
  ['The right panel starts from the same noisy draws and integrates their paths. Delaying guidance can leave the left picture unchanged at a later time while changing the right cloud. Watch the target share and spread separately: concentration in one class and spatial variation are different measurements.',
   '오른쪽은 같은 초기 표본들을 시간에 따라 옮긴 결과다. 유도 시작을 늦춰도 이후 같은 시각의 왼쪽 밀도는 같을 수 있지만, 오른쪽 표본은 그동안 다른 경로를 밟아 달라질 수 있다. 표적 비율과 산포를 각각 읽으면 군집 선택과 위치의 다양성을 구분할 수 있다.'],
  ['Once guidance is active, the displayed tilt has the guided score at that instant. For ω > 1 the entire tilted family need not satisfy the transport equation of the guided ODE. The comparison uses a common unconditional noisy initialization and the class-posterior threshold 0.5.',
   '유도 적용 후 왼쪽 밀도의 score는 그 순간의 guided score와 같다. ω > 1에서는 이 가중 밀도들의 시간 변화가 guided ODE의 연속 방정식을 만족한다는 보장이 없다. 두 표본 비교는 공통 무조건부 초기분포로 시작하며, 표적 판별에는 사후확률 0.5를 사용한다.']
 ],
 [
  ['Directions that reinforce or oppose each other','조건 벡터의 협력과 충돌'],
  ['Set the count to one, then add a second condition. Choose an opposing component or move a preferred region across the probe. The colored arrows show the actual weighted terms. A positive pairwise dot product indicates agreement along a shared direction; a negative value indicates opposing components.',
   '조건을 하나만 둔 뒤 두 번째 조건을 추가해 보자. 반대쪽 군집을 고르거나 선호 영역을 관측점 건너편으로 옮길 수 있다. 색 화살표는 가중치를 적용한 각각의 벡터다. 두 벡터의 내적이 양수면 같은 방향 성분이 있고, 음수면 맞서는 성분이 있다.'],
  ['Gold shows the total increment. The right panel overlays the original target-only and combined-condition clouds. The same initial draws make changes in the cloud attributable to the selected field.',
   '금색은 조건 벡터의 합이다. 오른쪽에는 첫 군집 조건만 적용한 점구름과 켠 조건을 모두 적용한 점구름을 겹쳐 놓았다. 두 색이 갈라지는 위치를 보면 어느 쪽으로 이동 결과가 바뀌었는지 바로 비교할 수 있다.'],
  ['The added term is ∑ᵢ wᵢ∇ log hᵢ. A region term uses hᵢ = exp(−‖x−aᵢ‖²/(2ℓᵢ²)); a component term uses a class posterior. The sum is a product of these separate preferences in log space. It is a weighted construction, with no learned joint classifier.',
   '조건별 항은 ∑ᵢ wᵢ∇ log hᵢ로 합산한다. 영역 조건의 hᵢ는 exp(−‖x−aᵢ‖²/(2ℓᵢ²)), 군집 조건의 hᵢ는 군집 사후확률이다. 로그 기울기의 합은 각 선호 함수를 거듭제곱해 곱한 뒤 미분한 것에 대응한다.']
 ],
 [
  ['From velocity changes to curved paths','속도 변화가 만드는 경로의 굽음'],
  ['All curves start at the same point. The vertical axis is generation time. The highlighted path uses the selected condition stack; the other curves show the unconditional case and a single condition at ω = 1.',
   '세 곡선은 같은 점에서 출발하며, 세로축은 생성 시각이다. 강조한 궤적은 선택한 조건 조합을 적용한다. 나머지 두 곡선은 무조건부와 단일 군집 조건 ω = 1의 기준을 보여준다.'],
  ['On the right, a bright patch marks fast spatial variation of the field. At the moving marker, velocity points along the path. Normal acceleration describes how strongly it turns, and tangential acceleration changes its speed.',
   '오른쪽에서 색이 진한 곳은 위치에 따라 속도장이 크게 변하는 영역이다. 이동하는 점에서 속도는 경로의 접선 방향이다. 속도에 수직인 가속도 성분은 방향을 꺾고, 평행한 성분은 속력을 바꾼다.'],
  ['Along a solution, acceleration is ∂ₜv + Jᵥv. The Jacobian term is the change from moving through the spatial field; the first term is the change at a fixed position. Spatial curvature equals the normal acceleration magnitude divided by speed squared. The heatmap shows the Frobenius norm of Jᵥ estimated by finite differences. The leading local Euler error term has magnitude h²‖ẍ‖/2 for a nominal step h. This scale describes one step near the marker.',
   '해를 따라 미분한 가속도는 ∂ₜv + Jᵥv다. 첫 항은 위치를 고정했을 때 시간에 따른 변화, 둘째 항은 점이 공간 속도장을 지나며 겪는 변화다. 공간 곡률은 수직 가속도 크기를 속력의 제곱으로 나눈 값이다. 열지도에는 수치 차분으로 구한 Jᵥ의 Frobenius 노름을 표시한다. 한 스텝 크기가 h일 때 Euler 국소 오차의 선도항 크기는 h²‖ẍ‖/2다. 해당 값은 관측점 근처 한 스텝의 규모를 보여준다.']
 ],
 [
  ['Why the three steppers land differently','세 적분기의 끝점이 달라지는 이유'],
  ['Each solver starts at the same point and sees the same guided field. Euler advances using the current slope. Heun takes a trial step, reevaluates the slope there, and uses the average of the two slopes. Its second evaluation is counted in the budget.',
   '세 적분기는 같은 점에서 출발하고 같은 guided 속도장을 사용한다. Euler는 현재 기울기로 한 걸음 움직인다. Heun은 먼저 시험 이동을 하고 그 위치에서 기울기를 한 번 더 계산한 뒤, 두 기울기의 평균을 사용한다. 두 번째 평가도 예산에 포함된다.'],
  ['DPM-Solver-1 integrates the known linear part of the VP dynamics exactly over the step and holds the model’s noise prediction fixed there. Compare the colored endpoints in the inset around the dark reference. A lower error means a closer numerical endpoint for this particular field.',
   'DPM-Solver-1은 한 구간에서 잡음 예측을 고정하고, VP 식의 알려진 선형 항을 해석적으로 적분한다. 확대 그림에서 각 색의 끝점과 검은 기준점의 간격을 비교한다. 이 간격이 작을수록 현재 설정의 정확한 이동에 가깝다.'],
  ['The reference uses 1,024 Heun field evaluations and is refined separately for each selected field. DPM-Solver-1 evaluates ε̂ = −σs_g once at the start of each step. The trace plays on a display clock, and endpoint error is measured at the common final time. Equal NFE gives Euler and DPM-Solver-1 twice as many steps as Heun.',
   '기준은 현재 조건으로 속도장을 1,024회 평가한 Heun 적분이다. DPM-Solver-1은 각 스텝 시작점에서 ε̂ = −σs_g를 한 번 계산한다. 궤적을 재생하는 시계와 끝점 오차를 측정하는 시각을 구분한다. 모든 오차는 같은 최종 시각에서 계산하며, 같은 NFE에서 Euler와 DPM-Solver-1의 스텝 수는 Heun의 두 배다.']
 ],
 [
  ['Read the surface and its selected slice','오차 표면과 선택한 단면 읽기'],
  ['The surface repeats the solver comparison across values of primary strength and NFE. Height is log₁₀ mean squared endpoint error over 20 shared starts. The curves on the right are the slice at the currently selected strength. Playback moves the budget marker along these curves.',
   '왼쪽은 기본 유도 강도와 NFE를 바꾸며 같은 비교를 반복한 표면이다. 높이는 같은 초기점 20개에서 얻은 끝점 평균제곱오차의 로그다. 오른쪽 곡선은 현재 선택한 유도 강도의 단면이고, 재생하면 NFE 표시점이 그 곡선을 따라 움직인다.'],
  ['Changing the strength or condition stack changes the exact flow as well. Each error pairs a numerical result with a fresh reference for that same flow and same start. Error can increase or decrease with guidance strength at specific settings.',
   '강도나 조건 조합이 바뀌면 기준 경로 자체도 달라진다. 각 오차는 항상 같은 조건, 같은 출발점의 기준 해와 비교한다. 따라서 이 표면의 높낮이는 조건 충족률이 아니라 적분 오차이며, 강도에 따라 오차가 커지는지 줄어드는지는 실제 비교로 판단한다.'],
  ['Averaging the squared distance across starts makes the result less dependent on a single path. Additional conditions stay fixed while the surface varies the first condition’s weight. With zero conditions, the surface is flat along its guidance-strength direction.',
   '여러 출발점의 제곱오차를 평균해 한 경로에만 의존하는 비교를 줄인다. 표면의 강도 축은 첫 조건의 가중치만 바꾸며, 추가 조건은 고정한다. 조건이 0개라면 강도 방향으로 오차가 일정하다.']
 ],
 [
  ['A transport example with destinations and waypoints','목적지와 경유지를 갖는 수송 예시'],
  ['The gold dots are two destinations. A component condition prefers one destination, while a region condition adds a soft pull toward a waypoint. Enable another condition to see how a competing preference changes the same walkers’ routes.',
   '금색 점은 두 목적지다. 군집 조건은 한 목적지를 선호하게 하고, 영역 조건은 경유지 쪽으로 부드러운 이동 방향을 더한다. 조건을 추가해 같은 보행자가 서로 다른 선호를 받을 때 경로가 어떻게 갈라지는지 볼 수 있다.'],
  ['The right panel connects each approximate endpoint with its refined endpoint. Lowering NFE changes these gaps in the same field. Moving a waypoint changes the field and the refined endpoints as well.',
   '오른쪽의 짧은 선은 각 보행자의 수치 끝점과 같은 속도장에서 촘촘히 계산한 끝점을 잇는다. NFE를 줄이면 같은 속도장 안에서 이 간격을 비교할 수 있고, 경유지를 옮기면 속도장과 기준 끝점도 함께 달라진다.'],
  ['This extension uses independent walkers in the same analytic field. The hall outline provides spatial context, while the destinations and regions enter the equation directly.',
   '이 예시는 동일한 해석적 속도장을 따르는 독립 보행자를 사용한다. 홀의 윤곽은 공간을 읽기 위한 표시이며, 식에 들어가는 조건은 목적지와 영역 선호다.']
 ]
];
