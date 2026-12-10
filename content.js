const tex = String.raw;

export const title = ["Geometry and Numerical Dynamics of Guided Diffusion","Guidance의 기하학과 수치적 동역학"];

export const researchQuestions = [
  {
    start: 0,
    range: [
      "Experiments 01–02",
      "실험 01–02"
    ],
    title: [
      "Paths and score directions",
      "경로와 score 방향"
    ],
    body: [
      "The paired paths show where a target changes the motion. The posterior surface and score arrows show how this change is computed at one point.",
      "한 출발점에서 두 경로가 갈라지는 모습을 볼 수 있습니다. 사후확률 표면과 score 화살표는 한 위치에서 그 방향이 어떻게 계산되는지 보여줍니다."
    ]
  },
  {
    start: 2,
    range: [
      "Experiments 03–04",
      "실험 03–04"
    ],
    title: [
      "Guidance timing and combined conditions",
      "유도 시점과 조건 조합"
    ],
    body: [
      "Starting guidance at different times changes the endpoint cloud. Adding a waypoint or a second class preference connects the local sum of vectors to a change in that cloud.",
      "유도를 시작하는 시각이 다르면 입자가 도착하는 위치도 달라질 수 있습니다. 경유 조건이나 반대 군집을 추가하면 한 점에서 합친 유도 벡터가 표본 전체의 분포에 어떻게 이어지는지 볼 수 있습니다."
    ]
  },
  {
    start: 4,
    range: [
      "Experiments 05–07",
      "실험 05–07"
    ],
    title: [
      "One-step error and full-run accuracy",
      "한 스텝 오차와 전체 적분"
    ],
    body: [
      "A tangent step exposes local error. The next two experiments compare three ways of taking that step and measure accumulated error at equal evaluation budgets.",
      "현재 접선으로 한 스텝 이동한 점을 기준 경로와 비교하면 국소 오차를 볼 수 있습니다. 이어서 세 적분기의 한 스텝과 같은 평가 횟수에서 쌓인 오차를 비교합니다."
    ]
  }
];

export const figureCues = [
  {
    0: ["Height is generation time. The two colored dots share one time slice. Click the floor to move their shared start.",
      "높이는 생성 시각입니다. 두 색 점은 같은 시간 단면 위에 있습니다. 바닥을 클릭하면 공통 출발점이 옮겨집니다."]
  },
  {
    0: ["The height at the marked probe is its probability of belonging to the selected cluster.",
      "관측점에서의 표면 높이는 선택한 군집에 속할 확률입니다."],
    1: ["Click to move the probe. The red log-probability correction starts at the blue tip, and green joins the probe to their sum.",
      "평면을 클릭하면 관측점이 옮겨집니다. 파란 화살표 끝에서 빨간 로그 확률 보정항을 더하면 초록 점선과 같은 합을 얻습니다."]
  },
  {
    0: ["Guidance acts throughout the run. The dots and density show the state at $r=0.985$.",
      "전체 구간에 유도를 적용합니다. 점과 밀도는 $r=0.985$에서의 상태입니다."],
    1: ["This run starts from the same 128 positions. The slider changes only the switch time.",
      "같은 출발점 128개를 사용합니다. 슬라이더는 유도를 켜는 시각만 바꿉니다."]
  },
  {
    0: ["Click to move the probe. The dark dashed arrow shows the sum of the active condition vectors.",
      "평면을 클릭하면 관측점이 옮겨집니다. 진한 점선 화살표는 선택한 조건 벡터의 합입니다."],
    1: ["Hollow points show base endpoints. Filled circles group nearby guided endpoints.",
      "빈 점은 기본 경로의 도착점이고, 채운 원은 가까운 유도 도착점을 묶어 표시합니다."]
  },
  {
    0: ["The red curve follows the refined flow. The straight segment takes one Euler step from the selected point.",
      "빨간 곡선은 정밀 경로입니다. 직선은 선택한 위치에서 시작하는 Euler 한 스텝입니다."],
    1: ["The gold endpoint and red reference share time $r+h$. Their dashed gap is the measured error.",
      "금색 끝점과 빨간 기준점의 도착 시각은 $r+h$로 같습니다. 두 점을 잇는 점선의 길이가 한 스텝 오차입니다."]
  },
  {
    0: ["The method buttons change the construction drawn here for the same starting point and time interval.",
      "적분기 버튼을 바꾸면 같은 출발점과 시간 구간에서 다음 점을 구하는 과정이 달라집니다."],
    1: ["The center marks the refined Heun endpoint. Each colored point uses the same interval.",
      "중앙은 정밀 Heun의 끝점입니다. 세 색 점은 같은 시간 구간을 적분한 결과입니다."]
  },
  {
    0: ["Filled dots mark the selected evaluation count. The log scale makes error ratios visible.",
      "채운 점은 선택한 평가 횟수의 끝점 오차입니다. 로그 눈금에서 오차의 비율을 비교할 수 있습니다."],
    1: ["The rightmost values match the selected dots in the budget plot.",
      "이 그래프의 마지막 값은 계산 예산 그래프에서 선택한 점의 값과 같습니다."]
  },
  {
    0: ["Green arrows show the extra direction introduced by the desk preference.",
      "초록 화살표는 안내 지점 선호가 추가하는 방향입니다."],
    1: ["The bold paths start at one lobby position. Their dashed gap links that visitor’s two positions at the current time.",
      "굵은 두 경로는 로비의 한 점에서 출발합니다. 점선은 같은 관람객의 현재 시각 위치 두 곳을 잇습니다."],
    2: ["Green compares desk off and on with refined Heun in both runs. Red compares solvers with the guidance held fixed.",
      "초록선은 같은 정밀 Heun으로 안내 지점 선호 유무를 비교합니다. 빨간선은 유도 조건을 고정하고 적분기 차이를 잽니다."],
    3: ["Each value is the RMS distance from the mean position of its own group.",
      "각 곡선은 같은 경로 집단에서 평균 위치로부터 잰 RMS 거리입니다."]
  }
];

export const chapters = [
  {
    name: [
      "One start, two paths",
      "같은 출발점에서 갈라지는 경로"
    ],
    purpose: [
      "Both paths use the same initial position $x(0)$ at generation time $r=0$. Blue follows the probability flow ODE with the unconditional mixture score. Red follows the ODE with a weighted class gradient added to that score. The colored dots lie on one horizontal time slice, so they compare positions at the same generation time.",
      "두 경로는 생성 시각 $r=0$에서 같은 초기 위치 $x(0)$를 사용합니다. 파란 경로는 무조건부 혼합분포의 score를 넣은 확률 흐름 ODE를 따르고, 빨간 경로는 그 score에 군집 조건의 가중 기울기를 더한 ODE를 따릅니다. 두 색 점은 같은 높이의 시간 단면 위에 있어 같은 생성 시각의 위치를 비교할 수 있습니다."
    ],
    plot: [
      "Probability flow paths in 3D space–time",
      "3차원 시공간에서 본 확률 흐름 ODE"
    ],
    guide: [
      "With one starting point fixed, switch the target from right to left and compare the colored dots at the same generation time. At zero strength the two dots overlap at every time, and the distance readout drops to zero. The coordinate sliders in Additional settings give keyboard control of the same start.",
      "출발점을 고정하고 목표 군집을 오른쪽에서 왼쪽으로 바꾸면 같은 시각의 빨간 점이 어느 쪽으로 이동하는지 볼 수 있습니다. 강도를 0으로 두면 전체 구간에서 두 점이 겹치고 아래의 거리도 0이 됩니다. 추가 설정의 좌표 슬라이더로도 같은 출발점을 옮길 수 있습니다."
    ],
    evidence: [
      "At the default initial position and $r=0.820$, the distance to the base path is 1.778 for the right target and 0.916 for the left target. The initial position and strength are fixed. The changed class term enters the ODE through the score and gives a different velocity field. This example shows that two such fields can give different trajectories from the same initial position. The contours show the unconditional density on the slice.",
      "기본 초기 위치에서 $r=0.820$의 단면을 보면 기본 경로와의 거리는 오른쪽 군집을 목표로 할 때 1.778, 왼쪽 군집을 목표로 할 때 0.916입니다. 초기 위치와 강도를 고정했으므로 달라진 항은 목표 군집에 따른 score 보정입니다. 이 항이 ODE의 속도장에 들어가므로 초기 위치가 같아도 서로 다른 속도장을 적분하면 다른 경로를 얻을 수 있습니다. 회색 등고선은 이 시각의 무조건부 밀도입니다."
    ],
    formula: tex`\begin{gathered}\frac{\mathrm{d}x}{\mathrm{d}r}=v(x,r)\\ v(x,r)=3[x+s_g(x,r)]\end{gathered}`,
    note: [
      "The blue run uses $s_g=s$. The red run uses $s_g=s+\\omega\\nabla_x\\log p_r(c\\mid x)$ with the same drift. The factor 3 follows from reversing time in this variance-preserving schedule. Here $x(0)$ is the initial position in the generation clock $r$, corresponding to $t=1$ in forward time. The lecture’s forward-time $x_0$ is the data at $t=0$.",
      "파란 경로는 $s_g=s$, 빨간 경로는 같은 drift에 $s_g=s+\\omega\\nabla_x\\log p_r(c\\mid x)$를 사용합니다. 계수 3은 이 분산 보존 스케줄에서 시간을 뒤집어 얻습니다. 이 그림의 $x(0)$은 생성 시각 $r=0$의 초기 위치이고, 정방향 시각 $t=1$에 대응합니다. 강의의 정방향 표기 $x_0$는 $t=0$의 데이터입니다."
    ]
  },
  {
    name: [
      "From class probability to a direction",
      "조건 확률이 이동 방향이 되는 과정"
    ],
    purpose: [
      "The left surface gives the probability that an observation belongs to the chosen cluster. Clicking on the right moves the observation point in both figures, so you can compare the surface height with the direction and length of the added score vector at that position. With the point fixed, switching the target reverses the direction of the class contribution in this two-component model.",
      "왼쪽 표면의 높이는 관측점이 선택한 군집에 속할 사후확률입니다. 오른쪽 평면을 클릭하면 두 그림의 관측점이 함께 이동하므로, 같은 위치의 확률 높이와 score에 더하는 벡터의 방향·크기를 비교할 수 있습니다. 관측점을 고정한 채 목표를 바꾸면 두 군집 중 어느 쪽을 선호하느냐에 따라 조건 벡터의 방향이 반대로 바뀝니다."
    ],
    plot: [
      "Class posterior and score vector addition",
      "목표 군집의 사후확률과 score 벡터 합성"
    ],
    guide: [
      "At the default probe, raise Guidance strength from 1.60 to 2.40 and compare the two readouts below the plots. The target probability stays at 51%, while the weighted vector length grows from 1.36 to 2.04. Use the numeric length when the drawing rescales the arrows. Moving the probe onto the high plateau shows another case in which a large probability can give a small correction.",
      "기본 관측점에서 강도를 1.60에서 2.40으로 올리면 아래의 목표 확률은 51%로 같고, 가중 벡터 길이는 1.36에서 2.04로 커집니다. 그림의 화살표 배율이 바뀔 때는 길이 수치를 비교하면 됩니다. 관측점을 표면이 높고 평평한 곳으로 옮기면 목표 확률이 높아도 보정 벡터는 짧을 수 있음을 볼 수 있습니다."
    ],
    evidence: [
      "The surface height gives the class probability at the probe. The spatial log gradient gives the direction of fastest relative increase in that probability. At the fixed probe, the red correction grows while the probability stays fixed because the strength only scales that gradient. Guidance strength therefore controls how much the existing class information contributes to the score used for generation. A high but flat part of the probability surface can give a small correction.",
      "표면 높이는 관측점의 목표 군집 확률이고, 로그 확률의 기울기는 그 확률이 상대적으로 가장 빠르게 증가하는 방향입니다. 같은 점에서 강도만 올리면 확률값은 그대로이고 그 기울기에 곱하는 값이 커져 빨간 보정 벡터가 길어집니다. 따라서 강도는 이미 주어진 군집 정보를 생성에 쓰는 score에 얼마나 반영할지를 정합니다. 확률 표면이 높아도 주변이 평평하면 보정은 작을 수 있습니다."
    ],
    formula: tex`\begin{gathered}G=\nabla_x\log p_r(c\mid x)\\ s_g=s+\omega G\end{gathered}`,
    note: [
      "The red $\\omega G$ starts at the tip of the blue base score, and the green dashed arrow gives the guided score $s_g$. The demo computes the class posterior directly from the mixture. With this exact posterior, Bayes’ rule gives the exact conditional score at $\\omega=1$. Weights above one extrapolate in the direction $G$.",
      "파란 기본 score의 끝에 빨간 $\\omega G$가 이어지고, 초록 점선은 합성한 guided score $s_g$입니다. 이 모형은 군집 사후확률을 혼합분포에서 직접 계산합니다. 이 정확한 사후확률을 쓰면 Bayes 정리에 따라 $\\omega=1$에서 $s_g$가 조건부 score와 일치합니다. 강도가 1보다 크면 같은 방향 $G$로 더 연장됩니다."
    ]
  },
  {
    name: [
      "Strength and timing change the sample cloud",
      "유도 강도와 시작 시점에 따른 분포 변화"
    ],
    purpose: [
      "Both panels follow the same 128 starting samples to the displayed endpoint. On the left the target preference acts from the start. On the right it begins at the selected time, after the samples have already moved in the base field. With the strength fixed, delaying that switch shows how the time spent under guidance changes the endpoint density and the share of samples on the target side.",
      "두 그림은 같은 초기 표본 128개를 도착 시각까지 이동시킨 결과입니다. 왼쪽은 출발부터 목표 군집을 선호하고, 오른쪽은 기본 속도장을 따라가다가 지정한 시각부터 유도를 받습니다. 강도를 고정하고 오른쪽의 시작만 늦추면, 유도를 받는 구간의 길이에 따라 도착점의 밀도와 목표 영역에 모인 비율이 어떻게 변하는지 볼 수 있습니다."
    ],
    plot: [
      "Endpoint densities under early and delayed guidance",
      "처음부터 유도한 경우와 늦게 유도한 경우의 도착 밀도"
    ],
    guide: [
      "At onset zero, the two schedules and endpoint distributions match. With positive strength, moving the right onset later shortens its guided interval. The map shows where density remains on both sides of the dashed target boundary. Switching to the 3D surface displays that same density as height. Both views use a fixed density scale from 0 to 2.",
      "시작 시각이 0이면 두 실험의 속도장과 도착점 분포가 일치합니다. 유도 강도가 양수일 때 오른쪽의 시작을 늦추면 유도 구간이 짧아집니다. 밀도 지도에서는 점선으로 표시한 목표 영역 경계 양쪽에 도착점이 얼마나 모이는지 볼 수 있고, 3D 표면에서는 같은 밀도를 높이로 읽을 수 있습니다. 두 보기 모두 밀도 눈금을 0~2로 고정합니다."
    ],
    evidence: [
      "Both runs use the same 128 initial positions and 64 Heun steps on a common time grid. The count includes all endpoints with $p_r(c\\mid x)>0.5$ at $r=0.985$, even those outside the plot. With strength 0.60, the early and delayed schedules give counts of 118 and 80. This difference in the empirical endpoint clouds comes from integrating different fields before the switch, although the runs use the same field near the end.",
      "두 실험은 같은 초기 위치 128개와 같은 시간 격자의 Heun 64스텝을 씁니다. $r=0.985$에서 $p_r(c\\mid x)>0.5$인 도착점을 그림 범위 밖까지 포함해 셉니다. 강도 0.60을 처음부터 적용하면 118개, 늦게 적용하면 80개입니다. 도착 직전의 속도장은 같지만 적용을 시작하기 전 구간에서 적분한 속도장이 다르므로, 수치 적분으로 얻은 도착 표본 분포에도 차이가 생길 수 있습니다."
    ],
    formula: tex`\begin{gathered}s_g=s+w(r)\,\nabla_x\log p_r(c\mid x)\\
    w(r)=\begin{cases}0&r<r_{\mathrm{on}}\\ \omega&r\ge r_{\mathrm{on}}\end{cases}\end{gathered}`,
    note: [
      "The switch time $r_{\\mathrm{on}}$ is zero on the left and selectable on the right. The map and surface use the same smoothed density estimate from integrated endpoints at $r=0.985$. The derivation below also explains the fixed-time density obtained by reweighting $p_r$ with the class probability.",
      "유도 시작 시각 $r_{\\mathrm{on}}$은 왼쪽에서 0이고 오른쪽에서 조절할 수 있습니다. 지도와 표면은 모두 $r=0.985$까지 적분한 도착점을 평활화한 밀도를 보여줍니다. 아래 수식 해설에서는 한 시각의 기본 밀도를 조건 확률로 재가중한 밀도도 설명합니다."
    ]
  },
  {
    name: [
      "More conditions, competing directions",
      "조건 개수와 강도가 만드는 방향 변화"
    ],
    purpose: [
      "A cluster preference contributes one vector at each position. Adding a waypoint gives the flow another direction, and adding the opposite cluster can cancel part of the first preference. The left panel shows the sum at one probe. On the right, matching starting samples make it possible to compare how the combined field changes the destination cloud.",
      "군집 하나를 선호하면 위치마다 그 조건의 벡터가 더해집니다. 경유 영역을 추가하면 안내 지점 쪽 성분이 생기고, 반대쪽 군집을 추가하면 처음의 선호가 일부 상쇄될 수 있습니다. 왼쪽에서는 관측점 하나에서 세 방향이 어떻게 합쳐지는지, 오른쪽에서는 같은 초기 표본이 합성 속도장을 따라 어디에 도착하는지 볼 수 있습니다."
    ],
    plot: [
      "Weighted condition vectors and guided endpoints",
      "가중 조건 벡터와 유도 후 도착점"
    ],
    guide: [
      "At the default probe, switch from Right + waypoint to Right + waypoint + left. The net length falls from 63% to 21% of the summed lengths because the added vector opposes part of the existing guidance. The plot can rescale the arrows, so use the ruler and the readouts to compare their lengths.",
      "기본 관측점에서 오른쪽 + 경유에서 오른쪽 + 경유 + 왼쪽으로 바꾸면 새 벡터가 기존 방향의 일부를 상쇄합니다. 개별 벡터 길이를 모두 더한 값에 비해 합성 벡터의 길이가 63%에서 21%로 줄어듭니다. 설정에 따라 화살표 배율이 달라질 수 있으므로 실제 길이는 눈금과 아래 수치로 비교하면 됩니다."
    ],
    evidence: [
      "The length ratio quantifies local cancellation. Adding the left preference brings that ratio to 21% at the default probe. Both guided presets put all 96 endpoints on the right, while their RMS shifts from the base paths are 2.39 and 2.15. The target-region count measures how many samples finish on the target side of the boundary. The endpoint plot and paired RMS shift reveal effects of the combined conditions on where those samples settle within the region.",
      "결합 선호의 로그 기울기는 각 선호 함수의 로그 기울기를 가중합한 값입니다. 왼쪽 조건을 더했을 때 합성 벡터의 비율이 21%로 작아지는 것은 관측점에서 방향이 서로 상쇄된 결과입니다. 두 설정 모두 96개가 오른쪽에 도착하며, 기본 경로 대비 RMS 이동량은 2.39와 2.15입니다. 위치 하나의 벡터 합과 전체 속도장을 적분한 도착점의 차이를 각각 보여줍니다."
    ],
    formula: tex`\Delta s=\sum_i\omega_i\nabla_x\log h_i(x,r)`,
    note: [
      "The arrows show changes to the score from positive preference functions $h_i$. The waypoint arrow points toward its center and scales as $1/\\rho^2$ at a fixed probe and weight. The dotted circle marks the radius parameter of a smooth potential. The simulator adds $\\Delta s$ to the base score before integrating.",
      "화살표는 양의 선호 함수 $h_i$가 score에 더하는 변화입니다. 경유 벡터는 중심을 향하고, 같은 위치와 강도에서 크기는 $1/\\rho^2$에 비례합니다. 원의 점선은 부드러운 선호 함수의 반경을 표시합니다. 적분에 쓰는 속도장은 기본 score에 $\\Delta s$를 더해 계산합니다."
    ]
  },
  {
    name: [
      "Where the guided path bends",
      "유도 경로가 휘는 구간"
    ],
    purpose: [
      "The red trajectory changes direction and speed as it follows the guided field. At the selected time, a tangent step uses only the current velocity, while the refined path continues to update it over the same interval. Moving the observation time changes which part of the path is enlarged, so you can compare where the tangent prediction stays close and where its endpoint moves away.",
      "빨간 궤적은 유도 속도장을 따라가며 방향과 속력이 변합니다. 선택한 시각에서 접선으로 한 스텝을 계산할 때는 그 순간의 속도를 구간 끝까지 사용합니다. 정밀 경로는 같은 구간 안에서도 위치와 시간이 달라질 때마다 속도를 갱신합니다. 관측 시각을 옮기면 경로의 어느 구간에서 두 끝점이 가까운지, 어느 구간에서 차이가 커지는지 볼 수 있습니다."
    ],
    plot: [
      "Path geometry and a tangent step",
      "경로의 기하와 접선 한 스텝"
    ],
    guide: [
      "Compare the two endpoints in the right panel at $r+h$. Their distance is the measured one-step error. Below, moving the time cursor shows how that distance and the acceleration estimate rise or fall along the path. The button carries the same point, time, field and step to experiment 06.",
      "오른쪽 확대 그림의 두 끝점은 모두 $r+h$에 도착합니다. 그 사이의 거리가 한 스텝 오차입니다. 시각을 바꾸면 아래 그래프에서 실제 거리와 가속도로 추정한 값이 경로를 따라 어떻게 커지고 작아지는지 볼 수 있습니다. 아래 버튼은 같은 점·시각·속도장·스텝 간격을 6번으로 옮깁니다."
    ],
    evidence: [
      "With step length 0.14, moving the step start from $r=0.690$ to $r=0.800$ nearly doubles the measured gap on the default guided path. The dashed curve estimates the gap using the magnitude of the leading term Euler omits, $\\tfrac12 h^2\\|\\ddot{x}\\|$. The solid curve compares each Euler step with refined Heun and reveals where the initial velocity is a weaker approximation over the interval.",
      "기본 설정의 조건 보정 경로에서 스텝 길이를 0.14로 두고 시작 시각을 $r=0.690$에서 $r=0.800$으로 옮기면 한 스텝 오차가 거의 두 배가 됩니다. Taylor 점선은 Euler가 생략하는 첫 항의 크기 $\\tfrac12 h^2\\|\\ddot{x}\\|$로 이 거리를 근사합니다. 실선은 정밀 Heun 결과와 비교해 잰 거리로, 시작 속도만 사용하는 근사가 어느 구간에서 오차가 큰지 보여줍니다."
    ],
    formula: tex`\ddot{x}=\partial_r v+(\partial_x v)v`,
    note: [
      "The green arrow shows the perpendicular acceleration. The curve uses a refined trajectory, and the tangent step has displacement $hv$. For small $h$, the gap is approximately $\\tfrac12 h^2\\|\\ddot{x}\\|$. The graph compares this approximation with the reference at the chosen finite step size.",
      "초록 화살표는 속도에 수직인 가속도입니다. 정밀 궤적과 비교하는 접선의 이동량은 $hv$입니다. $h$가 작으면 두 끝점 사이 거리는 대략 $\\tfrac12 h^2\\|\\ddot{x}\\|$입니다. 아래 그래프에는 현재 실험의 유한한 스텝에서 이 근사와 정밀 기준에 대한 오차가 함께 표시됩니다."
    ]
  },
  {
    name: [
      "How three solvers take one step",
      "세 적분기의 한 스텝 계산 방식"
    ],
    purpose: [
      "The three solvers receive the same starting point, guided field and time interval. Selecting Euler, Heun or DPM-Solver-1 reveals the calculation that produces its next point. The plot on the right enlarges all three endpoints around the refined solution, so the distance to the center shows how much error each update leaves over that interval.",
      "세 적분기에 같은 출발점, 같은 유도 속도장, 같은 시간 간격을 줍니다. Euler, Heun, DPM-Solver-1 버튼을 선택하면 각 방법이 다음 위치를 어떻게 계산하는지 왼쪽에서 볼 수 있습니다. 오른쪽은 정밀 적분으로 얻은 도착점을 중심에 놓고 세 방법의 결과를 확대해 보여줍니다. 중심에서 각 색 점까지의 거리를 보면 같은 구간을 적분할 때의 오차를 비교할 수 있습니다."
    ],
    plot: [
      "One-step construction and endpoint offsets",
      "한 스텝 계산 과정과 끝점 오차"
    ],
    guide: [
      "Euler uses the velocity at the start. Heun predicts a trial point at the end and averages the velocities at the start and trial point. DPM-Solver-1 integrates the linear term analytically and approximates the noise prediction in the integral by its value at the start, obtained from the score. When changing the step length, compare the numeric errors because the right panel adjusts its magnification.",
      "Euler는 시작 위치의 속도를 씁니다. Heun은 Euler로 도착 시각의 시험점을 예측한 뒤 시작점과 시험점에서 평가한 두 속도를 평균합니다. DPM-Solver-1은 선형항을 해석적으로 적분하고, 적분식 안의 잡음 예측을 시작점의 score에서 환산한 값으로 고정합니다. 스텝 간격을 바꾸면 오른쪽 그림의 확대율도 달라지므로 설정 사이의 오차는 숫자로 비교할 수 있습니다."
    ],
    evidence: [
      "Carry over the step at $r=0.800$ from experiment 05. DPM-Solver-1 and Euler each evaluate the field once, and DPM-Solver-1 lands closer to the reference on this interval. Heun also lands closer than Euler and uses two evaluations. The two one-evaluation results show how an update that uses the ODE’s linear structure can improve accuracy at the same evaluation cost for a step. Experiment 07 compares the cost across full runs.",
      "5번에서 $r=0.800$의 스텝을 넘겨오면 속도장을 한 번씩 평가한 Euler와 DPM-Solver-1 중 DPM-Solver-1이 기준 끝점에 더 가깝습니다. 두 번 평가한 Heun도 이 구간에서는 Euler보다 가깝습니다. 한 번씩 평가한 두 결과를 통해 식의 선형 구조를 활용하는 업데이트가 같은 평가 횟수에서도 한 스텝 오차를 줄일 수 있음을 알 수 있습니다. 7번에서는 전체 경로에 드는 평가 횟수를 맞춥니다."
    ],
    formula: tex`\begin{aligned}k_1&=v(x,r)\\ k_2&=v(x+hk_1,r+h)\\
    x_{\mathrm{Euler}}&=x+hk_1\\ x_{\mathrm{Heun}}&=x+\tfrac h2(k_1+k_2)\end{aligned}`,
    note: [
      "Euler uses the first slope. Heun uses their average. DPM-Solver-1 also evaluates the score once and freezes the corresponding noise estimate for the step. Its exponential update is the deterministic DDIM update on the same schedule and grid. All three updates and their lecture sources are shown in the derivation below.",
      "Euler는 첫 기울기를, Heun은 두 기울기의 평균을 사용합니다. DPM-Solver-1은 score를 한 번 평가해 얻은 잡음 추정값을 스텝 안에서 고정합니다. 이 지수 적분 공식은 같은 스케줄과 격자에서 결정론적 DDIM과 일치합니다. 아래 수식 해설에서 세 업데이트를 모두 볼 수 있습니다."
    ]
  },
  {
    name: [
      "Guidance strength and evaluation budget",
      "유도 강도와 계산 예산에 따른 오차"
    ],
    purpose: [
      "Here each solver follows the guided flow from the noisy start to the displayed endpoint. The left graph compares endpoint RMSE across evaluation budgets. The right graph opens up one of those runs in time, so you can see where it first departs from the reference and whether that difference persists at the endpoint. Varying guidance shows how the solver comparison changes with the field.",
      "여기서는 각 적분기가 잡음이 큰 시작 시각부터 도착 시각까지 유도 속도장을 따라갑니다. 왼쪽은 평가 횟수별 끝점 RMSE를, 오른쪽은 선택한 횟수로 계산한 경로의 시간별 위치 오차를 보여줍니다. 두 그래프를 함께 보면 정밀 경로와의 차이가 언제 나타나고 마지막까지 얼마나 남는지 볼 수 있습니다. 유도 강도를 바꾸면 비교하는 속도장이 달라질 때 오차가 어떻게 변하는지도 살펴볼 수 있습니다."
    ],
    plot: [
      "Endpoint RMSE versus field evaluations",
      "속도장 평가 횟수에 따른 끝점 RMSE"
    ],
    guide: [
      "With 48 evaluations, Euler and DPM-Solver-1 take 48 steps, and Heun takes 24. The selected dots on the left equal the values at the right edge of the time plot. At positive guidance strength, dashed lines on the left show each solver’s error in the unguided field for comparison.",
      "평가 횟수를 48로 두면 Euler와 DPM-Solver-1은 48스텝, Heun은 24스텝을 사용합니다. 왼쪽에서 선택한 세 점의 값은 오른쪽 시간 그래프의 마지막 값과 같습니다. 유도 강도가 양수이면 왼쪽에 기본 속도장에서의 오차가 점선으로 함께 표시됩니다."
    ],
    evidence: [
      "With strength 1.60 and 16 matched starts, DPM-Solver-1 has the smallest endpoint RMSE at 24 evaluations, and Heun has the smallest at 48. The methods trade off precision per step against how many steps fit the budget. Choosing a solver for endpoint accuracy therefore requires comparing full runs at the budget available. When intermediate positions matter, the time plot shows where that budget leaves large deviations. All errors use a refined Heun reference for the same field.",
      "강도 1.60에서 같은 출발점 16개를 비교하면 평가 24회에서는 DPM-Solver-1, 48회에서는 Heun의 끝점 RMSE가 가장 작습니다. 방법마다 스텝당 평가 횟수가 다르고 그에 따라 같은 예산으로 밟을 수 있는 스텝 수도 달라집니다. 따라서 끝점 정확도를 기준으로 적분기를 고르려면 실제 사용할 평가 횟수에서 전체 경로를 비교해야 합니다. 중간 위치도 중요하다면 오른쪽 그래프로 어느 시각에 오차가 큰지 확인할 수 있습니다. 오차는 같은 속도장의 정밀 Heun 결과를 기준으로 계산합니다."
    ],
    formula: tex`\begin{gathered}e_j=x_{\mathrm{solver}}^{(j)}-x_{\mathrm{ref}}^{(j)}\\
    \mathrm{RMSE}=\sqrt{\frac{1}{M}\sum_{j=1}^M\lVert e_j\rVert^2}\end{gathered}`,
    note: [
      "NFE is the number of evaluations of the analytic field per trajectory. The final time is 0.985. The left graph has logarithmic axes, so equal vertical distances represent equal error ratios. Intermediate positions in the right graph use linear interpolation between stored solver points.",
      "NFE는 경로 하나를 계산하는 데 사용한 해석적 속도장의 평가 횟수입니다. 도착 시각은 0.985입니다. 왼쪽은 양축이 로그 눈금이라 같은 세로 간격이 같은 오차 비율을 뜻합니다. 오른쪽의 중간 시각 위치는 저장한 스텝 사이를 선형 보간해서 구합니다."
    ]
  },
  {
    name: [
      "Guided routes through an exhibition hall",
      "전시장 평면도에서 비교하는 안내 경로"
    ],
    purpose: [
      "The two Gaussian centers sit in the galleries. From the same 48 lobby starts, blue paths follow the chosen gallery preference and green paths also include the information desk. During playback, the route map and the two error curves use the same generation time. The highlighted visitor shows one pair of positions that contributes to the green curve.",
      "두 가우시안 성분의 중심을 전시실 A와 B에 둡니다. 같은 로비 출발점 48개에서 파란 경로는 선택한 전시실을 선호하고, 초록 경로에는 안내 지점 선호가 더해집니다. 재생하면 평면도의 위치와 오른쪽 그래프의 표시점이 같은 시각으로 움직입니다. 굵게 표시한 한 관람객의 위치 차이는 초록 곡선을 계산하는 거리 중 하나입니다."
    ],
    plot: [
      "Visitor routes and guidance vectors",
      "관람객 궤적과 유도 벡터"
    ],
    guide: [
      "Keep the preferred gallery fixed and turn on the desk preference during playback. The two dots for the highlighted visitor move apart as the desk changes the field during the middle of the run. The room counts report how many markers occupy each rectangle at the current time. Field directions and position spread are available below the routes.",
      "선호 전시실을 고정한 채 안내 지점 선호를 켜고 재생하면, 생성 중간에 속도장이 달라지면서 굵은 두 경로의 현재 위치가 떨어지는 모습을 볼 수 있습니다. 전시실 숫자는 현재 시각에 사각형 구역 안에 있는 표본 수입니다. 속도장 방향과 위치 산포는 경로 그림 아래를 펼치면 볼 수 있습니다."
    ],
    evidence: [
      "The green curve uses refined Heun for both fields and measures the RMS of the 48 paired position differences with and without the desk. The red curve fixes the current field and compares the selected solver with refined Heun. With Gallery B at $r=0.800$, switching off the desk makes the two fields in the green comparison identical and leaves the red gap at 0.0331. The two curves separate changes in the ODE’s velocity field from numerical errors in solving that ODE.",
      "초록 곡선은 두 속도장을 모두 정밀 Heun으로 적분하고, 데스크 조건을 넣고 뺀 위치 차이 48개의 RMS를 구합니다. 빨간 곡선은 현재 속도장을 고정하고 선택한 적분기와 정밀 Heun을 비교합니다. 전시실 B와 $r=0.800$에서 데스크 선호를 끄면 초록 곡선의 비교에 쓰이는 두 속도장이 같아지고 빨간 값은 0.0331이 남습니다. 두 곡선을 통해 ODE의 속도장을 바꾼 효과와 그 ODE를 수치적으로 풀 때 생기는 오차를 구분할 수 있습니다."
    ],
    formula: tex`\begin{gathered}v=3[x+s+\Delta s]\\ \Delta s=\omega\nabla_x\log p_r(c\mid x)\\ {}+\lambda(r)\nabla_x\log h(x)\end{gathered}`,
    note: [
      "The gallery term comes from the class posterior. The desk term uses a Gaussian potential centered at the desk, with strength $\\lambda(r)$ increasing and then decreasing in the middle of the run. The floor plan gives spatial landmarks, and the rectangles define the reported counts.",
      "전시실 선호는 군집 사후확률에서 나옵니다. 안내 지점은 그 위치를 중심으로 하는 가우시안 선호 함수이고, 생성의 중간 구간에서 강도 $\\lambda(r)$가 커졌다가 작아집니다. 평면도는 위치를 읽는 배경이며 사각형은 인원 집계 범위를 정합니다."
    ]
  }
];
