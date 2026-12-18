import * as THREE from 'three';
import { COLORS, WORLD_CONFIG } from './data.js';
import { mulberry32, rand, TAU, clamp, lerp } from './utils.js';

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.75)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Thế giới Huyền Sơn: địa hình, đền cổ, hồ nước, cây đá, tinh thể và thảo dược. */
export class World {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    this.root.name = 'HuyenSonWorld';
    scene.add(this.root);
    this.colliders = [];
    this.herbs = [];
    this.rng = mulberry32(20261218);
    this.glowTexture = makeGlowTexture();
    this.mats = this.createMaterials();
    this.geos = {};
    this.ripples = [];
    this.crystalLights = [];
    this.lanternLights = [];
    this.motes = null;

    this.buildLights();
    this.buildSky();
    this.buildGround();
    this.buildShrine();
    this.buildPond();
    this.buildRocks();
    this.buildTrees();
    this.buildCrystals();
    this.buildHerbs();
    this.buildMotes();
  }

  createMaterials() {
    const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0.02, flatShading: true, ...extra });
    return {
      stone: std(COLORS.stone), stoneDark: std(COLORS.stoneDark),
      wood: std(COLORS.wood), woodDark: std(COLORS.woodDark, { roughness: 0.95 }),
      roof: std(COLORS.roof, { roughness: 0.7 }), roofEdge: std(COLORS.roofEdge, { roughness: 0.65 }),
      gold: std(COLORS.gold, { roughness: 0.32, metalness: 0.65, emissive: 0x4c3410, emissiveIntensity: 0.5 }),
      rock: std('#425b62', { roughness: 0.95 }),
      rockLight: std('#60777a', { roughness: 0.92 }),
      trunk: std(COLORS.woodDark, { roughness: 1 }),
      leafDark: std('#194c35'), leafMid: std('#26694b'), leafLight: std('#3b8758'),
      leafGold: std('#5c7c38'),
      water: new THREE.MeshStandardMaterial({ color: COLORS.water, roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.8 }),
      ripples: new THREE.MeshBasicMaterial({ color: 0xb6f0ff, transparent: true, opacity: 0.45, depthWrite: false }),
      crystal: std(0x55ddd2, { roughness: 0.18, metalness: 0.22, emissive: 0x2ebdae, emissiveIntensity: 1.8 }),
      crystalPurple: std(0xb698ff, { roughness: 0.2, metalness: 0.22, emissive: 0x6f4fd8, emissiveIntensity: 1.7 }),
      lantern: new THREE.MeshBasicMaterial({ color: 0xffd58a }),
      herb: new THREE.MeshBasicMaterial({ color: 0x99ffbd }),
      herbDark: new THREE.MeshStandardMaterial({ color: 0x2e8f67, emissive: 0x134a38, emissiveIntensity: 0.6, roughness: 0.7 }),
      lily: std('#347e5e', { roughness: 0.8 }),
      banner: std('#7f2b2d', { roughness: 0.9, side: THREE.DoubleSide }),
    };
  }

  addCollider(x, z, r) { this.colliders.push({ x, z, r }); }
  isBlocked(x, z, margin = 0) {
    for (const c of this.colliders) {
      if (Math.hypot(x - c.x, z - c.z) < c.r + margin) return true;
    }
    return false;
  }

  resolveCircle(pos, radius) {
    for (const c of this.colliders) {
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const d = Math.hypot(dx, dz);
      const minD = c.r + radius;
      if (d < minD) {
        if (d < 0.0001) { pos.x += minD; }
        else { const push = (minD - d) / d; pos.x += dx * push; pos.z += dz * push; }
      }
    }
    const limit = WORLD_CONFIG.walkRadius - radius;
    const d0 = Math.hypot(pos.x, pos.z);
    if (d0 > limit) { pos.x *= limit / d0; pos.z *= limit / d0; }
    return pos;
  }

  findOpenSpot(radius = 1.2) {
    for (let i = 0; i < 100; i++) {
      const a = rand(0, TAU);
      const r = Math.sqrt(rand(WORLD_CONFIG.spawnMinRadius ** 2, WORLD_CONFIG.spawnMaxRadius ** 2));
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!this.isBlocked(x, z, radius)) return { x, z };
    }
    return { x: 10, z: 10 };
  }

  buildLights() {
    const hemi = new THREE.HemisphereLight(0xa9d8ff, 0x1b2b20, 1.1);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe1a6, 2.5);
    sun.position.set(15, 26, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -25; sun.shadow.camera.right = 25;
    sun.shadow.camera.top = 25; sun.shadow.camera.bottom = -25;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 85;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.025;
    this.scene.add(sun);
    this.sun = sun;
    const rim = new THREE.DirectionalLight(0x5ab7d8, 0.8);
    rim.position.set(-18, 12, -17);
    this.scene.add(rim);
  }

  buildSky() {
    // Mặt trăng lớn phía sau đền, không bị sương che.
    const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff0c2, fog: false });
    const moon = new THREE.Mesh(new THREE.SphereGeometry(4.6, 24, 16), moonMat);
    moon.position.set(-25, 20, -34);
    this.root.add(moon);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(5.4, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe7a5, transparent: true, opacity: 0.12, fog: false, depthWrite: false }));
    halo.position.copy(moon.position);
    this.root.add(halo);

    // Sao trời thưa.
    const starGeo = new THREE.BufferGeometry();
    const count = 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = this.rng() * TAU;
      const r = 55 + this.rng() * 22;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = 12 + this.rng() * 38;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xd4ebff, size: 0.42, transparent: true, opacity: 0.8, depthWrite: false, fog: false, map: this.glowTexture, sizeAttenuation: true, blending: THREE.AdditiveBlending }));
    stars.frustumCulled = false;
    this.root.add(stars);
  }

  buildGround() {
    const size = WORLD_CONFIG.groundSize, seg = 72;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cDark = new THREE.Color('#173a34'), cLight = new THREE.Color('#346350'), cDirt = new THREE.Color('#6a6145'), cRock = new THREE.Color('#364e52');
    const tmp = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), z = pos.getZ(i);
      const r = Math.hypot(x, z);
      const n = Math.sin(x * 0.36 + z * 0.21) * 0.5 + Math.sin(z * 0.48 - x * 0.17) * 0.5;
      let y = n * 0.055;
      if (r > 23) {
        const h = r - 23;
        y += Math.pow(h, 1.32) * 0.47 + h * Math.max(0, n) * 0.16;
      }
      // Vùng đường mòn và sân đền hơi phẳng, màu đất son.
      const onPath = Math.abs(x) < 1.7 + Math.sin(z * 0.5) * 0.35 && z > -9 && z < 23;
      const aroundShrine = Math.hypot(x, z + 11.5) < 5.1;
      if (r > 23 && !onPath) {
        // vách núi đá
        y += 0.1;
      }
      pos.setY(i, y);
      if (onPath || aroundShrine) tmp.copy(cDirt).lerp(cLight, clamp(0.25 + n * 0.12, 0, 1));
      else tmp.copy(cDark).lerp(cLight, clamp(0.52 + n * 0.28 + Math.sin(x * 0.17) * 0.1, 0, 1));
      if (r > 25) tmp.lerp(cRock, clamp((r - 25) / 8, 0, 1));
      colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, flatShading: true });
    const ground = new THREE.Mesh(geo, mat);
    ground.receiveShadow = true;
    this.root.add(ground);

    // Những phiến đá lát đường mòn.
    const slabGeo = new THREE.BoxGeometry(1.1, 0.08, 0.75);
    for (let z = 18; z > -7; z -= 1.18) {
      const slab = new THREE.Mesh(slabGeo, this.rng() > 0.5 ? this.mats.stone : this.mats.stoneDark);
      slab.position.set(Math.sin(z * 0.55) * 0.35 + rand(-0.22, 0.22), 0.035, z);
      slab.rotation.y = rand(-0.16, 0.16);
      slab.scale.set(rand(0.8, 1.14), 1, rand(0.7, 1));
      slab.receiveShadow = true;
      this.root.add(slab);
    }
  }

  buildShrine() {
    const { x: sx, z: sz } = WORLD_CONFIG.shrine;
    const root = new THREE.Group();
    root.position.set(sx, 0, sz);
    this.root.add(root);
    this.shrineRoot = root;
    const add = (mesh, shadow = true) => { mesh.castShadow = shadow; mesh.receiveShadow = true; root.add(mesh); return mesh; };

    // Bệ đá nhiều tầng.
    const base = add(new THREE.Mesh(new THREE.CylinderGeometry(3.75, 4.15, 0.5, 8), this.mats.stoneDark));
    base.position.y = 0.25;
    const tier = add(new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.3, 0.42, 8), this.mats.stone));
    tier.position.y = 0.7;

    // Tam cấp phía trước.
    for (let i = 0; i < 3; i++) {
      const step = add(new THREE.Mesh(new THREE.BoxGeometry(4.4 - i * 0.3, 0.16, 0.72), this.mats.stone));
      step.position.set(0, 0.08 + i * 0.16, 4.75 - i * 0.46);
    }

    // 6 cột trụ.
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + Math.PI / 6;
      const col = add(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.32, 4.25, 8), this.mats.wood));
      col.position.set(Math.cos(a) * 2.65, 3.0, Math.sin(a) * 2.65);
      const cap = add(new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.22, 0.82), this.mats.gold));
      cap.position.set(Math.cos(a) * 2.65, 5.1, Math.sin(a) * 2.65);
      const foot = add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.26, 8), this.mats.stone));
      foot.position.set(Math.cos(a) * 2.65, 1.02, Math.sin(a) * 2.65);
    }

    // Mái cong xếp tầng (hình chóp tứ giác xoay 45°).
    const roofSpecs = [[4.35, 1.25, 5.4], [3.28, 1.05, 6.48], [2.25, 1.15, 7.52]];
    for (const [r, h, y] of roofSpecs) {
      const roof = add(new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), this.mats.roof));
      roof.position.y = y; roof.rotation.y = Math.PI / 4; roof.scale.z = 0.88;
      const band = add(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.02, 0.12, 4), this.mats.roofEdge), false);
      band.position.y = y - h / 2 + 0.04; band.rotation.y = Math.PI / 4; band.scale.z = 0.88;
    }
    const orb = add(new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 8), this.mats.gold));
    orb.position.y = 8.28;
    const spire = add(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.85, 6), this.mats.gold));
    spire.position.y = 8.85;

    // Đèn lồng hai bên cửa và ánh sáng ấm.
    for (const side of [-1, 1]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), this.mats.lantern);
      lantern.position.set(side * 2.15, 3.35, 3.05);
      root.add(lantern);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.65, 5), this.mats.woodDark);
      cord.position.set(side * 2.15, 3.72, 3.05);
      root.add(cord);
      const light = new THREE.PointLight(COLORS.warm, 22, 10, 2);
      light.position.set(side * 2.15, 3.3, 3.1);
      root.add(light);
      this.lanternLights.push(light);
    }

    // Rèm biển hai bên và bàn thờ giữa đền.
    for (const side of [-1, 1]) {
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.75), this.mats.banner);
      banner.position.set(side * 1.45, 3.7, 1.8);
      banner.rotation.y = side * 0.38;
      root.add(banner);
      const seal = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), this.mats.gold);
      seal.position.set(side * 1.45, 3.8, 1.84);
      root.add(seal);
    }
    const altar = add(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.72, 0.9), this.mats.stoneDark));
    altar.position.set(0, 1.27, -0.5);
    const flameCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), this.mats.gold);
    flameCore.position.set(0, 1.95, -0.5);
    root.add(flameCore);
    const flameLight = new THREE.PointLight(0xffd68c, 26, 11, 2);
    flameLight.position.set(0, 2.4, -0.5);
    root.add(flameLight);
    this.lanternLights.push(flameLight);

    this.addCollider(sx, sz, 4.25);
    // Cột đèn đá hai bên đường dẫn vào đền.
    for (const side of [-1, 1]) {
      const px = side * 4.9, pz = -6.0;
      const post = add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.7, 6), this.mats.stoneDark));
      post.position.set(px, 0.85, pz);
      const cap = add(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.38, 4), this.mats.roof));
      cap.position.set(px, 1.95, pz); cap.rotation.y = Math.PI / 4;
      const glow = add(new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), this.mats.lantern), false);
      glow.position.set(px, 1.68, pz);
      this.addCollider(px, pz, 0.4);
    }
  }

  buildPond() {
    const { x, z, radius } = WORLD_CONFIG.pond;
    const water = new THREE.Mesh(new THREE.CircleGeometry(radius, 48), this.mats.water);
    water.rotation.x = -Math.PI / 2; water.position.set(x, 0.075, z);
    this.root.add(water);
    // Bờ đá vụn.
    const borderGeo = new THREE.DodecahedronGeometry(0.36, 0);
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU + rand(-0.1, 0.1);
      const stone = new THREE.Mesh(borderGeo, this.rng() > 0.5 ? this.mats.rock : this.mats.rockLight);
      stone.position.set(x + Math.cos(a) * (radius + 0.15), 0.16, z + Math.sin(a) * (radius + 0.15));
      stone.scale.set(rand(0.7, 1.4), rand(0.5, 0.9), rand(0.7, 1.2));
      stone.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
      stone.castShadow = true; stone.receiveShadow = true;
      this.root.add(stone);
    }
    // Lá sen.
    const padGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.035, 10);
    for (let i = 0; i < 6; i++) {
      const a = rand(0, TAU), rr = rand(0.5, radius - 0.55);
      const pad = new THREE.Mesh(padGeo, this.mats.lily);
      pad.position.set(x + Math.cos(a) * rr, 0.11, z + Math.sin(a) * rr);
      pad.scale.setScalar(rand(0.62, 1.05));
      pad.rotation.y = rand(0, TAU);
      this.root.add(pad);
    }
    // Gợn nước đồng tâm.
    const ringGeo = new THREE.RingGeometry(0.86, 1, 40);
    for (let i = 0; i < 3; i++) {
      const mat = this.mats.ripples.clone();
      const r = new THREE.Mesh(ringGeo, mat);
      r.rotation.x = -Math.PI / 2; r.position.set(x, 0.09, z); r.scale.setScalar(0.4 + i * 0.8);
      this.root.add(r);
      this.ripples.push({ mesh: r, mat, phase: i / 3 });
    }
    this.addCollider(x, z, radius);
  }

  buildRocks() {
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    for (let i = 0; i < 24; i++) {
      let x, z, ok = false;
      for (let tries = 0; tries < 30 && !ok; tries++) {
        const a = rand(0, TAU), r = rand(7, 22.2);
        x = Math.cos(a) * r; z = Math.sin(a) * r;
        const onPath = Math.abs(x) < 2.4 && z > -8 && z < 22;
        ok = !onPath && !this.isBlocked(x, z, 1.2);
      }
      if (!ok || x === undefined) continue;
      const scale = rand(0.45, 1.35);
      const rock = new THREE.Mesh(rockGeo, i % 2 ? this.mats.rock : this.mats.rockLight);
      rock.position.set(x, 0.28 + scale * 0.25, z);
      rock.scale.set(scale * rand(0.8, 1.15), scale * rand(0.6, 1), scale * rand(0.8, 1.15));
      rock.rotation.set(rand(-0.35, 0.35), rand(0, TAU), rand(-0.35, 0.35));
      rock.castShadow = true; rock.receiveShadow = true;
      this.root.add(rock);
      this.addCollider(x, z, scale * 0.68);
    }
  }

  buildTrees() {
    const trunkGeo = new THREE.CylinderGeometry(0.19, 0.33, 2.25, 6);
    const coneGeos = [
      new THREE.ConeGeometry(1.45, 1.6, 7), new THREE.ConeGeometry(1.16, 1.45, 7),
      new THREE.ConeGeometry(0.86, 1.32, 7), new THREE.ConeGeometry(0.54, 1.16, 7),
    ];
    const leafMats = [this.mats.leafDark, this.mats.leafMid, this.mats.leafLight, this.mats.leafGold];
    let count = 0;
    for (let tries = 0; tries < 260 && count < 28; tries++) {
      const a = rand(0, TAU), r = rand(7.2, 22.0);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(x) < 3.1 && z > -9) continue;
      if (this.isBlocked(x, z, 1.35)) continue;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const scale = rand(0.8, 1.35);
      g.scale.setScalar(scale);
      g.rotation.y = rand(0, TAU);
      const trunk = new THREE.Mesh(trunkGeo, this.mats.trunk);
      trunk.position.y = 1.1; trunk.castShadow = true; trunk.receiveShadow = true; g.add(trunk);
      const mat = leafMats[count % leafMats.length];
      for (let i = 0; i < 4; i++) {
        const leaf = new THREE.Mesh(coneGeos[i], i === 3 ? this.mats.leafLight : mat);
        leaf.position.y = 2.25 + i * 0.64;
        leaf.rotation.y = i * 0.7;
        leaf.castShadow = i < 2; leaf.receiveShadow = true;
        g.add(leaf);
      }
      this.root.add(g);
      this.addCollider(x, z, 0.62 * scale);
      count++;
    }
    // Bụi cỏ và hoa nhỏ trang trí (không va chạm).
    const grassGeo = new THREE.ConeGeometry(0.08, 0.55, 4);
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x3e8961, roughness: 1, flatShading: true });
    for (let i = 0; i < 180; i++) {
      const a = rand(0, TAU), r = rand(3.5, 22.5);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(x) < 1.4 && z > -9) continue;
      if (this.isBlocked(x, z, 0.05)) continue;
      const tuft = new THREE.Mesh(grassGeo, grassMat);
      tuft.position.set(x, 0.25, z);
      tuft.scale.setScalar(rand(0.7, 1.4)); tuft.rotation.z = rand(-0.3, 0.3);
      this.root.add(tuft);
    }
  }

  buildCrystals() {
    const geo = new THREE.OctahedronGeometry(0.62, 0);
    const spots = [[-8.5, 6.2, 0], [7.2, -5.5, 1], [-12.8, -3.4, 0], [13.6, 9.8, 1]];
    for (const [x, z, variant] of spots) {
      if (this.isBlocked(x, z, 0.5)) continue;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const mat = variant ? this.mats.crystalPurple : this.mats.crystal;
      const pedestal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), this.mats.rock);
      pedestal.position.y = 0.3; pedestal.scale.set(1.2, 0.55, 1.05); pedestal.castShadow = true; pedestal.receiveShadow = true; g.add(pedestal);
      const heights = [1.2, 0.85, 0.64];
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(geo, mat);
        c.position.set((i - 1) * 0.36, 0.8 + heights[i] * 0.2, (i % 2 ? 0.18 : -0.12));
        c.scale.set(0.6 * heights[i], heights[i], 0.6 * heights[i]);
        c.rotation.z = (i - 1) * 0.22; c.rotation.y = i * 0.9;
        c.castShadow = true; g.add(c);
      }
      const light = new THREE.PointLight(variant ? 0x8f78ff : 0x61e6db, 12, 8.5, 2);
      light.position.set(0, 1.6, 0); g.add(light);
      this.crystalLights.push(light);
      this.root.add(g);
      this.addCollider(x, z, 0.75);
    }
  }

  buildHerbs() {
    const spots = [[-5.8, 8.6], [5.8, 10.2], [-10.5, -1.2], [11.4, -1.8], [-3.6, 16.2], [3.9, 17.1], [-15.2, 8.5]];
    const stemGeo = new THREE.CylinderGeometry(0.035, 0.055, 0.55, 5);
    const leafGeo = new THREE.SphereGeometry(0.24, 8, 6);
    const orbGeo = new THREE.SphereGeometry(0.12, 8, 6);
    let idx = 0;
    for (const [x, z] of spots) {
      if (this.isBlocked(x, z, 0.45)) continue;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const stem = new THREE.Mesh(stemGeo, this.mats.herbDark); stem.position.y = 0.3; g.add(stem);
      for (let i = 0; i < 3; i++) {
        const leaf = new THREE.Mesh(leafGeo, this.mats.herb);
        const a = i / 3 * TAU;
        leaf.position.set(Math.cos(a) * 0.25, 0.58, Math.sin(a) * 0.25);
        leaf.scale.set(1.0, 0.28, 0.6); leaf.rotation.y = a; g.add(leaf);
      }
      const orb = new THREE.Mesh(orbGeo, this.mats.herb); orb.position.y = 0.82; g.add(orb);
      const glow = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.58, 24), new THREE.MeshBasicMaterial({ color: COLORS.herb, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.rotation.x = -Math.PI / 2; glow.position.y = 0.08; g.add(glow);
      g.traverse(o => { if (o.isMesh) o.castShadow = false; });
      this.root.add(g);
      this.herbs.push({ group: g, x, z, cooldown: 0, active: true, phase: idx * 1.37, baseY: 0 });
      idx++;
    }
  }

  buildMotes() {
    const count = 240;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = this.rng() * TAU, r = Math.sqrt(this.rng()) * 22;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = 0.5 + this.rng() * 5.6;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.PointsMaterial({ color: 0x9ff3e3, size: 0.55, map: this.glowTexture, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    this.motes = new THREE.Points(geo, mat);
    this.motes.frustumCulled = false;
    this.root.add(this.motes);
  }

  update(dt, time) {
    if (this.motes) {
      this.motes.rotation.y += dt * 0.012;
      this.motes.position.y = Math.sin(time * 0.35) * 0.28;
    }
    for (const r of this.ripples) {
      r.phase = (r.phase + dt * 0.13) % 1;
      r.mesh.scale.setScalar(0.4 + r.phase * 3.0);
      r.mat.opacity = 0.45 * (1 - r.phase);
    }
    for (const h of this.herbs) {
      if (!h.active) continue;
      h.group.position.y = Math.sin(time * 2.0 + h.phase) * 0.06;
      h.group.rotation.y += dt * 0.35;
    }
    for (const l of this.lanternLights) l.intensity = 22 + Math.sin(time * 4.1 + l.id) * 2.5;
    for (const l of this.crystalLights) l.intensity = 11 + Math.sin(time * 2.3 + l.id) * 2.2;
  }
}
