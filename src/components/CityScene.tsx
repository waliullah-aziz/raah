// City scenes, third craft (night loop 2026-11-04, CITIES PASS):
// the six plates rebuilt to hidden_files/afghanistan-deep/08-scene-specs-v3.md.
// Ground line ≈ y75 in the 400×96 band so the set reads as one family.
// Every plate must pass the silhouette test with its label removed:
// Kabul by its antennas, Herat by 4+1, Kandahar by the pair, Mazar by
// the doves, Bamyan by the empty unequal niches, Jalalabad by
// palms-before-white. Pure inline SVG. Living layer (owner order
// 2026-11-04): each plate carries ONE signature loop (Mazar's doves
// fly, Kabul's beacons blink, Herat's dome catches light, Bamyan's
// clouds drift, Kandahar's orchards and Jalalabad's palms sway) plus
// the family road-traveller — all transform/opacity, all under the
// .anim-scene law: frozen while scrolling, stilled in the calm tier.
// Decorative only.
//
// Viewport gate (elite audit F3, Session 2, 2026-11-06): the 42 plates
// on the Cities page used to run all 151 infinite loops even ten
// screens below the fold. Each scene root is now observed by the
// shared sceneGate observer and rests (.scene-off) outside ±1 viewport.
import { useEffect, useRef } from 'react';
import { observeScene, unobserveScene } from '@/lib/sceneGate';

const SKIES: Record<string, [string, string]> = {
  deep: ['#0E2A52', '#0B0E13'],
  indigo: ['#10233F', '#0B0E13'],
  teal: ['#0C2B44', '#0B0E13'],
};

function hashOf(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function Sky({ gid, top, bottom, seed }: { gid: string; top: string; bottom: string; seed: number }) {
  return (
    <>
      <defs>
        <linearGradient id={`${gid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="50%" cy="92%" r="75%">
          <stop offset="0%" stopColor="#2E7CF6" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#2E7CF6" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2E7CF6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="96" fill={`url(#${gid}-sky)`} />
      <rect width="400" height="96" fill={`url(#${gid}-glow)`} />
      <circle cx={(seed % 90) + 24} cy="11" r="1.1" fill="#fff" opacity="0.55" className="sc-tw" />
      <circle cx={(seed % 130) + 180} cy="7" r="0.9" fill="#fff" opacity="0.4" className="sc-tw sc-tw2" />
      <circle cx={(seed % 70) + 310} cy="14" r="1" fill="#fff" opacity="0.5" />
      <circle cx={(seed % 50) + 120} cy="18" r="0.8" fill="#fff" opacity="0.35" />
      {/* Crescent moon */}
      <path d="M352,10 a9,9 0 1,0 6,14 a11,11 0 1,1 -6,-14 Z" fill="#F4E9C8" opacity="0.85" transform="translate(-14,2) scale(0.9)" />
    </>
  );
}

const FAR = '#2E7CF6';
const NEAR = '#0A1220';
const RIM = '#7FB2FF';
const BRICK = '#3D5878';
const TURQ = '#1D7A8C';
const OCHRE = '#4E3038';
const LEAF = '#14401F';

function Road() {
  return (
    <>
      <path d="M0,90 C120,86 260,92 400,88" stroke="#F5B544" strokeOpacity="0.5" strokeWidth="1" fill="none" />
      <circle cx="200" cy="89" r="5" fill="#F5B544" opacity="0.22" />
      <circle cx="200" cy="89" r="2.2" fill="#FFD98A" />
      {/* The road is alive on every plate: one light rides it, 9s loop */}
      <g className="sc-traveler" aria-hidden="true">
        <circle r="5" fill="#F5B544" opacity="0.22" />
        <circle r="2.4" fill="#FFD98A" />
      </g>
    </>
  );
}

// Ground line y75. Heights below are measured up from it, per the spec.

// KABUL — "the city inside its hills": antenna-crowned Koh-e Asamai
// splitting the frame, flat-roof old city, Bala Hissar as a long ruined
// wall-ridge (never a neat castle), water sliver far right. No domes.
function KabulArt() {
  return (
    <g>
      {/* Faint far kohs closing the top corners */}
      <path d="M0,52 L48,34 L96,50 L96,75 L0,75 Z" fill={FAR} opacity="0.3" />
      <path d="M310,48 L356,30 L400,46 L400,75 L310,75 Z" fill={FAR} opacity="0.3" />
      {/* Koh-e Asamai ridge, left-of-centre, houses climbing its flanks */}
      <path d="M96,75 L118,44 L152,22 L186,40 L210,58 L210,75 Z" fill={NEAR} />
      {/* The antennas — the single most Kabul mark on the plate */}
      {[138, 148, 158, 168].map((x, i) => (
        <g key={x} stroke="#C9D8F2" strokeWidth="1" strokeLinecap="round">
          <line x1={x} y1={i % 2 ? 30 : 26} x2={x} y2={i % 2 ? 14 : 10} />
          <line x1={x - 4} y1={i % 2 ? 20 : 17} x2={x + 4} y2={i % 2 ? 20 : 17} />
          <line x1={x - 3} y1={i % 2 ? 24 : 21} x2={x + 3} y2={i % 2 ? 24 : 21} />
        </g>
      ))}
      {/* The beacons: the ridge's red-aircraft lights, blinking in turn */}
      {[138, 148, 158, 168].map((x, i) => (
        <circle key={`b${x}`} cx={x} cy={i % 2 ? 13 : 9} r="1.6" fill="#FFD98A" opacity="0.25" className="sc-beacon" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
      {/* Flat-roof old-city mass, centre foreground */}
      <path d="M180,75 L180,58 L210,58 L210,52 L244,52 L244,75 Z" fill={NEAR} />
      <path d="M210,52 h34" stroke={RIM} strokeOpacity="0.3" strokeWidth="1" />
      {/* Kabul River flats: pale glint at the old city's left edge */}
      <path d="M172,72 h14" stroke="#BFD6F5" strokeOpacity="0.7" strokeWidth="1.5" />
      {/* Sher Darwaza ridge with Bala Hissar: a long ruined wall line */}
      <path d="M244,75 L258,40 L300,32 L344,44 L366,58 L366,75 Z" fill={NEAR} />
      <path d="M258,40 L300,32 L344,44" stroke={RIM} strokeOpacity="0.4" strokeWidth="1" fill="none" />
      {[266, 282, 298, 314, 330].map((x) => (
        <rect key={x} x={x} y="36" width="7" height="5" fill={NEAR} />
      ))}
      {/* Babur's Gardens pocket on the fort slope — green, but only a pocket */}
      <ellipse cx="292" cy="58" rx="10" ry="4" fill={LEAF} opacity="0.8" />
      {/* Kol-e Hashmat Khan sliver, far right */}
      <rect x="376" y="70" width="24" height="5" fill="#BFD6F5" opacity="0.55" />
      <circle cx="196" cy="68" r="1.3" fill="#F5B544" opacity="0.85" />
      <circle cx="322" cy="66" r="1.3" fill="#F5B544" opacity="0.8" />
    </g>
  );
}

// HERAT — "four pencils, one apart, one ribbed dome": the Musalla
// cluster of FOUR tight in open ground, Gawhar Shad's ribbed turquoise
// dome beside them, the fifth minaret apart with two balcony rings,
// Qala Ikhtiyaruddin far right. Brick with tile traces, never fully blue.
function HeratArt() {
  return (
    <g>
      {/* Faint Paropamisus foothills */}
      <path d="M0,62 L90,50 L180,60 L270,48 L400,58 L400,75 L0,75 Z" fill={FAR} opacity="0.28" />
      {/* The four clustered minarets — pencil-slender, brick, tile traces */}
      {[56, 70, 84, 98].map((x, i) => (
        <g key={x}>
          <rect x={x} y={i % 2 ? 14 : 10} width="4" height={i % 2 ? 61 : 65} fill={BRICK} />
          <rect x={x - 1} y="30" width="6" height="2.5" fill={TURQ} opacity="0.85" />
          <rect x={x - 1} y="48" width="6" height="2" fill={TURQ} opacity="0.55" />
          <path d={`M${x - 1},${i % 2 ? 14 : 10} L${x + 2},${i % 2 ? 6 : 2} L${x + 5},${i % 2 ? 14 : 10} Z`} fill={BRICK} />
        </g>
      ))}
      {/* Gawhar Shad mausoleum: ribbed (fluted) turquoise dome */}
      <rect x="116" y="52" width="44" height="23" fill={NEAR} />
      <path d="M118,52 a20,18 0 0,1 40,0 Z" fill={TURQ} />
      {[126, 134, 142, 150].map((x) => (
        <path key={x} d={`M${x},52 a20,18 0 0,1 0,-12`} stroke="#0A1220" strokeOpacity="0.35" strokeWidth="1" fill="none" />
      ))}
      <rect x="137" y="30" width="2" height="6" fill={NEAR} />
      {/* Sunlight catching the tile: one slow glint across the dome */}
      <path d="M118,52 a20,18 0 0,1 40,0 Z" fill="#BFD9FF" opacity="0" className="sc-glint" />
      {/* The fifth minaret, apart, with TWO balcony rings */}
      <rect x="196" y="12" width="4" height="63" fill={BRICK} />
      <rect x="192" y="28" width="12" height="3" fill={BRICK} />
      <rect x="192" y="46" width="12" height="3" fill={BRICK} />
      <rect x="195" y="28" width="6" height="2" fill={TURQ} opacity="0.7" />
      <path d="M195,12 L198,4 L201,12 Z" fill={BRICK} />
      {/* Qala Ikhtiyaruddin citadel, far right: low sandcastle mass */}
      <path d="M300,75 L306,54 L376,54 L382,75 Z" fill="#2C4A73" />
      {[310, 326, 342, 358].map((x) => (
        <rect key={x} x={x} y="48" width="9" height="6" fill="#2C4A73" />
      ))}
      {/* Garden-green plain band along the ground line */}
      <rect x="0" y="72" width="400" height="3" fill={LEAF} opacity="0.85" />
      <circle cx="80" cy="70" r="1.2" fill="#F5B544" opacity="0.8" />
      <circle cx="340" cy="68" r="1.2" fill="#F5B544" opacity="0.75" />
    </g>
  );
}

// MAZAR-I-SHARIF — "blue and white on a flat earth": a low WIDE tiled
// complex in a green park, two blue domes, minaret forms at both ends,
// and the must-present detail — thousands of PURE-WHITE doves, in the
// air, on the roofs, on the ground. No grey anywhere in the flock.
function MazarArt() {
  const dovesAir: Array<[number, number, number]> = [
    [150, 22, 1.6], [168, 16, 1.3], [186, 20, 1.6], [204, 14, 1.3], [222, 20, 1.6],
    [240, 26, 1.3], [132, 28, 1.2], [258, 30, 1.2], [178, 10, 1.1], [212, 8, 1.1],
    [146, 34, 1.1], [252, 36, 1.1], [196, 28, 1.0], [230, 12, 1.0],
  ];
  const dovesRoof: Array<[number, number]> = [
    [100, 54], [112, 54], [124, 54], [150, 52], [162, 50], [196, 50], [210, 52],
    [238, 50], [252, 52], [276, 54], [288, 54], [300, 54], [138, 56], [262, 56],
  ];
  const dovesGround: Array<[number, number]> = [
    [120, 78], [136, 80], [152, 79], [176, 81], [196, 80], [216, 81], [236, 79],
    [254, 80], [272, 78], [288, 81], [164, 82], [228, 82], [144, 82], [260, 82],
  ];
  return (
    <g>
      {/* Dead flat: only a dust-tan edge band, no mountains */}
      <rect x="0" y="70" width="400" height="5" fill="#3A4A66" opacity="0.5" />
      {/* Park frame: green border band at the ground line */}
      <rect x="0" y="68" width="400" height="7" fill={LEAF} opacity="0.9" />
      {/* The shrine complex — low and WIDE, blue-dominant polychrome tile */}
      <rect x="90" y="52" width="220" height="23" fill="#17568F" />
      {[100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300].map((x) => (
        <rect key={x} x={x} y="58" width="6" height="6" fill="#F4E9C8" opacity="0.5" />
      ))}
      {[110, 150, 190, 230, 270].map((x) => (
        <rect key={x} x={x} y="66" width="5" height="5" fill="#fff" opacity="0.45" />
      ))}
      {/* Two blue domes over the centre, calm Timurid curves */}
      <path d="M150,52 a26,20 0 0,1 52,0 Z" fill="#2E7CF6" />
      <path d="M206,52 a22,17 0 0,1 44,0 Z" fill="#2E7CF6" />
      <rect x="174" y="28" width="2.5" height="6" fill={NEAR} />
      <rect x="226" y="31" width="2.5" height="6" fill={NEAR} />
      {/* Minaret forms at both ends of the complex */}
      {[94, 300].map((x) => (
        <g key={x}>
          <rect x={x} y="30" width="6" height="45" fill="#17568F" />
          <rect x={x - 3} y="44" width="12" height="3" fill="#17568F" />
          <path d={`M${x - 1},30 L${x + 3},22 L${x + 7},30 Z`} fill="#17568F" />
        </g>
      ))}
      {/* White-tiled courtyard apron in front */}
      <path d="M150,75 L250,75 L268,86 L132,86 Z" fill="#9FB8D8" opacity="0.5" />
      {/* The doves — white only */}
      {dovesAir.map(([x, y, r], i) => (
        <circle key={`a${i}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.95" />
      ))}
      {dovesRoof.map(([x, y], i) => (
        <circle key={`r${i}`} cx={x} cy={y} r="1.4" fill="#fff" opacity="0.95" />
      ))}
      {dovesGround.map(([x, y], i) => (
        <circle key={`g${i}`} cx={x} cy={y} r="1.2" fill="#fff" opacity="0.9" />
      ))}
      {/* The living layer: three small flocks cross the sky, 8s loop.
          Base transforms park them off-plate, so the calm tier (where
          the animation is removed) shows the still plate, not strays. */}
      <defs>
        <g id="sc-dove">
          <path className="sc-flap" d="M-7,0 Q-3.5,-4.5 0,0 Q3.5,-4.5 7,0" stroke="#D7E3F2" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        </g>
      </defs>
      <g className="sc-flock sc-flock-a" style={{ transform: 'translate(-60px, 20px)' }}>
        <g className="sc-bob">
          <use href="#sc-dove" />
          <use href="#sc-dove" x="15" y="5" transform="scale(0.8)" />
          <use href="#sc-dove" x="-13" y="6" transform="scale(0.85)" />
        </g>
      </g>
      <g className="sc-flock sc-flock-b" style={{ transform: 'translate(460px, 30px)' }}>
        <g className="sc-bob sc-bob2">
          <use href="#sc-dove" />
          <use href="#sc-dove" x="14" y="-4" transform="scale(0.75)" />
        </g>
      </g>
      <g className="sc-flock sc-flock-c" style={{ transform: 'translate(-56px, 38px)' }}>
        <g className="sc-bob">
          <use href="#sc-dove" transform="scale(1.15)" />
        </g>
      </g>
    </g>
  );
}

// BAMYAN — "two empty doorways in a red cliff": west niche LARGER,
// east niche smaller (~70% of west), ~500 m apart, a third smaller
// niche midway and higher, honeycomb caves between, emerald valley
// floor below, white Hindu Kush wall above. Niches stay EMPTY.
function BamyanArt() {
  const caves: Array<[number, number, number]> = [
    [168, 36, 1.6], [176, 44, 1.3], [206, 40, 1.5], [216, 50, 1.2], [226, 36, 1.4],
    [156, 52, 1.2], [236, 54, 1.3], [196, 58, 1.1], [166, 60, 1.1], [246, 44, 1.2],
    [112, 44, 1.2], [268, 52, 1.2], [130, 56, 1.1], [286, 40, 1.1],
  ];
  return (
    <g>
      {/* White Hindu Kush wall (top band) */}
      <path d="M0,22 L70,10 L140,18 L210,8 L280,16 L340,10 L400,18 L400,24 L0,24 Z" fill="#C9D6E8" opacity="0.8" />
      {/* Valley weather: a thin cloud band drifts over the white wall */}
      <ellipse cx="120" cy="15" rx="46" ry="4.5" fill="#DCE6F2" opacity="0.13" className="sc-drift" />
      <ellipse cx="290" cy="11" rx="34" ry="3.5" fill="#DCE6F2" opacity="0.10" className="sc-drift" style={{ animationDelay: '-6s' }} />
      {/* The long ochre-red cliff (middle band, full width) */}
      <path d="M0,24 L400,20 L400,68 L0,68 Z" fill={OCHRE} />
      <path d="M0,24 L400,20" stroke={RIM} strokeOpacity="0.25" strokeWidth="1" />
      {/* Western niche — the LARGER, trapezoidal void, empty */}
      <path d="M76,68 L80,32 L104,32 L108,68 Z" fill="#1E0F14" />
      <path d="M80,32 L104,32" stroke={RIM} strokeOpacity="0.3" strokeWidth="1" />
      {/* Third, smaller niche — midway, set higher */}
      <path d="M180,52 L183,40 L195,40 L198,52 Z" fill="#1E0F14" />
      {/* Eastern niche — the SMALLER, ~70% of the western */}
      <path d="M280,68 L283,44 L301,44 L304,68 Z" fill="#1E0F14" />
      <path d="M283,44 L301,44" stroke={RIM} strokeOpacity="0.3" strokeWidth="1" />
      {/* Honeycomb cliff: caves, cells and passages */}
      {caves.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#1E0F14" opacity="0.9" />
      ))}
      {/* Valley floor: green patchwork fields, poplar spikes, river glint */}
      <rect x="0" y="68" width="400" height="28" fill="#17512E" />
      <rect x="0" y="68" width="120" height="28" fill="#1C5A33" />
      <rect x="200" y="68" width="110" height="28" fill="#144A2A" />
      <path d="M40,96 C120,84 220,94 330,86" stroke="#BFD6F5" strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
      {[60, 150, 250, 340].map((x, i) => (
        <path key={x} d={`M${x},92 q${i % 2 ? 2 : -2},-8 ${i % 2 ? 3 : -3},-14`} stroke="#0E3D20" strokeWidth="2" fill="none" />
      ))}
      <circle cx="30" cy="88" r="1.3" fill="#F5B544" opacity="0.85" />
    </g>
  );
}

// KANDAHAR — "the sacred pair over the orchards": Chilzina's Forty
// Steps far left, Arghandab orchard green sweeping in, Ahmad Shah's
// smooth turquoise dome beside the lower, quieter Shrine of the Cloak
// — always drawn together — bazaar roofline below, desert tan opening.
function KandaharArt() {
  return (
    <g>
      {/* Chilzina hill, far left, Forty Steps as a fine notched line */}
      <path d="M0,75 L0,52 L34,44 L58,56 L58,75 Z" fill={NEAR} />
      <path d="M10,66 L18,60 L24,56 L32,50" stroke="#C9D8F2" strokeOpacity="0.7" strokeWidth="1" fill="none" strokeDasharray="2 2" />
      {/* Arghandab orchard band: dense deep-green canopy, left to centre,
          breathing in the valley wind */}
      <g className="sc-sway">
        <ellipse cx="110" cy="66" rx="52" ry="10" fill={LEAF} />
        <ellipse cx="150" cy="62" rx="40" ry="9" fill="#1C4A28" />
      </g>
      {/* Mausoleum of Ahmad Shah Durrani: smooth swelling turquoise dome */}
      <rect x="182" y="52" width="54" height="23" fill={NEAR} />
      <path d="M186,52 a23,20 0 0,1 46,0 Z" fill={TURQ} />
      <path d="M186,52 a23,20 0 0,1 46,0 Z" fill="#DFF3F0" opacity="0" className="sc-glint" style={{ animationDelay: '-3.4s' }} />
      <rect x="207" y="28" width="2.5" height="6" fill={NEAR} />
      {/* Shrine of the Cloak: lower, quieter mass, immediately right */}
      <rect x="244" y="56" width="40" height="19" fill={NEAR} />
      <path d="M248,56 a16,12 0 0,1 32,0 Z" fill="#17636E" opacity="0.9" />
      {/* Covered-bazaar roofline, foreground */}
      <path d="M0,75 L0,68 L60,68 L60,64 L120,64 L120,70 L200,70 L200,66 L280,66 L280,72 L400,72 L400,75 Z" fill={NEAR} opacity="0.9" />
      {/* Desert tan opening to the right edge */}
      <rect x="292" y="60" width="108" height="15" fill="#54627E" opacity="0.4" />
      <circle cx="120" cy="82" r="1.3" fill="#F5B544" opacity="0.85" />
      <circle cx="320" cy="82" r="1.2" fill="#F5B544" opacity="0.75" />
    </g>
  );
}

// JALALABAD — "palms in front of a white wall": Darunta sliver far
// left, palm avenue across the mid-frame, citrus groves with winter
// orange dots below, river-confluence glint right, and behind it all
// the single clean white Spin Ghar ridge — never a mountain city.
function JalalabadArt() {
  return (
    <g>
      {/* Spin Ghar: one white-capped ridge band across the entire back */}
      <path d="M0,44 L60,30 L140,38 L220,26 L300,36 L400,30 L400,48 L0,48 Z" fill="#B9CBE4" />
      <path d="M0,44 L60,30 L140,38 L220,26 L300,36 L400,30" stroke="#BFD6F5" strokeOpacity="0.6" strokeWidth="1" fill="none" />
      {/* Palm avenue: feathered crowns on bare trunks */}
      {[70, 130, 190, 250, 310].map((x, i) => (
        <g key={x} transform={`translate(${x},0)`}>
          <g className="sc-sway" style={{ animationDelay: `${-i * 1.2}s` }}>
            <path d={`M0,75 q${i % 2 ? 3 : -3},-14 ${i % 2 ? 5 : -4},-26`} stroke={NEAR} strokeWidth="2.5" fill="none" />
            <g stroke={NEAR} strokeWidth="2.2" fill="none" transform={`translate(${i % 2 ? 5 : -4},47)`}>
              <path d="M0,0 q-11,-6 -17,-2" />
              <path d="M0,0 q-6,-10 -12,-11" />
              <path d="M0,0 q0,-11 5,-14" />
              <path d="M0,0 q8,-8 14,-7" />
              <path d="M0,0 q10,-3 15,2" />
            </g>
          </g>
        </g>
      ))}
      {/* Citrus grove mounds, winter register: orange fruit dots */}
      <ellipse cx="90" cy="72" rx="46" ry="8" fill={LEAF} />
      <ellipse cx="210" cy="73" rx="52" ry="8" fill="#1C4A28" />
      <ellipse cx="320" cy="72" rx="44" ry="8" fill={LEAF} />
      {[76, 100, 196, 222, 306, 330].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 70 : 73} r="1.6" fill="#F58A1F" opacity="0.95" />
      ))}
      {/* Darunta Lake sliver, far left */}
      <rect x="0" y="72" width="48" height="3" fill="#BFD6F5" opacity="0.7" />
      {/* River confluence glint, right third */}
      <path d="M300,75 L400,71 L400,75 Z" fill="#BFD6F5" opacity="0.6" />
      <circle cx="200" cy="86" r="1.4" fill="#F5B544" opacity="0.9" />
    </g>
  );
}

// The other 36 cities own no landmark plate yet, so they borrow a
// LANDSCAPE, not a copy: six terrain families of Afghanistan (high
// peaks, rolling foothills, desert dunes, a river valley, open steppe,
// flat-top mesas), chosen by seed, half of them mirrored — terrain
// only, never an invented landmark. Ground line stays ≈ y75 so the
// whole set still reads as one family.
function GenericArt({ seed }: { seed: number }) {
  const family = seed % 6;
  const flip = seed % 12 >= 6;
  const lights = (
    <>
      <circle cx={52 + (seed % 80)} cy="84" r="1.3" fill="#F5B544" opacity="0.85" />
      <circle cx={215 + (seed % 90)} cy="86" r="1.2" fill="#F5B544" opacity="0.7" />
      {seed % 2 === 0 && <circle cx={320 + (seed % 50)} cy="83" r="1.1" fill="#F5B544" opacity="0.6" />}
    </>
  );
  const art = [
    // 0 — high peaks, snow on the crowns
    <g key="peaks">
      <path d="M0,64 L70,38 L130,54 L205,30 L275,50 L340,36 L400,52 L400,96 L0,96 Z" fill={FAR} opacity="0.36" />
      <path d="M196,36 L205,30 L216,38 L208,37 L202,40 Z" fill="#DCEBFF" opacity="0.6" />
      <path d="M63,43 L70,38 L78,44 L71,43 Z" fill="#DCEBFF" opacity="0.45" />
      <path d="M0,80 L95,66 L180,77 L260,62 L335,75 L400,68 L400,96 L0,96 Z" fill={NEAR} opacity="0.9" />
    </g>,
    // 1 — rolling foothills, layer on layer
    <g key="hills">
      <path d="M0,58 C70,44 130,60 200,50 C270,40 330,56 400,48 L400,96 L0,96 Z" fill={FAR} opacity="0.3" />
      <path d="M0,70 C80,58 150,74 230,64 C300,56 350,68 400,62 L400,96 L0,96 Z" fill="#1D4A8A" opacity="0.4" />
      <path d="M0,82 C90,72 190,86 280,76 C330,71 370,78 400,74 L400,96 L0,96 Z" fill={NEAR} opacity="0.9" />
    </g>,
    // 2 — desert dunes under a big sky
    <g key="dunes">
      <path d="M0,72 C90,60 170,78 260,68 C320,62 370,70 400,66 L400,96 L0,96 Z" fill="#54627E" opacity="0.5" />
      <path d="M0,72 C90,60 170,78 260,68" stroke={RIM} strokeOpacity="0.35" strokeWidth="1" fill="none" />
      <path d="M0,84 C110,74 220,90 400,78 L400,96 L0,96 Z" fill="#3E4E6B" opacity="0.8" />
    </g>,
    // 3 — a river valley: low ridges, green floor, one glint of water
    <g key="valley">
      <path d="M0,66 L60,48 L110,62 L110,96 L0,96 Z" fill={FAR} opacity="0.3" />
      <path d="M400,64 L345,46 L292,60 L292,96 L400,96 Z" fill={FAR} opacity="0.3" />
      <rect x="0" y="74" width="400" height="22" fill={LEAF} opacity="0.55" />
      <path d="M30,88 C130,80 240,92 370,84" stroke="#BFD6F5" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
    </g>,
    // 4 — open steppe: a near-flat horizon, one far faint ridge
    <g key="steppe">
      <path d="M0,62 L120,54 L250,60 L400,55 L400,68 L0,68 Z" fill={FAR} opacity="0.22" />
      <rect x="0" y="74" width="400" height="22" fill={NEAR} opacity="0.85" />
      <rect x="0" y="74" width="400" height="2" fill={LEAF} opacity="0.5" />
    </g>,
    // 5 — flat-top mesas, canyon country
    <g key="mesa">
      <path d="M20,75 L30,48 L120,48 L132,75 Z" fill="#4E3038" opacity="0.75" />
      <path d="M30,48 L120,48" stroke={RIM} strokeOpacity="0.3" strokeWidth="1" />
      <path d="M225,75 L238,40 L330,40 L342,75 Z" fill="#4E3038" opacity="0.55" />
      <path d="M238,40 L330,40" stroke={RIM} strokeOpacity="0.25" strokeWidth="1" />
      <path d="M0,82 L400,78 L400,96 L0,96 Z" fill={NEAR} opacity="0.9" />
    </g>,
  ][family];
  return (
    <g transform={flip ? 'translate(400,0) scale(-1,1)' : undefined}>
      {art}
      {lights}
    </g>
  );
}

/* ——— Signature scenes for the other 36 cities (owner order
   2026-11-04: "make sure all the cities have its photo"). Every
   city gets a real terrain base + ONE signature element drawn from
   its researched identity (afghanistan-deep/05-cities.md, incl.
   Round 2) — Ghazni's twin star minarets, Lashkar Gah's Bost arch,
   Hairatan's bridge, Qalat's hill fort, Nili's almond blossom.
   Nothing invented: each motif is the city's documented landmark,
   geography, or the road feature every traveller knows. ——— */

const SNOW = '#B9CBE4';
const SLATE = '#54627E';
const WATER = '#BFD6F5';

const BASES: Record<string, React.ReactNode> = {
  peaks: (
    <g>
      <path d="M0,62 L70,36 L130,52 L205,28 L275,48 L340,34 L400,50 L400,96 L0,96 Z" fill={FAR} opacity="0.36" />
      <path d="M196,34 L205,28 L216,36 L208,35 L202,38 Z" fill={SNOW} opacity="0.6" />
      <path d="M63,41 L70,36 L78,42 L71,41 Z" fill={SNOW} opacity="0.45" />
      <path d="M332,39 L340,34 L349,40 L341,39 Z" fill={SNOW} opacity="0.4" />
      <path d="M0,78 L95,64 L180,75 L260,60 L335,73 L400,66 L400,96 L0,96 Z" fill={NEAR} opacity="0.92" />
    </g>
  ),
  hills: (
    <g>
      <path d="M0,58 C70,44 130,60 200,50 C270,40 330,56 400,48 L400,96 L0,96 Z" fill={FAR} opacity="0.3" />
      <path d="M0,70 C80,58 150,74 230,64 C300,56 350,68 400,62 L400,96 L0,96 Z" fill="#1D4A8A" opacity="0.4" />
      <path d="M0,82 C90,72 190,86 280,76 C330,71 370,78 400,74 L400,96 L0,96 Z" fill={NEAR} opacity="0.92" />
    </g>
  ),
  plain: (
    <g>
      <path d="M0,60 L110,52 L230,58 L400,53 L400,66 L0,66 Z" fill={FAR} opacity="0.22" />
      <rect x="0" y="72" width="400" height="24" fill={NEAR} opacity="0.9" />
      <path d="M0,80 L400,77 M0,87 L400,85" stroke={LEAF} strokeOpacity="0.35" strokeWidth="1" />
    </g>
  ),
  dunes: (
    <g>
      <path d="M0,70 C90,58 170,76 260,66 C320,60 370,68 400,64 L400,96 L0,96 Z" fill={SLATE} opacity="0.5" />
      <path d="M0,70 C90,58 170,76 260,66" stroke={RIM} strokeOpacity="0.35" strokeWidth="1" fill="none" />
      <path d="M0,83 C110,73 220,89 400,77 L400,96 L0,96 Z" fill="#3E4E6B" opacity="0.85" />
    </g>
  ),
  valley: (
    <g>
      <path d="M0,64 L60,46 L112,60 L112,96 L0,96 Z" fill={FAR} opacity="0.32" />
      <path d="M400,62 L345,44 L290,58 L290,96 L400,96 Z" fill={FAR} opacity="0.32" />
      <rect x="0" y="73" width="400" height="23" fill={LEAF} opacity="0.5" />
      <path d="M0,84 C120,78 260,88 400,80 L400,96 L0,96 Z" fill={NEAR} opacity="0.55" />
    </g>
  ),
  steppe: (
    <g>
      <path d="M0,61 L120,53 L250,59 L400,54 L400,67 L0,67 Z" fill={FAR} opacity="0.22" />
      <rect x="0" y="73" width="400" height="23" fill={NEAR} opacity="0.88" />
      <rect x="0" y="73" width="400" height="2" fill={LEAF} opacity="0.5" />
      <path d="M40,84 h6 M90,88 h6 M150,83 h6 M250,87 h6 M320,84 h6 M365,88 h6" stroke={LEAF} strokeOpacity="0.6" strokeWidth="1.4" />
    </g>
  ),
};

const win = (x: number, y: number) => (
  <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#F5B544" opacity="0.85" />
);

const MOTIFS: Record<string, React.ReactNode> = {
  // Ghazni — the two star minarets, 600 m apart on the plain.
  twinTowers: (
    <g fill={BRICK}>
      <path d="M118,75 L121,44 L125,40 L129,44 L132,75 Z" />
      <path d="M268,75 L271,47 L275,43 L279,47 L282,75 Z" opacity="0.85" />
      <path d="M196,75 L212,66 L228,75 Z" fill={BRICK} opacity="0.7" />
      {win(125, 58)}{win(275, 60)}
    </g>
  ),
  // Pul-e-Khumri — the factories the city was built around + river power.
  factory: (
    <g>
      <rect x="150" y="56" width="46" height="19" fill={BRICK} />
      <rect x="204" y="50" width="30" height="25" fill={BRICK} />
      <rect x="160" y="38" width="6" height="18" fill={BRICK} />
      <rect x="216" y="32" width="6" height="18" fill={BRICK} />
      <path d="M160,34 q3,-4 7,0 M216,28 q3,-4 7,0" stroke={SLATE} strokeWidth="1.6" fill="none" opacity="0.7" />
      <path d="M120,84 C180,80 250,87 300,82" stroke={WATER} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      {win(168, 64)}{win(214, 60)}{win(224, 68)}
    </g>
  ),
  // Lashkar Gah — Qala-e-Bost's great arch where two rivers meet.
  bostArch: (
    <g>
      <path d="M168,75 L168,46 Q200,30 232,46 L232,75 L214,75 L214,54 Q200,44 186,54 L186,75 Z" fill={BRICK} />
      <path d="M60,86 C130,80 160,88 196,84 M204,84 C250,88 320,80 360,85" stroke={WATER} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      {win(158, 66)}{win(240, 66)}
    </g>
  ),
  // Aybak — Takht-e Rostam: the dome carved down into the rock.
  stupaDome: (
    <g>
      <path d="M120,75 C140,58 260,58 280,75 Z" fill={BRICK} opacity="0.8" />
      <path d="M172,66 A28,17 0 0 1 228,66" fill={OCHRE} />
      <path d="M186,60 A14,9 0 0 1 214,60" fill={NEAR} opacity="0.7" />
      {win(150, 70)}{win(250, 70)}
    </g>
  ),
  // Sar-e Pol — Seljuk shrine domes of the Imams, in the foothills.
  shrineDomes: (
    <g fill={BRICK}>
      <rect x="158" y="62" width="84" height="13" />
      <path d="M168,62 A13,11 0 0 1 194,62 Z" fill={TURQ} />
      <path d="M206,62 A13,11 0 0 1 232,62 Z" fill={TURQ} opacity="0.85" />
      <rect x="196" y="44" width="4" height="18" />
      <circle cx="198" cy="42" r="3" fill={TURQ} />
      {win(176, 68)}{win(216, 68)}
    </g>
  ),
  // Qala-e Naw — Badghis pistachio forest over the hills.
  forestHills: (
    <g fill={LEAF}>
      {[70, 105, 140, 178, 214, 250, 288, 322].map((x, i) => (
        <circle key={x} cx={x} cy={62 + (i % 3) * 4} r={5 + (i % 2) * 2} opacity="0.85" />
      ))}
      {[88, 158, 232, 268, 306].map((x) => (
        <circle key={x} cx={x} cy={72} r="4" opacity="0.7" />
      ))}
    </g>
  ),
  // Gardez — the round Bala Hissar mound under chilgoza pines.
  pineMound: (
    <g>
      <path d="M150,75 A50,16 0 0 1 250,75 Z" fill={BRICK} opacity="0.75" />
      <rect x="188" y="56" width="24" height="8" fill={NEAR} />
      {[60, 96, 292, 326, 356].map((x, i) => (
        <path key={x} d={`M${x},75 L${x + 6},${58 + (i % 2) * 4} L${x + 12},75 Z`} fill={LEAF} />
      ))}
      {win(200, 60)}
    </g>
  ),
  // Qalat — one hill, one castle; the road bends beneath it.
  hillFort: (
    <g>
      <path d="M140,75 L172,40 L236,40 L262,75 Z" fill={BRICK} opacity="0.85" />
      <path d="M168,44 L172,34 L180,34 L180,40 L196,40 L196,33 L204,33 L204,40 L222,40 L222,34 L230,34 L234,44 Z" fill={NEAR} />
      {win(200, 38)}
    </g>
  ),
  // Farah — the vast mud-brick citadel on the plain.
  citadelWalls: (
    <g fill={BRICK}>
      <path d="M110,75 L110,52 L290,52 L290,75 L276,75 L276,58 L250,58 L250,75 L150,75 L150,58 L124,58 L124,75 Z" opacity="0.9" />
      <rect x="104" y="46" width="12" height="14" />
      <rect x="284" y="46" width="12" height="14" />
      <rect x="194" y="44" width="12" height="16" />
      {win(200, 52)}{win(140, 66)}{win(258, 66)}
    </g>
  ),
  // Zaranj — the Hamun lake edge under the 120-day wind.
  lakeWind: (
    <g>
      <path d="M70,84 C150,76 260,86 340,79 L340,88 C260,92 150,90 70,89 Z" fill={WATER} opacity="0.5" />
      <path d="M52,42 C110,37 160,44 214,39 M150,52 C210,47 268,54 330,48 M84,60 C120,56 156,61 196,57" stroke={RIM} strokeOpacity="0.5" strokeWidth="1.3" fill="none" />
      {win(140, 70)}{win(268, 70)}
    </g>
  ),
  // Asadabad — where the Kunar and Pech rivers meet.
  confluence: (
    <g>
      <path d="M70,50 C130,62 170,70 198,80 M330,50 C270,62 230,70 202,80" stroke={WATER} strokeOpacity="0.55" strokeWidth="2" fill="none" />
      <path d="M200,80 C200,84 200,86 200,88" stroke={WATER} strokeOpacity="0.55" strokeWidth="2" />
      {[168, 186, 214, 232].map((x) => (
        <path key={x} d={`M${x},75 L${x + 5},62 L${x + 10},75 Z`} fill={LEAF} opacity="0.9" />
      ))}
      {win(196, 66)}
    </g>
  ),
  // Mehtar Lam — Laghman's twin green river valleys.
  twinRivers: (
    <g>
      <path d="M60,52 C120,66 160,74 196,82 M340,52 C280,66 240,74 204,82" stroke={WATER} strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
      <path d="M96,58 C140,68 170,74 194,80 M304,58 C260,68 230,74 206,80" stroke={WATER} strokeOpacity="0.3" strokeWidth="1.2" fill="none" />
      {[120, 156, 244, 280].map((x) => (
        <circle key={x} cx={x} cy={68} r="4.5" fill={LEAF} opacity="0.85" />
      ))}
      {win(200, 62)}
    </g>
  ),
  // Parun — Nuristan's carved wooden houses in a steep forested valley.
  woodenHouses: (
    <g>
      <path d="M140,75 L140,58 L162,58 L162,75 Z M148,58 L151,50 L154,58 Z" fill={BRICK} />
      <path d="M196,75 L196,54 L224,54 L224,75 Z M204,54 L210,45 L216,54 Z" fill={BRICK} opacity="0.9" />
      <path d="M238,75 L238,60 L256,60 L256,75 Z" fill={BRICK} opacity="0.75" />
      {[84, 108, 282, 308, 334].map((x, i) => (
        <path key={x} d={`M${x},75 L${x + 6},${56 + (i % 2) * 5} L${x + 12},75 Z`} fill={LEAF} />
      ))}
      {win(151, 66)}{win(210, 63)}
    </g>
  ),
  // Bazarak — Massoud's tomb dome on its hill above the Panjshir river.
  tombHill: (
    <g>
      <path d="M120,75 C160,56 240,56 280,75 Z" fill={BRICK} opacity="0.7" />
      <path d="M188,58 A12,10 0 0 1 212,58 Z" fill={SNOW} opacity="0.75" />
      <rect x="186" y="58" width="28" height="4" fill={NEAR} />
      <path d="M60,85 C150,79 260,88 350,82" stroke={WATER} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      {win(150, 70)}{win(248, 70)}
    </g>
  ),
  // Nili — the almond-blossom capital.
  blossomHills: (
    <g>
      {[80, 122, 164, 236, 278, 318].map((x, i) => (
        <g key={x}>
          <path d={`M${x},75 L${x + 2},${64 + (i % 2) * 2}`} stroke={BRICK} strokeWidth="2" />
          <circle cx={x + 2} cy={60 + (i % 2) * 2} r="6" fill="#E8D9E4" opacity="0.5" />
          <circle cx={x - 3} cy={63 + (i % 2) * 2} r="4" fill="#E8D9E4" opacity="0.35" />
        </g>
      ))}
      {win(200, 68)}
    </g>
  ),
  // Charikar — Shomali vineyards under the Hindu Kush wall.
  vineyard: (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${52 + i * 8},84 L${150 + i * 17},68 M${348 - i * 8},84 L${250 - i * 17},68`} stroke={LEAF} strokeOpacity="0.85" strokeWidth="1.7" />
      ))}
      {[110, 160, 240, 290].map((x) => (
        <path key={x} d={`M${x},76 L${x + 2},62`} stroke={BRICK} strokeWidth="2.4" />
      ))}
      {win(200, 64)}
    </g>
  ),
  // Mahmud-e Raqi — an urban village among Kapisa's fields.
  fields: (
    <g>
      <rect x="96" y="66" width="52" height="9" fill={LEAF} opacity="0.45" />
      <rect x="152" y="66" width="44" height="9" fill={LEAF} opacity="0.3" />
      <rect x="252" y="66" width="52" height="9" fill={LEAF} opacity="0.4" />
      <rect x="200" y="66" width="48" height="9" fill={LEAF} opacity="0.28" />
      <path d="M40,84 C140,78 260,88 360,82" stroke={WATER} strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
      {win(140, 62)}{win(230, 62)}{win(282, 62)}
    </g>
  ),
  // Pul-e Alam — Logar valley; Mes Aynak's ancient stupas sleep nearby.
  stupas: (
    <g fill={BRICK}>
      <path d="M160,75 L164,66 L168,66 L168,60 A6,6 0 0 1 180,60 L180,66 L184,66 L188,75 Z" />
      <path d="M222,75 L225,68 L228,68 L228,63 A5,5 0 0 1 238,63 L238,68 L241,68 L244,75 Z" opacity="0.8" />
      {win(140, 68)}{win(262, 68)}
    </g>
  ),
  // Sharan — the capital the highway made.
  highwayHills: (
    <g>
      <path d="M0,88 C110,80 170,72 235,66 C290,61 350,62 400,58" stroke="#F5B544" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
      {[150, 172, 196, 224].map((x, i) => (
        <rect key={x} x={x} y={62 - (i % 2) * 3} width="10" height="8" fill={BRICK} />
      ))}
      {win(158, 66)}{win(206, 63)}
    </g>
  ),
  // Sheberghan — a carpet town on the northern steppe.
  steppeTown: (
    <g fill={BRICK}>
      <rect x="150" y="62" width="16" height="11" />
      <rect x="170" y="58" width="20" height="15" />
      <rect x="194" y="62" width="14" height="11" />
      <rect x="212" y="64" width="12" height="9" opacity="0.8" />
      {win(160, 67)}{win(180, 64)}{win(200, 67)}
    </g>
  ),
  // Hairatan — the Friendship Bridge over the Amu Darya, rail and road.
  bridge: (
    <g>
      <rect x="0" y="74" width="400" height="12" fill={WATER} opacity="0.35" />
      <rect x="24" y="62" width="352" height="5" fill={BRICK} />
      <rect x="56" y="40" width="8" height="27" fill={BRICK} />
      <rect x="192" y="34" width="9" height="33" fill={BRICK} />
      <rect x="336" y="40" width="8" height="27" fill={BRICK} />
      <path d="M60,42 L196,36 L340,42 M60,62 L196,44 L340,62 M104,62 L150,48 M250,48 L296,62" stroke={RIM} strokeOpacity="0.55" strokeWidth="1.4" fill="none" />
      {win(130, 56)}{win(268, 56)}
    </g>
  ),
  // Islam Qala — the gate to Iran on the AH1.
  gateArch: (
    <g fill={BRICK}>
      <path d="M162,75 L162,38 L238,38 L238,75 L220,75 L220,56 A20,15 0 0 0 180,56 L180,75 Z" />
      <rect x="156" y="34" width="88" height="5" />
      {win(146, 66)}{win(252, 66)}
    </g>
  ),
  // Spin Boldak — the double-arched Friendship Gate.
  doubleGate: (
    <g fill={BRICK}>
      <path d="M142,75 L142,40 L258,40 L258,75 L236,75 L236,58 A13,11 0 0 0 210,58 L210,75 L190,75 L190,58 A13,11 0 0 0 164,58 L164,75 Z" />
      <rect x="136" y="36" width="128" height="5" />
      {win(124, 66)}{win(272, 66)}
    </g>
  ),
  // Torkham — the Khyber gate in its gorge.
  gorgeGate: (
    <g>
      <path d="M0,26 L124,32 L172,78 L0,78 Z" fill={BRICK} opacity="0.9" />
      <path d="M400,24 L278,32 L230,78 L400,78 Z" fill={BRICK} opacity="0.9" />
      <path d="M176,75 L176,54 L224,54 L224,75 L210,75 L210,63 L190,63 L190,75 Z" fill={SLATE} />
      {win(200, 59)}
    </g>
  ),
  // Torghundi — rail and road across the steppe; the lapis road begins here.
  railSteppe: (
    <g>
      <path d="M20,80 L380,74" stroke={SLATE} strokeWidth="1.6" />
      {[60, 110, 160, 210, 260, 310].map((x) => (
        <path key={x} d={`M${x},${79 - (x - 60) * 0.016} l0,4`} stroke={SLATE} strokeWidth="2" />
      ))}
      <rect x="176" y="58" width="7" height="16" fill={BRICK} />
      <circle cx="179.5" cy="55" r="2.6" fill="#F5B544" opacity="0.9" />
      {win(140, 68)}{win(240, 66)}
    </g>
  ),
  // Delaram — the triple junction of the south-west.
  roadFork: (
    <g>
      <path d="M200,92 C196,84 190,78 168,72 M200,92 C204,84 214,78 240,72 M200,92 L200,74" stroke="#F5B544" strokeOpacity="0.45" strokeWidth="1.6" fill="none" />
      <rect x="196" y="58" width="3" height="14" fill={BRICK} />
      <path d="M186,58 L214,58 L200,50 Z" fill={BRICK} />
      {win(160, 66)}{win(246, 66)}
    </g>
  ),
  // Gereshk — where the highway crosses the Helmand's green ribbon.
  riverBridge: (
    <g>
      <path d="M0,76 C110,68 200,84 400,72 L400,88 C220,94 90,86 0,88 Z" fill={WATER} opacity="0.5" />
      <rect x="118" y="64" width="164" height="4" fill={BRICK} />
      <rect x="146" y="64" width="5" height="12" fill={BRICK} />
      <rect x="246" y="64" width="5" height="12" fill={BRICK} />
      {[64, 92, 308, 336].map((x) => (
        <circle key={x} cx={x} cy={62} r="6" fill={LEAF} opacity="0.9" />
      ))}
      {win(200, 56)}
    </g>
  ),
  // Kunduz — orchards and rice on the irrigated northern plain.
  riverOrchard: (
    <g>
      <path d="M30,84 C140,76 260,88 370,80" stroke={WATER} strokeOpacity="0.5" strokeWidth="1.6" fill="none" />
      {[84, 118, 152, 248, 282, 316].map((x, i) => (
        <circle key={x} cx={x} cy={64 + (i % 2) * 3} r="5" fill={LEAF} opacity="0.85" />
      ))}
      {win(200, 62)}
    </g>
  ),
  // Maimana — poplars along the Qeysar river in the foothills.
  riverPoplars: (
    <g>
      {[94, 126, 260, 294].map((x) => (
        <path key={x} d={`M${x},74 L${x + 4},52 L${x + 8},74 Z`} fill={LEAF} opacity="0.95" />
      ))}
      <path d="M40,85 C140,79 260,88 360,81" stroke={WATER} strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      {win(190, 66)}{win(214, 66)}
    </g>
  ),
  // River valleys of the high towns (Taloqan, Firozkoh, Tarin Kot).
  valleyRiver: (
    <g>
      <path d="M192,38 C186,52 210,60 200,76" stroke={WATER} strokeOpacity="0.55" strokeWidth="2" fill="none" />
      {[120, 148, 252, 280].map((x, i) => (
        <path key={x} d={`M${x},75 L${x + 5},${62 + (i % 2) * 3} L${x + 10},75 Z`} fill={LEAF} opacity="0.8" />
      ))}
      {win(160, 68)}{win(238, 68)}
    </g>
  ),
  // Faizabad — the Kokcha's deep valley under Badakhshan's peaks.
  peakValley: (
    <g>
      <path d="M188,34 C192,50 208,56 200,74" stroke={WATER} strokeOpacity="0.6" strokeWidth="2" fill="none" />
      {[128, 152, 248, 272].map((x) => (
        <circle key={x} cx={x} cy={68} r="4" fill={LEAF} opacity="0.8" />
      ))}
      {win(150, 64)}{win(250, 64)}
    </g>
  ),
  // Khost — a green basin ringed by the Sulaiman mountains.
  ringBasin: (
    <g>
      {[150, 176, 202, 228].map((x) => (
        <circle key={x} cx={x} cy={66} r="4.5" fill={LEAF} opacity="0.85" />
      ))}
      {[120, 146, 254, 282].map((x) => (
        <rect key={x} x={x} y={66} width="9" height="7" fill={BRICK} />
      ))}
      {win(164, 70)}{win(238, 70)}
    </g>
  ),
  // Maidan Shar — where Kabul's bowl opens through the plateau gate.
  plateauGate: (
    <g>
      <path d="M0,76 L150,76 C160,60 168,52 178,50 L0,50 Z" fill={BRICK} opacity="0.8" />
      <path d="M400,76 L250,76 C240,60 232,52 222,50 L400,50 Z" fill={BRICK} opacity="0.8" />
      <path d="M186,88 C193,78 198,69 200,60 C202,69 207,78 214,88" stroke="#F5B544" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />
      {win(200, 56)}
    </g>
  ),
  // Shindand — a river town on the Herat–Kandahar road.
  riverTown: (
    <g fill={BRICK}>
      <rect x="158" y="62" width="15" height="11" />
      <rect x="177" y="58" width="18" height="15" />
      <rect x="199" y="62" width="13" height="11" />
      <path d="M40,85 C140,79 260,88 360,82" stroke={WATER} strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
      {win(166, 67)}{win(186, 64)}{win(205, 67)}
    </g>
  ),
};

interface SigSpec { base: string; motif: string; sky: keyof typeof SKIES }

const SIGNATURES: Record<string, SigSpec> = {
  Kunduz: { base: 'plain', motif: 'riverOrchard', sky: 'deep' },
  Ghazni: { base: 'plain', motif: 'twinTowers', sky: 'indigo' },
  Maimana: { base: 'hills', motif: 'riverPoplars', sky: 'deep' },
  'Pul-e-Khumri': { base: 'valley', motif: 'factory', sky: 'teal' },
  'Lashkar Gah': { base: 'dunes', motif: 'bostArch', sky: 'teal' },
  Taloqan: { base: 'valley', motif: 'valleyRiver', sky: 'indigo' },
  Faizabad: { base: 'peaks', motif: 'peakValley', sky: 'deep' },
  Aybak: { base: 'hills', motif: 'stupaDome', sky: 'indigo' },
  'Sar-e Pol': { base: 'hills', motif: 'shrineDomes', sky: 'deep' },
  'Qala-e Naw': { base: 'hills', motif: 'forestHills', sky: 'teal' },
  Firozkoh: { base: 'peaks', motif: 'valleyRiver', sky: 'indigo' },
  'Tarin Kot': { base: 'peaks', motif: 'valleyRiver', sky: 'deep' },
  Qalat: { base: 'plain', motif: 'hillFort', sky: 'teal' },
  Farah: { base: 'dunes', motif: 'citadelWalls', sky: 'indigo' },
  Zaranj: { base: 'dunes', motif: 'lakeWind', sky: 'teal' },
  Gardez: { base: 'peaks', motif: 'pineMound', sky: 'deep' },
  Khost: { base: 'peaks', motif: 'ringBasin', sky: 'indigo' },
  Asadabad: { base: 'valley', motif: 'confluence', sky: 'teal' },
  'Mehtar Lam': { base: 'valley', motif: 'twinRivers', sky: 'teal' },
  Parun: { base: 'peaks', motif: 'woodenHouses', sky: 'deep' },
  Bazarak: { base: 'valley', motif: 'tombHill', sky: 'indigo' },
  Nili: { base: 'hills', motif: 'blossomHills', sky: 'deep' },
  'Maidan Shar': { base: 'hills', motif: 'plateauGate', sky: 'indigo' },
  Charikar: { base: 'peaks', motif: 'vineyard', sky: 'deep' },
  'Mahmud-e Raqi': { base: 'valley', motif: 'fields', sky: 'teal' },
  'Pul-e Alam': { base: 'valley', motif: 'stupas', sky: 'indigo' },
  Sharan: { base: 'hills', motif: 'highwayHills', sky: 'teal' },
  Sheberghan: { base: 'steppe', motif: 'steppeTown', sky: 'deep' },
  Hairatan: { base: 'plain', motif: 'bridge', sky: 'deep' },
  'Islam Qala': { base: 'dunes', motif: 'gateArch', sky: 'indigo' },
  Torghundi: { base: 'steppe', motif: 'railSteppe', sky: 'deep' },
  'Spin Boldak': { base: 'plain', motif: 'doubleGate', sky: 'teal' },
  Torkham: { base: 'peaks', motif: 'gorgeGate', sky: 'indigo' },
  Shindand: { base: 'plain', motif: 'riverTown', sky: 'teal' },
  Delaram: { base: 'dunes', motif: 'roadFork', sky: 'indigo' },
  Gereshk: { base: 'dunes', motif: 'riverBridge', sky: 'teal' },
};

function SignatureArt({ name, seed }: { name: string; seed: number }) {
  const spec = SIGNATURES[name];
  if (!spec) return <GenericArt seed={seed} />;
  const flip = seed % 2 === 0;
  return (
    <>
      {BASES[spec.base]}
      <g transform={flip ? 'translate(400,0) scale(-1,1)' : undefined}>{MOTIFS[spec.motif]}</g>
    </>
  );
}

const ART: Record<string, () => React.ReactNode> = {
  Kabul: KabulArt,
  Herat: HeratArt,
  'Mazar-i-Sharif': MazarArt,
  Bamyan: BamyanArt,
  Kandahar: KandaharArt,
  Jalalabad: JalalabadArt,
};
const SKY_FOR: Record<string, [string, string]> = {
  Kabul: SKIES.deep,
  Herat: SKIES.indigo,
  'Mazar-i-Sharif': SKIES.deep,
  Bamyan: SKIES.indigo,
  Kandahar: SKIES.teal,
  Jalalabad: SKIES.teal,
};

/** Every city owns a plate now: the six landmark arts (v3 specs)
    plus a researched signature scene for each of the other 36. */
export function cityHasScene(name: string): boolean {
  return name in ART || name in SIGNATURES;
}

export function CityScene({ seed, className = '', cover = false, idSuffix = '' }: { seed: string; className?: string; cover?: boolean; idSuffix?: string }) {
  const h = hashOf(seed);
  const gid = `cs-${h % 100000}${idSuffix}`;
  const Art = ART[seed];
  const [top, bottom] = SKY_FOR[seed]
    ?? (SIGNATURES[seed] ? SKIES[SIGNATURES[seed].sky] : [SKIES.deep, SKIES.indigo, SKIES.teal][h % 3]);
  // F3 gate: one shared observer rests this scene outside ±1 viewport.
  const rootRef = useRef<SVGSVGElement | null>(null);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    observeScene(el);
    return () => unobserveScene(el);
  }, []);
  return (
    <svg
      ref={rootRef}
      viewBox="0 0 400 96"
      preserveAspectRatio={cover ? 'xMidYMax slice' : 'none'}
      aria-hidden="true"
      className={`anim-scene ${className}`}
    >
      <Sky gid={gid} top={top} bottom={bottom} seed={h} />
      {Art ? <Art /> : <SignatureArt name={seed} seed={h} />}
      <Road />
    </svg>
  );
}
