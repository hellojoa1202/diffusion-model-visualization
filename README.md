# [26-2] Special Topics in System Software Final Project

## Geometry and Numerical Dynamics of Guided Diffusion

**Kim Jo A**

Information System Laboratory, Seoul National University

🔗 **[Interactive project on GitHub Pages](https://hellojoa1202.github.io/diffusion-model-visualization/English%20ver/)**

🎤 **https://hellojoa1202.github.io/diffusion-model-visualization/presentation.html?v=b18a6d2**

### 0. Abstract

This project follows a class preference from a change in the score at one point to a change in trajectories and their endpoint density. An analytic Gaussian mixture makes the posterior and score available directly. The first experiments connect score vectors to the paths they produce. The later experiments compare how Euler, Heun, and DPM-Solver-1 approximate a fixed guided flow, from one step to a full run at equal evaluation budgets. The exhibition hall brings the two comparisons together. Its route map pairs the same visitor across two guidance conditions, and its error graph also shows how closely a solver follows its own field.

### 1. Topic and mathematical background

- **Probability flow.** We use an equally weighted mixture of two isotropic Gaussians and a variance preserving noise schedule. The lecture’s $x_0$ is a data sample at forward time $t=0$. On the generation clock $r=1-t$, the paired-path experiment fixes $x(0)$ at $r=0$, corresponding to forward time $t=1$. The schedule has $\alpha_r=e^{-3(1-r)}$ and $\sigma_r^2=1-\alpha_r^2$. With forward drift $f_t(x)=-3x$ and $g_t^2=6$, the generation velocity is $3[x+s(x,r)]$, where $s=\nabla_x\log p_r$ is the unconditional mixture score.
- **Guidance.** Bayes’ rule gives $\nabla_x\log p_r(c\mid x)=s_{\mathrm{cond}}-s$. Adding $\omega$ times this vector yields the guided score $s_g$ and velocity $v_g=3[x+s_g]$. At $\omega=1$ the score is the class conditional score. Several preferences contribute a weighted sum of log gradients.
- **Transport and numerical integration.** A fixed-time tilt $p_r(x)p_r(c\mid x)^\omega$ identifies a density with the guided score at that time. The endpoint cloud depends on the starting samples and the fields applied throughout the integration. Exact transport of the tilted family also requires matched initialization and compatibility with the forward Fokker–Planck equation. Fixing the field makes it possible to compare solver error separately from changes in the preference.

### 2. Using the interactive visualization

| Experiment | What you can change and observe |
| --- | --- |
| 01 · Paired paths | Pick a shared start on the floor of the 3D plot. Change the target or strength and use playback or the time slider to compare the dots on one time slice. At zero strength the paths coincide. |
| 02 · Score geometry | Click the plane to move the probe and change the target or strength. The surface height gives the target probability. The weighted log-probability gradient joins the blue base arrow at its tip, and the dashed green arrow gives their sum. |
| 03 · Guidance timing | Hold strength fixed and move the delayed onset. The time bars show when guidance acts. Compare the target counts and switch between the density map and the 3D surface. |
| 04 · Multiple conditions | Select a named combination from the base field through all three conditions. Compare the local vector sum with the endpoint cloud. The weights and waypoint radius are in Additional settings and derivation. |
| 05–06 · Path geometry and one step | Select a point on the path. Compare the tangent prediction with the refined curve and carry the same interval into the three solver constructions. |
| 07 · Evaluation budget | Choose a strength and total field evaluation count. The left graph gives endpoint error across budgets. The right graph shows how position error develops for the selected budget. |
| Extension · Exhibition hall | Choose a gallery, toggle the desk preference and play. Follow the highlighted pair from the same lobby position and read the two synchronized curves beside the map. The green curve compares preferences at a fixed solver, and the red curve compares solvers at fixed preferences. |

The captions below each plot identify what to compare. The legend and numerical readouts sit below the figures. **Additional settings and derivation** contains coordinate sliders, optional controls and the equations with their lecture references. The playback controls operate independently. The exhibition hall also provides a separate view of the field directions and visitor spread.

For a short walkthrough, follow experiments 02, 03, and 07 from the class gradient to the change in the endpoint density and then to the equal-budget solver comparison.

![Experiment 02 showing the target posterior surface and the addition of the base score and class gradient at one probe](figures/02-guidance-vectors.png)

*Experiment 02. The surface height is class probability. The red log-gradient correction starts at the tip of the blue base score. All three arrows share the displayed scale.*

![Animated experiment 03 showing the guided interval shrinking and the delayed endpoint cloud changing as the onset moves from 0 to 0.985](figures/03-guidance-timing.gif)

*Experiment 03. The same 128 starts and guidance strength are used throughout. The dashed line marks the target boundary. The right panel shows how delaying guidance changes the endpoint density and the target count.*

![Experiment 04 showing the weighted condition vectors at a probe and the endpoints produced from shared initial samples](figures/04-multiple-conditions.png)

*Experiment 04. Adding the soft waypoint changes both the local guidance direction and the cloud of endpoints.*

### 3. Key implementation details

- **Analytic field.** [model.js](model.js) evaluates the noisy mixture, its posterior weights, its score and the guidance terms. The main mixture has centers $(-1.9,-0.32)$ and $(1.9,0.32)$ and a data component standard deviation of 0.44. Ensemble comparisons use seeded points drawn from the noisy marginal at $r=0$. The displayed run ends at $r=0.985$, with residual noise.
- **Shared time grid.** The onset comparison uses 128 identical starts and 64 Heun steps in each run. The onset falls on the common grid. Each step evaluates the field belonging to its own interval. Both density views use Gaussian smoothing with bandwidth 0.30 and a fixed scale from 0 to 2. The map marks the class posterior boundary at 0.5.
- **Solvers and error.** Euler and DPM-Solver-1 use one field evaluation per step. Heun uses two. DPM-Solver-1 integrates the linear VP term analytically and freezes the noise estimate within the step, giving the deterministic DDIM update on the same schedule and grid. The budget experiment uses 16 paired starts and a 768-step Heun reference computed separately in each field. It measures RMS Euclidean error in model coordinates.
- **Exhibition hall.** The two reference runs use the same 48 seeded lobby starts and 160 Heun steps. The green curve is the RMS position gap between these matched reference pairs. The red curve uses the selected solver and the reference for its current guidance field. A bold pair on the map and the markers on both curves share the playback clock.
- **Web implementation.** Both languages share the numerical model and plot code. SVG renders the plots and orthographic 3D views. KaTeX renders equations in the browser. To run locally, serve the repository root with `python3 -m http.server 8000` and open `http://localhost:8000/`. Run the numerical checks with `npm test`.

![Experiment 06 showing the Heun trial and correction and the magnified endpoint offsets of Euler, Heun and DPM-Solver-1](figures/06-solver-endpoints.png)

*Experiment 06. The center of the right panel is the refined Heun endpoint for the same interval.*

### 4. Main observations and interpretation

- **A shared initial position can yield different ODE trajectories.** Changing the target changes the class term in the score and thus the velocity field, with the initial position and strength fixed. At a fixed probe, raising the strength from 1.60 to 2.40 increases the correction length from 1.36 to 2.04 while the target posterior stays at 51%. The weight scales the log-posterior gradient added to the score.
- **Timing changes the endpoint density.** At the default strength of 0.60, **118 of 128** samples (92%) finish in the target region when guidance starts at $r=0$. Starting at $r\approx0.816$ gives **80 of 128** (63%). The target region consists of endpoints with selected class posterior above 0.5. Both runs end with the same guidance strength, and their different histories account for the gap.
- **Cancellation at a point and arrival share describe different effects.** Adding the left preference drops the local net-to-total vector length ratio from 63% to 21% at the default probe. Both guided settings put all 96 samples on the right, while their RMS shifts from the base endpoints are 2.39 and 2.15. The endpoint plot shows where the samples cluster within that side.
- **Step accuracy depends on where the step starts.** At the same step length of 0.14, moving the starting time from 0.690 to 0.800 nearly doubles the Euler error. For the latter step, DPM-Solver-1 reaches a closer endpoint with one field evaluation, showing what the linear update and fixed-noise correction can gain on that interval.
- **The two gaps answer different questions.** At $r=0.80$ with Gallery B selected, enabling the desk gives a preference effect of **0.8157** and a solver RMSE of **0.0302** at 24 Heun evaluations. Turning the desk off makes the preference effect zero. The solver RMSE is **0.0331** under the remaining gallery preference. At fixed preferences, changing the budget changes the solver comparison.
- **The solver ranking depends on the evaluation budget.** The table uses the default guidance strength of 1.60, the right target and the same 16 seeded starts. DPM-Solver-1 gives the smallest RMSE at 8 and 24 evaluations in this run. At 48 evaluations Heun gives the smallest RMSE. Heun’s second-order convergence describes refinement of a smooth ODE, while a finite budget also determines how many steps each method can take.

| Field evaluations per path | Euler RMSE | Heun RMSE | DPM-Solver-1 RMSE |
| ---: | ---: | ---: | ---: |
| 8 | 0.279 | 0.689 | 0.172 |
| 24 | 0.100 | 0.0882 | 0.0705 |
| 48 | 0.0500 | 0.0213 | 0.0376 |

![Exhibition hall with a highlighted pair of routes and two position-gap curves at the same generation time](figures/08-gallery-comparison.png)

*Exhibition hall. The dashed segment links the two positions of one visitor. The green curve uses the paired gaps across all 48 starts.*

### 5. References

- *Mathematical Principles of Diffusion Models*, Fall 2026. Lecture 3, *Score SDE Framework* (slides 65–67). Lecture 6, *Guidance and Controllable Generation* (slides 3–9 and 14–19). Lecture 7, *Sophisticated Solvers for Fast Sampling* (slides 11 and 30–35). Lecture A, *Ordinary and Stochastic Differential Equations* (slides 13–15).
- Song et al. (2021), [Score-Based Generative Modeling through Stochastic Differential Equations](https://arxiv.org/abs/2011.13456).
- Lu et al. (2022), [DPM-Solver: A Fast ODE Solver for Diffusion Probabilistic Model Sampling in Around 10 Steps](https://arxiv.org/abs/2206.00927).

Codex assisted with web implementation and verification.
