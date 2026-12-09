# [26-2] Special Topics in System Software Final Project

## Geometry and Numerical Dynamics of Guided Diffusion

**Kim Jo A (2026-21050)**

Information System Laboratory, Seoul National University

🔗 **[Interactive project on GitHub Pages](https://hellojoa1202.github.io/diffusion-model-visualization/English%20ver/)**

### 0. Abstract

- **Question** — How does classifier guidance change the generation field, and what does that change mean for numerical sampling error?
- **Approach** — An analytic two-dimensional Gaussian mixture with an exact component classifier. One shared set of initial samples across unconditional, guided, and numerical comparisons.
- **Extension** — Independent walkers with destination and waypoint preferences in a stylized hall.

### 1. Experiment sequence

1. **Unconditional density and velocity** — Plan-view density contours and the score and generation velocity at the selected position.
2. **Geometry of guidance** — Classifier probability and addition of the guidance gradient to the base score.
   ![Classifier probability surface and the guiding score vectors](figures/02-guidance-vectors.png)

3. **Tilted density and transported samples** — Instantaneous reweighting alongside the distribution produced by integrating the guided ODE. Target share and sample spread.
4. **Multi-condition guidance** — One primary target and an optional opposing class or waypoint. The two vectors and their sum connect local agreement to changes in the transported cloud.

   ![Multiple condition vectors and comparison of the same starting particles](figures/04-multiple-conditions.png)
5. **Geometry of guided trajectories** — Shared-start space–time paths. Spatial curvature and Jacobian norm at the current time.
6. **Numerical solver comparison** — Euler, Heun, and DPM-Solver-1 at equal numbers of field evaluations, with an enlarged view of the endpoints.
   ![Solver paths and endpoint gaps at the same evaluation budget](figures/06-solver-endpoints.png)

7. **Guidance–solver interaction** — Clickable endpoint-error matrix across guidance strengths and evaluation budgets. Each setting uses its own refined reference.

### 2. Extension · Guided crowd flow

- **Controls** — Destination, waypoint, guidance strength, solver, and evaluation budget.
- **Display** — Independent walker paths and gaps between numerical and refined endpoints under the same prescribed field.

### 3. Implementation and interpretation

- **Use** — Replay the transported samples, 3D trajectory, and crowd experiments independently. Drag the probe or change the target in Sections 1–2. Change the guidance onset in Section 3 to compare the tilted density with the transported cloud. Choose a single additional condition beside the plots in Section 4.
- **Numerical settings** — Change NFE beside the solver plots. In Section 7, click a cell to inspect its strength and NFE. Each section keeps its own time and settings.
- **Condition controls** — The first condition selects a Gaussian component. The optional second condition targets the other cluster or a soft waypoint. Its weight and the manual time and coordinate controls are under **Controls and derivation**.
- **Model** — VP Gaussian mixture with analytic scores and class posteriors. Instantaneous tilt proportional to `p_t(x) p(c | x,t)^ω`. Transported samples generated with the guided probability flow ODE.
- **Numerical comparison** — Euler and DPM-Solver-1 use one evaluation per step. Heun uses two. Reference trajectories use 1,024 Heun field evaluations. The error matrix uses 20 seeded starts and a refined reference for each guidance strength.
- **Observed target share** — 83 of 160 samples at baseline and 160 of 160 at ω = 2.4, using the default seed and a posterior threshold of 0.5 at the final displayed time.
- **Observed endpoint error** — At ω = 2.4 and NFE 24, distances to the reference of 0.02789 (Euler), 0.01511 (Heun), and 0.01039 (DPM-Solver-1). At ω = 0 and the same budget, Heun had the smallest distance in this example.
- **Codex** — Assistance with implementation and verification.

Local preview with `python3 -m http.server 3000`. Numerical checks with `npm test`.

### 4. References

- **Lecture 6 — Guidance and Controllable Generation** — Score decomposition and the distinction between instantaneous tilting and guided transport.
- **Lecture 7 — Sophisticated Solvers for Fast Sampling** — Exponential integration and comparison under a fixed evaluation budget.
- **Song et al. (2021)** — [Score-Based Generative Modeling through Stochastic Differential Equations](https://arxiv.org/abs/2011.13456)
- **Lu et al. (2022)** — [DPM-Solver](https://arxiv.org/abs/2206.00927)
