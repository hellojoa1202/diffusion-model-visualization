# [2026-2] Special Topics in System Software — Final Project

## Geometry and Numerical Dynamics of Guided Diffusion
### Guidance의 기하학과 수치적 동역학

**Kim Jo A — Seoul National University, Information Systems Laboratory**

[한국어 웹사이트](https://hellojoa1202.github.io/diffusion-model-visualization/Korean%20ver/) · [English website](https://hellojoa1202.github.io/diffusion-model-visualization/English%20ver/)

## Research question / 핵심 질문

**EN** — How does guidance alter a diffusion model's vector field, the geometry of its sample paths, and the accuracy of their numerical integration?

**KO** — Guidance는 Diffusion Model의 이동장을 어떻게 변화시키며, 그 변화는 입자의 궤적과 Numerical Solver의 오차에 어떤 영향을 주는가?

Rather than demonstrating unrelated concepts, the website follows one sequence:
**conditional score → guided flow → distribution transport → path geometry → numerical approximation → measured error**.

하나의 수학적 질문을 연속된 실험으로 풀어간다:
**조건부 Score → Guidance → 확률 수송 → 경로의 기하 → 수치 적분 → 정량적 오차**.

## Common model / 공통 실험 환경

- Exact 2D VP Gaussian mixture and analytically available score, component posteriors, and conditional gradients.
- Deterministic probability-flow ODE integrated in generation time.
- Seeded shared initial noise particles for comparisons.
- Numerical Euler, Heun, and first-order DPM-Solver-style exponential update.
- Browser-only demo; no model training or external inference required.

This is an **analytic instructional toy model** and should not be mistaken for empirical performance of a trained image diffusion model.

## Experiments / 실험

1. **From Noise to Guided Trajectories / 조건에 따라 달라지는 생성 경로** — Paired 3D space–time particle paths; empirical x-marginal histogram and exact baseline density.
2. **Classifier Guidance and Score Geometry / 분류기 유도와 Score의 기하학** — 3D posterior landscape, guided score vector decomposition, CG/CFG algebraic identity.
3. **Guidance Strength and Probability Transport / 유도 강도와 확률 분포의 수송** — 3D instantaneous tilted density versus particles transported by the guided ODE; target fraction and spread.
4. **Multiple Conditions and Gradient Conflict / 다중 조건과 Gradient 충돌** — Weighted score increments, opposing or waypoint preferences, paired-cloud comparison.
5. **Guided Trajectory Geometry / Guidance가 만드는 궤적의 기하** — Space–time paths, Jacobian, normal acceleration and leading Euler local truncation term.
6. **Why Numerical Solvers Differ / 수치 적분기의 계산 원리** — Equal-NFE Euler, Heun, DPM-Solver-1 trajectories and enlarged numerical endpoint differences.
7. **Guidance–Solver Interaction / 유도 강도와 수치 오차의 상호작용** — Endpoint MSE across strengths and field-evaluation budgets, against a separately refined reference for each field.
8. **Extension: From Condition Composition to Transport and Numerical Error / 확장: 조건 결합에서 확률 수송과 수치 오차까지** — Four linked views of a shared 48-particle ensemble: combined vector fields, class-only versus class-plus-spatial transport, RMS change from conditioning versus numerical RMSE, and time-dependent ensemble spread. All use the same analytic Gaussian mixture and initial samples; no physical crowd or gallery simulation.

## Mathematical interpretation

Classifier guidance follows
```text
s_guided(x,t) = s_uncond(x,t) + ω ∇ log p_t(c|x)
```
and, for exact oracles,
```text
∇ log p_t(c|x) = s_cond(x,t) − s_uncond(x,t).
```

The instantaneous tilted density proportional to `p_t(x) p_t(c|x)^ω` is not guaranteed to equal the distribution transported by the guided ODE. The latter obeys its own continuity equation.

For a guided ODE `dx/dt = v(x,t)`, acceleration is `a = ∂_t v + J_v v`, and the leading local Euler truncation-error term is `h² a/2`. This links guidance-induced geometric changes with numerical integration.

## Running and testing

Serve the repository root:

```bash
python3 -m http.server 3000
```

Then open `http://localhost:3000/Korean%20ver/` or `http://localhost:3000/English%20ver/`.

The project uses shared `app.js`, `content.js`, `model.js` and CSS for both languages. Numerical tests, when present in the checkout, can be run with `npm test`.

## Limitations

- 3D-looking surfaces and space–time cubes use canvas projections; they are **not freely rotatable 3D WebGL plots**.
- Numerical reference trajectories are densely integrated Heun approximations, not analytic closed-form solutions.
- The toy classifier is exact for the assumed mixture. CG/CFG equivalence is an oracle algebraic identity, not an empirical claim about different trained neural networks.
- Plots and numerical outcomes depend on the current settings. Report any quoted numerical results only after independently reproducing them.

## References

- Lecture 6 — Guidance and Controllable Generation
- Lecture 7 — Sophisticated Solvers for Fast Sampling
- Song et al. (2021), [Score-Based Generative Modeling through Stochastic Differential Equations](https://arxiv.org/abs/2011.13456)
- Lu et al. (2022), [DPM-Solver](https://arxiv.org/abs/2206.00927)
- Ho & Salimans (2022), [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598)

Implementation was assisted by AI tools and should be tested and reviewed before academic submission.
