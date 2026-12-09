export const title=['Geometry and Numerical Dynamics of Guided Diffusion','Guidance의 기하학과 수치적 동역학'];

export const chapters=[
 {
  name:['One start, two paths','같은 출발점에서 갈라지는 경로'],
  purpose:["Start with the same noise sample and change its target cluster. The moving slice shows when the two paths separate.", "같은 잡음 표본에 목표 군집을 지정하고 두 경로를 재생. 높이가 같은 두 점을 따라가면 조건을 준 경로가 언제 어느 쪽으로 갈라지는지 볼 수 있음"],
  plot:['Probability-flow paths in 3D space–time','3차원 시공간에서 본 확률 흐름 ODE'],
  guide:['Pick a point on the bottom plane, then play. Both markers move along the same horizontal time slice.','상자 바닥에서 출발점을 찍고 재생. 같은 높이의 두 점이 시각 r에 각각 어디에 있는지 비교.'],
  formula:'d x / d r = v(x,r) = 3[x + s(x,r)]',
  note:['Blue uses the mixture score and red adds the target preference. Height is generation time r. Gray contours show the base density in that time slice.','파랑은 혼합분포의 score, 빨강은 목표 조건을 더한 score. 높이는 생성 시각 r. 회색 등고선은 해당 시각의 기본 밀도.'],
  detail:['The model uses α(r) = exp[−3(1−r)] and σ² = 1−α². The generation clock r goes from the noisy end toward the data. Reversing the forward VP probability-flow ODE gives the factor 3 and the positive sign on the score here.','α(r) = exp[−3(1−r)], σ² = 1−α²인 VP 모형. 생성 시간 r은 잡음에서 데이터 쪽으로 증가. 정방향 확률 흐름 ODE의 시간을 뒤집으면 이 모형에서는 3(x+s)가 됨.']
 },
 {
  name:['From class probability to a direction','조건 확률이 이동 방향이 되는 과정'],
  purpose:["Move a probe on the class-probability surface. The arrows show how the target changes the base score at that point.", "관측점과 목표 군집을 바꾸면 왼쪽 표면에서 목표 확률이 달라짐. 오른쪽 화살표로 그 변화가 기존 score에 어떤 방향을 더하는지 비교"],
  plot:['Class posterior and score-vector addition','목표 군집의 사후확률과 score 벡터 합성'],
  guide:['Click the planar figure to move the probe. The marker on the surface shows the class probability at the same point.','오른쪽 평면을 클릭해 관측점을 이동. 왼쪽 표면의 점은 그 자리에서의 목표 군집 확률.'],
  formula:'s_g = s + ω∇ₓ log p(c | x,r)',
  note:['The dashed contours trace fixed target probabilities. The guidance arrow points toward higher log target probability. It begins at the tip of the base-score arrow.','점선은 목표 군집 확률이 같은 위치를 이은 선. 파란 기본 score 끝에 목표 확률을 높이는 빨간 유도 벡터를 더하면, 관측점에서 시작하는 합성 score가 나옴.'],
  detail:['Take the spatial gradient of log p(x|c) = log p(x) + log p(c|x) − log p(c). At ω = 1 this yields the conditional score. In the reverse-time ODE the score change adds 3ω∇ₓ log p(c|x,r) to the velocity.','Bayes 식 log p(x|c) = log p(x) + log p(c|x) − log p(c)의 공간 미분. ω = 1이면 조건부 score. 역시간 ODE에서는 속도에 3ω∇ₓ log p(c|x,r)가 더해짐.']
 },
 {
  name:['Strength and timing change the sample cloud','유도 강도와 시작 시점에 따른 분포 변화'],
  purpose:["Use identical noise samples and guidance strength. The final density shows what changes when guidance begins later.", "같은 초기 표본을 두고 유도 시작 시각만 다르게 설정. 최종 밀도의 봉우리와 목표 영역 비율로 조건이 늦게 들어갔을 때 남는 차이를 비교"],
  plot:['The same noise samples with early vs. delayed guidance','같은 초기 표본에 처음부터 유도한 경우와 늦게 유도한 경우'],
  guide:['Keep ω fixed and delay the onset. Compare the proportion on the target side and the spread along the target side.','ω를 고정하고 유도 시작을 늦춰 본다. 목표 영역에 도착한 비율과 그 안에서 표본이 얼마나 퍼져 있는지 비교한다.'],
  formula:'p̃ᵣ(x) ∝ pᵣ(x) p(c | x,r)ᵠ',
  note:['Both surfaces estimate the density of the final samples using the same smoothing and height scale. The formula describes reweighting at a fixed time. The plotted samples follow the full velocity history.','두 표면은 도착 표본의 밀도 추정값. 같은 평활화와 높이 눈금 사용. 식은 한 시각의 재가중 밀도이며, 그림은 전체 시간에 걸쳐 입자를 이동시킨 결과.'],
  detail:['A time-dependent family of tilted densities need not satisfy the continuity equation for this guided field. Even at ω = 1, exact conditional transport requires the correct conditional distribution at the noisy start and guidance throughout. The spread shown is RMS distance to the mean within the target region.','재가중 밀도를 시각마다 만든다고 그 밀도열이 이 유도장의 연속 방정식을 만족하는 것은 아님. ω = 1에서 정확한 조건부 수송을 얻으려면 시작 분포도 잡음 시점의 조건부 분포여야 하고, 전 구간에 적용해야 함. 산포는 목표 영역 표본의 평균점 기준 RMS 거리.']
 },
 {
  name:['More conditions, competing directions','조건 개수와 강도가 만드는 방향 변화'],
  purpose:["Add a waypoint and then an opposing target. Vary their weights to see when the vectors add and when they cancel.", "목표 군집에 경유 조건이나 반대 군집 조건을 추가. 강도와 경유 반경을 바꿔 각 벡터가 얼마나 강화·상쇄되고 도착 표본이 어디로 이동하는지 비교"],
  plot:['Condition vectors at one probe and the guided endpoints','한 관측점의 조건 벡터와 유도 후 도착점'],
  guide:['Switch from 1 to 2 conditions and narrow the radius. Then add condition 3 and compare the endpoints. Filled circles grow where samples overlap. The number marks the count in a dense bin.','1개에서 2개로 바꾸고 경유 반경을 줄인 뒤 3번째 조건을 추가한다. 도착점이 많이 겹친 곳은 원이 커지고, 표시된 숫자로 표본 수를 읽을 수 있다.'],
  formula:'Δs = Σᵢ ωᵢ∇ₓ log hᵢ(x,r)',
  note:['Condition 1 favors the right cluster, 2 adds a soft waypoint, and 3 favors the left cluster. Halve the waypoint radius at a fixed probe and weight. Its contribution grows fourfold because it scales as 1/ρ².','조건 1은 오른쪽 군집, 2는 경유 영역, 3은 왼쪽 군집 선호. 관측점과 강도를 고정한 채 반경 ρ를 절반으로 줄이면 경유 벡터 크기는 4배. 기울기가 1/ρ²에 비례하기 때문.'],
  detail:['The waypoint uses h(x) = exp(−‖x−m‖²/(2ρ²)), so its weighted gradient is ω₂(m−x)/ρ². The circle marks one ρ. The ratio ‖ΣΔsᵢ‖ / Σ‖Δsᵢ‖ approaches zero as contributions cancel. Waypoint preference is soft.','경유 조건 h(x) = exp(−‖x−m‖²/(2ρ²))의 가중 기울기는 ω₂(m−x)/ρ². 점선 원은 반경 ρ. 벡터가 상쇄되면 ‖ΣΔsᵢ‖ / Σ‖Δsᵢ‖가 0에 가까워짐. 경유는 부드러운 선호로 적용.']
 },
 {
  name:['Where the guided path bends','유도 경로는 어디에서 휘는가'],
  purpose:["Choose a point along the path and use its current velocity to take one straight step. Compare that prediction with the same-time point on the curved path.", "경로 위에서 지점을 고르고 그 순간의 속도만으로 한 스텝 직진. 같은 시각까지 적분한 점과의 거리를 재면 경로의 휘어짐과 속도 변화가 만드는 Euler 오차를 볼 수 있음"],
  plot:['Local tangent, continuation, and a one-step prediction','현재 접선과 정밀 경로, 한 스텝 예측점'],
  guide:['Move the observation time to shift the highlighted segment. The graph beneath it compares the measured error with the acceleration-based estimate.','관측 시각을 움직이면 강조 구간도 이동. 아래 그래프의 같은 시각에서 실제 오차와 가속도로 추정한 값을 함께 비교.'],
  formula:'ẍ = ∂ᵣv + (∂ₓv)v',
  note:['In the local view, the dashed straight step and the solid reference curve both end at r+h. The perpendicular acceleration shows the direction of bending. The full acceleration controls the leading local error estimate.','확대 그림의 접선 점선과 정밀 경로 실선은 모두 같은 시각 r+h에 도착. 초록 수직 가속도는 휘는 방향을, 전체 가속도는 한 스텝 오차의 선도항을 결정.'],
  detail:['Along a path, the field can change because the time changes and because the particle moves through space. Expanding the next point gives x(r+h) = x(r) + hv + ½h²ẍ + O(h³). Perpendicular acceleration measures bending. The full acceleration contributes to Euler error.','속도장의 변화는 시간 자체의 변화와 입자 위치의 변화에서 함께 발생. x(r+h) = x(r) + hv + ½h²ẍ + O(h³). 수직 가속도는 휘어짐을, 전체 가속도는 Euler 국소 오차의 선도항을 결정.']
 },
 {
  name:['How three solvers take one step','세 적분기의 한 스텝 계산 방식'],
  purpose:["Give Euler, Heun and DPM-Solver the same starting point and time interval. Step through their constructions and compare where each one lands.", "같은 점과 시간 간격을 주고 Euler·Heun·DPM-Solver-1이 다음 점을 계산하는 과정 비교. 적분기 버튼으로 계산에 쓰는 기울기와 보정항을 바꿔 보고 정밀 기준점 주변의 오차도 함께 비교"],
  plot:['Local construction and magnified endpoint offsets','한 스텝 계산 기하와 기준점 주변 확대'],
  guide:['Select a method to isolate its construction on the left. On the right, a longer offset from the center means greater error over this same interval.','적분기 버튼으로 왼쪽에 계산 과정을 하나씩 표시. 오른쪽은 중앙의 정밀 기준점에서 멀수록 한 스텝 오차가 큼.'],
  formula:'k₁ = v(x,r),　k₂ = v(x + hk₁,r+h)',
  note:['Euler uses k₁. Heun averages k₁ and k₂. DPM-Solver-1 integrates the known VP part analytically while holding the noise estimate fixed over the step.','Euler는 k₁ 사용. Heun은 k₁과 k₂의 평균 사용. DPM-Solver-1은 구간 내 잡음 추정값을 고정하고 VP 방정식의 알려진 부분을 해석적으로 적분.'],
  detail:['The Heun point is x + h(k₁+k₂)/2. A refined Heun solve over the same interval gives the reference endpoint. The one-step evaluation costs are 1, 2 and 1. The next experiment matches the total evaluations from noise to the final time.','Heun의 예측점은 x + h(k₁+k₂)/2. 같은 구간을 촘촘히 나눈 Heun 끝점이 기준. 한 스텝의 속도장 평가 횟수는 각각 1, 2, 1회. 다음 실험에서는 전체 구간의 평가 횟수를 맞춤.']
 },
 {
  name:['Guidance strength meets evaluation budget','유도 강도와 계산 예산에 따른 오차'],
  purpose:["Run the solvers from the same noise samples at equal evaluation budgets. Compare where their errors grow and how large they are at the endpoint.", "이제 잡음부터 끝까지 여러 스텝을 적분. 같은 속도장 평가 횟수에서 어떤 적분기의 끝점이 더 정확한지, 그 차이가 생성 중 어느 구간에서 커지는지 비교"],
  plot:['RMS endpoint error versus field evaluations','속도장 평가 횟수에 따른 RMS 끝점 오차'],
  guide:['Choose NFE on the left, then look at the right plot to see whether the curves diverge early or late. The rightmost value equals the selected endpoint error on the left.','왼쪽에서 평가 횟수별 끝점 오차를 비교. 오른쪽은 선택한 횟수에서 생성 초반과 후반 중 어느 구간에 오차가 커지는지 표시. 오른쪽 그래프의 마지막 값이 왼쪽 선택값과 대응.'],
  formula:'RMSE = √(mean ‖x_solver − x_ref‖²)',
  note:['All methods use the same initial samples and the same NFE. Each guidance strength has its own refined reference trajectory. The left axes are logarithmic and the right axes are linear.','세 방법 모두 같은 초기 표본과 같은 NFE 사용. 강도마다 해당 속도장의 정밀 기준을 다시 계산. 왼쪽 양축은 로그 눈금, 오른쪽 양축은 선형 눈금.'],
  detail:['Heun uses NFE/2 steps, while Euler and DPM-Solver-1 use NFE steps. The plot reports RMS across 16 shared samples. For intermediate times all paths are linearly interpolated between their solver steps.','Heun 스텝 수는 NFE/2, Euler와 DPM-Solver-1은 NFE. 같은 초기 표본 16개의 거리를 RMS로 집계. 중간 시각의 위치는 각 적분기의 스텝 사이를 선형 보간.']
 },
 {
  name:['A crowd with two possible exits','두 출구가 있는 군중 이동 예제'],
  purpose:["Change the preferred exit, waypoint or solver budget to see how a shared group moves and where it arrives.", "같은 초기 보행자 집단에 출구 선호와 경유 조건을 적용. 조건을 바꿨을 때 이동 경로가 달라지는 모습과 적분기가 만드는 위치 차이를 함께 관찰"],
  plot:['Overhead route map with paired trajectory predictions','위에서 본 이동 통로와 동일 보행자의 경로 비교'],
  guide:['Choose an exit and toggle the waypoint. Play the movement, then reduce NFE to see the solver separate from the refined reference.','출구를 고르고 경유 조건을 켠다. 이동을 재생한 뒤 NFE를 낮춰 선택한 적분기와 기준 경로가 벌어지는 지점을 본다.'],
  formula:'v(x,r) = 3[x + s(x,r) + Δs(x,r)]',
  note:['Dots share initial positions. The route of one highlighted walker is shown in full. Door-side preferences and the waypoint use the same conditions as the earlier experiments.','두 도착 예측은 같은 출발점에서 시작. 표시된 보행자 한 명의 경로를 따라가며 앞의 실험과 같은 군집 선호와 경유 조건을 적용.'],
  detail:['An illustrative use of the same guided ODE. The scene represents route preference with a soft waypoint and compares numerical approximations. It models neither pedestrian interactions nor collision constraints.','같은 유도 ODE를 경로 선호에 대응시킨 예제. 경유점은 부드러운 선호이며, 보행자 상호작용과 충돌 제약은 모델링 범위 밖.']
 }
];
