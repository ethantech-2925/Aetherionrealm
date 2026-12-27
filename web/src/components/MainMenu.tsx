// Main Menu component (T08) — navigation + settings ownership + motion.
// Motion is transform/opacity-only and reduced-motion aware: pointer parallax
// (rAF-throttled), mounting panels, and CSS-only qi motes. No backend invented.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Button from './Button';
import GuLoadoutPanel from './GuLoadoutPanel';
import LoadGamePanel from './LoadGamePanel';
import NewGamePanel from './NewGamePanel';
import SettingsPanel from './SettingsPanel';
import ArenaScreen from '../arena/ArenaScreen';
import { loadGuLoadout, saveGuLoadout, type GuLoadout } from '../arena/guCatalog';
import { LockIcon, VolumeIcon, VolumeMuteIcon } from './icons';
import PixelBackground from '../scene/PixelBackground';
import { loadSettings, saveSettings, type SettingsState } from '../settings/store';
import {
  playBackSfx,
  playCicadaChimeSfx,
  playClickSfx,
  playHoverSfx,
  setAudioMuted,
  startBgm,
  updateBgmVolume,
} from '../audio/sfx';

const POEMS = [
  'Lạc phách cốc trung hàn phong xuy',
  'Xuân thu thiền minh thiếu niên quy',
  'Đãng hồn sơn xứ thạch nhân lệ',
  'Định tiên du tẩu ma hướng bắc',
  'Nghịch lưu hà thượng vạn tiên thoái',
  'Ái tình bất địch kiên trì lệ',
  'Túc mệnh thiên thành mệnh trung bại',
  'Tiên tôn hối, nhi ngã bất hối',
] as const;

type Screen = 'menu' | 'arena' | 'loadout' | 'settings' | 'new-game' | 'load-game';

interface MenuEntry {
  id: 'continue' | 'new-game' | 'load-game' | 'character' | 'cultivation' | 'settings' | 'exit';
  label: string;
  reason?: string; // honest reason rendered when the feature is unavailable
}

const ENTRIES: MenuEntry[] = [
  { id: 'continue', label: 'Vào Đấu Trường' },
  { id: 'new-game', label: 'Tạo Cổ Sư' },
  { id: 'load-game', label: 'Hồ Sơ Cổ Sư' },
  { id: 'cultivation', label: 'Cổ Trùng' },
  { id: 'settings', label: 'Cài đặt' },
  { id: 'exit', label: 'Thoát' },
];

export default function MainMenu() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [settings, setSettings] = useState<SettingsState>(() => loadSettings(localStorage));
  const [loadout, setLoadout] = useState<GuLoadout>(() => loadGuLoadout(localStorage));
  const [fullscreenActive, setFullscreenActive] = useState(false);
  const [fullscreenError, setFullscreenError] = useState<string | null>(null);
  const [exitBlocked, setExitBlocked] = useState(false);
  const [poemIndex, setPoemIndex] = useState(0);
  const [activatingId, setActivatingId] = useState<MenuEntry['id'] | null>(null);
  const [muted, setMuted] = useState(false);
  const exitTimer = useRef<number | undefined>(undefined);
  const activateTimer = useRef<number | undefined>(undefined);
  const screenRef = useRef<HTMLElement | null>(null);
  const parallaxFrame = useRef<number>(0);
  const lastTriggerIndex = useRef<number | null>(null);

  // Apply the accessibility preference globally, including on load.
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = settings.reducedMotion ? 'on' : 'off';
  }, [settings.reducedMotion]);

  // Keep fullscreen state in sync with the browser (F11/Esc included).
  useEffect(() => {
    function onFullscreenChange() {
      const active = document.fullscreenElement !== null;
      setFullscreenActive(active);
      setSettings((prev) => {
        if (prev.fullscreen === active) return prev;
        const next = { ...prev, fullscreen: active };
        saveSettings(localStorage, next);
        return next;
      });
    }
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Background parallax: pointer position → --par-x/--par-y on the screen
  // root (consumed by CSS transforms on the motes layer and ornament).
  // rAF-throttled; inert under either reduced-motion mechanism.
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const target: HTMLElement = el; // const with explicit type: narrowing survives closures
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    function onPointerMove(event: PointerEvent) {
      if (motionQuery.matches || document.documentElement.dataset.reducedMotion === 'on') return;
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      cancelAnimationFrame(parallaxFrame.current);
      parallaxFrame.current = requestAnimationFrame(() => {
        target.style.setProperty('--par-x', x.toFixed(3));
        target.style.setProperty('--par-y', y.toFixed(3));
      });
    }
    el.addEventListener('pointermove', onPointerMove);
    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(parallaxFrame.current);
    };
  }, []);

  // window.close() only works for script-opened windows — be honest when blocked.
  function handleExit() {
    window.close();
    setExitBlocked(true);
    window.clearTimeout(exitTimer.current);
    exitTimer.current = window.setTimeout(() => setExitBlocked(false), 6000);
  }

  useEffect(() => () => {
    window.clearTimeout(exitTimer.current);
    window.clearTimeout(activateTimer.current);
  }, []);

  useEffect(() => {
    if (settings.reducedMotion) return;
    const id = window.setInterval(() => {
      setPoemIndex((prev) => (prev + 1) % POEMS.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [settings.reducedMotion]);

  // Arrow keys move (skipping disabled rows), Home/End jump, Enter activates.
  function handleNavKeyDown(event: KeyboardEvent<HTMLElement>) {
    const rows = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not([disabled])')
    );
    if (rows.length === 0) return;
    const index = rows.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    if (event.key === 'ArrowDown') {
      next = index === -1 ? 0 : (index + 1) % rows.length;
    } else if (event.key === 'ArrowUp') {
      next = index === -1 ? rows.length - 1 : (index - 1 + rows.length) % rows.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = rows.length - 1;
    }
    if (next >= 0) {
      event.preventDefault();
      rows[next].focus();
    }
  }

  function openScreen(_id: MenuEntry['id'], target: Screen, rowIndex: number) {
    lastTriggerIndex.current = rowIndex;
    setScreen(target);
  }

  useEffect(() => {
    setAudioMuted(muted);
    updateBgmVolume(settings);
  }, [muted, settings]);

  function handleToggleMute() {
    startBgm(settings);
    setMuted((prev) => !prev);
  }

  function handleRowClick(id: MenuEntry['id'], rowIndex: number) {
    startBgm(settings);
    playClickSfx(settings);
    if (id === 'exit') {
      handleExit();
      return;
    }
    const target: Screen | null =
      id === 'continue'
        ? 'arena'
        : id === 'cultivation'
          ? 'loadout'
          : id === 'settings'
            ? 'settings'
            : id === 'new-game'
              ? 'new-game'
              : id === 'load-game'
                ? 'load-game'
                : null;
    if (!target) return;

    if (settings.reducedMotion) {
      openScreen(id, target, rowIndex);
      return;
    }

    setActivatingId(id);
    window.clearTimeout(activateTimer.current);
    activateTimer.current = window.setTimeout(() => {
      setActivatingId(null);
      openScreen(id, target, rowIndex);
    }, 125);
  }

  // Back to menu: return focus to the row that opened the panel (keyboard
  // continuity, DESIGN.md §7 "predictable back").
  function handleBack() {
    playBackSfx(settings);
    const rowIndex = lastTriggerIndex.current;
    lastTriggerIndex.current = null;
    setScreen('menu');
    if (rowIndex !== null) {
      requestAnimationFrame(() => {
        const rows = document.querySelectorAll<HTMLButtonElement>(
          '.menu-list button:not([disabled])'
        );
        rows[Math.min(rowIndex, rows.length - 1)]?.focus();
      });
    }
  }

  function updateSettings(patch: Partial<SettingsState>) {
    setFullscreenError(null);
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(localStorage, next);
      return next;
    });
  }

  function updateLoadout(next: GuLoadout) {
    setLoadout(next);
    saveGuLoadout(localStorage, next);
  }

  function handleToggleFullscreen() {
    setFullscreenError(null);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {
        setFullscreenError('Trình duyệt không thể thoát chế độ toàn màn hình.');
      });
    } else {
      document.documentElement
        .requestFullscreen()
        .catch(() => {
          setFullscreenError('Trình duyệt đã từ chối chế độ toàn màn hình.');
        });
    }
  }

  if (screen === 'arena') {
    return <ArenaScreen settings={settings} loadout={loadout} onBack={handleBack} />;
  }

  return (
    <main className="menu-screen" ref={screenRef}>
      <div className="menu-bg">
        <PixelBackground
          graphicsQuality={settings.graphicsQuality}
          reducedMotion={settings.reducedMotion}
          onCicadaTeleport={() => {
            startBgm(settings);
            playCicadaChimeSfx(settings);
          }}
        />
      </div>

      <Button
        variant="ghost"
        className="mute-toggle"
        onClick={handleToggleMute}
        aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
        title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
      >
        {muted ? <VolumeMuteIcon /> : <VolumeIcon />}
      </Button>

      <div className="menu-column">
        {screen === 'loadout' && (
          <GuLoadoutPanel
            loadout={loadout}
            onChange={updateLoadout}
            onEnterArena={() => setScreen('arena')}
            onBack={handleBack}
          />
        )}
        {screen === 'settings' && (
          <SettingsPanel
            settings={settings}
            fullscreenActive={fullscreenActive}
            fullscreenError={fullscreenError}
            onToggleFullscreen={handleToggleFullscreen}
            onChange={updateSettings}
            onBack={handleBack}
          />
        )}
        {screen === 'new-game' && <NewGamePanel onBack={handleBack} />}
        {screen === 'load-game' && <LoadGamePanel onBack={handleBack} />}
        {screen === 'menu' && (
          <>
            <header className="title-block">
              <h1 className="game-title">Cổ Chân Nhân</h1>
              <p className="game-subtitle">Aetherion Realm · 2D Pixel PvP</p>
              <div className="ornament" aria-hidden="true">
                <span className="ornament__glyph">春秋</span>
                <span className="ornament__diamond">◆</span>
                <span className="ornament__glyph">青茅</span>
              </div>
              <p className="menu-poem" key={poemIndex} aria-live="polite">
                “{POEMS[poemIndex]}”
              </p>
            </header>

            <div className="menu-panel">
              <span className="menu-panel__corner menu-panel__corner--tl" aria-hidden="true" />
              <span className="menu-panel__corner menu-panel__corner--tr" aria-hidden="true" />
              <span className="menu-panel__corner menu-panel__corner--bl" aria-hidden="true" />
              <span className="menu-panel__corner menu-panel__corner--br" aria-hidden="true" />

              <nav className="menu-list" aria-label="Điều hướng chính" onKeyDown={handleNavKeyDown}>
                {ENTRIES.map((entry, rowIndex) => {
                  const unavailable = entry.reason !== undefined;
                  const isActivating = activatingId === entry.id;
                  return (
                    <Button
                      key={entry.id}
                      className={`menu-row${isActivating ? ' menu-row--activating' : ''}`}
                      disabled={unavailable}
                      onMouseEnter={unavailable ? undefined : () => playHoverSfx(settings)}
                      onClick={unavailable ? undefined : () => handleRowClick(entry.id, rowIndex)}
                    >
                      <span className="menu-row__label">{entry.label}</span>
                      {unavailable && (
                        <span className="menu-row__meta">
                          <LockIcon />
                          {entry.reason}
                        </span>
                      )}
                    </Button>
                  );
                })}
              </nav>
            </div>

            {exitBlocked && (
              <p className="exit-message" role="status">
                Trình duyệt không cho phép đóng tab này — hãy đóng thủ công.
              </p>
            )}

            <footer className="menu-footer">
              <span>v1.0.0</span>
              <span className="guofeng-seal" aria-hidden="true">
                蠱
              </span>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}
