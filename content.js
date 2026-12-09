const tex=String.raw;

export const title=['Geometry and Numerical Dynamics of Guided Diffusion','Guidance의 기하학과 수치적 동역학'];

export const chapters=[
 {
  name:['One start, two paths','같은 출발점에서 갈라지는 경로'],
  purpose:["Start with the same noise sample and change its target cluster. The moving slice shows when the two paths separate.", "같은 잡음 표본에 목표 군집을 지정하고 두 경로를 재생. 높이가 같은 두 점을 따라가면 조건을 준 경로가 언제 어느 쪽으로 갈라지는지 볼 수 있음"],
  plot:['Probability-flow paths in 3D space–time','3차원 시공간에서 본 확률 흐름 ODE'],
  guide:['Pick a point on the bottom plane, then play. Both markers move along the same horizontal time slice.','상자 바닥에서 출발점을 찍고 재생. 같은 높이의 두 점이 시각 r에 각각 어디에 있는지 비교.'],
  formula:tex`\begin{gathered}\frac{\mathrm{d}x}{\mathrm{d}r}=v(x,r)\\ v(x,r)=3\bigl[x+s(x,r)\bigr]\end{gathered}`,
  note:['Blue uses the mixture score and red adds the target preference. Height is generation time r. Gray contours show the base density in that time slice.','파랑은 혼합분포의 score, 빨강은 목표 조건을 더한 score. 높이는 생성 시각 r. 회색 등고선은 해당 시각의 기본 밀도.']
 },
 {
  name:['From class probability to a direction','조건 확률이 이동 방향이 되는 과정'],
  purpose:["Move a probe on the class-probability surface. The arrows show how the target changes the base score at that point.", "관측점과 목표 군집을 바꾸면 왼쪽 표면에서 목표 확률이 달라짐. 오른쪽 화살표로 그 변화가 기존 score에 어떤 방향을 더하는지 비교"],
  plot:['Class posterior and score-vector addition','목표 군집의 사후확률과 score 벡터 합성'],
  guide:['Click the planar figure to move the probe. The marker on the surface shows the class probability at the same point.','오른쪽 평면을 클릭해 관측점을 이동. 왼쪽 표면의 점은 그 자리에서의 목표 군집 확률.'],
  formula:tex`s_g=s+\omega\nabla_x\log p(c\mid x,r)`,
  note:['The dashed contours trace fixed target probabilities. The guidance arrow points toward higher log target probability. It begins at the tip of the base-score arrow.','점선은 목표 군집 확률이 같은 위치를 이은 선. 파란 기본 score 끝에 목표 확률을 높이는 빨간 유도 벡터를 더하면, 관측점에서 시작하는 합성 score가 나옴.']
 },
 {
  name:['Strength and timing change the sample cloud','유도 강도와 시작 시점에 따른 분포 변화'],
  purpose:["Use identical noise samples and guidance strength. The final density shows what changes when guidance begins later.", "같은 초기 표본을 두고 유도 시작 시각만 다르게 설정. 최종 밀도의 봉우리와 목표 영역 비율로 조건이 늦게 들어갔을 때 남는 차이를 비교"],
  plot:['The same noise samples with early vs. delayed guidance','같은 초기 표본에 처음부터 유도한 경우와 늦게 유도한 경우'],
  guide:['Keep $\\omega$ fixed and delay the onset. Compare the proportion on the target side and the spread along the target side.','$\\omega$를 고정하고 유도 시작을 늦춰 본다. 목표 영역에 도착한 비율과 그 안에서 표본이 얼마나 퍼져 있는지 비교한다.'],
  formula:tex`\widetilde p_r(x)\propto p_r(x)\,p(c\mid x,r)^\omega`,
  note:['Both surfaces estimate the density of the final samples using the same smoothing and height scale. The formula describes reweighting at a fixed time. The plotted samples follow the full velocity history.','두 표면은 도착 표본의 밀도 추정값. 같은 평활화와 높이 눈금 사용. 식은 한 시각의 재가중 밀도이며, 그림은 전체 시간에 걸쳐 입자를 이동시킨 결과.']
 },
 {
  name:['More conditions, competing directions','조건 개수와 강도가 만드는 방향 변화'],
  purpose:["Add a waypoint and then an opposing target. Vary their weights to see when the vectors add and when they cancel.", "목표 군집에 경유 조건이나 반대 군집 조건을 추가. 강도와 경유 반경을 바꿔 각 벡터가 얼마나 강화·상쇄되고 도착 표본이 어디로 이동하는지 비교"],
  plot:['Condition vectors at one probe and the guided endpoints','한 관측점의 조건 벡터와 유도 후 도착점'],
  guide:['Switch from 1 to 2 conditions and narrow the radius. Then add condition 3 and compare the endpoints. Filled circles grow where samples overlap. The number marks the count in a dense bin.','1개에서 2개로 바꾸고 경유 반경을 줄인 뒤 3번째 조건을 추가한다. 도착점이 많이 겹친 곳은 원이 커지고, 표시된 숫자로 표본 수를 읽을 수 있다.'],
  formula:tex`\Delta s=\sum_i\omega_i\nabla_x\log h_i(x,r)`,
  note:['Condition 1 favors the right cluster, 2 adds a soft waypoint, and 3 favors the left cluster. Halve the waypoint radius at a fixed probe and weight. Its contribution grows fourfold because it scales as $1/\\rho^2$.','조건 1은 오른쪽 군집, 2는 경유 영역, 3은 왼쪽 군집 선호. 관측점과 강도를 고정한 채 반경 $\\rho$를 절반으로 줄이면 경유 벡터 크기는 4배. 기울기가 $1/\\rho^2$에 비례하기 때문.']
 },
 {
  name:['Where the guided path bends','유도 경로는 어디에서 휘는가'],
  purpose:["Choose a point along the path and use its current velocity to take one straight step. Compare that prediction with the same-time point on the curved path.", "경로 위에서 지점을 고르고 그 순간의 속도만으로 한 스텝 직진. 같은 시각까지 적분한 점과의 거리를 재면 경로의 휘어짐과 속도 변화가 만드는 Euler 오차를 볼 수 있음"],
  plot:['Local tangent, continuation, and a one-step prediction','현재 접선과 정밀 경로, 한 스텝 예측점'],
  guide:['Move the observation time to shift the highlighted segment. The graph beneath it compares the measured error with the acceleration-based estimate.','관측 시각을 움직이면 강조 구간도 이동. 아래 그래프의 같은 시각에서 실제 오차와 가속도로 추정한 값을 함께 비교.'],
  formula:tex`\ddot{x}=\partial_r v+(\partial_x v)\,v`,
  note:['In the local view, the dashed straight step and the solid reference curve both end at $r+h$. The perpendicular acceleration shows the direction of bending. The full acceleration controls the leading local error estimate.','확대 그림의 접선 점선과 정밀 경로 실선은 모두 같은 시각 $r+h$에 도착. 초록 수직 가속도는 휘는 방향을, 전체 가속도는 한 스텝 오차의 선도항을 결정.']
 },
 {
  name:['How three solvers take one step','세 적분기의 한 스텝 계산 방식'],
  purpose:["Give Euler, Heun and DPM-Solver the same starting point and time interval. Step through their constructions and compare where each one lands.", "같은 점과 시간 간격을 주고 Euler·Heun·DPM-Solver-1이 다음 점을 계산하는 과정 비교. 적분기 버튼으로 계산에 쓰는 기울기와 보정항을 바꿔 보고 정밀 기준점 주변의 오차도 함께 비교"],
  plot:['Local construction and magnified endpoint offsets','한 스텝 계산 기하와 기준점 주변 확대'],
  guide:['Select a method to isolate its construction on the left. On the right, a longer offset from the center means greater error over this same interval.','적분기 버튼으로 왼쪽에 계산 과정을 하나씩 표시. 오른쪽은 중앙의 정밀 기준점에서 멀수록 한 스텝 오차가 큼.'],
  formula:tex`\begin{aligned} k_1&=v(x,r)\\ k_2&=v(x+hk_1,r+h) \end{aligned}`,
  note:['Euler uses $k_1$. Heun averages $k_1$ and $k_2$. DPM-Solver-1 integrates the known VP part analytically while holding the noise estimate fixed over the step.','Euler는 $k_1$ 사용. Heun은 $k_1$과 $k_2$의 평균 사용. DPM-Solver-1은 구간 내 잡음 추정값을 고정하고 VP 방정식의 알려진 부분을 해석적으로 적분.']
 },
 {
  name:['Guidance strength meets evaluation budget','유도 강도와 계산 예산에 따른 오차'],
  purpose:["Run the solvers from the same noise samples at equal evaluation budgets. Compare where their errors grow and how large they are at the endpoint.", "이제 잡음부터 끝까지 여러 스텝을 적분. 같은 속도장 평가 횟수에서 어떤 적분기의 끝점이 더 정확한지, 그 차이가 생성 중 어느 구간에서 커지는지 비교"],
  plot:['RMS endpoint error versus field evaluations','속도장 평가 횟수에 따른 RMS 끝점 오차'],
  guide:['Choose NFE on the left, then look at the right plot to see whether the curves diverge early or late. The rightmost value equals the selected endpoint error on the left.','왼쪽에서 평가 횟수별 끝점 오차를 비교. 오른쪽은 선택한 횟수에서 생성 초반과 후반 중 어느 구간에 오차가 커지는지 표시. 오른쪽 그래프의 마지막 값이 왼쪽 선택값과 대응.'],
  formula:tex`\begin{gathered}e_j=x_{\mathrm{solver}}^{(j)}-x_{\mathrm{ref}}^{(j)}\\ \mathrm{RMSE}=\sqrt{\frac{1}{M}\sum_{j=1}^M\lVert e_j\rVert^2}\end{gathered}`,
  note:['All methods use the same initial samples and the same NFE. Each guidance strength has its own refined reference trajectory. The left axes are logarithmic and the right axes are linear.','세 방법 모두 같은 초기 표본과 같은 NFE 사용. 강도마다 해당 속도장의 정밀 기준을 다시 계산. 왼쪽 양축은 로그 눈금, 오른쪽 양축은 선형 눈금.']
 },
 {
  name:['Guided routes through an exhibition hall','전시장 평면도에서 비교하는 안내 경로'],
  purpose:['Start the same visitors at the entrance lobby. Choose Gallery A or B and add the information desk to compare which routes they take and how many reach each room.','같은 관람객이 입구 로비에서 출발. 전시실 A·B 중 어느 쪽을 선호하는지, 중앙 안내 지점을 경유하는지에 따라 경로와 도착 인원을 비교'],
  plot:['Exhibition floor plan with visitor routes and guidance arrows','관람객 경로와 유도 방향을 보여주는 전시장 평면도'],
  guide:['The floor plan shows paths from the lobby to the arrival regions. A room counts visitors inside its marked rectangle at the current time. Change the gallery or desk preference first, then keep both fixed while comparing solver error.','왼쪽 평면도에서 로비부터 전시실까지 관람객의 경로를 따라간다. 전시실 숫자는 현재 그 사각형 안에 있는 인원. 전시실이나 안내 경유를 바꿔 경로를 비교한 뒤, 두 조건을 고정하고 적분 오차를 비교한다.'],
  formula:tex`\begin{gathered}v=3[x+s+\Delta s]\\ \Delta s=\omega\nabla_x\log p_r(c\mid x)\\ {}+\lambda(r)\nabla_x\log h(x)\end{gathered}`,
  note:['The two components of the toy mixture are centered at the galleries. The blue arrows use the selected gallery preference. The green correction comes from the information desk during the middle of the route. The floor plan illustrates these smooth preferences.','혼합분포의 두 성분 중심은 전시실 A·B에 놓임. 파랑은 선택한 전시실 선호를 반영한 속도, 초록은 경로 중간에 중앙 안내 지점이 더하는 보정. 평면도는 이 부드러운 위치 선호를 읽기 위한 개념도.']
 }
];
