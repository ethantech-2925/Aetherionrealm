// Main Menu component (T05) — navigation per web/DESIGN.md §5/§7.
// Unavailable features get honest disabled states with a visible reason;
// no backend functionality is invented. Title is PLACEHOLDER (DESIGN.md §13).
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Button from './Button';
import SettingsPanel from './SettingsPanel';

type Screen = 'menu' | 'settings';

interface MenuEntry {
  id: 'continue' | 'new-game' | 'load-game' | 'character' | 'cultivation' | 'settings' | 'exit';
  label: string;
  reason?: string; // honest reason rendered when the feature is unavailable
}

const ENTRIES: MenuEntry[] = [
  { id: 'continue', label: 'Tiếp tục', reason: 'Chưa có ván lưu' },
  { id: 'new-game', label: 'Ván mới', reason: 'Chưa có hệ thống gameplay' },
  { id: 'load-game', label: 'Tải game', reason: 'Chưa có hệ thống lưu' },
  { id: 'character', label: 'Nhân vật', reason: 'Chưa có hệ thống nhân vật' },
  { id: 'cultivation', label: 'Tu luyện', reason: 'Chưa có hệ thống tu luyện' },
  { id: 'settings', label: 'Cài đặt' },
  { id: 'exit', label: 'Thoát game' },
];

const LockIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="9" rx="1" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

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
    else if (id === 'exit') handleExit();
  }

  return (
    <main className="menu-screen">
      <div className="menu-bg" aria-hidden="true">
        <div className="menu-bg__base" />
        {/* Vignette — PLACEHOLDER, OFF by default (DESIGN.md §9/§13). */}
        <div className="menu-bg__vignette" />
      </div>

      <div className="menu-column">
        {screen === 'settings' ? (
          <SettingsPanel onBack={() => setScreen('menu')} />
        ) : (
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
