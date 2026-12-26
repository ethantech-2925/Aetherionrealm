// Settings sub-screen (T05) — minimal and honest: one real setting (reduced
// motion override) persisted in localStorage. No backend functionality.
import { useEffect, useRef, useState } from 'react';
import Button from './Button';

const MOTION_KEY = 'cm-settings-reduced-motion';

export default function SettingsPanel({ onBack }: { onBack: () => void }) {
  const panelRef = useRef<HTMLElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => localStorage.getItem(MOTION_KEY) === 'on'
  );

  // Apply the override to the document root whenever it changes.
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'on' : 'off';
  }, [reducedMotion]);

  // Focus the first control on open; Escape = back (DESIGN.md §7).
  useEffect(() => {
    panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onBack();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onBack]);

  return (
    <section className="settings" aria-labelledby="settings-title" ref={panelRef}>
      <header className="settings__header">
        <Button className="btn--back" onClick={onBack}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Menu chính
        </Button>
      </header>

      <h1 className="settings__title" id="settings-title">
        Cài đặt
      </h1>

      <label className="settings__row">
        <span className="settings__label">
          Giảm chuyển động
          <span className="settings__hint">
            Tắt hiệu ứng di chuyển ngoài cài đặt hệ điều hành
          </span>
        </span>
        <input
          className="settings__switch"
          type="checkbox"
          checked={reducedMotion}
          onChange={(event) => {
            const next = event.target.checked;
            setReducedMotion(next);
            localStorage.setItem(MOTION_KEY, next ? 'on' : 'off');
          }}
        />
      </label>

      <footer className="settings__footer">
        <span>Phiên bản 1.0.0</span>
      </footer>
    </section>
  );
}
