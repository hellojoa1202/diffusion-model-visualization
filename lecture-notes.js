export const lectureNotes=[
  {
    source:['Lecture 3 · Probability Flow ODE, slides 65–70','3강 · 확률 흐름 ODE, 슬라이드 65–70'],
    blocks:[
      {title:['Noise schedule and generation time','잡음 스케줄과 생성 시계'],
        equations:['x<sub>r</sub> = α<sub>r</sub>x<sub>data</sub> + σ<sub>r</sub>ε, &nbsp; α<sub>r</sub> = e<sup>−3(1−r)</sup>, &nbsp; σ<sub>r</sub><sup>2</sup> = 1−α<sub>r</sub><sup>2</sup>'],
        text:['The lecture’s forward clock adds noise. Here r = 1−t increases from the noisy mixture toward the data. The score is a vector at each point, s(x,r) = ∇ₓ log pᵣ(x).',
          '강의의 정방향 시계 t는 잡음을 더하는 방향. 여기서는 r = 1−t를 사용하므로 r이 증가할수록 신호 계수 αᵣ가 커짐. Score는 각 위치에서 로그 밀도가 가장 빠르게 올라가는 방향과 크기.']},
      {title:['Why divide the diffusion coefficient by two?','확률 흐름 ODE의 ½은 어디서 나오는가'],
        equations:['v<sub>t</sub> = f<sub>t</sub> − ½g<sub>t</sub><sup>2</sup>∇<sub>x</sub>log p<sub>t</sub>'],
        text:['The Fokker–Planck diffusion term can be written as a flux since ∇p = p∇log p. Combining it with the drift gives a deterministic velocity with the same time marginals under matched initialization. In this VP model f = −3x and g² = 6. Reversing the clock gives 3(x+s). The gray contours show the unconditional marginal at the height of the two dots.',
          '∇p = p∇log p를 이용하면 Fokker–Planck 방정식의 확산항을 확률 흐름으로 쓸 수 있음. 이 흐름을 drift에 합친 ODE는 시작 분포를 맞췄을 때 확산 과정과 같은 시각별 주변분포를 가짐. 이 VP 모형에서 f = −3x, g² = 6이므로 시간을 뒤집으면 3(x+s). 그림의 회색 등고선은 두 점과 같은 시각의 기본 밀도.']}
    ]
  },
  {
    source:['Lecture 6 · Classifier and Classifier-Free Guidance, slides 3–10','6강 · Classifier Guidance와 CFG, 슬라이드 3–10'],
    blocks:[
      {title:['Bayes’ rule turns a condition into a vector','Bayes 정리에서 유도 벡터까지'],
        equations:['∇<sub>x</sub>log p<sub>r</sub>(x | c) = s(x,r) + ∇<sub>x</sub>log p<sub>r</sub>(c | x)'],
        text:['The class prior p(c) is constant in x, so it vanishes under the spatial gradient. On the plane, the red arrow points toward larger class probability. Multiplying it by ω changes its length, while changing the target can reverse its direction.',
          '군집 사전확률 p(c)는 위치 x와 무관하므로 공간 미분에서 사라짐. 오른쪽 평면의 빨간 화살표는 목표 확률이 증가하는 쪽. ω를 바꾸면 이 화살표의 길이가 바뀌고, 목표 군집을 바꾸면 방향도 달라짐.']},
      {title:['Classifier Guidance and Classifier-Free Guidance','Classifier Guidance와 Classifier-Free Guidance'],
        equations:['s<sub>g</sub> = (1−ω)s<sub>uncond</sub> + ωs<sub>cond</sub>'],
        text:['Classifier Guidance uses the input gradient of a classifier trained on noisy data. The demo computes this posterior analytically from the mixture. CFG uses the conditional and unconditional scores from a model trained with condition dropout. With exact scores, their difference is the same Bayes gradient. Here ω = 1 recovers the conditional score and ω > 1 extrapolates beyond it.',
          'Classifier Guidance는 잡음이 섞인 입력을 분류하도록 학습한 분류기의 입력 기울기를 사용. 이 실험에서는 혼합분포의 사후확률을 해석적으로 계산. CFG는 학습 중 조건을 일부 제거한 모델에서 조건부·무조건부 score를 얻고 그 차이를 사용. 두 score가 정확하면 이 차이는 위 Bayes 기울기와 같음. 이 표기에서 ω = 1은 조건부 score, ω > 1은 그 방향의 외삽.']}
    ]
  },
  {
    source:['Lecture 6 · Tempered tilt and guidance strength, slide 7','6강 · 유도 강도와 밀도 재가중, 슬라이드 7'],
    blocks:[
      {title:['Fixed-time density versus transported samples','한 시각의 재가중과 실제 표본 수송'],
        equations:['∇<sub>x</sub>log[p<sub>r</sub>(x)p<sub>r</sub>(c | x)<sup>ω</sup>] = s(x,r) + ω∇<sub>x</sub>log p<sub>r</sub>(c | x)'],
        text:['The equality identifies the score of a tilted density at one r. The ODE, in contrast, moves each sample through a succession of fields. Delaying the onset keeps the base field active for longer. Both runs can have the same final field and still deliver different samples to it.',
          '이 식은 고정된 시각 r에서 재가중 밀도의 score를 알려줌. ODE의 도착 분포는 그 전에 어떤 속도장들을 거쳤는지에도 의존. 시작을 늦추면 기본 속도장으로 보내는 구간이 길어져, 마지막 속도장이 같아도 그때까지 도달한 표본이 달라질 수 있음.']},
      {title:['Reading the two surfaces','두 밀도 표면과 수치를 읽는 법'],
        text:['Both estimates smooth the endpoints with the same Gaussian bandwidth and vertical scale. The target share counts points with target posterior above 0.5. Spread is the RMS distance to the mean of those points. At ω = 1, exact conditional transport also requires the conditional distribution at the noisy start and guidance throughout.',
          '두 봉우리는 같은 대역폭으로 도착점을 평활화한 밀도 추정값. 목표 영역 비율은 목표 사후확률이 0.5를 넘는 표본을 센 값이고, 영역 안 산포는 그 표본들의 평균점까지의 RMS 거리. ω = 1에서 정확한 조건부 수송을 하려면 초기 잡음 시점의 조건부 분포에서 출발해 전 구간에 유도를 적용해야 함.']}
    ]
  },
  {
    source:['Lecture 6 · Positive guidance potential and task-loss guidance, slides 5 and 18–19','6강 · 양의 유도 함수와 손실 기반 유도, 슬라이드 5와 18–19'],
    blocks:[
      {title:['Combining conditions by adding log gradients','로그 기울기를 더해 조건을 결합'],
        equations:['H(x,r) = ∏<sub>i</sub> h<sub>i</sub>(x,r)<sup>ωᵢ</sup> &nbsp; ⟹ &nbsp; ∇<sub>x</sub>log H = Σ<sub>i</sub>ω<sub>i</sub>∇<sub>x</sub>log h<sub>i</sub>'],
        text:['Each positive h encodes a preference. The right and left cluster preferences use the same posterior model and can pull against each other. The chained arrows add the weighted vectors. The magnitude of their sum divided by the sum of their magnitudes indicates how much survives cancellation.',
          '각 양의 함수 h는 하나의 선호를 표현. 오른쪽·왼쪽 군집 조건은 같은 사후확률 모형에서 반대 방향을 줄 수 있음. 그림에서는 색별 벡터를 끝에서 끝으로 이어 더함. 합성 벡터 크기를 개별 크기의 합으로 나눈 값이 낮을수록 상쇄가 큼.']},
      {title:['Waypoint as a soft penalty','경유 반경이 만드는 부드러운 선호'],
        equations:['h(x) = exp(−‖x−m‖² / (2ρ²)), &nbsp; ω∇<sub>x</sub>log h = ω(m−x) / ρ²'],
        text:['The waypoint uses the lecture’s positive-potential template with a quadratic distance penalty. At fixed x and weight, halving ρ quadruples this contribution. The dashed circle marks the scale ρ. Terminal points still depend on the full sequence of combined velocities.',
          '경유점 m까지의 제곱거리를 손실로 두고 지수함수를 취한 예. 관측점과 강도를 고정하면 반경 ρ를 반으로 줄일 때 경유 벡터가 네 배. 점선 원은 거리의 척도 ρ를 표시. 최종 표본은 시각마다 합성된 속도를 적분한 결과.']}
    ]
  },
  {
    source:['Lecture A · Euler’s method, slides 12–13','보충 강의 A · Euler 방법, 슬라이드 12–13'],
    blocks:[
      {title:['How a velocity changes along a trajectory','입자를 따라갈 때 속도가 변하는 두 이유'],
        equations:['a = d v(x(r),r)/dr = ∂<sub>r</sub>v + J<sub>x</sub>v · v', 'a<sub>⊥</sub> = a − (a·v/‖v‖²)v &nbsp; for ‖v‖ &gt; 0'],
        text:['The first term is the field’s time change at a fixed point. The second comes from the particle visiting a different point. The green arrow is the component perpendicular to the current velocity, which changes the direction of the trajectory.',
          '첫 항은 같은 위치에서 시각만 바뀔 때의 변화. 둘째 항은 입자가 다른 위치로 이동하면서 겪는 변화. 현재 속도와 나란한 성분은 속력을 바꾸고, 그림의 초록 수직 성분은 경로의 방향을 바꿈.']},
      {title:['From curvature and changing speed to Euler error','휘어짐과 속력 변화가 한 스텝 오차가 되는 과정'],
        equations:['x(r+h) − [x(r)+h v(x(r),r)] = ½h²a(r) + O(h³)'],
        text:['Euler keeps the initial tangent for the whole step. The lower plot compares the measured distance to the reference with the leading estimate ½h²‖a‖. Either a turn or a change of speed can cause error. Send the current point to section 6 to compare alternative steps from the same point.',
          'Euler는 시작 접선을 한 스텝 내내 사용. 아래 그래프는 정밀 경로와의 실제 거리 및 가속도에서 계산한 ½h²‖a‖를 비교. 경로가 휘는 경우와 같은 방향에서 속력만 변하는 경우 모두 오차가 생김. 6번으로 넘기면 같은 출발점에서 다른 적분기의 한 스텝을 비교 가능.']}
    ]
  },
  {
    source:['Lecture A · Euler and Heun, slides 13–15 · Lecture 7 · DPM-Solver, slides 30–35','보충 강의 A · Euler와 Heun, 슬라이드 13–15 / 7강 · DPM-Solver, 슬라이드 30–35'],
    intro:['Start with a point x at generation time r and a step h. The left plot shows each update. The right plot puts a finely integrated Heun endpoint at the center, so each colored offset is a numerical error over that same interval.',
      '생성 시각 r의 점 x에서 시간 간격 h만큼 전진. 왼쪽은 다음 점을 계산하는 과정이고, 오른쪽은 같은 구간을 촘촘히 적분한 Heun 끝점을 중심에 놓은 오차 확대도. 중심에서 각 색 점까지의 거리가 그 방법의 한 스텝 오차.'],
    blocks:[
      {title:['Euler','Euler'], method:0, cost:['1 field evaluation','속도장 1회 평가'],
        equations:['k<sub>1</sub> = v(x,r), &nbsp; x<sub>E</sub> = x + hk<sub>1</sub>'],
        text:['Evaluate the current velocity and hold it fixed for the full interval. The blue arrow is the displacement hk₁, and its tip is the next state. When the field changes along the step, the missing correction begins at order h².',
          '출발점에서 속도 k₁을 한 번 계산하고 구간 끝까지 그대로 사용. 왼쪽 파란 화살표 hk₁의 끝이 다음 점. 구간 중 방향이나 속력이 바뀌면 놓친 보정의 선도항은 h² 크기.']},
      {title:['Heun','Heun'], method:1, cost:['2 field evaluations','속도장 2회 평가'],
        equations:['x<sub>trial</sub> = x + hk<sub>1</sub>, &nbsp; k<sub>2</sub> = v(x<sub>trial</sub>,r+h)', 'x<sub>H</sub> = x + ½h(k<sub>1</sub>+k<sub>2</sub>)'],
        text:['First take the Euler trial. Evaluate a second velocity there at r+h. The dashed arrow shows hk₂ from the trial point. The final solid arrow from x uses the mean displacement, so it ends halfway from x to the tip of that chained pair of arrows. Under smoothness the local error is O(h³).',
          'Euler로 시험점에 간 다음 도착 시각 r+h에서 속도 k₂를 다시 계산. 시험점부터 이어지는 점선은 hk₂. 시작점에서 그 두 번째 화살표의 끝까지를 반으로 줄이면 평균 기울기로 계산한 실제 Heun 점이 됨. 속도장이 충분히 매끄러우면 한 스텝 오차는 O(h³).']},
      {title:['DPM-Solver-1','DPM-Solver-1'], method:2, cost:['1 field evaluation','속도장 1회 평가'],
        equations:['A = α<sub>r+h</sub>/α<sub>r</sub>, &nbsp; ε̂<sub>r</sub> = −σ<sub>r</sub>s<sub>g</sub>(x,r)', 'x<sub>D</sub> = Ax + (σ<sub>r+h</sub> − Aσ<sub>r</sub>) ε̂<sub>r</sub>'],
        text:['The gray construction reaches Ax by integrating the VP linear term exactly. The second dashed arrow adds the noise term with the estimate ε̂ fixed at the start. In the lecture’s half-log SNR λ = log(α/σ), this is the constant term of the weighted integral. It is the deterministic DDIM update on the same schedule and grid. Its local error is O(h²) under smoothness, even though the linear term is exact.',
          '회색 화살표는 VP 선형항을 해석적으로 적분한 Ax. 이어지는 점선은 시작점의 잡음 추정값 ε̂을 고정한 채 더하는 보정항. 강의의 반 로그 신호 대 잡음비 λ = log(α/σ)로 쓰면 가중 적분의 상수항을 남긴 근사. 같은 잡음 스케줄과 격자에서는 결정론적 DDIM 업데이트와 일치. 선형항은 정확하지만 충분히 매끄러운 경우에도 한 스텝 전체 오차는 O(h²).']}
    ]
  },
  {
    source:['Lecture A · Step cost, slide 15 · Lecture 7 · NFE and accuracy, slides 11 and 22','보충 강의 A · 스텝 비용, 슬라이드 15 / 7강 · NFE와 정확도, 슬라이드 11과 22'],
    blocks:[
      {title:['Match the number of evaluations','스텝 수 대신 속도장 평가 횟수를 맞추는 이유'],
        equations:['NFE = (evaluations per step) × (number of steps)'],
        text:['An NFE of 48 buys 48 steps for Euler or DPM-Solver-1 and 24 steps for Heun. One-step error and total error answer different questions. On a fixed interval in a smooth field, first-order methods have global error O(h), while Heun has O(h²). At a particular budget, the field and step sizes determine the measured ranking.',
          'NFE 48이면 Euler와 DPM-Solver-1은 48스텝, Heun은 24스텝. 6번에서는 같은 시간 간격의 한 스텝을 비교했고, 여기서는 잡음부터 끝까지 드는 평가 횟수를 맞춤. 매끄러운 장에서 최대 스텝 간격 h가 작아질 때 1차 방법의 전체 오차는 O(h), Heun은 O(h²). 선택한 예산에서는 장의 형태와 실제 스텝 간격에 따라 오차 순서가 달라질 수 있음.']},
      {title:['Two views of the same error','끝점 오차와 시간별 오차의 관계'],
        equations:['RMSE(r) = √[(1/16) Σ<sub>j</sub> ‖x<sup>j</sup><sub>solver</sub>(r) − x<sup>j</sup><sub>ref</sub>(r)‖²]'],
        text:['Use the same 16 noise samples for each method. At each ω the reference integrates that same guided field at higher resolution. On the left, the endpoint error is shown for several budgets. On the right, the selected budget is shown across time. Intermediate positions are linearly interpolated between solver points, so within-step fluctuations can include interpolation error.',
          '모든 방법에 같은 초기 표본 16개 사용. ω별로 같은 유도장을 촘촘히 적분한 기준 경로와 비교. 왼쪽은 예산별 최종 오차이고 오른쪽은 그중 선택한 예산을 시간에 따라 펼친 그래프. 중간 시각의 위치는 스텝 사이에서 선형 보간하므로 구간 내부의 흔들림에는 보간 오차도 포함.']}
    ]
  },
  {
    source:['Lecture 6 · Guidance and multi-condition potentials; Lecture 7 · NFE and numerical accuracy','6강 · Guidance와 다중 조건 Potential / 7강 · NFE와 수치 적분 정확도'],
    intro:['A synthesis, not a physical navigation simulator. Keep the exact same initial samples and analytic two-cluster mixture throughout. The three connected views distinguish the change in the mathematical field from the error of a numerical solver.','물리적 길찾기 시뮬레이터가 아니라 앞선 수학의 종합 실험이다. 동일한 초기 잡음 표본과 해석적 두 군집 모형을 유지하며, 연결된 세 가지 시각화에서 이동장 자체의 변화와 Solver의 수치 오차를 구분한다.'],
    blocks:[
      {title:['1 · Add an interpretable condition','1 · 해석 가능한 조건을 추가하기'],
       equations:['h(x) = exp(−‖x−m‖²/(2ρ²))','Δs(x,r) = ω∇log pᵣ(c|x) + λ(r)∇log h(x)'],
       text:['The class likelihood supplies the first direction. A synthetic Gaussian waypoint potential h supplies the second. The finite-time weight λ(r) is zero outside a central interval. The resultant field is 3[x+s+Δs]; this is a product-of-experts construction, not a general assumption that conditions are independent.','군집 사후확률은 첫 번째 유도 방향, 합성 Gaussian 경유 Potential h는 두 번째 방향을 제공한다. 시간 가중치 λ(r)는 중간 구간 밖에서 0이다. 합성 이동장은 3[x+s+Δs]이고, 이는 Product-of-Experts로 구성한 실험적 조건이지 실제 조건의 독립성을 전제하는 주장은 아니다.']},
      {title:['2 · Separate preference from numerical error','2 · 선호도 변화와 수치 오차 구분'],
       equations:['Δcondition(r) = √[(1/M)Σ‖x_combined(r) − x_class(r)‖²]','RMSE_num(r) = √[(1/M)Σ‖x_solver(r) − x_ref,combined(r)‖²]'],
       text:['For the first quantity compare two refined trajectories with different conditions. For the second quantity fix the combined condition and compare the selected solver with a high-NFE reference. The two distances answer different questions, so they should not be interpreted as a single error.','첫 번째 값은 조건이 서로 다른 두 정밀 궤적을 비교해 조건 추가 자체의 효과를 측정한다. 두 번째 값은 결합 조건을 고정한 채 선택 Solver와 높은 NFE의 기준 궤적을 비교한다. 두 거리는 다른 질문에 답하므로 하나의 오차로 해석하지 않는다.']},
      {title:['3 · Compare ensemble properties','3 · 입자 집합의 분포 특성 비교'],
       equations:['Target rate(r) = (1/M)Σ 1[pᵣ(c|xᵢ(r)) > 1/2]','Spread(r) = √[(1/M)Σ‖xᵢ(r) − x̄(r)‖²]'],
       text:['The target share measures a classification-based preference, whereas spread measures the geometry of the sample ensemble. Neither is a complete image-quality or diversity metric. Use the synchronized curves and point clouds to see whether added spatial preference helps or conflicts with class preference.','표적 비율은 군집 사후확률 기준의 조건 선호를, 산포는 표본 집합의 기하학적 퍼짐을 측정한다. 둘 다 실제 이미지 품질이나 다양성 전체를 대표하는 지표는 아니다. 동기화된 곡선과 점구름을 통해 경유 선호가 군집 선호를 돕는지 충돌하는지 살펴본다.']}
    ]
  }
];
