import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLang } from '@/lib/i18n';
import { provinceDisplayName } from '@/lib/cities';
import { provinceDisplayEn } from '@/lib/world/taxonomy';
import { LANDFORMS } from '@/lib/world/mapData';

/* The display name for a province id in the reader's language.
   EN names are the taxonomy's own title-cased forms (the cities
   helper passes English input through untouched, which would
   print raw slugs — 'kabul', 'sar-e-pol' — on the map face). */
export function provinceName(id: string, lang: string): string {
  return lang === 'en' ? provinceDisplayEn(id) : provinceDisplayName(id, lang as 'fa' | 'ps');
}

/**
 * THE LIVING MAP — FLAT 2D (owner order 2026-11-27 23:08: the 3D
 * relief map was rejected outright — «خیلی زشته» — and ordered
 * rebuilt flat, like Google Maps. The 3D instrument is DELETED:
 * no Three.js, no WebGPU/WebGL, no canvas, no tiers, no watchdog.)
 *
 * What this is: one inline SVG built from the SAME COD-AB-derived
 * geometry the 3D build baked (public/world/map/provinces-lite.json
 * — quantized rings + capital anchors + polygon centroids), drawn
 * in the Google-Maps register: soft neutral stage, quiet grey-green
 * land, thin light borders, the ONE lapis accent for the selected
 * province only. Labels are DOM text (crisp at every zoom — the
 * anti-3D point), trilingual from the existing i18n names,
 * collision-aware by zoom band: neighbouring countries when zoomed
 * out, province names as you go in. Kabul is marked plainly (a dot
 * + its name). Pan by drag, zoom by wheel / pinch / the page's
 * bare-glyph buttons; a tap selects, the camera FLIES to frame the
 * province, and the page's panel opens.
 *
 * BOUNDS (owner bug order 2026-11-28 14:04 — his phone shot: the
 * map dragged into empty void, Nimruz selected yet half out of
 * the frame): the pan clamp and the fit are computed against the
 * TRUE visible window — the stage's own size through the `meet`
 * fit — never against the viewBox spans alone. The visible
 * window can therefore never leave the world: no void beyond the
 * country's edge can enter the frame on any axis, at any zoom,
 * in either orientation (Google-Maps bounds). Before this fix
 * clampView assumed the window was exactly W/k × H/k; on the
 * portrait phone stage the real window is taller than H/k, so
 * the centre could ride ~81/k units too far and up to ~39 world
 * units of void opened inside the stage.
 */

export interface ProvincesFile {
  q: number;
  lon0: number;
  lat0: number;
  provinces: {
    id: string;
    rings: number[][][];
    anchor: [number, number];
    centre: [number, number];
  }[];
}

export interface FlatMapHandle {
  zoomBy: (factor: number) => void;
  focusProvince: (id: string | null) => void;
}

interface FlatMapProps {
  geom: ProvincesFile;
  selected: string | null;
  initialProvince: string | null;
  onSelect: (id: string) => void;
}

/* Neighbouring countries — cartographic margin placements (label
   anchors just outside the border, the LANDFORMS precedent: hand
   placements, NOT data points). Names ride the world.nb* keys. */
const NEIGHBOURS: { key: string; lon: number; lat: number }[] = [
  { key: 'world.nbIran', lon: 61.55, lat: 33.6 },
  { key: 'world.nbTurkmenistan', lon: 62.7, lat: 38.72 },
  { key: 'world.nbUzbekistan', lon: 67.9, lat: 38.9 },
  { key: 'world.nbTajikistan', lon: 72.3, lat: 38.72 },
  { key: 'world.nbChina', lon: 74.15, lat: 37.62 },
  { key: 'world.nbPakistan', lon: 66.9, lat: 29.12 },
];

const W = 1000;
const PAD_DEG = 0.55;
const LAND = '#E3EBDB';
const EDGE = '#FBFBF8';
const OUTLINE = '#C6C8BC';

const merc = (latDeg: number) => {
  const r = (latDeg * Math.PI) / 180;
  return (Math.log(Math.tan(Math.PI / 4 + r / 2)) * 180) / Math.PI;
};

interface ProvModel {
  id: string;
  d: string;
  cx: number;
  cy: number;
  ax: number;
  ay: number;
  area: number;
  bbox: { x0: number; y0: number; x1: number; y1: number };
}

interface Model {
  H: number;
  provs: ProvModel[];
  project: (lon: number, lat: number) => { x: number; y: number };
}

function buildModel(geom: ProvincesFile): Model {
  const deq = (pt: number[]) => ({
    lon: geom.lon0 + pt[0] / geom.q,
    lat: geom.lat0 + pt[1] / geom.q,
  });
  let lonMin = Infinity, lonMax = -Infinity, latMin = Infinity, latMax = -Infinity;
  for (const p of geom.provinces) {
    for (const ring of p.rings) {
      for (const pt of ring) {
        const { lon, lat } = deq(pt);
        if (lon < lonMin) lonMin = lon;
        if (lon > lonMax) lonMax = lon;
        if (lat < latMin) latMin = lat;
        if (lat > latMax) latMax = lat;
      }
    }
  }
  const x0 = lonMin - PAD_DEG;
  const x1 = lonMax + PAD_DEG;
  const yTop = merc(latMax + PAD_DEG);
  const yBot = merc(latMin - PAD_DEG);
  const xSpan = x1 - x0;
  const ySpan = yTop - yBot;
  const H = Math.round(W * (ySpan / xSpan));
  const project = (lon: number, lat: number) => ({
    x: ((lon - x0) / xSpan) * W,
    y: ((yTop - merc(lat)) / ySpan) * H,
  });
  const provs: ProvModel[] = geom.provinces.map((p) => {
    let d = '';
    let area = 0;
    const bbox = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const ring of p.rings) {
      const pts = ring.map((pt) => {
        const { lon, lat } = deq(pt);
        return project(lon, lat);
      });
      d += pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join('') + 'Z';
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        area += a.x * b.y - b.x * a.y;
        if (a.x < bbox.x0) bbox.x0 = a.x;
        if (a.y < bbox.y0) bbox.y0 = a.y;
        if (a.x > bbox.x1) bbox.x1 = a.x;
        if (a.y > bbox.y1) bbox.y1 = a.y;
      }
    }
    const c = deq(p.centre);
    const a = deq(p.anchor);
    const cp = project(c.lon, c.lat);
    const ap = project(a.lon, a.lat);
    return { id: p.id, d, cx: cp.x, cy: cp.y, ax: ap.x, ay: ap.y, area: Math.abs(area) / 2, bbox };
  });
  return { H, provs, project };
}

interface View { k: number; cx: number; cy: number }

/* Clamp a view so the VISIBLE WINDOW never leaves the world.
   The window's true span, in world units, is the stage size
   divided by (fit · k) — `meet` fits the whole viewBox into the
   stage, so on the axis where the stage's aspect overflows the
   world's, the window is LARGER than span/k (on a portrait phone
   it is taller than the world itself at low zoom). When the
   window covers the whole span on an axis, the centre locks to
   the world's centre on that axis; otherwise the centre keeps
   the window inside [0, span]. A zero size (not yet measured)
   falls back to the viewBox spans. */
const clampView = (v: View, H: number, size: { w: number; h: number }): View => {
  const k = Math.min(8, Math.max(1, v.k));
  let vw = W / k;
  let vh = H / k;
  if (size.w > 0 && size.h > 0) {
    const f = Math.min(size.w / W, size.h / H);
    vw = size.w / (f * k);
    vh = size.h / (f * k);
  }
  const clampC = (c: number, vis: number, span: number) =>
    vis >= span ? span / 2 : Math.min(span - vis / 2, Math.max(vis / 2, c));
  return { k, cx: clampC(v.cx, vw, W), cy: clampC(v.cy, vh, H) };
};

interface LabelItem {
  key: string;
  x: number;
  y: number;
  text: string;
  kind: 'province' | 'neighbour' | 'landform' | 'kabul';
  priority: number;
}

export const FlatMap = forwardRef<FlatMapHandle, FlatMapProps>(function FlatMap(
  { geom, selected, initialProvince, onSelect },
  ref,
) {
  const { t, lang } = useLang();
  const model = useMemo(() => buildModel(geom), [geom]);
  const { H } = model;
  const HOME = useMemo<View>(() => ({ k: 1, cx: W / 2, cy: H / 2 }), [H]);

  const [view, setView] = useState<View>(HOME);
  const viewRef = useRef(view);
  viewRef.current = view;
  /* B8 (2026-11-28): the keyboard-focused province — its path
     wears the focus ring overlay below. */
  const [focused, setFocused] = useState<string | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const sizeRef = useRef({ w: 0, h: 0 });
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rafRef = useRef<number>(0);

  /* Fit a province into the frame the reader actually sees: k is
     solved against the TRUE visible window (stage size through
     the `meet` fit), so the province's box lands inside the stage
     with the 0.88 breath — not merely inside the viewBox. Before
     the stage is measured, the viewBox spans stand in (the fit
     stays valid, just less tight). */
  const fitView = useCallback(
    (p: ProvModel): View => {
      const bw = Math.max(24, p.bbox.x1 - p.bbox.x0);
      const bh = Math.max(24, p.bbox.y1 - p.bbox.y0);
      const s = sizeRef.current;
      let kFit: number;
      if (s.w > 0 && s.h > 0) {
        const f = Math.min(s.w / W, s.h / H);
        kFit = Math.min(s.w / (f * bw), s.h / (f * bh)) * 0.88;
      } else {
        kFit = Math.min(W / bw, H / bh) * 0.88;
      }
      const k = Math.min(5.5, Math.max(1.15, kFit));
      return clampView({ k, cx: (p.bbox.x0 + p.bbox.x1) / 2, cy: (p.bbox.y0 + p.bbox.y1) / 2 }, H, s);
    },
    [H],
  );

  const tweenTo = useCallback(
    (target: View, dur = 420) => {
      cancelAnimationFrame(rafRef.current);
      const from = viewRef.current;
      const to = clampView(target, H, sizeRef.current);
      if (dur <= 0 || (Math.abs(from.k - to.k) < 0.001 && Math.abs(from.cx - to.cx) < 0.5 && Math.abs(from.cy - to.cy) < 0.5)) {
        setView(to);
        return;
      }
      const t0 = performance.now();
      const step = (now: number) => {
        const u = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - u, 3);
        setView({
          k: from.k + (to.k - from.k) * e,
          cx: from.cx + (to.cx - from.cx) * e,
          cy: from.cy + (to.cy - from.cy) * e,
        });
        if (u < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [H],
  );

  /* Deep link: land already fitted to the linked province. */
  const bootedRef = useRef(false);
  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;
    if (initialProvince) {
      const p = model.provs.find((x) => x.id === initialProvince);
      if (p) setView(fitView(p));
    }
  }, [initialProvince, model, fitView]);

  useImperativeHandle(ref, () => ({
    zoomBy: (factor: number) => {
      const v = viewRef.current;
      tweenTo({ k: v.k * factor, cx: v.cx, cy: v.cy }, 260);
    },
    focusProvince: (id: string | null) => {
      if (!id) {
        tweenTo(HOME, 460);
        return;
      }
      const p = model.provs.find((x) => x.id === id);
      if (p) tweenTo(fitView(p), 460);
    },
  }), [HOME, fitView, model, tweenTo]);

  /* Stage size (label placement + pointer maths + the pan
     clamp's true window). A fresh measure also re-clamps the
     standing view: a deep-link fit computed before the stage was
     measured — or a rotation / resize — can otherwise leave the
     window a few units outside the world. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      const s = { w: r.width, h: r.height };
      sizeRef.current = s;
      setSize(s);
      setView((v) => clampView(v, H, s));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [H]);

  const fit = size.w > 0 ? Math.min(size.w / W, size.h / H) : 0;
  const toScreen = useCallback(
    (wx: number, wy: number) => {
      const vx = W / 2 + (wx - view.cx) * view.k;
      const vy = H / 2 + (wy - view.cy) * view.k;
      return {
        x: (size.w - W * fit) / 2 + vx * fit,
        y: (size.h - H * fit) / 2 + vy * fit,
      };
    },
    [view, fit, size, H],
  );

  /* ---- Pan / pinch / wheel ---- */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ cx: number; cy: number; moved: number; sx: number; sy: number } | null>(null);
  const pinch = useRef<{ d: number; k: number; wx: number; wy: number } | null>(null);
  const movedRef = useRef(0);

  const svgPoint = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: W / 2, y: H / 2 };
    const pt = new DOMPoint(clientX, clientY);
    const m = svg.getScreenCTM();
    if (!m) return { x: W / 2, y: H / 2 };
    const p = pt.matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  }, [H]);

  const zoomAt = useCallback(
    (px: number, py: number, factor: number) => {
      const v = viewRef.current;
      const k2 = Math.min(8, Math.max(1, v.k * factor));
      if (k2 === v.k) return;
      const wx = v.cx + (px - W / 2) / v.k;
      const wy = v.cy + (py - H / 2) / v.k;
      setView(clampView({ k: k2, cx: wx - (px - W / 2) / k2, cy: wy - (py - H / 2) / k2 }, H, sizeRef.current));
    },
    [H],
  );

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    cancelAnimationFrame(rafRef.current);
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      drag.current = { cx: viewRef.current.cx, cy: viewRef.current.cy, moved: 0, sx: e.clientX, sy: e.clientY };
      movedRef.current = 0;
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const mid = svgPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
      const v = viewRef.current;
      pinch.current = {
        d: Math.hypot(a.x - b.x, a.y - b.y),
        k: v.k,
        wx: v.cx + (mid.x - W / 2) / v.k,
        wy: v.cy + (mid.y - H / 2) / v.k,
      };
      drag.current = null;
    }
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = svgPoint((a.x + b.x) / 2, (a.y + b.y) / 2);
      const k2 = Math.min(8, Math.max(1, pinch.current.k * (d / Math.max(1, pinch.current.d))));
      setView(clampView({
        k: k2,
        cx: pinch.current.wx - (mid.x - W / 2) / k2,
        cy: pinch.current.wy - (mid.y - H / 2) / k2,
      }, H, sizeRef.current));
      movedRef.current = 99;
      return;
    }
    if (drag.current && fit > 0) {
      const dx = e.clientX - drag.current.sx;
      const dy = e.clientY - drag.current.sy;
      drag.current.moved = Math.max(drag.current.moved, Math.hypot(dx, dy));
      movedRef.current = drag.current.moved;
      const v = viewRef.current;
      setView(clampView({
        k: v.k,
        cx: drag.current.cx - dx / (fit * v.k),
        cy: drag.current.cy - dy / (fit * v.k),
      }, H, sizeRef.current));
    }
  };

  const endPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) drag.current = null;
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cancelAnimationFrame(rafRef.current);
      const p = svgPoint(e.clientX, e.clientY);
      zoomAt(p.x, p.y, e.deltaY < 0 ? 1.13 : 1 / 1.13);
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, [svgPoint, zoomAt]);

  /* ---- Labels: zoom bands + a greedy collision pass ---- */
  const labels = useMemo<LabelItem[]>(() => {
    if (size.w === 0) return [];
    /* All labels ride the ONE register size (the wt-credit token,
       redress-standard §3: sizes form a fixed global register) —
       12.5px in Latin, 13px in the Arabic script. The collision
       estimate uses that single size for every kind. */
    const fs = lang === 'en' ? 12.5 : 13;
    const items: LabelItem[] = [];
    const kabul = model.provs.find((p) => p.id === 'kabul');
    if (kabul) {
      const s = toScreen(kabul.ax, kabul.ay);
      items.push({ key: 'kabul', x: s.x, y: s.y, text: provinceName('kabul', lang), kind: 'kabul', priority: 1 });
    }
    if (view.k < 1.45) {
      NEIGHBOURS.forEach((n, i) => {
        const pt = model.project(n.lon, n.lat);
        const s = toScreen(pt.x, pt.y);
        items.push({ key: n.key, x: s.x, y: s.y, text: t(n.key), kind: 'neighbour', priority: 5 + i });
      });
    } else {
      const ranked = [...model.provs].sort((a, b) => b.area - a.area);
      const band = view.k < 2.4 ? ranked.slice(0, 16) : ranked;
      band.forEach((p, i) => {
        if (p.id === 'kabul') return;
        const s = toScreen(p.cx, p.cy);
        items.push({
          key: `prov-${p.id}`,
          x: s.x,
          y: s.y,
          text: provinceName(p.id, lang),
          kind: 'province',
          priority: selected === p.id ? 0 : 10 + i,
        });
      });
      if (view.k < 2.4) {
        LANDFORMS.forEach((lf, i) => {
          const pt = model.project(lf.lon, lf.lat);
          const s = toScreen(pt.x, pt.y);
          items.push({ key: lf.key, x: s.x, y: s.y, text: t(lf.key), kind: 'landform', priority: 60 + i });
        });
      }
    }
    const kept: LabelItem[] = [];
    const boxes: { x0: number; y0: number; x1: number; y1: number }[] = [];
    for (const it of [...items].sort((a, b) => a.priority - b.priority)) {
      if (it.x < -40 || it.y < -20 || it.x > size.w + 40 || it.y > size.h + 20) continue;
      const w = it.text.length * fs * 0.58 + 12;
      const h = fs + 8;
      const box = { x0: it.x - w / 2, y0: it.y - h / 2, x1: it.x + w / 2, y1: it.y + h / 2 };
      if (boxes.some((b) => box.x0 < b.x1 + 2 && box.x1 > b.x0 - 2 && box.y0 < b.y1 + 2 && box.y1 > b.y0 - 2)) continue;
      boxes.push(box);
      kept.push(it);
    }
    return kept;
  }, [model, view, size, lang, t, selected, toScreen]);

  const labelStyle = (it: LabelItem): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: 'absolute',
      left: it.x,
      top: it.y,
      transform: 'translate(-50%,-50%)',
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
    };
    if (it.kind === 'neighbour') {
      return {
        ...base,
        color: '#8F948C',
        fontWeight: 600,
        letterSpacing: lang === 'en' ? '0.1em' : undefined,
        textTransform: lang === 'en' ? 'uppercase' : undefined,
      };
    }
    if (it.kind === 'landform') {
      return {
        ...base,
        color: '#7E8A72',
        fontWeight: 500,
        fontStyle: lang === 'en' ? 'italic' : 'normal',
        textShadow: '0 0 3px rgba(250,250,247,0.9), 0 0 7px rgba(250,250,247,0.8)',
      };
    }
    if (it.kind === 'kabul') {
      return {
        ...base,
        color: '#20242A',
        fontWeight: 600,
        textShadow: '0 0 3px rgba(250,250,247,0.95), 0 0 7px rgba(250,250,247,0.85)',
      };
    }
    return {
      ...base,
      color: '#3F454B',
      fontWeight: selected && it.key === `prov-${selected}` ? 700 : 500,
      textShadow: '0 0 3px rgba(250,250,247,0.95), 0 0 7px rgba(250,250,247,0.85)',
    };
  };

  const kabulModel = model.provs.find((p) => p.id === 'kabul');
  const kabulScreen = kabulModel && size.w > 0 ? toScreen(kabulModel.ax, kabulModel.ay) : null;

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
        role="img"
        aria-label={t('world.mapTitle')}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <g transform={`translate(${W / 2} ${H / 2}) scale(${view.k}) translate(${-view.cx} ${-view.cy})`}>
          {/* The country silhouette: the same paths underneath,
              stroked wider in a quiet grey — the country's own
              outer edge (internal strokes are covered by the
              fills above). */}
          <g aria-hidden>
            {model.provs.map((p) => (
              <path key={`sil-${p.id}`} d={p.d} fill={LAND} stroke={OUTLINE} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
            ))}
          </g>
          {/* BIG CHANGE WAVE B8 (2026-11-28) — the access pass.
              (1) PADDED HIT-BOXES: every province first draws an
              invisible 18px-wide stroke twin (non-scaling, so the
              pad is 9 screen px a side at any zoom) whose only job
              is catching taps near the border — small provinces
              stop being needle-threading. The twins carry data-hit,
              never data-province (the probe's 34-path census counts
              the real paths only). (2) KEYBOARD SELECTION: the real
              path is focusable (tabIndex 0, role button, the
              province's own name as its label); Enter or Space
              selects, and the focused province wears a lapis ring
              overlay. The camera math above is untouched. */}
          <g>
            {model.provs.map((p) => (
              <path
                key={`hit-${p.id}`}
                data-hit={p.id}
                d={p.d}
                fill="none"
                stroke="transparent"
                strokeWidth={18}
                vectorEffect="non-scaling-stroke"
                pointerEvents="stroke"
                className="cursor-pointer"
                onClick={() => {
                  if (movedRef.current > 7) return;
                  onSelect(p.id);
                }}
              />
            ))}
            {model.provs.map((p) => (
              <path
                key={p.id}
                data-province={p.id}
                d={p.d}
                fill={LAND}
                stroke={EDGE}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
                tabIndex={0}
                role="button"
                aria-label={provinceName(p.id, lang)}
                aria-pressed={selected === p.id}
                className="cursor-pointer outline-none transition-[fill] duration-[120ms] [transition-timing-function:var(--ease-lux)] hover:fill-[#CFDFBB]"
                style={selected === p.id ? { fill: 'var(--w-lapis)' } : undefined}
                onFocus={() => setFocused(p.id)}
                onBlur={() => setFocused((f) => (f === p.id ? null : f))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(p.id);
                  }
                }}
                onClick={() => {
                  if (movedRef.current > 7) return;
                  onSelect(p.id);
                }}
              />
            ))}
            {focused
              ? model.provs
                  .filter((p) => p.id === focused)
                  .map((p) => (
                    <path
                      key={`ring-${p.id}`}
                      data-focus-ring={p.id}
                      d={p.d}
                      fill="none"
                      stroke="var(--w-lapis)"
                      strokeWidth={2.5}
                      vectorEffect="non-scaling-stroke"
                      pointerEvents="none"
                    />
                  ))
              : null}
          </g>
        </g>
      </svg>
      {kabulScreen ? (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-full"
          style={{
            left: kabulScreen.x,
            top: kabulScreen.y,
            width: 9,
            height: 9,
            transform: 'translate(-50%,-50%)',
            background: '#FFFFFF',
            border: '2px solid #5F6368',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.7)',
          }}
        />
      ) : null}
      {labels.map((it) =>
        it.kind === 'kabul' ? (
          <div key={it.key} className="wt-credit" style={{ ...labelStyle(it), transform: 'translate(10px,-50%)' }}>
            {it.text}
          </div>
        ) : (
          <div key={it.key} className="wt-credit" style={labelStyle(it)}>
            {it.text}
          </div>
        ),
      )}
    </div>
  );
});
