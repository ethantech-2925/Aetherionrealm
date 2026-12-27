// Playable Sinh Tử Đài 2D Pixel PvP Prototype Screen.
// Features keyboard + mobile touch controls, 4 Gu worm skills, Debug overlay,
// and 3 Bot AI modes (Bù nhìn / Bot AI / Skibidi 0ms Input-Read).
import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button';
import { ChevronLeftIcon } from '../components/icons';
import { playDashSfx, playHitSfx, playShieldSfx, playSlashSfx } from '../audio/sfx';
import type { SettingsState } from '../settings/store';
import { createArenaState, refillFighters, stepArena } from './engine';
import { renderArena } from './renderer';
import {
  ARENA_HEIGHT,
  ARENA_WIDTH,
  SKILL_CONFIG,
  createEmptyInput,
  type BotMode,
  type Cooldowns,
  type FighterId,
  type InputState,
} from './types';

interface ArenaScreenProps {
  settings: SettingsState;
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

export default function ArenaScreen({ settings, onBack }: ArenaScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef(createArenaState());
  const inputRef = useRef<InputState>(createEmptyInput());
  const settingsRef = useRef(settings);

  const [botMode, setBotMode] = useState<BotMode>('ai');
  const [showDebug, setShowDebug] = useState(false);
  const botModeRef = useRef<BotMode>(botMode);
  const debugRef = useRef<boolean>(showDebug);

  const [hud, setHud] = useState<HudSnapshot>({
    pHp: 100,
    pQi: 100,
    bHp: 100,
    bQi: 100,
    pCd: { dash: 0, moonblade: 0, boar: 0, jade: 0 },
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
          inp.moonblade = down;
          break;
        case 'KeyU':
        case 'Digit2':
          inp.boar = down;
          break;
        case 'KeyI':
        case 'Digit3':
          inp.jade = down;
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
    stateRef.current = createArenaState();
    inputRef.current = createEmptyInput();
  }

  function handleRefill() {
    refillFighters(stateRef.current);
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

  const skills: Array<{
    key: keyof Cooldowns;
    label: string;
    keyHint: string;
    qiCost: number;
    cdMax: number;
  }> = [
    { key: 'moonblade', ...SKILL_CONFIG.moonblade, cdMax: SKILL_CONFIG.moonblade.cooldown },
    { key: 'boar', ...SKILL_CONFIG.boar, cdMax: SKILL_CONFIG.boar.cooldown },
    { key: 'jade', ...SKILL_CONFIG.jade, cdMax: SKILL_CONFIG.jade.cooldown },
    { key: 'dash', ...SKILL_CONFIG.dash, cdMax: SKILL_CONFIG.dash.cooldown },
  ];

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

          <div className="arena-vs" aria-hidden="true">
            SINH TỬ ĐÀI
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

        <div className="arena-tools">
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
          width={ARENA_WIDTH}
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

      {/* Bottom 4-Skill Hotbar (Desktop) + Touch Controls (Mobile) */}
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

        {/* Mobile Touch Controls (auto-shown on touch/narrow viewports, with live cooldowns) */}
        <div className="touch-controls" aria-label="Điều khiển cảm ứng">
          <div className="touch-row touch-row--move">
            <div className="touch-pad">
              <button type="button" className="touch-btn touch-btn--dir" {...bindTouch('left')}>
                ◀
              </button>
              <button type="button" className="touch-btn touch-btn--dir" {...bindTouch('right')}>
                ▶
              </button>
            </div>
            <button type="button" className="touch-btn touch-btn--jump" {...bindTouch('jump')}>
              Nhảy
            </button>
          </div>
          <div className="touch-row touch-row--skills">
            {skills.map((sk) => {
              const cd = hud.pCd[sk.key];
              const noQi = hud.pQi < sk.qiCost;
              return (
                <button
                  key={sk.key}
                  type="button"
                  className={`touch-btn touch-btn--skill${noQi ? ' touch-btn--noqi' : ''}`}
                  {...bindTouch(sk.key)}
                >
                  <span className="touch-btn__label">{sk.label}</span>
                  <span className="touch-btn__meta">
                    {cd > 0 ? `${cd.toFixed(1)}s` : `${sk.qiCost} CN`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </section>
  );
}
