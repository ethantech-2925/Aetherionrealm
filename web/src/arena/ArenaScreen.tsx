// Playable Sinh Tử Đài 2D Pixel PvP Prototype Screen.
// Features Desktop keyboard + Mobile Landscape Full-Screen Virtual Joystick
// & MOBA-style Radial Arc Skill Cluster, 4 Gu worm skills, Debug overlay,
// and 3 Bot AI modes (Bù nhìn / Bot AI / Skibidi 0ms Input-Read).
import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button';
import {
  ChevronLeftIcon,
  DashIcon,
  JumpIcon,
} from '../components/icons';
import { renderGuIcon } from '../components/GuLoadoutPanel';
import { playDashSfx, playHitSfx, playShieldSfx, playSlashSfx } from '../audio/sfx';
import type { SettingsState } from '../settings/store';
import { createArenaState, refillFighters, stepArena } from './engine';
import { GU_CATALOG, type GuLoadout } from './guCatalog';
import { renderArena } from './renderer';
import {
  ARENA_HEIGHT,
  ARENA_VIEW_WIDTH,
  DASH_CONFIG,
  createEmptyInput,
  type BotMode,
  type Cooldowns,
  type FighterId,
  type InputState,
} from './types';

interface ArenaScreenProps {
  settings: SettingsState;
  loadout: GuLoadout;
  onBack: () => void;
}

interface HudSnapshot {
  pHp: number;
  pQi: number;
  bHp: number;
  bQi: number;
  pCd: Cooldowns;
  winner: FighterId | null;
}

const BOT_MODE_LABEL: Record<BotMode, string> = {
  dummy: 'Bot: Bù nhìn',
  ai: 'Bot: AI Thường',
  skibidi: 'Bot: SKIBIDI (0ms)',
};

const BOT_MODE_ORDER: BotMode[] = ['dummy', 'ai', 'skibidi'];

const JOY_MAX_RADIUS = 36;
const JOY_DEADZONE = 11;

export default function ArenaScreen({ settings, loadout, onBack }: ArenaScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef(createArenaState(loadout));
  const inputRef = useRef<InputState>(createEmptyInput());
  const settingsRef = useRef(settings);

  const [botMode, setBotMode] = useState<BotMode>('ai');
  const [showDebug, setShowDebug] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const botModeRef = useRef<BotMode>(botMode);
  const debugRef = useRef<boolean>(showDebug);

  // Floating Virtual Joystick state (appears under touch on left half, dims at rest)
  const joyPointerId = useRef<number | null>(null);
  const joyOrigin = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [joyState, setJoyState] = useState<{
    active: boolean;
    baseX: number | null;
    baseY: number | null;
    knobX: number;
    knobY: number;
  }>({
    active: false,
    baseX: null,
    baseY: null,
    knobX: 0,
    knobY: 0,
  });

  const [hud, setHud] = useState<HudSnapshot>({
    pHp: 100,
    pQi: 100,
    bHp: 100,
    bQi: 100,
    pCd: { dash: 0, slot1: 0, slot2: 0, slot3: 0 },
    winner: null,
  });

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    botModeRef.current = botMode;
  }, [botMode]);

  useEffect(() => {
    debugRef.current = showDebug;
  }, [showDebug]);

  // Keyboard bindings (PC)
  useEffect(() => {
    function setKey(code: string, down: boolean) {
      const inp = inputRef.current;
      switch (code) {
        case 'KeyA':
        case 'ArrowLeft':
          inp.left = down;
          break;
        case 'KeyD':
        case 'ArrowRight':
          inp.right = down;
          break;
        case 'KeyS':
        case 'ArrowDown':
          inp.down = down;
          break;
        case 'KeyW':
        case 'ArrowUp':
        case 'Space':
          inp.jump = down;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
        case 'KeyK':
          inp.dash = down;
          break;
        case 'KeyJ':
        case 'Digit1':
          inp.slot1 = down;
          break;
        case 'KeyU':
        case 'Digit2':
          inp.slot2 = down;
          break;
        case 'KeyI':
        case 'Digit3':
          inp.slot3 = down;
          break;
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onBack();
        return;
      }
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      setKey(e.code, true);
    }

    function onKeyUp(e: KeyboardEvent) {
      setKey(e.code, false);
    }

    function onBlur() {
      inputRef.current = createEmptyInput();
    }

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [onBack]);

  // Main 60fps simulation & pixel render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudAccum = 0;
    let frameCount = 0;
    let fpsTimer = 0;
    let fps = 60;

    function loop(now: number) {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      frameCount += 1;
      fpsTimer += dt;
      if (fpsTimer >= 0.5) {
        fps = Math.round(frameCount / fpsTimer);
        frameCount = 0;
        fpsTimer = 0;
      }

      const events = stepArena(stateRef.current, inputRef.current, botModeRef.current, dt);
      if (events.slash) playSlashSfx(settingsRef.current);
      if (events.hit) playHitSfx(settingsRef.current);
      if (events.dash) playDashSfx(settingsRef.current);
      if (events.shield) playShieldSfx(settingsRef.current);

      renderArena(ctx!, stateRef.current, {
        showDebug: debugRef.current,
        fps,
        botMode: botModeRef.current,
      });

      hudAccum += dt;
      if (hudAccum >= 0.06) {
        hudAccum = 0;
        const s = stateRef.current;
        setHud({
          pHp: Math.round(s.player.hp),
          pQi: Math.round(s.player.qi),
          bHp: Math.round(s.bot.hp),
          bQi: Math.round(s.bot.qi),
          pCd: { ...s.player.cooldowns },
          winner: s.winner,
        });
      }

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function cycleBotMode() {
    setBotMode((prev) => BOT_MODE_ORDER[(BOT_MODE_ORDER.indexOf(prev) + 1) % BOT_MODE_ORDER.length]);
  }

  function handleRestart() {
    stateRef.current = createArenaState(loadout);
    inputRef.current = createEmptyInput();
  }

  function handleRefill() {
    refillFighters(stateRef.current);
  }

  // Dynamic Floating Virtual Joystick handlers (Left half of screen)
  function updateJoyFromPointer(clientX: number, clientY: number) {
    const dx = clientX - joyOrigin.current.x;
    const dy = clientY - joyOrigin.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, JOY_MAX_RADIUS);
    const angle = Math.atan2(dy, dx);
    const kx = dist > 0 ? Math.cos(angle) * clamped : 0;
    const ky = dist > 0 ? Math.sin(angle) * clamped : 0;

    setJoyState((prev) => ({ ...prev, active: true, knobX: kx, knobY: ky }));
    inputRef.current.left = kx < -JOY_DEADZONE;
    inputRef.current.right = kx > JOY_DEADZONE;
    inputRef.current.down = ky > 22;
  }

  function onJoyZoneDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    if (joyPointerId.current !== null) return;
    joyPointerId.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    const clampedX = Math.max(66, Math.min(window.innerWidth * 0.45, e.clientX));
    const clampedY = Math.max(80, Math.min(window.innerHeight - 66, e.clientY));
    joyOrigin.current = { x: clampedX, y: clampedY };
    setJoyState({ active: true, baseX: clampedX, baseY: clampedY, knobX: 0, knobY: 0 });
  }

  function onJoyZoneMove(e: React.PointerEvent<HTMLDivElement>) {
    if (joyPointerId.current !== e.pointerId) return;
    e.preventDefault();
    updateJoyFromPointer(e.clientX, e.clientY);
  }

  function onJoyZoneEnd(e: React.PointerEvent<HTMLDivElement>) {
    if (joyPointerId.current !== e.pointerId) return;
    joyPointerId.current = null;
    setJoyState({ active: false, baseX: null, baseY: null, knobX: 0, knobY: 0 });
    inputRef.current.left = false;
    inputRef.current.right = false;
    inputRef.current.down = false;
  }

  function bindTouch(key: keyof InputState) {
    return {
      onPointerDown: (e: React.PointerEvent) => {
        e.preventDefault();
        inputRef.current[key] = true;
      },
      onPointerUp: (e: React.PointerEvent) => {
        e.preventDefault();
        inputRef.current[key] = false;
      },
      onPointerLeave: () => {
        inputRef.current[key] = false;
      },
      onPointerCancel: () => {
        inputRef.current[key] = false;
      },
    };
  }

  const gu1 = GU_CATALOG[loadout.slot1];
  const gu2 = GU_CATALOG[loadout.slot2];
  const gu3 = GU_CATALOG[loadout.slot3];

  const skills: Array<{
    key: keyof Cooldowns;
    label: string;
    keyHint: string;
    qiCost: number;
    cdMax: number;
  }> = [
    { key: 'slot1', label: gu1.name, keyHint: 'J / 1', qiCost: gu1.qiCost, cdMax: gu1.cooldown },
    { key: 'slot2', label: gu2.name, keyHint: 'U / 2', qiCost: gu2.qiCost, cdMax: gu2.cooldown },
    { key: 'slot3', label: gu3.name, keyHint: 'I / 3', qiCost: gu3.qiCost, cdMax: gu3.cooldown },
    {
      key: 'dash',
      label: DASH_CONFIG.label,
      keyHint: DASH_CONFIG.keyHint,
      qiCost: DASH_CONFIG.qiCost,
      cdMax: DASH_CONFIG.cooldown,
    },
  ];

  const getSlotConfig = (key: keyof Cooldowns) => {
    if (key === 'dash') return { cooldown: DASH_CONFIG.cooldown, qiCost: DASH_CONFIG.qiCost };
    const gu = GU_CATALOG[loadout[key]];
    return { cooldown: gu.cooldown, qiCost: gu.qiCost };
  };

  const renderRadialBtn = (
    key: keyof Cooldowns,
    cls: string,
    label: string,
    icon: React.ReactNode
  ) => {
    const cd = hud.pCd[key];
    const cfg = getSlotConfig(key);
    const noQi = hud.pQi < cfg.qiCost;
    const sweepDeg = cd > 0 ? Math.min(360, (cd / cfg.cooldown) * 360) : 0;
    return (
      <button
        type="button"
        className={`radial-btn ${cls}${noQi ? ' radial-btn--noqi' : ''}${cd > 0 ? ' radial-btn--cd' : ''}`}
        aria-label={label}
        {...bindTouch(key)}
      >
        <span className="radial-btn__icon">{icon}</span>
        <span className="radial-btn__label">{label}</span>
        {cd > 0 && (
          <span
            className="radial-btn__cd"
            style={{
              background: `conic-gradient(rgba(8, 12, 18, 0.84) ${sweepDeg}deg, rgba(8, 12, 18, 0.18) ${sweepDeg}deg)`,
            }}
          >
            {cd.toFixed(1)}
          </span>
        )}
      </button>
    );
  };

  return (
    <section className="arena-shell" aria-label="Đấu Trường Sinh Tử Đài">
      {/* Top Toolbar & Bars */}
      <header className="arena-topbar">
        <div className="arena-bars">
          <div className="fighter-hud">
            <div className="fighter-hud__name">
              <span>Cổ Sư</span>
              <span>{hud.pHp} HP</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill bar-fill--hp" style={{ width: `${hud.pHp}%` }} />
            </div>
            <div className="bar-track bar-track--qi">
              <div className="bar-fill bar-fill--qi" style={{ width: `${hud.pQi}%` }} />
            </div>
          </div>

          <div className="arena-center-ctl">
            <span className="arena-vs" aria-hidden="true">
              SINH TỬ ĐÀI
            </span>
            <button
              type="button"
              className="arena-tools-toggle"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              aria-label="Mở bảng tùy chọn"
              title="Menu / Bot / Debug"
            >
              ⚙
            </button>
          </div>

          <div className="fighter-hud fighter-hud--right">
            <div className="fighter-hud__name">
              <span>{hud.bHp} HP</span>
              <span>{botMode === 'skibidi' ? 'SKIBIDI 0ms' : 'Địch Thủ'}</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill bar-fill--bot-hp" style={{ width: `${hud.bHp}%` }} />
            </div>
            <div className="bar-track bar-track--qi">
              <div className="bar-fill bar-fill--qi" style={{ width: `${hud.bQi}%` }} />
            </div>
          </div>
        </div>

        <div className={`arena-tools${toolsOpen ? ' arena-tools--open' : ''}`}>
          <Button variant="ghost" className="arena-tool-btn" onClick={onBack}>
            <ChevronLeftIcon size={15} />
            Menu
          </Button>
          <Button
            variant={botMode === 'skibidi' ? 'destructive' : 'secondary'}
            className="arena-tool-btn"
            onClick={cycleBotMode}
          >
            {BOT_MODE_LABEL[botMode]}
          </Button>
          <Button
            variant={showDebug ? 'primary' : 'secondary'}
            className="arena-tool-btn"
            onClick={() => setShowDebug((v) => !v)}
          >
            Debug
          </Button>
          <Button variant="secondary" className="arena-tool-btn" onClick={handleRefill}>
            Hồi đầy
          </Button>
          <Button variant="secondary" className="arena-tool-btn" onClick={handleRestart}>
            Đấu lại
          </Button>
        </div>
      </header>

      {/* Main 2D Pixel Canvas Stage */}
      <div className="arena-stage">
        <canvas
          ref={canvasRef}
          width={ARENA_VIEW_WIDTH}
          height={ARENA_HEIGHT}
          className="arena-canvas"
        />

        {hud.winner && (
          <div className="arena-overlay" role="status">
            <h2 className="arena-overlay__title">
              {hud.winner === 'player' ? 'Chiến Thắng!' : 'Bại Trận!'}
            </h2>
            <p className="arena-overlay__sub">
              {hud.winner === 'player'
                ? 'Bạn đã đánh bại đối thủ trên Sinh Tử Đài.'
                : botMode === 'skibidi'
                  ? 'Bot Skibidi (0ms) đã đọc vị toàn bộ chiêu thức của bạn.'
                  : 'Cổ Sư đối phương đã giành phần thắng.'}
            </p>
            <div className="confirm__actions">
              <Button variant="primary" onClick={handleRestart}>
                Đấu lại
              </Button>
              <Button variant="secondary" onClick={onBack}>
                Về Menu
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Bottom 4-Skill Hotbar */}
      <footer className="arena-bottom">
        <div className="skill-bar" aria-label="Cổ Trùng">
          {skills.map((sk) => {
            const cd = hud.pCd[sk.key];
            const noQi = hud.pQi < sk.qiCost;
            return (
              <div
                key={sk.key}
                className={`skill-slot${noQi ? ' skill-slot--noqi' : ''}${cd > 0 ? ' skill-slot--cd' : ''}`}
              >
                <div className="skill-slot__top">
                  <span className="skill-slot__key">{sk.keyHint}</span>
                  <span className="skill-slot__qi">{sk.qiCost} CN</span>
                </div>
                <span className="skill-slot__name">{sk.label}</span>
                {cd > 0 && (
                  <div className="skill-slot__mask">
                    <span>{cd.toFixed(1)}s</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="arena-keys-hint">
          Di chuyển: A / D · Nhảy: W / Space (nhảy 2 lần, S+Space tụt bục) · Dash: Shift / K · Cổ Trùng: J / U / I · Thoát: Esc
        </p>
      </footer>

      {/* Mobile Full-Screen Floating Touch Controls (Dynamic Joystick + Compact Fan Skills) */}
      <div className="mobile-hud-controls" aria-label="Điều khiển cảm ứng">
        {/* Left Half: Dynamic Floating Joystick Zone */}
        <div
          className="vjoy-zone"
          onPointerDown={onJoyZoneDown}
          onPointerMove={onJoyZoneMove}
          onPointerUp={onJoyZoneEnd}
          onPointerCancel={onJoyZoneEnd}
          aria-label="Vùng cần gạt di chuyển"
        >
          <div
            className={`vjoy${joyState.active ? ' vjoy--active' : ''}`}
            style={
              joyState.baseX !== null && joyState.baseY !== null
                ? {
                    left: `${joyState.baseX}px`,
                    top: `${joyState.baseY}px`,
                    bottom: 'auto',
                    transform: 'translate(-50%, -50%)',
                  }
                : undefined
            }
          >
            <span className="vjoy__arrow vjoy__arrow--l" aria-hidden="true">◀</span>
            <span className="vjoy__arrow vjoy__arrow--r" aria-hidden="true">▶</span>
            <span className="vjoy__arrow vjoy__arrow--d" aria-hidden="true">▼</span>
            <div
              className="vjoy__knob"
              style={{ transform: `translate3d(${joyState.knobX}px, ${joyState.knobY}px, 0)` }}
            />
          </div>
        </div>

        {/* Right Thumb: Compact Fan Skill Cluster (Nhảy & Lướt snug left, Slot 2 & Slot 3 upper arc) */}
        <div className="radial-pad" aria-label="Cụm chiêu Cổ Trùng">
          {renderRadialBtn('slot1', 'radial-btn--primary', gu1.shortName, renderGuIcon(gu1.id, 26))}
          <button
            type="button"
            className="radial-btn radial-btn--jump"
            aria-label="Nhảy"
            {...bindTouch('jump')}
          >
            <span className="radial-btn__icon">
              <JumpIcon size={20} />
            </span>
            <span className="radial-btn__label">Nhảy</span>
          </button>
          {renderRadialBtn('dash', 'radial-btn--dash', 'Lướt', <DashIcon size={20} />)}
          {renderRadialBtn('slot2', 'radial-btn--boar', gu2.shortName, renderGuIcon(gu2.id, 20))}
          {renderRadialBtn('slot3', 'radial-btn--jade', gu3.shortName, renderGuIcon(gu3.id, 20))}
        </div>
      </div>
    </section>
  );
}
