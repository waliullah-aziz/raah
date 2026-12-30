import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ShaderMount } from '@paper-design/shaders-react';
import {
  getShaderColorFromString,
  LiquidMetalShapes,
  ShaderFitOptions,
} from '@paper-design/shaders';
import { liquidMetalNeutralFragmentShader } from './liquidMetalNeutral';

/**
 * THE LIQUID-CHROME MARK (owner ruling 2026-12-01 16:03: «My word
 * was i want the exact quality. Otherwise I don't like just a blur
 * effect. If it's this quality — Yes»).
 *
 * Paper Shaders' LiquidMetal fragment shader (@paper-design/shaders
 * 0.0.82, Apache-2.0) pours flowing liquid chrome through the world
 * mark: an animated stripe field distorted along the shape's edges
 * — the "Liquid Logo" look, NOT a CSS blur (frosted glass stays
 * banned by the same ruling). The recipe began as the proven demo
 * settings (~/workspace/projects/liquid-chrome-demo; proof frames
 * in the goal's hidden_files/liquid-chrome-demo/) and is retuned
 * ONLY under owner rulings — the current one is KILL THE BLUE
 * (2026-12-02 03:10, below): dispersion zeroed and the shader's
 * own blue bias neutralised (liquidMetalNeutral.ts).
 *
 * WHY NOT THE <LiquidMetal> COMPONENT: the wrapper runs a Poisson
 * solve over the silhouette on the visitor's main thread at mount
 * (working grid 1032×512, 40 iterations). Measured in the intro:
 * a 2,311ms long task that swallows the veil's 800ms exit timer
 * and the tap-to-skip — probe-intro-timing went red. The solve is
 * deterministic, so it now runs AT BUILD TIME with the library's
 * own toProcessedLiquidMetal() (rig script:
 * shots-cache/world-build/make-liquid-mark.mjs) and ships as a
 * static texture, public/world-mark-processed.png (1604×796 — the
 * solve grid is identical at any source size; only the bytes
 * shrink). This component mounts the same shader through
 * ShaderMount with the wrapper's exact uniform set; the only
 * difference is when the math happens. Regenerate the texture if
 * the mark ever changes: node make-liquid-mark.mjs from the rig.
 *
 * THE OBJECT, NOT A PHOTO (owner orders 2026-12-01 23:33/23:35 —
 * «Crop the logo and make the logo an object itself not a photo»
 * + the ground becomes «very very very dark navy blue» #050A14;
 * council: Gemini → transparent colorBack, DeepSeek → silhouette
 * mask, Qwen → tight crop + premultiplied fade; verdict: all
 * three, layered):
 *   CROP — the texture is solved from the CROPPED silhouette
 *   (alpha bbox + a uniform 11% pad, 3206×1590 source; the pad
 *   is 10–12% per the ChatGPT seat: room for the refraction
 *   fringe): the mark fills its canvas instead of sitting in a
 *   wide frame.
 *   TRANSPARENT — u_colorBack is the navy at alpha 0
 *   (#050A1400, the form the ChatGPT seat specified; Paper's own
 *   examples run transparent colorBacks). The shader's own
 *   composite math (color × opacity + back × (1 − opacity))
 *   then yields REAL alpha outside the shape — proven in the
 *   rig over a magenta page: the page shows through everywhere
 *   outside the silhouette, the chrome floats. The one
 *   deliberate deviation from the demo recipe is this uniform's
 *   alpha; every other uniform is byte-for-byte.
 *   NO MASK by default (council ruling, ChatGPT seat adopted):
 *   an exact-silhouette mask hard-clips the chromatic fringe
 *   and the soft edge glow that make the metal read as a
 *   material, and can double-antialias the edge. The fallback
 *   asset public/world-mark-mask.png (silhouette dilated ~8px,
 *   blurred ~4px) exists for one case only: if proof frames
 *   ever show a rectangle or halo with the transparent
 *   colorBack, mask .intro-liquid with it — never before.
 *
 * KILL THE BLUE (owner order 2026-12-02 03:10 — «I already
 * told you I don't want the blue effect… the exact quality
 * and graphics no matter what»; his reference frame is glossy
 * black-chrome under WHITE light only). The blue-rim build of
 * 02:10 (shiftBlue 0.55 / contour 0.72) is REJECTED by the
 * owner and reversed here, on a full-council pulse (Gemini,
 * DeepSeek, Perplexity, Teamily, ChatGPT answered; Antigravity
 * ATTEMPTED — region-blocked) and rig pixel evidence
 * (proof-kill-blue.mjs + sample-kill-blue.py; frames
 * killblue-*.png in the goal's hidden_files/liquid-chrome-demo/):
 *   u_shiftRed 0.4 → 0, u_shiftBlue 0.55 → 0 — the fringe IS
 *   the channel dispersion (four seats converged; the rejected
 *   build measured rim saturation 7.49% with warm AND blue
 *   bands at the rim; at zero dispersion both read 0.00%).
 *   THE SHADER ITSELF IS NEUTRALISED (liquidMetalNeutral.ts):
 *   the library's colour definitions bake in a blue bias
 *   (color1 blue channel 1. vs .98; color2 up to +.1 blue) and
 *   its per-channel extra blur differs by channel — at zero
 *   dispersion the stock shader still measured 7.51%
 *   blue-dominant mark pixels; the neutral variant measures
 *   0.01% (rim 0.02%), crests white, body black — at least as
 *   neutral as the owner's own reference frame (27.77%).
 *   u_contour stays 0.72, u_colorTint stays #ffffff, stage
 *   stays pure black, u_colorBack stays #00000000: everything
 *   else about the mark is the proven build, unchanged.
 *   REJECTED on evidence: Qwen's shiftRed 1.0 (rim sat 6.76% —
 *   the fringe returns); the Perplexity/Teamily/ChatGPT
 *   retunes (contour 0.3–0.58, repetition 1.6–2.5 — all dimmer
 *   or cooler-cast than the winner at the sampler); Arena's
 *   contour 0.82 (body median 149 vs the winner's 161 —
 *   thinner, dimmer metal); the amber glint as a SCREEN-blend
 *   overlay (two sizes tested: a glowing orb floating beside
 *   the mark with a halo in the black — a fidelity loss under
 *   the owner's own 1% rule). The glint ships instead as
 *   Arena's COLOR-blend ellipse inside WorldIntro's stage,
 *   which tints only the metal's own luminance and leaves
 *   the black untouched (K17: warm 2.15% vs the reference's
 *   2.17%, blue still 0.01%).
 *
 * This module is only ever reached through a dynamic import() from
 * WorldIntro — a lazy chunk of the intro alone; the booking side
 * and the rest of the library never pay for it. If the shader
 * throws, the boundary below renders nothing and the intro's
 * draw-mark — which sits beneath, untouched — simply plays on:
 * the fallback is the law, never a black or empty screen.
 *
 * RESOLUTION CAP (the one deliberate deviation from the demo's
 * defaults, performance law): ShaderMount's default minPixelRatio
 * is 2, which on a software-GPU rig makes each frame a multi-
 * hundred-ms main-thread task and starves the intro's own timers
 * (measured: tap-to-skip answered 5.8s late). minPixelRatio 1 +
 * a 230,400-pixel cap keep the identical shader, flow and rims —
 * at the intro's ≤480px stage the cap still renders ~1.4× the CSS
 * width; only the backing-store size changes.
 *
 * FROZEN ON EXIT: WorldIntro passes frozen the moment the veil
 * starts to lift (or is killed) — speed 0 stops ShaderMount's rAF
 * loop entirely, the last chrome frame holds through the fade,
 * and the veil's own timers run on a free main thread.
 *
 * THE SMOOTH LIFE (owner verdict 2026-12-01 21:51 — «The intro is
 * not smooth, it's just a short video that closes very rough» —
 * and his refinement 21:52: «an animation that matches with the
 * liquid form of the logo — very smooth and expensive»): the
 * metal now lives like a liquid at both ends of its moment, all
 * of it uniform animation only (zero paint cost):
 *   ENTRANCE — it pours in turbulent and settles: u_distortion
 *   starts at 0.30 under the 480ms melt-in crossfade, then eases
 *   down to the settled 0.12 over ~600ms (480–1080ms from mount).
 *   EXIT — it melts: speed ramps 0.4 → 0 over ~500ms (never a
 *   hard freeze-cut) while u_distortion swells from its current
 *   value to 0.22; the bloomed, stilled frame then holds while
 *   WorldIntro dissolves the stage around it.
 * `frozen` is now the INPUT-KILL path only: a tap must stop the
 * world the same frame, so the kill still hard-sets speed 0.
 * The ramps are driven by one rAF conductor below, throttled to
 * ~30 state updates/sec; the vanilla mount's uniform cache makes
 * each update a single uniform1f (the texture, keyed by src, is
 * never re-uploaded), and setSpeed is a field write — no jumps,
 * because the mount advances its clock by delta × current speed.
 */
class LiquidBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/* The lux ease as a JS curve (cubic-bezier(0.16, 1, 0.3, 1)
   approximated by easeOutQuart) — close enough for a uniform
   ramp; the eye reads the shape of the settle, not the curve's
   fourth decimal. */
const easeLux = (x: number) => 1 - Math.pow(1 - x, 4);

const SPEED_LIVE = 0.4;
const DISTORTION_POUR = 0.3;
const DISTORTION_SETTLED = 0.12;
const DISTORTION_MELT = 0.22;
/* Entrance settle: hold the pour through the 480ms melt-in,
   then calm to the settled distortion over the next ~600ms. */
const SETTLE_HOLD_MS = 480;
const SETTLE_RAMP_MS = 600;
/* Exit melt: the speed ramp and the distortion swell. */
const EXIT_RAMP_MS = 500;

export function LiquidMark({
  frozen = false,
  exiting = false,
  onMounted,
}: {
  frozen?: boolean;
  exiting?: boolean;
  onMounted?: () => void;
}) {
  /* The mount signal (intro fix, 2026-12-01): WorldIntro anchors
     its visible-flow hold on THIS — the canvas actually in the
     DOM — not on the setState that precedes it by a render lag
     (measured 43ms on the rig, worse under throttle). The effect
     fires once, right after the commit. */
  useEffect(() => {
    onMounted?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [speed, setSpeed] = useState(frozen ? 0 : SPEED_LIVE);
  const [distortion, setDistortion] = useState(DISTORTION_POUR);
  const speedRef = useRef(frozen ? 0 : SPEED_LIVE);
  const distortionRef = useRef(DISTORTION_POUR);
  const modeRef = useRef<'settle' | 'idle' | 'exit' | 'frozen'>(frozen ? 'frozen' : 'settle');
  const exitStartRef = useRef(0);
  const exitFromRef = useRef({ speed: SPEED_LIVE, distortion: DISTORTION_POUR });

  /* The kill stays a kill: frozen hard-stops the metal the same
     frame (the veil is gone 120ms later; a ramp would be a lie
     about responsiveness). */
  useEffect(() => {
    if (!frozen) return;
    modeRef.current = 'frozen';
    speedRef.current = 0;
    setSpeed(0);
  }, [frozen]);

  /* The smooth exit arms the melt from WHATEVER the metal is
     doing at that instant — if the settle is still finishing,
     the swell captures its current distortion, so the hand-off
     is continuous, never a jump to a canned start value. */
  useEffect(() => {
    if (!exiting || frozen) return;
    exitFromRef.current = { speed: speedRef.current, distortion: distortionRef.current };
    exitStartRef.current = performance.now();
    modeRef.current = 'exit';
  }, [exiting, frozen]);

  /* THE CONDUCTOR: one rAF loop for the component's short life,
     walking the settle and the melt. State writes are throttled
     to ~30/sec (the values move on ease curves; the eye cannot
     read finer steps in a uniform), with an exact final write
     when a ramp completes. */
  useEffect(() => {
    let raf = 0;
    let lastSet = 0;
    const settleStart = performance.now();
    const apply = (s: number, d: number) => {
      speedRef.current = s;
      distortionRef.current = d;
      setSpeed(s);
      setDistortion(d);
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const mode = modeRef.current;
      if (mode === 'frozen' || mode === 'idle') return;
      let done = false;
      if (mode === 'settle') {
        const t = now - settleStart;
        let d = DISTORTION_POUR;
        if (t > SETTLE_HOLD_MS) {
          d = DISTORTION_POUR + (DISTORTION_SETTLED - DISTORTION_POUR) * easeLux(Math.min(1, (t - SETTLE_HOLD_MS) / SETTLE_RAMP_MS));
        }
        if (t >= SETTLE_HOLD_MS + SETTLE_RAMP_MS) {
          d = DISTORTION_SETTLED;
          modeRef.current = 'idle';
          done = true;
        }
        if (now - lastSet >= 30 || done) {
          lastSet = now;
          apply(SPEED_LIVE, d);
        }
      } else {
        /* mode === 'exit' */
        const x = Math.min(1, (now - exitStartRef.current) / EXIT_RAMP_MS);
        const e = easeLux(x);
        const from = exitFromRef.current;
        let s = from.speed * (1 - e);
        let d = from.distortion + (DISTORTION_MELT - from.distortion) * e;
        if (x >= 1) {
          s = 0;
          d = DISTORTION_MELT;
          modeRef.current = 'idle';
          done = true;
        }
        if (now - lastSet >= 30 || done) {
          lastSet = now;
          apply(s, d);
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const uniforms = useMemo(
    () => ({
      u_colorBack: getShaderColorFromString('#00000000'),
      u_colorTint: getShaderColorFromString('#ffffff'),
      u_image: '/world-mark-processed.png',
      u_contour: 0.72,
      u_distortion: distortion,
      u_softness: 0.2,
      u_repetition: 3,
      u_shiftRed: 0,
      u_shiftBlue: 0,
      u_angle: 70,
      u_isImage: true,
      u_shape: LiquidMetalShapes.diamond,
      u_fit: ShaderFitOptions.contain,
      u_scale: 0.92,
      u_rotation: 0,
      u_offsetX: 0,
      u_offsetY: 0,
      u_originX: 0.5,
      u_originY: 0.5,
      u_worldWidth: 0,
      u_worldHeight: 0,
    }),
    [distortion],
  );

  return (
    <LiquidBoundary>
      <ShaderMount
        fragmentShader={liquidMetalNeutralFragmentShader}
        speed={speed}
        frame={0}
        mipmaps={['u_image']}
        minPixelRatio={1}
        maxPixelCount={230400}
        uniforms={uniforms}
        style={{ width: '100%', height: '100%' }}
      />
    </LiquidBoundary>
  );
}
