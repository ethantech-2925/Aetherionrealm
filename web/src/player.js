import * as THREE from 'three';
import { COLORS, PLAYER_CONFIG as C, REALMS } from './data.js';
import { clamp, damp, dampAngle, TAU } from './utils.js';

/** Kiếm tu do người chơi điều khiển: mô hình low-poly, di chuyển, va chạm và animation thủ tục. */
export class Player {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'KiemTu';
    scene.add(this.group);
    this.model = new THREE.Group();
    this.group.add(this.model);
    this.radius = C.radius;
    this.facing = Math.PI;
    this.attackFacing = Math.PI;
    this.velX = 0; this.velZ = 0;
    this.walkPhase = 0;
    this.tmp = new THREE.Vector3();
    this.buildModel();
    this.resetAt(0, 6.5);
  }

  buildModel() {
    const M = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.04, flatShading: true, ...extra });
    const mats = {
      robe: M('#d8ecf1', { roughness: 0.85 }), robeShade: M('#8eb6c3', { roughness: 0.9 }),
      inner: M('#226575', { roughness: 0.8 }), skin: M('#f0c7a0', { roughness: 0.8 }),
      hair: M('#16232b', { roughness: 0.6 }), gold: M(COLORS.gold, { roughness: 0.35, metalness: 0.65, emissive: 0x3a2608, emissiveIntensity: 0.35 }),
      boot: M('#27373f', { roughness: 0.85 }), ink: M('#0e171d', { roughness: 0.7 }),
      blade: new THREE.MeshStandardMaterial({ color: 0xd9fcff, emissive: 0x5ad9d4, emissiveIntensity: 1.45, roughness: 0.22, metalness: 0.55, flatShading: true }),
    };
    this.mats = mats;

    // Thân, áo choàng, thắt lưng.
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.52, 0.86, 8), mats.robe);
    robe.position.y = 0.62; this.model.add(robe);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.66, 0.36), mats.robe);
    torso.position.y = 1.18; this.model.add(torso);
    const lapelL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.025), mats.inner);
    lapelL.position.set(-0.12, 1.2, 0.186); lapelL.rotation.z = -0.26; this.model.add(lapelL);
    const lapelR = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.025), mats.inner);
    lapelR.position.set(0.12, 1.2, 0.186); lapelR.rotation.z = 0.26; this.model.add(lapelR);
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.13, 0.4), mats.gold);
    sash.position.y = 0.9; this.model.add(sash);
    const knot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.1), mats.gold);
    knot.position.set(0.12, 0.85, 0.23); this.model.add(knot);
    const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), mats.inner);
    pendant.position.set(-0.16, 0.77, 0.24); this.model.add(pendant);

    // Đầu, tóc búi, trâm vàng.
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), mats.skin);
    head.position.y = 1.71; this.model.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.275, 12, 9), mats.hair);
    hair.position.set(0, 1.78, -0.03); hair.scale.set(1, 0.9, 1); this.model.add(hair);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.125, 9, 7), mats.hair);
    bun.position.set(0, 2.04, -0.09); this.model.add(bun);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.62, 5), mats.gold);
    pin.rotation.z = Math.PI / 2; pin.position.set(0, 2.03, -0.09); this.model.add(pin);
    const pinTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.gold);
    pinTip.position.set(0.35, 2.03, -0.09); this.model.add(pinTip);
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.035, 0.025), mats.ink);
      eye.position.set(side * 0.092, 1.72, 0.234); this.model.add(eye);
    }

    // Hai chân có khớp háng.
    this.legs = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.2, 0.72, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.56, 0.23), mats.robeShade);
      leg.position.y = -0.27; pivot.add(leg);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.23, 0.35), mats.boot);
      boot.position.set(0, -0.61, 0.06); pivot.add(boot);
      this.model.add(pivot); this.legs.push(pivot);
    }

    // Hai tay có khớp vai; tay phải cầm kiếm.
    this.arms = [];
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.39, 1.39, 0);
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.18), mats.robe);
      sleeve.position.y = -0.25; pivot.add(sleeve);
      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.1, 0.19), mats.inner);
      cuff.position.y = -0.48; pivot.add(cuff);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), mats.skin);
      hand.position.y = -0.56; pivot.add(hand);
      this.model.add(pivot); this.arms.push(pivot);
    }
    this.leftArm = this.arms[0];
    this.rightArm = this.arms[1];

    // Thanh kiếm: cán ở bàn tay, lưỡi kéo dài theo cánh tay.
    const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 6), mats.gold);
    hilt.rotation.x = Math.PI / 2; hilt.position.set(0, -0.58, 0.08); this.rightArm.add(hilt);
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.12), mats.gold);
    guard.position.set(0, -0.58, 0.21); this.rightArm.add(guard);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.075, 1.08, 0.045), mats.blade);
    blade.rotation.x = -Math.PI / 2; blade.position.set(0, -0.58, 0.76); this.rightArm.add(blade);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.25, 4), mats.blade);
    tip.rotation.x = Math.PI / 2; tip.position.set(0, -0.58, 1.42); this.rightArm.add(tip);

    this.model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

    // Vòng hào quang dưới chân.
    const auraMat = new THREE.MeshBasicMaterial({ color: COLORS.cyan, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    this.aura = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.86, 36), auraMat);
    this.aura.rotation.x = -Math.PI / 2; this.aura.position.y = 0.035; this.group.add(this.aura);
    this.auraMat = auraMat;
  }

  resetAt(x, z) {
    this.group.position.set(x, 0.06, z);
    this.group.visible = true;
    this.facing = Math.PI; this.attackFacing = Math.PI; this.group.rotation.y = this.facing;
    this.velX = 0; this.velZ = 0; this.walkPhase = 0;
    this.invuln = 0; this.attackCooldown = 0; this.attackT = 0; this.skillCooldown = 0;
    this.hitFlash = 0; this.dead = false;
    this.level = 1; this.xp = 0; this.realmIndex = 0; this.gems = 0;
    this.maxHp = C.baseHp; this.hp = this.maxHp; this.maxMp = C.baseMp; this.mp = this.maxMp; this.atk = C.baseAtk;
    this.model.rotation.set(0, 0, 0);
    this.model.position.set(0, 0, 0);
  }

  recalcStats() {
    const oldMaxHp = this.maxHp;
    this.level = 1 + Math.floor(this.xp / C.xpPerLevel);
    this.maxHp = C.baseHp + (this.level - 1) * C.hpPerLevel;
    this.maxMp = C.baseMp + (this.level - 1) * C.mpPerLevel;
    this.atk = C.baseAtk + (this.level - 1) * C.atkPerLevel;
    return { oldMaxHp };
  }

  addXp(amount) {
    const oldLevel = this.level;
    const oldMaxHp = this.maxHp;
    this.xp += amount;
    this.recalcStats();
    const leveled = this.level > oldLevel;
    if (leveled) {
      this.hp = this.maxHp;
      this.mp = this.maxMp;
    } else {
      this.hp = Math.min(this.maxHp, this.hp + Math.max(0, this.maxHp - oldMaxHp));
    }
    return { leveled, oldLevel, newLevel: this.level };
  }

  attackPower() { return this.atk * REALMS[this.realmIndex].mult; }
  realm() { return REALMS[this.realmIndex]; }
  canBreakthrough() { return this.realmIndex < REALMS.length - 1 && this.xp >= REALMS[this.realmIndex + 1].threshold; }
  nextRealm() { return REALMS[Math.min(this.realmIndex + 1, REALMS.length - 1)]; }

  breakthrough() {
    if (!this.canBreakthrough()) return null;
    this.realmIndex++;
    this.hp = this.maxHp; this.mp = this.maxMp;
    this.auraMat.color.setHex(this.realm().color);
    return this.realm();
  }

  heal(amount) { this.hp = Math.min(this.maxHp, this.hp + amount); }
  restoreMp(amount) { this.mp = Math.min(this.maxMp, this.mp + amount); }

  takeDamage(amount) {
    if (this.invuln > 0 || this.dead) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invuln = C.invulnTime;
    this.hitFlash = 0.24;
    if (this.hp <= 0) this.dead = true;
    return true;
  }

  startAttack(facing) {
    if (this.attackCooldown > 0 || this.dead) return false;
    this.attackCooldown = C.attackCooldown;
    this.attackT = C.attackAnim;
    this.attackFacing = facing;
    this.facing = facing;
    this.group.rotation.y = facing;
    return true;
  }

  update(dt, time, moveX, moveZ, sprint) {
    if (this.dead) { this.updateAnimation(dt, time, 0, false); return; }
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.skillCooldown = Math.max(0, this.skillCooldown - dt);
    this.attackT = Math.max(0, this.attackT - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);
    this.restoreMp(C.mpRegen * dt);

    const len = Math.hypot(moveX, moveZ);
    const moving = len > 0.01;
    let nx = 0, nz = 0;
    if (moving) { nx = moveX / len; nz = moveZ / len; }
    const speed = C.moveSpeed * (sprint ? C.sprintMult : 1) * (this.attackT > 0 ? 0.72 : 1);
    this.velX = damp(this.velX, nx * speed, 14, dt);
    this.velZ = damp(this.velZ, nz * speed, 14, dt);

    this.tmp.set(this.group.position.x + this.velX * dt, this.group.position.y, this.group.position.z + this.velZ * dt);
    this.world.resolveCircle(this.tmp, this.radius);
    this.group.position.x = this.tmp.x; this.group.position.z = this.tmp.z;
    // Nội suy độ cao địa hình rất nhẹ để nhân vật không lơ lửng.
    this.group.position.y = 0.06;

    let desired = this.facing;
    if (this.attackT > 0) desired = this.attackFacing;
    else if (moving) desired = Math.atan2(nx, nz);
    this.facing = dampAngle(this.facing, desired, this.attackT > 0 ? 30 : 14, dt);
    this.group.rotation.y = this.facing;

    this.updateAnimation(dt, time, clamp(Math.hypot(this.velX, this.velZ) / C.moveSpeed, 0, 1.5), moving);
  }

  updateAnimation(dt, time, moveAmt, moving) {
    const mov = clamp(moveAmt, 0, 1);
    if (moving) this.walkPhase += dt * (8.5 + mov * 3.2);
    const swing = Math.sin(this.walkPhase);
    if (this.attackT > 0) {
      const p = 1 - this.attackT / C.attackAnim;
      this.rightArm.rotation.x = 0.6 - p * 2.55;
      this.rightArm.rotation.z = 0.16 - Math.sin(p * Math.PI) * 0.28;
      this.leftArm.rotation.x = -0.2 + Math.sin(p * Math.PI) * 0.45;
      this.leftArm.rotation.z = -0.12;
      this.model.rotation.y = Math.sin(p * Math.PI) * 0.34;
      this.model.position.y = Math.sin(p * Math.PI) * 0.045;
    } else {
      this.rightArm.rotation.x = -0.38 + swing * 0.14 * mov;
      this.rightArm.rotation.z = 0.10;
      this.leftArm.rotation.x = -swing * 0.62 * mov;
      this.leftArm.rotation.z = -0.10;
      this.model.rotation.y = damp(this.model.rotation.y, 0, 16, dt);
      this.model.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.07 * mov + Math.sin(time * 2.2) * 0.012;
    }
    this.legs[0].rotation.x = swing * 0.78 * mov;
    this.legs[1].rotation.x = -swing * 0.78 * mov;
    // Hào quang và nhấp nháy khi trúng đòn.
    this.aura.rotation.z += dt * 0.8;
    const pulse = 0.24 + Math.sin(time * 3) * 0.07;
    this.auraMat.opacity = this.hitFlash > 0 ? 0.8 : pulse;
    this.auraMat.color.lerp(new THREE.Color(this.hitFlash > 0 ? COLORS.red : this.realm().color), clamp(dt * 10, 0, 1));
    this.aura.scale.setScalar(1 + Math.sin(time * 2.4) * 0.06);
  }
}
