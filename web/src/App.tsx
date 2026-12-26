// Main Menu layout (T03) — visual structure only.
// New Game / Load Game / Settings functionality is a later task; buttons are
// intentionally inert. Title text is PLACEHOLDER pending brand/logotype
// (web/DESIGN.md §13). No external assets invented — background is flat
// ink-900 per T02 (vignette OFF by default).

export default function App() {
  return (
    <main className="menu-screen">
      <div className="menu-column">
        <header className="title-block">
          <p className="eyebrow">Menu chính</p>
          {/* PLACEHOLDER: game title / logotype pending brand (DESIGN.md §13) */}
          <h1 className="game-title">Tu Tiên</h1>
          <div className="ornament" aria-hidden="true">
            <span>◆</span>
          </div>
        </header>

        <nav className="menu-list" aria-label="Điều hướng chính">
          <button type="button" className="menu-row">
            Ván mới
          </button>
          <button type="button" className="menu-row">
            Tải game
          </button>
          <button type="button" className="menu-row">
            Cài đặt
          </button>
        </nav>

        <footer className="menu-footer">
          <span>v1.0.0</span>
        </footer>
      </div>
    </main>
  );
}
