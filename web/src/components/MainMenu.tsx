// Main Menu component (T06) — navigation per web/DESIGN.md §5/§7.
// Continue/Character/Cultivation stay honestly disabled (no systems yet);
// New Game and Load Game open their T06 flows. No backend invented.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Button from './Button';
import LoadGamePanel from './LoadGamePanel';
import NewGamePanel from './NewGamePanel';
import SettingsPanel from './SettingsPanel';
import { LockIcon } from './icons';

type Screen = 'menu' | 'settings' | 'new-game' | 'load-game';

interface MenuEntry {
  id: 'continue' | 'new-game' | 'load-game' | 'character' | 'cultivation' | 'settings' | 'exit';
  label: string;
  reason?: string; // honest reason rendered when the feature is unavailable
}

const ENTRIES: MenuEntry[] = [
  { id: 'continue', label: 'Tiếp tục', reason: 'Chưa có ván lưu' },
  { id: 'new-game', label: 'Ván mới' },
  { id: 'load-game', label: 'Tải game' },
  { id: 'character', label: 'Nhân vật', reason: 'Chưa có hệ thống nhân vật' },
  { id: 'cultivation', label: 'Tu luyện', reason: 'Chưa có hệ thống tu luyện' },
  { id: 'settings', label: 'Cài đặt' },
  { id: 'exit', label: 'Thoát game' },
];

export default function MainMenu() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [exitBlocked, setExitBlocked] = useState(false);
  const exitTimer = useRef<number | undefined>(undefined);

  // window.close() only works for script-opened windows — be honest when blocked.
  function handleExit() {
    window.close();
    setExitBlocked(true);
    window.clearTimeout(exitTimer.current);
    exitTimer.current = window.setTimeout(() => setExitBlocked(false), 6000);
  }

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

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

  function handleRowClick(id: MenuEntry['id']) {
    if (id === 'settings') setScreen('settings');
    else if (id === 'new-game') setScreen('new-game');
    else if (id === 'load-game') setScreen('load-game');
    else if (id === 'exit') handleExit();
  }

  function handleBack() {
    setScreen('menu');
  }

  return (
    <main className="menu-screen">
      <div className="menu-bg" aria-hidden="true">
        <div className="menu-bg__base" />
        {/* Vignette — PLACEHOLDER, OFF by default (DESIGN.md §9/§13). */}
        <div className="menu-bg__vignette" />
      </div>

      <div className="menu-column">
        {screen === 'settings' && <SettingsPanel onBack={handleBack} />}
        {screen === 'new-game' && <NewGamePanel onBack={handleBack} />}
        {screen === 'load-game' && <LoadGamePanel onBack={handleBack} />}
        {screen === 'menu' && (
          <>
            <header className="title-block">
              <p className="eyebrow">Menu chính</p>
              {/* PLACEHOLDER: game title / logotype pending brand (DESIGN.md §13) */}
              <h1 className="game-title">Tu Tiên</h1>
              <div className="ornament" aria-hidden="true">
                <span>◆</span>
              </div>
            </header>

            <nav className="menu-list" aria-label="Điều hướng chính" onKeyDown={handleNavKeyDown}>
              {ENTRIES.map((entry) => {
                const unavailable = entry.reason !== undefined;
                return (
                  <Button
                    key={entry.id}
                    className="menu-row"
                    disabled={unavailable}
                    onClick={unavailable ? undefined : () => handleRowClick(entry.id)}
                  >
                    <span>{entry.label}</span>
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

            {exitBlocked && (
              <p className="exit-message" role="status">
                Trình duyệt không cho phép đóng tab này — hãy đóng thủ công.
              </p>
            )}

            <footer className="menu-footer">
              <span>v1.0.0</span>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}
