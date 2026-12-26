// Handcrafted 2D pixel art rig for Xuân Thu Thiền (Spring Autumn Cicada).
// Palette & anatomy faithfully adapted into 7 articulated pixel layers:
// 1. Time Halo & filaments   2. Upper Wings (L/R)   3. Lower Wings w/ crimson eyespots (L/R)
// 4. Thorax carapace         5. Segmented Abdomen + tail rays   6. Head, eyes & antennae

const PAL: Record<string, string> = {
  '.': '',
  k: '#101d2b', // deep ink-navy outline
  n: '#16304c', // deep indigo-navy
  d: '#1e5468', // dark teal
  t: '#357e88', // mid jade-teal
  j: '#5fa79a', // bright spring jade
  m: '#a5d2b8', // pale spring mint
  c: '#e8e8c8', // warm spring cream
  g: '#d8ba6a', // autumn gold
  o: '#b97b45', // warm ochre
  r: '#9e3a39', // cinnabar crimson
  p: '#d98272', // coral / rose highlight
};

function buildPartCanvas(rows: string[], mirror = false): HTMLCanvasElement {
  const h = rows.length;
  const w = rows[0].length;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      const color = PAL[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      const drawX = mirror ? w - 1 - x : x;
      ctx.fillRect(drawX, y, 1, 1);
    }
  }
  return canvas;
}

// 1. Head + Crimson-Amber Eyes + Crown (16x11)
const HEAD_PIXELS = [
  '....g......g....',
  '...g........g...',
  '....k......k....',
  '..kk.kmtmk.kk...',
  '.kprkmmjmmkrpk..',
  '.korkmjnjmkrok..',
  '..kkjccmccjkk...',
  '...kcggmggck....',
  '...kmjjdjjmk....',
  '....kntdtnk.....',
  '.....kkkkk......',
];

// 2. Ornate Thorax Carapace with central 4-point star (16x15)
const THORAX_PIXELS = [
  '....kkjccjkk....',
  '...kntjccjtnk...',
  '..kntmcggcmtnk..',
  '..knmjcggcjmng..',
  '.kdnmgjccjgmndk.',
  '.kdtmgjttjgmtdk.',
  '.kntmgcjjcgmtnk.',
  '..kntncggcntnk..',
  '..kndnjccjndnk..',
  '..knkjcttcjknk..',
  '...kntjccjtnk...',
  '...kndtjjtdnk...',
  '....kndttdnk....',
  '....knddddnk....',
  '.....kkkkkk.....',
];

// 3. Segmented Abdomen / Tail (12x16)
const ABDOMEN_PIXELS = [
  '..kndttdnk..',
  '.kndtjjtdnk.',
  '.kndjccjdnk.',
  '.kndttttdnk.',
  '..kndccdnk..',
  '..kntjjtnk..',
  '..kndttdnk..',
  '..kndccdnk..',
  '...knttnk...',
  '...knddnk...',
  '...knnknk...',
  '....knnk....',
  '....knnk....',
  '.....kk.....',
  '.....kk.....',
  '......k.....',
];

// 4. Right Upper Wing (19x22) — mirrored for Left Upper Wing
// Features sweeping jade/mint edge, crimson & ochre autumn bands, teal inner ribs
const UPPER_WING_R_PIXELS = [
  'kk.................',
  'kjk................',
  'kjjkk..............',
  'ktjjmkk............',
  'kttjmmmkk..........',
  'kdtjjmmrrk.........',
  'kddtjmrrrok........',
  '.kdtjmmroogk.......',
  '.kddtjmmmoogk......',
  '..kdtjjmmcoogk.....',
  '..kddtjjmccoogk....',
  '...kdtjjmmccook....',
  '...kddtjjmmccjkk...',
  '....kdtjjmmmjjtk...',
  '....kddtjjmmjjtk...',
  '.....kdtjjjjttdk...',
  '.....kddttttddk....',
  '......kddttddk.....',
  '......kddddnk......',
  '.......knnkk.......',
  '........kk.........',
  '...................',
];

// 5. Right Lower Wing (18x28) — mirrored for Left Lower Wing
// Features sweeping teal/navy inner feathers, cream-mint outer blade, and crimson eyespot!
const LOWER_WING_R_PIXELS = [
  'kk................',
  'kdk...............',
  'kdtk..............',
  'knttk.............',
  '.kntjk............',
  '.kndtjkk..........',
  '..kndtjjk.........',
  '..kndtjjmk........',
  '...kndtjjmk.......',
  '...kndtjmmk.......',
  '....kndtmmck......',
  '....kndtjmmck.....',
  '....knntjmmcck....',
  '.....kntjmmcck....',
  '.....kndjmmccmk...',
  '.....kndjmmccmk...',
  '......kndjmccmmk..',
  '......kndjmcmmjk..',
  '......kndjmkkmmk..',
  '.......kndkpprmk..',
  '.......kndkrprmk..',
  '.......knnkrrrmk..',
  '........knnkkmjk..',
  '........knntjjk...',
  '.........knttk....',
  '.........kndnk....',
  '..........knk.....',
  '...........k......',
];

export interface CicadaRig {
  head: HTMLCanvasElement;
  thorax: HTMLCanvasElement;
  abdomen: HTMLCanvasElement;
  upperWingL: HTMLCanvasElement;
  upperWingR: HTMLCanvasElement;
  lowerWingL: HTMLCanvasElement;
  lowerWingR: HTMLCanvasElement;
}

let cachedRig: CicadaRig | null = null;

export function getCicadaRig(): CicadaRig {
  if (cachedRig) return cachedRig;
  cachedRig = {
    head: buildPartCanvas(HEAD_PIXELS, false),
    thorax: buildPartCanvas(THORAX_PIXELS, false),
    abdomen: buildPartCanvas(ABDOMEN_PIXELS, false),
    upperWingR: buildPartCanvas(UPPER_WING_R_PIXELS, false),
    upperWingL: buildPartCanvas(UPPER_WING_R_PIXELS, true),
    lowerWingR: buildPartCanvas(LOWER_WING_R_PIXELS, false),
    lowerWingL: buildPartCanvas(LOWER_WING_R_PIXELS, true),
  };
  return cachedRig;
}

export interface DrawCicadaOptions {
  x: number;
  y: number;
  time: number;
  scale?: number;
  alpha?: number;
  flapSpeed?: number;
  tilt?: number;
}

/**
 * Draws the 7-part articulated Xuân Thu Thiền centered at (x, y) in virtual pixel coordinates.
 */
export function drawCicada(ctx: CanvasRenderingContext2D, opts: DrawCicadaOptions): void {
  const rig = getCicadaRig();
  const { x, y, time, scale = 1, alpha = 1, flapSpeed = 1, tilt = 0 } = opts;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(Math.round(x), Math.round(y));
  if (tilt !== 0) ctx.rotate(tilt);
  if (scale !== 1) ctx.scale(scale, scale);

  // Wing flap angles (upper & lower slightly phase-offset for organic motion)
  const flapPhase = time * 16 * flapSpeed;
  const upperFlap = Math.sin(flapPhase) * 0.24;
  const lowerFlap = Math.sin(flapPhase - 0.55) * 0.16;
  const haloPulse = 0.55 + 0.35 * Math.sin(time * 2.8);

  // --- Layer 1: Time Halo & floating jade/coral beads behind head ---
  ctx.save();
  ctx.translate(0, -14);
  const ringR = 13;
  // Stepped pixel circle for golden-jade aura ring
  for (let a = 0; a < 24; a++) {
    const theta = (a / 24) * Math.PI * 2 + time * 0.35;
    const rx = Math.round(Math.cos(theta) * ringR);
    const ry = Math.round(Math.sin(theta) * ringR);
    ctx.fillStyle = a % 4 === 0 ? PAL.g : PAL.m;
    ctx.globalAlpha = alpha * (a % 4 === 0 ? haloPulse * 0.85 : haloPulse * 0.35);
    ctx.fillRect(rx, ry, 1, 1);
  }
  // 4 floating orb beads (jade & coral) orbiting gently
  const beads = [
    { angle: -2.4, r: 15, c: PAL.p },
    { angle: -0.7, r: 15, c: PAL.p },
    { angle: -1.9, r: 14, c: PAL.g },
    { angle: -1.2, r: 14, c: PAL.j },
  ];
  for (const b of beads) {
    const wobble = Math.sin(time * 3 + b.angle * 2) * 1.2;
    const bx = Math.round(Math.cos(b.angle) * (b.r + wobble));
    const by = Math.round(Math.sin(b.angle) * (b.r + wobble));
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = b.c;
    ctx.fillRect(bx, by, 2, 2);
  }
  ctx.restore();

  // --- Layer 2: Lower Wings (Left & Right) with crimson eyespots ---
  // Left Lower Wing
  ctx.save();
  ctx.translate(-3, -2);
  ctx.rotate(0.08 - lowerFlap);
  ctx.drawImage(rig.lowerWingL, -rig.lowerWingL.width, 0);
  ctx.restore();

  // Right Lower Wing
  ctx.save();
  ctx.translate(3, -2);
  ctx.rotate(-0.08 + lowerFlap);
  ctx.drawImage(rig.lowerWingR, 0, 0);
  ctx.restore();

  // --- Layer 3: Upper Wings (Left & Right) ---
  // Left Upper Wing
  ctx.save();
  ctx.translate(-4, -9);
  ctx.rotate(0.12 - upperFlap);
  ctx.drawImage(rig.upperWingL, -rig.upperWingL.width, 0);
  ctx.restore();

  // Right Upper Wing
  ctx.save();
  ctx.translate(4, -9);
  ctx.rotate(-0.12 + upperFlap);
  ctx.drawImage(rig.upperWingR, 0, 0);
  ctx.restore();

  // --- Layer 4: Segmented Abdomen / Tail + 3 crimson-gold light rays ---
  const tailBob = Math.round(Math.sin(time * 4) * 0.6);
  ctx.drawImage(rig.abdomen, -Math.floor(rig.abdomen.width / 2), 4 + tailBob);

  // 3 delicate light rays radiating under tail tip
  const rayAlpha = alpha * (0.45 + 0.45 * Math.sin(time * 5.2));
  ctx.globalAlpha = rayAlpha;
  ctx.fillStyle = PAL.p;
  ctx.fillRect(0, 21 + tailBob, 1, 5);
  ctx.fillStyle = PAL.g;
  ctx.fillRect(-3, 20 + tailBob, 1, 3);
  ctx.fillRect(3, 20 + tailBob, 1, 3);
  ctx.globalAlpha = alpha;

  // --- Layer 5: Ornate Thorax ---
  ctx.drawImage(rig.thorax, -Math.floor(rig.thorax.width / 2), -10);

  // --- Layer 6: Head, Eyes & Antennae ---
  const headBob = Math.round(Math.sin(time * 3.5 + 1) * 0.5);
  ctx.drawImage(rig.head, -Math.floor(rig.head.width / 2), -20 + headBob);

  ctx.restore();
}
