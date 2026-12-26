// Settings sub-screen (T05) — minimal and honest: one real setting (reduced
// motion override) persisted in localStorage. No backend functionality.
import { useEffect, useState } from 'react';
import Button from './Button';
import { ChevronLeftIcon } from './icons';
import { useSubScreen } from '../hooks/useSubScreen';

const MOTION_KEY = 'cm-settings-reduced-motion';

export default function SettingsPanel({ onBack }: { onBack: () => void }) {
  const panelRef = useSubScreen<HTMLElement>(onBack);
  const [reducedMotion, setReducedMotion] = useState(
    () => localStorage.getItem(MOTION_KEY) === 'on'
  );

  // Apply the override to the document root whenever it changes.
  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'on' : 'off';
  }, [reducedMotion]);

  return (
    <section className="panel" aria-labelledby="settings-title" ref={panelRef}>
      <header className="panel__header">
        <Button className="btn--back" onClick={onBack}>
          <ChevronLeftIcon />
          Menu chính
        </Button>
      </header>

      <h1 className="panel__title" id="settings-title">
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

      <footer className="panel__footer">
        <span>Phiên bản 1.0.0</span>
      </footer>
    </section>
  );
}
