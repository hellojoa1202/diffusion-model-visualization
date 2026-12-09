# Geometry and Numerical Dynamics of Guided Diffusion

[Interactive demo · English](https://hellojoa1202.github.io/diffusion-model-visualization/) · [Korean review](https://hellojoa1202.github.io/diffusion-model-visualization/?lang=ko)

2026-2 Special Topics in System Software Final Project
Kim Jo A · Information System Lab

## Topic and mathematical background

- Classifier guidance in an analytic two-dimensional Gaussian mixture.
  - A noisy sample's component posterior supplies the classifier gradient.
  - The guided score modifies the reverse-clock probability flow ODE. With the VP schedule used here, the generation velocity is `v = 3(x + s_g)`.
  - The instantaneous tilted density is proportional to `p_t(x) p_t(c | x)^ω`. The transported sample cloud shows the outcome of integrating the guided field through time.
- Numerical comparisons of Euler, Heun, and DPM-Solver-1 at matched field evaluations (NFE).

## Using the demo

1. **01–02** · Drag the probe and switch the target. Compare the base score, guidance increment, and generation velocity.
2. **03–05** · Play the shared time control. Compare the instantaneous density with the moving cloud, combine two conditions, and track the same input in space and time. Details contain manual time and initial-state controls.
3. **06–07** · Choose NFE alongside the solver or strength. Inspect the magnified endpoint gaps, the error surface over guidance and NFE, and the error curves at the selected guidance.
4. **Extension** · Vary destination and waypoint preferences in the stylized hall and compare the walkers' endpoints.

## Implementation and interpretation

- Browser-side JavaScript and Canvas. Seeded initial samples from the exact noisy mixture, analytic Gaussian scores and class posterior, and finite-difference Jacobians.
- DPM-Solver-1 uses a first-order exponential step for the VP noise prediction. Euler and DPM-Solver-1 take one field evaluation per step. Heun takes two.
- Comparisons use a separate Heun reference with 1,024 evaluations at the same guidance and initial point. The error surface uses 20 fixed initial samples, seven guidance settings, and eight budgets. Its height is log mean squared endpoint error.
- Changing the target or strength changes the field. Comparing solvers at a fixed strength isolates integration error. The cloud reports target-classification share and root-mean-square spread, which describe distinct effects of guidance.
- The hall illustrates independent walkers with prescribed preferences. The displayed walls provide spatial context.
- Codex assisted with implementation and verification.

Local preview via `python3 -m http.server 3000`. Numerical checks via `npm test` with Node.js 22 or later.

## Observations

- At the final displayed time, 83 of 160 baseline particles and 160 of 160 guided particles at ω = 2.4 were classified as the target component with the default seed. The classifier assigns the target when its posterior exceeds 0.5.
- For the default initial probe at ω = 2.4 and NFE 24, the endpoint distances to the reference were 0.02789 (Euler), 0.01511 (Heun), and 0.01039 (DPM-Solver-1). At ω = 0 on the same probe and budget, Heun had the smallest of the three distances.

## References

- Lecture 6 — Guidance and Controllable Generation.
- Lecture 7 — Sophisticated Solvers for Fast Sampling.
- Song et al. (2021), [Score-Based Generative Modeling through Stochastic Differential Equations](https://arxiv.org/abs/2011.13456).
- Ho and Salimans (2022), [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598).
- Lu et al. (2022), [DPM-Solver](https://arxiv.org/abs/2206.00927).
