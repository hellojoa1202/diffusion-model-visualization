export const labels=[
 ['From Noise to Guided Trajectories','조건에 따라 달라지는 생성 경로'],
 ['Classifier Guidance and Score Geometry','분류기 유도와 Score의 기하학'],
 ['Guidance Strength and Probability Transport','유도 강도와 확률 분포의 수송'],
 ['Multiple Conditions and Gradient Conflict','다중 조건과 Gradient 충돌'],
 ['Guided Trajectory Geometry','Guidance가 만드는 궤적의 기하'],
 ['Why Numerical Solvers Differ','수치 적분기의 계산 원리'],
 ['Guidance–Solver Interaction','유도 강도와 수치 오차의 상호작용'],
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
 [['Unconditional trajectories · x,y,t','무조건부 입자 궤적 · x,y,t'],['Guided trajectories · x,y,t','조건부 입자 궤적 · x,y,t']],
 [['Classifier posterior · 3D surface','분류기 사후확률 · 3D 곡면'],['Score and guidance vectors','Score와 유도 벡터']],
 [['Instantaneous tilted density · 3D surface','순간 재가중 밀도 · 3D 곡면'],['Transported particles · empirical KDE','수송된 입자 · 경험적 밀도 추정']],
 [['Weighted condition directions','가중 조건 벡터'],['Single vs combined condition','단일·복합 조건의 표본']],
 [['Shared-start trajectories','같은 출발점의 시공간 궤적'],['Spatial Jacobian norm','공간 Jacobian 노름']],
 [['Solver trajectories','적분기별 궤적'],['Endpoint comparison','끝점 확대']],
 [['Endpoint error by ω and NFE','유도 강도·평가 횟수별 오차표'],['Solver comparison at the selected ω','선택한 강도에서 적분기별 오차']],
 [['Two-exit hall and soft waypoint','두 출구와 경유지'],['Numerical endpoints in the hall','수치 적분 끝점']]
];
export const explanations=[
 [
  ['Same start, different paths','같은 출발점에서 갈라지는 경로'],
  ['Both time boxes use the same initial particle IDs. The green plane cuts the curves at the current time. Compare the outlined points in blue and red to track what one initial condition produces.',
   '두 그림은 같은 출발 입자 번호를 사용한다. 초록색 평면은 현재 시각에서 경로를 자른다. 같은 번호에 붙은 파랑·빨강의 테두리 점을 비교하면 출발점 하나가 어디로 갈라지는지 읽을 수 있다.'],
  ['The histograms use every particle at the plotted time. The dashed analytic marginal calibrates the baseline. Separation between the two histograms measures a distribution change, while the outlined pair tracks an individual change.',
   '아래 히스토그램은 그 시각의 모든 입자를 사용한다. 점선은 무조건부 분포의 해석적 기준이다. 두 히스토그램의 차이는 집단의 변화이고, 위 테두리 점 두 개의 차이는 선택 입자 하나의 이동이다.'],
  ['In forward VP time the drift is −3x and the squared diffusion coefficient is 6. The probability-flow velocity is −3x − 3sₜ. Switching to the generation clock reverses the sign and gives the equation above.',
   'VP 정방향의 drift는 −3x이고 확산계수의 제곱은 6이다. 정방향 확률 흐름 속도 −3x − 3sₜ의 시간 방향을 뒤집으면 위 식이 된다.']
 ],
 [
  ['What the classifier adds','군집 선택이 더하는 벡터'],
  ['Keep the probe fixed and switch the target. The outlined dot marks its posterior on the surface. Blue is the base score, red is the weighted classifier term, and gold is their sum.',
   '관측점을 고정하고 표적을 바꿔 보자. 3D 곡면의 테두리 점 높이는 그 위치에서의 사후확률이다. 파랑은 기본 score, 빨강은 가중한 조건 벡터, 금색은 그 합이다.'],
  ['Changing ω scales the red arrow. In the generation ODE, the same score change contributes three times that vector to velocity for this VP schedule.',
   'ω는 빨간 화살표의 길이를 바꾼다. 이 VP 스케줄에서는 score에 더한 항이 실제 생성 속도에 3배로 들어간다.'],
  ['By Bayes, the classifier gradient is conditional score minus unconditional score. At ω = 1 the sum gives the conditional score. Above 1, it extends further in the direction of their difference.',
   '베이즈 법칙에 따라 분류기 기울기는 조건부 score에서 무조건부 score를 뺀 값이다. ω = 1이면 두 항의 합이 조건부 score와 같고, 1보다 크면 그 차이 방향으로 더 이동한다.']
 ],
 [
  ['One time slice and a history of motion','한 시각의 밀도와 누적된 이동'],
  ['Both surfaces use the same coordinates and numerical height scale. The left plot reweights the density at one time. The right plot estimates the transported sample density by a Gaussian KDE and marks the same-time sample positions.',
   '두 3D 곡면은 같은 좌표와 같은 수치 높이 눈금을 사용한다. 왼쪽은 한 시각의 밀도를 다시 가중한 결과다. 오른쪽은 실제로 수송된 표본의 위치를 표시하고, Gaussian KDE로 추정한 경험적 밀도를 곡면으로 표현한다.'],
  ['Compare tilted target mass with the fraction of transported samples inside the target region. Both 3D surfaces share one vertical density scale. Change guidance onset in the detailed settings to see how a different history changes the dots after guidance is active.',
   '두 3D 곡면은 같은 밀도 높이 기준을 사용한다. 가중 밀도의 표적 질량과 수송된 표본의 표적 비율을 비교한다. 상세 설정에서 유도 시작을 늦추고, 유도가 켜진 이후 같은 시각을 보면 앞서 이동한 경로가 표본에 남긴 차이를 볼 수 있다.'],
  ['The tilt is normalized numerically. Its log-gradient matches the guided score after onset, but the tilted family need not obey the continuity equation for that field. The target rate uses posterior > 0.5. The CDF comparison uses the raw x-coordinate samples and the numerically integrated tilt, so the KDE bandwidth does not enter the displayed CDF gap.',
   '가중 밀도는 격자에서 수치적으로 정규화한다. 활성화 이후의 로그 기울기는 guided score와 같지만, 시각별 가중 밀도가 그 속도장의 연속 방정식을 만족한다는 보장은 없다. 표적 비율은 사후확률 0.5 기준이다. 아래 CDF 비교에는 KDE 대신 수송된 입자의 원래 x좌표와 수치 적분한 재가중 밀도를 사용한다.']
 ],
 [
  ['One added preference','조건 하나를 더했을 때의 변화'],
  ['Add an opposite cluster or a waypoint. Red shows the original term, green the added term, and gold their vector sum. Compare the directions and lengths at the same probe.',
   '반대쪽 군집이나 경유지 하나를 추가한다. 빨강은 원래 조건, 초록은 추가 조건, 금색은 두 벡터의 합이다. 같은 위치에서 화살표의 방향과 길이를 비교한다.'],
  ['Blue points show the first condition alone. Green points show the selected combination from the same starts. Opposing arrows can reduce the resulting velocity change when their magnitudes are comparable.',
   '파란 점은 첫 조건만, 초록 점은 선택한 조합을 적용한 결과다. 같은 점에서 출발했으므로 두 점구름의 차이가 추가 조건의 효과다. 두 화살표가 반대 방향이고 길이도 비슷하면 합이 작아진다.'],
  ['A class preference uses a log-posterior gradient. A waypoint uses log h = −‖x−a‖²/(2ℓ²). Each gradient is scaled by its own weight before summation. A negative dot product means the two terms have opposing components at the probe.',
   '군집 선호는 사후확률의 로그 기울기를, 경유지는 log h = −‖x−a‖²/(2ℓ²)의 기울기를 쓴다. 각 기울기에 서로 다른 가중치를 곱한 뒤 더한다. 각도는 정규화한 내적으로 구한다. 합성 후 남은 비율은 ‖g₁+g₂‖/(‖g₁‖+‖g₂‖)이며, 비슷한 크기의 두 벡터가 상쇄되면 0에 가까워진다.']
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
  ['DPM-Solver-1 integrates the known linear part of the VP dynamics exactly over the step and holds the model’s noise prediction fixed there. The lower inset fixes both start and interval h to show the local update. In the upper inset, the same total NFE fixes the cost of the full trajectory.',
   'DPM-Solver-1은 한 구간에서 잡음 예측을 고정하고, VP 식의 알려진 선형 항을 해석적으로 적분한다. 아래 그림은 출발점과 시간 간격 h를 맞춰 한 스텝의 차이를 보여 준다. 위의 확대 그림은 전체 경로의 총 평가 횟수를 맞춘 끝점 비교다.'],
  ['The reference uses 1,024 Heun field evaluations and is refined separately for each selected field. DPM-Solver-1 evaluates ε̂ = −σs_g once at the start of each step. The trace plays on a display clock, and endpoint error is measured at the common final time. Equal NFE gives Euler and DPM-Solver-1 twice as many steps as Heun.',
   '기준은 현재 조건으로 속도장을 1,024회 평가한 Heun 적분이다. DPM-Solver-1은 각 스텝 시작점에서 ε̂ = −σs_g를 한 번 계산한다. 궤적을 재생하는 시계와 끝점 오차를 측정하는 시각을 구분한다. 모든 오차는 같은 최종 시각에서 계산하며, 같은 NFE에서 Euler와 DPM-Solver-1의 스텝 수는 Heun의 두 배다.']
 ],
 [
  ['Read a cell and its error curve','오차표의 한 칸과 비교 곡선'],
  ['Each table cell gives the log₁₀ mean squared endpoint error of the selected solver over the same 20 starts. Click a cell to choose a strength and NFE. The right plot compares all three solvers at that strength.',
   '왼쪽 각 칸은 선택한 적분기의 끝점 평균제곱오차에 로그를 취한 값이다. 모든 칸은 같은 초기점 20개를 사용한다. 칸을 누르면 해당 강도와 NFE가 선택되고, 오른쪽에서 그 강도에 대한 세 적분기의 결과를 비교할 수 있다.'],
  ['Changing the strength changes the exact flow as well. Each error pairs a numerical result with a fresh reference for that same flow and same start. Error can increase or decrease with guidance strength at specific settings.',
   '유도 강도가 바뀌면 기준 경로 자체도 달라진다. 각 오차는 항상 같은 조건, 같은 출발점의 기준 해와 비교한다. 따라서 오차표의 값은 수치 적분 오차이며, 강도에 따라 오차가 커지는지 줄어드는지는 실제 비교로 판단한다.'],
  ['Averaging the squared distance across starts makes the result less dependent on a single path. The heatmap varies the classifier weight and the evaluation budget. Each weight uses a separate refined solution of its own field. The reported RMS order is estimated between NFE 32 and 96 as the negative slope of log(RMS endpoint error) against log(NFE). It depends on the selected field and finite budgets.',
   '여러 출발점의 제곱오차를 평균해 한 경로에만 의존하는 비교를 줄인다. 오차표에서는 분류기 가중치와 평가 예산만 바꾼다. 강도가 달라질 때마다 해당 속도장의 기준 해를 따로 사용한다. RMS 관측 차수는 NFE 32~96 구간에서 log(RMS 오차)를 log(NFE)에 대해 그렸을 때의 기울기에 음수를 붙인 값이다. 선택한 속도장과 계산 예산에서 관측한 값이다.']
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


export const derivationSteps=[
 [
 ['Start from an exact VP mixture. At each time its score is the gradient of log probability density. The time-reversed probability-flow equation then defines a deterministic velocity.',
  '해석적으로 계산되는 VP 혼합분포에서 출발한다. 각 시각의 Score는 로그 확률 밀도의 기울기다. 역방향 Probability Flow 방정식은 이를 결정론적 Velocity로 바꾼다.'],
 ['A target class supplies the extra gradient of its posterior probability. The particle paths change because this correction enters the velocity at every instant, not only at the endpoint.',
  '표적 클래스의 사후확률에 대한 로그 기울기가 추가된다. 이 보정은 끝점에서만이 아니라 매 순간 Velocity에 반영되므로 입자 궤적 자체가 달라진다.'],
 ['For this particular VP model, the generation-clock field is 3(x+s). Adding a guidance score increment Δs adds 3Δs to that generation velocity.',
  '이 VP 모형의 생성 시계에서는 Velocity가 3(x+s)이다. 따라서 Score에 Guidance 보정 Δs를 더하면 생성 속도에는 3Δs가 추가된다.']
 ],
 [
 ['Bayes’ rule separates the conditional score into the unconditional score and the classifier log-posterior gradient.',
  'Bayes 정리를 로그 미분하면 조건부 Score가 무조건부 Score와 Classifier 사후확률 기울기의 합으로 분해된다.'],
 ['With exact mathematical oracles, the same increment equals the conditional score minus the unconditional score: CG and CFG give the same field at a matched scale.',
  '정확한 수학적 Oracle에서는 같은 보정이 조건부 Score와 무조건부 Score의 차이가 된다. 따라서 동일한 강도에서 CG와 CFG가 만드는 이동장은 같다.'],
 ['This equivalence does not imply equal learned errors. A separately trained classifier and a jointly trained conditional/unconditional network can approximate the oracles differently.',
  '수학적 등가성이 실제 학습된 모델의 오차까지 같다는 뜻은 아니다. 별도 분류기와 조건부·무조건부 모델은 서로 다른 방식으로 Oracle을 근사한다.']
 ],
 [
 ['The guided score is the log-gradient of an instantaneous reweighted density proportional to pₜ(x)pₜ(c|x)^ω.',
  'Guided Score는 순간적으로 pₜ(x)pₜ(c|x)^ω에 비례하도록 가중한 밀도의 로그 기울기다.'],
 ['But transported particles obey the continuity equation ∂ₜqₜ = −∇·(qₜv₍g₎). These particles remember the entire past guidance schedule.',
  '반면 실제 입자들의 분포는 연속 방정식 ∂ₜqₜ = −∇·(qₜv₍g₎)을 만족한다. 입자는 그 시각까지의 Guidance 적용 이력을 반영한다.'],
 ['The instantaneous tilt and the actual transported density therefore need not coincide; use the visual comparison rather than assuming they are identical.',
  '그러므로 순간 재가중 밀도와 실제 수송된 밀도가 반드시 같지는 않다. 같은 것으로 가정하지 말고 두 그림을 비교해야 한다.']
 ],
 [
 ['A set of synthetic preferences defines a product-of-experts density pₜ(x)∏hᵢ(x,t)^ωᵢ and a sum of weighted log-gradients.',
  '합성 조건을 Product-of-Experts 형태 pₜ(x)∏hᵢ(x,t)^ωᵢ로 정의하면 가중 로그 기울기가 합으로 나타난다.'],
 ['The inner product tests whether two gradient directions reinforce or oppose one another locally. Full cancellation also requires comparable vector magnitudes.',
  '내적은 두 Gradient가 국소적으로 협력하는지 충돌하는지를 판단한다. 실제로 상쇄되려면 벡터 크기도 비슷해야 한다.'],
 ['These synthetic conditions are a controlled demonstration, not a claim that arbitrary condition probabilities are statistically independent.',
  '여기서 합성 조건은 통제된 시연용 정의이며 임의의 실제 조건들이 통계적으로 독립이라는 주장과는 구분한다.']
 ],
 [
 ['For a solution dx/dt=v(x,t), the chain rule gives acceleration d²x/dt² = ∂ₜv + Jᵥv.',
  '해가 dx/dt=v(x,t)를 만족하면 연쇄법칙으로 가속도 d²x/dt² = ∂ₜv + Jᵥv를 얻는다.'],
 ['Normal acceleration bends the spatial trajectory, while tangential acceleration changes speed. Curvature alone is not a numerical error estimator.',
  '법선 가속도는 공간 경로의 방향을 바꾸고 접선 가속도는 속력을 바꾼다. 곡률 하나만으로 수치 오차를 판단할 수는 없다.'],
 ['Taylor expansion shows that the leading local Euler truncation error is (h²/2)a. This directly bridges trajectory geometry to integration accuracy.',
  'Taylor 전개에서 Euler의 국소 절단 오차 선도항은 (h²/2)a이다. 이 관계가 경로 기하와 적분 정확도를 직접 연결한다.']
 ],
 [
 ['Euler samples the field once at the start of a step. Heun uses a predictor and a corrected second evaluation to average two slopes.',
  'Euler는 현재 기울기 한 번으로 이동한다. Heun은 예측점을 만든 뒤 한 번 더 기울기를 평가하고 두 값을 평균한다.'],
 ['DPM-Solver-1 uses the linear/noise-prediction structure of this VP equation; it is not simply an arbitrary curved interpolation.',
  'DPM-Solver-1은 이 VP 방정식의 선형항과 Noise Prediction 구조를 활용한다. 임의로 곡선을 보간하는 방법이 아니다.'],
 ['Compare methods at equal numbers of function evaluations (NFE) and against the same sufficiently refined reference field.',
  '공정한 비교를 위해 Step 수가 아니라 Function Evaluation 횟수(NFE)를 맞추고, 동일한 이동장의 정밀 기준해와 비교한다.']
 ],
 [
 ['Fix initial samples. For each guidance strength, compute its own refined reference trajectory, since changing guidance changes the underlying ODE.',
  '초기 표본을 고정한다. Guidance 강도가 달라지면 ODE도 달라지므로 각 강도마다 새로운 정밀 기준 궤적을 계산한다.'],
 ['The mean squared gap to that matched reference isolates numerical endpoint error rather than measuring the intended shift of generated results.',
  '같은 강도의 기준 궤적과 비교한 끝점 평균제곱오차는 Guidance가 의도한 생성 결과 변화와 수치 적분 오차를 구분한다.'],
 ['Test whether solver ranking changes across strength and NFE. Do not presume that stronger guidance always creates larger numerical error.',
  'Guidance 강도와 NFE가 달라질 때 Solver별 순위가 바뀌는지 검증한다. 강한 Guidance가 반드시 더 큰 수치 오차를 만든다고 가정하지 않는다.']
 ],
 [
 ['Independent walkers make the same mathematics tangible: destination preference shifts paths, waypoint preference competes with it, and NFE controls integration precision.',
  '독립 보행자에 적용하면 목적지 선호는 경로를 바꾸고 경유지 선호는 조건과 경쟁하며 NFE는 적분 정확도를 바꾼다.']
 ]
];

export const summaries=[
  [
    "Take identical noise particles and guide them toward a selected component. Compare 3D space–time paths and same-time x-marginals.",
    "동일한 초기 Noise 입자에 조건을 적용하여 3D 시공간 이동 경로와 같은 시각의 x축 주변분포를 비교한다."
  ],
  [
    "Use Bayes’ rule to connect the classifier gradient to the difference of conditional and unconditional scores.",
    "Bayes 정리를 이용해 Classifier Gradient와 조건부·무조건부 Score 차이 사이의 관계를 확인한다."
  ],
  [
    "Contrast the density tilted at one time with samples actually transported by guided dynamics.",
    "특정 시각의 가중 밀도와 Guided ODE로 실제 수송된 표본의 분포를 구분하고 비교한다."
  ],
  [
    "Add an opposing class or waypoint condition and inspect the weighted gradient sum and particle shifts.",
    "반대 군집 또는 경유지 조건을 추가하여 Gradient의 합성과 입자 이동의 변화를 관찰한다."
  ],
  [
    "Connect the geometric bending of guided trajectories with acceleration, Jacobian, and numerical truncation error.",
    "Guidance가 만든 경로의 굽음과 가속도, Jacobian, 수치 절단 오차를 수학적으로 연결한다."
  ],
  [
    "Compare Euler, Heun, and DPM-Solver-1 under equal field-evaluation budgets against a refined trajectory.",
    "동일한 NFE 예산에서 Euler, Heun, DPM-Solver-1의 계산 경로를 정밀 기준해와 비교한다."
  ],
  [
    "Test how guidance strength and evaluation budget jointly affect numerical endpoint errors.",
    "Guidance 강도와 NFE가 끝점 수치 오차에 미치는 영향을 함께 분석한다."
  ],
  [
    "Use independent guided walkers as a concise analogy for the mathematical flow.",
    "독립 보행자의 이동을 활용해 조건에 따라 변형되는 수학적 이동장을 직관적으로 살펴본다."
  ]
];
