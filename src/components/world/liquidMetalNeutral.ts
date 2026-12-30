import { liquidMetalFragmentShader } from '@paper-design/shaders';

/**
 * THE NEUTRAL-CHROME SHADER (owner order 2026-12-02 03:10 —
 * «I already told you I don't want the blue effect… the exact
 * quality and graphics no matter what»).
 *
 * The library's LiquidMetal fragment shader
 * (@paper-design/shaders 0.0.82, dist/shaders/liquid-metal.js)
 * bakes a BLUE BIAS into its own colour definitions — verified
 * line-by-line in the installed source (the ChatGPT council
 * seat's claim, confirmed):
 *   color1 = vec3(.98, 0.98, 1.);            // blue brightest
 *   color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3,
 *          diagTLtoBR));                     // up to +0.1 blue
 * and, in the u_isImage branch, per-channel extra blur differs
 * by channel (red gets a softness term, green another, blue
 * none), so edges separate by channel even at zero dispersion.
 * At u_shiftRed = u_shiftBlue = 0 the stock shader still reads
 * cool: rig-measured 7.51% blue-dominant mark pixels.
 *
 * This module derives a NEUTRAL variant from the library's own
 * shader string — the four exact replacements below and nothing
 * else. The Poisson-solved texture, the ShaderMount wiring and
 * every other line of the shader are the library's, untouched.
 * Rig proof (proof-kill-blue.mjs + sample-kill-blue.py, frames
 * in the goal's hidden_files/liquid-chrome-demo/): neutral
 * variant at the production uniforms measures 0.01%
 * blue-dominant mark pixels / 0.02% at the rim, 0.00% saturated
 * — against the owner's reference frame's own 27.77% / 43.66%
 * (his render carries MORE cool cast than this mark does; the
 * mark is now at least as neutral as the reference, with the
 * rainbow fringe — rim saturation 7.49% in the rejected build —
 * at exactly zero).
 *
 * DRIFT GUARD: if a future library version rewords any of the
 * four source lines, its replacement silently no-ops and the
 * mark would drift cool again — the build gate greps the
 * shipped chunk for the neutral colour definitions, so drift
 * fails the gate instead of reaching the owner.
 */
const NEUTRAL_REPLACEMENTS: ReadonlyArray<readonly [string, string]> = [
  /* color1: blue channel 1. → .98 — all channels equal. */
  ['vec3(.98, 0.98, 1.)', 'vec3(.98, .98, .98)'],
  /* color2: the +.1 blue diagonal becomes a neutral scalar. */
  [
    'vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR))',
    'vec3(.1 + .1 * smoothstep(.7, 1.3, diagTLtoBR))',
  ],
  /* Per-channel extra blur equalised to the blue channel's
     own term (none): no channel separates at the edge. */
  ['rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);', 'rExtraBlur = 0.;'],
  ['gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));', 'gExtraBlur = 0.;'],
];

export const liquidMetalNeutralFragmentShader = NEUTRAL_REPLACEMENTS.reduce(
  (shader, [from, to]) => shader.split(from).join(to),
  liquidMetalFragmentShader,
);
