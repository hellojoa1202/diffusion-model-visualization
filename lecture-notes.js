const tex = String.raw;

export const lectureNotes = [
  {
    source: ["Lecture 3 · Probability Flow ODE, slides 65–67 and 72","3강 · 확률 흐름 ODE, 슬라이드 65–67과 72"],
    blocks: [
      {
        title: ["The noisy mixture and the generation clock","잡음이 섞인 혼합분포와 생성 시계"],
        equations: [tex`\begin{aligned} X_r&=\alpha_r X_{\mathrm{data}}+\sigma_r\varepsilon\\ \alpha_r&=e^{-3(1-r)},\qquad \sigma_r^2=1-\alpha_r^2 \end{aligned}`],
        text: [
          "The lecture’s forward time adds noise, and $r=1-t$ reverses that clock. As $r$ increases the signal coefficient grows and the noise variance falls. The noisy marginal is a mixture whose component centers shrink by $\\alpha_r$ and whose component variance is the sum of the scaled data variance and the noise variance. The multi-particle runs start from this mixture at $r=0$ and end at $r=0.985$.",
          "강의의 정방향 시간은 잡음을 더하는 방향입니다. $r=1-t$로 시계를 뒤집으면 $r$이 증가할 때 신호 계수는 커지고 잡음 분산은 줄어듭니다. 잡음이 섞인 혼합분포에서는 각 성분의 중심에 $\\alpha_r$가 곱해지고, 성분 분산에는 축소된 데이터 분산과 새 잡음 분산이 함께 들어갑니다. 여러 입자를 비교하는 실험은 $r=0$의 이 혼합분포에서 시작해 $r=0.985$까지 계산합니다."
        ]
      },
      {
        title: ["The score in the probability flow ODE","확률 흐름 ODE에 나타나는 score"],
        equations: [tex`v_t(x)=f_t(x)-\tfrac12 g_t^2\nabla_x\log p_t(x)`],
        text: [
          "Using $\\nabla p=p\\,\\nabla\\log p$ rewrites the Fokker–Planck diffusion term as a flux. Adding it to the drift flux gives a continuity equation with velocity $v_t$. With a matched starting law, the deterministic ODE follows the same time marginals as the diffusion. Here $f_t=-3x$ and $g_t^2=6$, so reversing time gives $v(x,r)=3[x+s(x,r)]$. Adding the class gradient changes that velocity by $3\\omega G$.",
          "$\\nabla p=p\\,\\nabla\\log p$를 이용해 Fokker–Planck 방정식의 확산항을 흐름으로 쓸 수 있습니다. 이를 drift 흐름과 합치면 속도 $v_t$를 갖는 연속 방정식이 됩니다. 시작 분포를 맞춘 결정론적 ODE는 확산 과정과 같은 시각별 주변분포를 따릅니다. 이 모형에서는 $f_t=-3x$, $g_t^2=6$이므로 시계를 뒤집으면 $v(x,r)=3[x+s(x,r)]$가 됩니다. 군집 선호를 더하면 여기에 $3\\omega G$가 추가됩니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture 6 · Score decomposition, classifier guidance and CFG, slides 3–9","6강 · Score 분해, Classifier Guidance와 CFG, 슬라이드 3–9"],
    blocks: [
      {
        title: ["Bayes’ rule gives the class gradient","Bayes 정리로 구한 조건 기울기"],
        equations: [tex`\nabla_x\log p_r(x\mid c)=s(x,r)+\nabla_x\log p_r(c\mid x)`],
        text: [
          "The class prior $p(c)$ is constant in $x$, so its log disappears under the spatial derivative. For this mixture the left side is the score of the selected Gaussian. Subtracting the mixture score gives the log posterior gradient exactly. The plotted surface uses the posterior itself, and the arrow uses $\\nabla_x\\log p_r(c\\mid x)=\\nabla_x p_r(c\\mid x)/p_r(c\\mid x)$.",
          "군집 사전확률 $p(c)$는 위치에 따라 변하지 않아서 로그를 취한 뒤 공간으로 미분하면 사라집니다. 이 혼합분포에서는 왼쪽 항이 선택한 가우시안 성분의 score입니다. 여기서 혼합분포의 score를 빼면 로그 사후확률의 기울기를 얻습니다. 표면에는 사후확률 자체를 그리고, 화살표에는 그 확률로 나눈 기울기 $\\nabla_x\\log p_r(c\\mid x)=\\nabla_x p_r(c\\mid x)/p_r(c\\mid x)$를 사용합니다."
        ]
      },
      {
        title: ["Classifier Guidance and Classifier-Free Guidance","Classifier Guidance와 Classifier-Free Guidance"],
        equations: [tex`s_g=(1-\omega)s_{\mathrm{uncond}}+\omega s_{\mathrm{cond}}`],
        text: [
          "Classifier Guidance obtains the correction from a classifier on noisy inputs. Classifier-Free Guidance uses the difference between conditional and unconditional scores. With exact quantities, Bayes’ rule makes these two corrections equal. The demo computes both scores from the mixture. Under this convention $\\omega=0$ gives the unconditional score, $\\omega=1$ gives the class score, and $\\omega>1$ extrapolates in that direction.",
          "Classifier Guidance는 잡음이 섞인 입력의 분류 확률에서 보정 방향을 구합니다. Classifier-Free Guidance는 조건부와 무조건부 score의 차이를 사용합니다. 두 양이 정확하면 Bayes 정리에 따라 보정 방향이 같습니다. 실험에서는 두 score를 혼합분포에서 해석적으로 계산합니다. 이 표기에서 $\\omega=0$은 기본 score, $\\omega=1$은 군집 조건부 score이며, $\\omega>1$은 그 방향으로 더 연장한 값입니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture 6 · Tempered tilt and distributions of guided samples, slides 7 and 14–17","6강 · 재가중 밀도와 유도 후 표본 분포, 슬라이드 7과 14–17"],
    blocks: [
      {
        title: ["Density at a fixed time","한 시점에서 정의한 재가중 밀도"],
        equations: [tex`\widetilde p_r(x)\ \propto\ p_r(x)\,p_r(c\mid x)^{w(r)}`],
        text: [
          "At a fixed $r$, the spatial log gradient of this density is the guided score, because the normalizer depends on time and the class but not on position. For the guided ODE to trace that family of tilted densities, the starting law must match its starting tilt and the family must satisfy the forward Fokker–Planck equation. A constant unit class weight gives the exact conditional family. The panels instead start both runs with samples from the same unconditional marginal, and an arbitrary weight or onset can give a different transported law.",
          "시각 $r$을 고정하면 이 밀도의 정규화 상수는 위치와 무관합니다. 따라서 로그 밀도를 위치로 미분하면 유도 score가 나옵니다. 유도 ODE의 표본 분포가 이 재가중 밀도를 시간에 따라 따르려면 출발 분포가 처음의 재가중 밀도와 같고, 밀도 가족이 정방향 Fokker–Planck 방정식을 만족해야 합니다. 전 구간에서 군집 강도가 1이면 정확한 조건부 밀도 가족을 얻습니다. 두 그림은 동일한 무조건부 초기 표본에서 출발하므로, 실제 수송 분포는 강도와 시작 시점에 따라 달라질 수 있습니다."
        ]
      },
      {
        title: ["Controlling the onset comparison","시작 시점을 비교하는 공통 기준"],
        text: [
          "Both runs use a uniform grid from $0$ to $0.985$ with 64 Heun steps. The grid point selected by the onset slider separates the two intervals of the delayed run. Before the switch, both slope evaluations in each step use the base field. After the switch, both use the guided field. The surfaces smooth the 128 endpoints with a Gaussian bandwidth of 0.30. Spread is the RMS distance to the mean among endpoints in the target region.",
          "두 경우 모두 0에서 0.985까지 같은 균일 격자에서 Heun 64스텝을 시행합니다. 선택한 격자점이 오른쪽 실험을 두 구간으로 나눕니다. 전환 전 스텝에서는 두 기울기를 기본 속도장으로, 전환 후 스텝에서는 두 기울기를 유도 속도장으로 계산합니다. 도착점 128개를 대역폭 0.30의 가우시안으로 평활화해 표면을 그립니다. 산포는 목표 영역에 도착한 표본이 자신의 평균 위치에서 떨어진 RMS 거리입니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture 6 · Guidance template and task losses, slides 5 and 18–19","6강 · 유도 함수와 손실 기반 유도, 슬라이드 5와 18–19"],
    blocks: [
      {
        title: ["Log gradients of positive preferences","양의 선호 함수의 로그 기울기"],
        equations: [tex`H(x,r)=\prod_i h_i(x,r)^{\omega_i},\qquad \nabla_x\log H=\sum_i\omega_i\nabla_x\log h_i`],
        text: [
          "The product defines a composite preference. Its log turns multiplication into a weighted sum, so the arrows can be added tip to tail. With two mutually exclusive class labels, their posteriors have opposite spatial gradients and can oppose each other in the sum. The waypoint gives another direction. The diagram evaluates the sum at $r=0.69$ and the endpoint panel integrates the resulting field to $r=0.985$.",
          "선호 함수의 곱으로 결합 선호를 정의합니다. 로그를 취하면 곱이 가중합으로 바뀌므로 화살표를 끝에 이어 붙여 더할 수 있습니다. 서로 배타적인 두 군집의 사후확률은 기울기 방향이 반대라 합에서 서로를 상쇄할 수 있습니다. 경유점은 별도의 공간 방향을 더합니다. 왼쪽의 합은 $r=0.69$의 한 점에서, 오른쪽의 도착점은 $r=0.985$까지 적분한 결과에서 읽습니다."
        ]
      },
      {
        title: ["A waypoint from a squared distance penalty","제곱거리 손실로 정의한 경유 조건"],
        equations: [tex`h(x)=\exp\!\left(-\frac{\lVert x-m\rVert^2}{2\rho^2}\right)`, tex`\omega\nabla_x\log h(x)=\frac{\omega(m-x)}{\rho^2}`],
        text: [
          "The waypoint prefers positions near $m$. At the same probe and weight, a smaller radius amplifies the vector because it divides the squared distance penalty by a smaller number. The circle shows the radius parameter of the potential. For two distinct preferences, this weighted product represents the chosen model of guidance. Interpreting it as a joint class posterior would need a separate probabilistic model.",
          "경유 조건은 $m$과 가까운 위치를 선호합니다. 같은 관측점과 강도에서 반경이 줄면 제곱거리 손실을 더 작은 수로 나누므로 경유 벡터가 커집니다. 점선 원은 함수의 반경을 나타냅니다. 두 선호 함수의 가중 곱은 이 실험에서 정한 결합 유도입니다. 이를 결합 조건의 사후확률로 해석하려면 결합 분포를 별도로 정의해야 합니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture A · Euler and local truncation error, slide 13. The acceleration identity follows by the chain rule.","보충 강의 A · Euler와 국소 절단 오차, 슬라이드 13. 가속도 식은 연쇄법칙으로 얻습니다."],
    blocks: [
      {
        title: ["Acceleration along a trajectory","이동 중인 입자의 가속도"],
        equations: [tex`a=\frac{\mathrm{d}v(x(r),r)}{\mathrm{d}r}=\partial_r v+(\partial_x v)v`, tex`a_\perp=a-\frac{a\cdot v}{\lVert v\rVert^2}v,\qquad \lVert v\rVert>0`],
        text: [
          "The Jacobian $\\partial_x v$ measures how the field varies around the current position. Multiplying it by $v$ gives the change in the field along the direction of travel. The first term measures the field’s time variation at that position. The demo estimates both derivatives with finite differences.",
          "Jacobian $\\partial_x v$는 현재 위치 주변에서 속도장이 얼마나 변하는지 나타냅니다. 여기에 $v$를 곱하면 입자가 이동하는 방향을 따라 속도장이 변하는 성분이 나옵니다. 첫 항은 같은 위치에서 시각만 바뀔 때의 속도 변화입니다. 실험에서는 두 미분을 유한 차분으로 계산합니다."
        ]
      },
      {
        title: ["Taylor expansion and the measured local error","Taylor 전개와 측정한 한 스텝 오차"],
        equations: [tex`\begin{aligned}x(r+h)-[x(r)+h\,v(x(r),r)]\\ =\tfrac12 h^2 a(r)+O(h^3).\end{aligned}`],
        text: [
          "Euler keeps the constant and linear terms of the local expansion. The next term predicts the displacement it misses. The solid error profile measures the distance to the reference path obtained with 256 Heun steps over the full run. The dashed profile uses only the leading Taylor term, so it can differ visibly when the acceleration changes across the step.",
          "Euler는 국소 전개의 상수항과 일차항을 사용합니다. 다음 항은 그 한 스텝에서 놓친 이동을 근사합니다. 오차 그래프의 실선은 전체 구간을 Heun 256스텝으로 계산한 기준 경로까지의 거리를 측정합니다. 점선은 Taylor 전개의 선도항만 쓰므로 한 스텝 안에서 가속도가 크게 달라지는 구간에서는 두 곡선이 서로 떨어질 수 있습니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture A · Euler and Heun, slides 13–15. Lecture 7 · DPM-Solver, slides 30–35.","보충 강의 A · Euler와 Heun, 슬라이드 13–15. 7강 · DPM-Solver, 슬라이드 30–35."],
    blocks: [
      {
        title: ["Euler","Euler"],
        method: 0,
        cost: ["1 field evaluation","속도장 1회 평가"],
        equations: [tex`k_1=v(x,r),\qquad x_{\mathrm{E}}=x+hk_1`],
        text: [
          "The arrow $hk_1$ follows the initial tangent for the full step. The left diagram puts the next state at its tip. For a smooth field the local error is $O(h^2)$, as the calculation retains only the velocity at the start.",
          "화살표 $hk_1$은 구간 전체에서 출발점의 접선을 따릅니다. 왼쪽 그림에서는 화살표의 끝이 바로 다음 상태입니다. 매끄러운 속도장에서는 시작 속도만 사용하므로 한 스텝 오차가 $O(h^2)$입니다."
        ]
      },
      {
        title: ["Heun","Heun"],
        method: 1,
        cost: ["2 field evaluations","속도장 2회 평가"],
        equations: [tex`x_{\mathrm{trial}}=x+hk_1`, tex`k_2=v(x_{\mathrm{trial}},r+h)`, tex`x_{\mathrm{H}}=x+\tfrac12 h(k_1+k_2)`],
        text: [
          "The dashed arrow shows the second displacement $hk_2$ from the trial point at time $r+h$. The full chain has displacement $h(k_1+k_2)$. Half of that displacement gives Heun’s update and captures the leading change in slope. For a smooth field its local error is $O(h^3)$.",
          "점선 화살표는 도착 시각 $r+h$의 시험점에서 계산한 두 번째 이동량 $hk_2$입니다. 두 화살표를 이어 붙인 이동량은 $h(k_1+k_2)$이고, 그 절반이 Heun의 업데이트입니다. 평균 기울기는 구간 안에서 속도가 변하는 일차 효과를 반영합니다. 매끄러운 장에서는 한 스텝 오차가 $O(h^3)$입니다."
        ]
      },
      {
        title: ["DPM-Solver-1","DPM-Solver-1"],
        method: 2,
        cost: ["1 field evaluation","속도장 1회 평가"],
        equations: [tex`A=\frac{\alpha_{r+h}}{\alpha_r},\qquad \widehat\varepsilon_r=-\sigma_r s_g(x,r)`, tex`x_{\mathrm{D}}=Ax+(\sigma_{r+h}-A\sigma_r)\,\widehat\varepsilon_r`],
        text: [
          "The gray construction integrates the VP linear term to $Ax$. Freezing the current noise estimate in the remaining integral gives the second displacement. In the lecture’s half-log SNR $\\lambda=\\log(\\alpha/\\sigma)$ this is the constant approximation to the integral’s noise prediction. It gives the deterministic DDIM update on the same schedule and grid. For smooth coefficients with $\\sigma_r>0$ over the interval, the full step has local error $O(h^2)$.",
          "회색 화살표는 VP 선형항을 적분한 $Ax$까지 이동합니다. 나머지 적분에서 시작점의 잡음 추정값을 고정하면 두 번째 이동량이 나옵니다. 강의의 반 로그 신호 대 잡음비 $\\lambda=\\log(\\alpha/\\sigma)$로 쓰면 적분 안의 잡음 예측을 상수로 근사한 경우입니다. 같은 스케줄과 격자에서 결정론적 DDIM과 같은 업데이트를 얻습니다. 계수가 매끄럽고 구간에서 $\\sigma_r>0$이면 전체 한 스텝 오차는 $O(h^2)$입니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture A · Step cost, slide 15. Lecture 7 · NFE and DPM-Solver, slides 11 and 35.","보충 강의 A · 스텝 비용, 슬라이드 15. 7강 · NFE와 DPM-Solver, 슬라이드 11과 35."],
    blocks: [
      {
        title: ["Matching evaluation cost","평가 비용을 맞추는 방법"],
        equations: [tex`\mathrm{NFE}=n_{\mathrm{eval/step}}\times n_{\mathrm{steps}}`],
        text: [
          "Each method uses a uniform generation-time grid with its own number of steps. For a budget of $N$ evaluations Euler and DPM-Solver-1 use $N$ steps, and Heun uses $N/2$. This isolates the update rules at equal counts of analytic field evaluations. The test concerns integration accuracy in spatial units. A trained model’s runtime would also depend on network calls and implementation.",
          "각 방법은 자신의 스텝 수에 맞춘 균일 생성 시간 격자를 사용합니다. 예산이 $N$회이면 Euler와 DPM-Solver-1은 $N$스텝, Heun은 $N/2$스텝을 사용합니다. 이렇게 하면 해석적 속도장의 평가 횟수가 같을 때 업데이트가 만드는 차이를 비교할 수 있습니다. 이 실험의 측정 대상은 공간 위치의 적분 오차입니다. 학습 모델의 실제 실행 시간은 신경망 호출과 구현에도 의존합니다."
        ]
      },
      {
        title: ["The reference for each field","속도장마다 사용하는 기준 해"],
        text: [
          "Each of the 16 starting points receives a 768-step Heun reference in the selected field, costing 1,536 evaluations. The plotted distance pairs the same starting point across each candidate and reference path. The left plot varies budget at the endpoint. The right plot varies time at a fixed budget.",
          "선택한 장에서 초기점 16개마다 Heun 768스텝을 사용해 기준 해를 계산합니다. 한 기준 경로에 필요한 평가는 1,536회입니다. 오차는 같은 출발점을 가진 후보 경로와 기준 경로를 짝지어 구합니다. 왼쪽은 도착 시각을 고정하고 예산을 달리한 값, 오른쪽은 예산을 고정하고 시각을 달리한 값입니다."
        ]
      }
    ]
  },
  {
    source: ["Lecture 6 · Guidance potentials, slides 5 and 18–19. Lecture 7 · NFE, slide 11.","6강 · 유도 함수, 슬라이드 5와 18–19. 7강 · NFE, 슬라이드 11."],
    blocks: [
      {
        title: ["Gallery and desk preferences","전시실과 안내 지점의 선호 함수"],
        equations: [tex`h(x)=\exp\!\left(-\frac{\lVert x-m\rVert^2}{2\rho^2}\right)`, tex`\lambda(r)=0.8\sin^2\!\left(\pi\frac{r-0.22}{0.60}\right),\quad 0.22<r<0.82`],
        text: [
          "The analytic mixture places a center in each gallery. The desk is a soft spatial preference with radius $0.90$. Its weight is zero outside the interval or whenever the desk is turned off. The lobby positions are mapped from a seeded sample so all runs share the same initial points. The room outlines are landmarks for reading those positions and counting arrivals.",
          "해석적 혼합분포의 두 중심을 전시실 안에 배치합니다. 안내 지점 선호에는 반경 $0.90$인 부드러운 공간 함수를 씁니다. 표시된 구간 밖이나 안내 지점 선호가 꺼진 경우 가중치는 0입니다. 고정 시드의 표본을 로비 위치로 옮겨 모든 비교가 같은 초기점에서 시작합니다. 전시실 윤곽은 위치를 읽고 안에 들어온 표본 수를 세는 기준입니다."
        ]
      },
      {
        title: ["Two paired distances","짝지은 두 거리의 의미"],
        equations: [tex`\begin{gathered}\Delta_{\mathrm{desk}}(r)=
      \sqrt{\frac{1}{M}\sum_i\lVert x_{\mathrm{both},i}(r)-x_{\mathrm{gallery},i}(r)\rVert^2}\\
      \mathrm{RMSE}_{\mathrm{num}}(r)=
      \sqrt{\frac{1}{M}\sum_i\lVert x_{\mathrm{solver},i}(r)-x_{\mathrm{ref},i}(r)\rVert^2}\end{gathered}`],
        text: [
          "The refined paths use 160 Heun steps. The first distance pairs gallery-only and gallery-plus-desk reference paths for each of the same 48 starts. The second pairs the selected solver with the reference for its current field. Their common spatial units make it possible to compare the size of a condition change and the size of a discretization error. The separate spread plot uses the RMS distance from the mean over all 48 positions in each run.",
          "정밀 경로는 Heun 160스텝으로 계산합니다. 첫 거리는 같은 출발점 48개에서 전시실 선호만 쓴 기준 경로와 안내 지점 선호까지 쓴 기준 경로를 비교합니다. 둘째 거리는 선택한 적분기와 그 적분기가 따르는 장의 정밀 경로를 비교합니다. 둘 다 같은 공간 단위라 조건을 더한 효과와 수치 이산화 오차의 크기를 견줄 수 있습니다. 산포 그래프는 각 경우의 48개 위치 전체에서 평균까지의 RMS 거리를 구합니다."
        ]
      }
    ]
  }
];
