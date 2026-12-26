// Main Menu component (T04) — composition + keyboard navigation per
// web/DESIGN.md §5/§7. New Game / Load Game / Settings functionality is a
// later task; items are intentionally inert. Title text is PLACEHOLDER
// pending brand/logotype (DESIGN.md §13).
import { type KeyboardEvent } from 'react';
import Button from './Button';

const MENU_ITEMS = ['Ván mới', 'Tải game', 'Cài đặt'] as const;

// Arrow keys move, Home/End jump, Enter activates (native button behavior).
function handleNavKeyDown(event: KeyboardEvent<HTMLElement>) {
  const rows = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button'));
  const index = rows.indexOf(document.activeElement as HTMLButtonElement);
  let next = -1;
  if (event.key === 'ArrowDown') next = (index + 1) % rows.length;
  else if (event.key === 'ArrowUp') next = (index - 1 + rows.length) % rows.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = rows.length - 1;
  if (next >= 0) {
    event.preventDefault();
    rows[next].focus();
  }
}

export default function MainMenu() {
  return (
    <main className="menu-screen">
      <div className="menu-bg" aria-hidden="true">
        <div className="menu-bg__base" />
        {/* Vignette layer — PLACEHOLDER, OFF by default until art direction
            is approved (DESIGN.md §9/§13). Enable when approved. */}
        <div className="menu-bg__vignette" />
      </div>

      <div className="menu-column">
        <header className="title-block">
          <p className="eyebrow">Menu chính</p>
          {/* PLACEHOLDER: game title / logotype pending brand (DESIGN.md §13) */}
          <h1 className="game-title">Tu Tiên</h1>
          <div className="ornament" aria-hidden="true">
            <span>◆</span>
          </div>
        </header>

        <nav className="menu-list" aria-label="Điều hướng chính" onKeyDown={handleNavKeyDown}>
          {MENU_ITEMS.map((label) => (
            <Button key={label} className="menu-row">
              {label}
            </Button>
          ))}
        </nav>

        <footer className="menu-footer">
          <span>v1.0.0</span>
        </footer>
      </div>
    </main>
  );
}
