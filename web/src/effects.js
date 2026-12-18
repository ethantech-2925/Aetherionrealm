import * as THREE from 'three';
import { rand, TAU, clamp } from './utils.js';

function makeDotTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.3)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Hiệu ứng hạt, vòng sáng và vệt kiếm. Không phụ thuộc asset ngoài. */
export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.dotTexture = makeDotTexture();
    this.bursts = [];
    this.rings = [];
    this.slashes = [];
    this.ringGeometry = new THREE.RingGeometry(0.84, 1, 48);
    this.slashGeometry = new THREE.RingGeometry(2.05, 3.55, 28, 1, -1.05, 2.1);
  }

  spawnBurst(pos, color = 0x64e3d0, opts = {}) {
    const count = opts.count ?? 14;
    const speed = opts.speed ?? 4.2;
    const life = opts.life ?? 0.6;
    const size = opts.size ?? 0.55;
    const gravity = opts.gravity ?? -6.5;
    const upBias = opts.upBias ?? 1.2;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x + rand(-0.15, 0.15);
      positions[i * 3 + 1] = pos.y + rand(0, 0.25);
      positions[i * 3 + 2] = pos.z + rand(-0.15, 0.15);
      const theta = rand(0, TAU);
      const s = speed * rand(0.35, 1);
      velocities[i * 3] = Math.cos(theta) * s;
      velocities[i * 3 + 1] = rand(0.5, upBias) * speed;
      velocities[i * 3 + 2] = Math.sin(theta) * s;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      map: this.dotTexture, color, size, transparent: true, opacity: 1,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    this.bursts.push({ points, geo, mat, positions, velocities, age: 0, life, gravity, count });
  }

  spawnRing(pos, color = 0xf5c86b, opts = {}) {
    const startRadius = opts.startRadius ?? 0.6;
    const endRadius = opts.endRadius ?? 5.5;
    const duration = opts.duration ?? 0.7;
    const startOpacity = opts.opacity ?? 0.9;
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: startOpacity, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this.ringGeometry, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, (opts.y ?? 0.12), pos.z);
    mesh.scale.setScalar(startRadius);
    mesh.renderOrder = 3;
    this.scene.add(mesh);
    this.rings.push({ mesh, mat, age: 0, duration, startRadius, endRadius, startOpacity });
  }

  spawnSlash(pos, facing, color = 0x9af5e8) {
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.95, side: THREE.DoubleSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(this.slashGeometry, mat);
    mesh.rotation.x = -Math.PI / 2;
    const holder = new THREE.Group();
    holder.position.set(pos.x, pos.y, pos.z);
    holder.rotation.y = facing - Math.PI / 2;
    holder.add(mesh);
    holder.scale.setScalar(0.85);
    holder.renderOrder = 4;
    this.scene.add(holder);
    this.slashes.push({ holder, mat, age: 0, duration: 0.26 });
  }

  update(dt) {
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const k = clamp(b.age / b.life, 0, 1);
      for (let j = 0; j < b.count; j++) {
        b.velocities[j * 3 + 1] += b.gravity * dt;
        b.positions[j * 3] += b.velocities[j * 3] * dt;
        b.positions[j * 3 + 1] += b.velocities[j * 3 + 1] * dt;
        b.positions[j * 3 + 2] += b.velocities[j * 3 + 2] * dt;
      }
      b.geo.attributes.position.needsUpdate = true;
      b.mat.opacity = Math.pow(1 - k, 1.4);
      if (b.age >= b.life) {
        this.scene.remove(b.points);
        b.geo.dispose();
        b.mat.dispose();
        this.bursts.splice(i, 1);
      }
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      const k = clamp(r.age / r.duration, 0, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      r.mesh.scale.setScalar(r.startRadius + (r.endRadius - r.startRadius) * ease);
      r.mat.opacity = r.startOpacity * (1 - k);
      if (r.age >= r.duration) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.rings.splice(i, 1);
      }
    }

    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.age += dt;
      const k = clamp(s.age / s.duration, 0, 1);
      s.holder.scale.setScalar(0.78 + 0.32 * k);
      s.holder.rotation.z = (k - 0.5) * 0.28;
      s.mat.opacity = 0.95 * (1 - k) * (0.55 + 0.45 * Math.sin(k * Math.PI));
      if (s.age >= s.duration) {
        this.scene.remove(s.holder);
        s.mat.dispose();
        this.slashes.splice(i, 1);
      }
    }
  }

  clear() {
    for (const b of this.bursts) { this.scene.remove(b.points); b.geo.dispose(); b.mat.dispose(); }
    for (const r of this.rings) { this.scene.remove(r.mesh); r.mat.dispose(); }
    for (const s of this.slashes) { this.scene.remove(s.holder); s.mat.dispose(); }
    this.bursts = []; this.rings = []; this.slashes = [];
  }
}
