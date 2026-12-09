# ADR-001 · Combat Lab renderer

**Status** Adopted for the M0 prototype. Review at M1.

Use Three.js with React Three Fiber, Drei and WebGL2 in the web app. The first scene exercises the same side framing at desktop and phone sizes. A demand-driven canvas, capped pixel density and batched placeholder geometry keep the static view inexpensive. Zustand holds the user's render-quality choice. The scene owns its camera, lights, geometry and graphics resources.

The M1 checkpoint uses the same licensed rig on both fighters, an armor swap, a weapon-family attack and a contact effect on desktop and a representative physical phone. Diagnose asset scale, skinning, attachment and timing first. If renderer integration still prevents the motion or device target, repeat the benchmark in Babylon.js before changing the baseline.

[Architecture and renderer comparison](../../ARCHITECTURE.md#rendering-decision) · [Roadmap gates](../../ROADMAP.md#milestones-and-exit-gates)
