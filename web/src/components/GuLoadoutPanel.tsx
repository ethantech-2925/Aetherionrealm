// Gu Worm Loadout Panel — switch presets or customize 3 active Gu slots.
import { useState } from 'react';
import Button from './Button';
import {
  BoarFistIcon,
  ChevronLeftIcon,
  FlyingSwordIcon,
  JadeShieldIcon,
  MoonBladeIcon,
  SwordWaveIcon,
} from './icons';
import { useSubScreen } from '../hooks/useSubScreen';
import {
  ALL_GU_IDS,
  GU_CATALOG,
  LOADOUT_PRESETS,
  type GuLoadout,
  type GuSkillId,
} from '../arena/guCatalog';

interface GuLoadoutPanelProps {
  loadout: GuLoadout;
  onChange: (next: GuLoadout) => void;
  onEnterArena: () => void;
  onBack: () => void;
}

type SlotKey = keyof GuLoadout;

const SLOT_META: Array<{ key: SlotKey; label: string; keyHint: string }> = [
  { key: 'slot1', label: 'Ô 1 · Chính', keyHint: 'J / 1' },
  { key: 'slot2', label: 'Ô 2 · Phụ', keyHint: 'U / 2' },
  { key: 'slot3', label: 'Ô 3 · Thủ', keyHint: 'I / 3' },
];

export function renderGuIcon(id: GuSkillId, size = 20) {
  switch (id) {
    case 'moonblade':
      return <MoonBladeIcon size={size} />;
    case 'flying_sword':
      return <FlyingSwordIcon size={size} />;
    case 'boar':
      return <BoarFistIcon size={size} />;
    case 'sword_wave':
      return <SwordWaveIcon size={size} />;
    case 'jade':
      return <JadeShieldIcon size={size} />;
  }
}

function isSameLoadout(a: GuLoadout, b: GuLoadout) {
  return a.slot1 === b.slot1 && a.slot2 === b.slot2 && a.slot3 === b.slot3;
}

export default function GuLoadoutPanel({
  loadout,
  onChange,
  onEnterArena,
  onBack,
}: GuLoadoutPanelProps) {
  const panelRef = useSubScreen<HTMLElement>(onBack);
  const [activeSlot, setActiveSlot] = useState<SlotKey>('slot1');

  function equipGu(id: GuSkillId) {
    // If the Gu worm is already in another slot, swap cleanly so all 3 slots stay unique.
    const next: GuLoadout = { ...loadout };
    const existingSlot = (Object.keys(next) as SlotKey[]).find((k) => next[k] === id);
    if (existingSlot && existingSlot !== activeSlot) {
      next[existingSlot] = next[activeSlot];
    }
    next[activeSlot] = id;
    onChange(next);
  }

  return (
    <section className="panel loadout-panel" aria-labelledby="loadout-title" ref={panelRef}>
      <header className="panel__header">
        <Button variant="ghost" className="btn--back" onClick={onBack}>
          <ChevronLeftIcon />
          Quay lại
        </Button>
      </header>

      <h1 className="panel__title" id="loadout-title">
        Cổ Trùng · Không Khiếu
      </h1>

      {/* Quick Presets */}
      <div className="loadout-presets" role="group" aria-label="Bộ Cổ Trùng mẫu">
        {LOADOUT_PRESETS.map((preset) => {
          const active = isSameLoadout(loadout, preset.loadout);
          return (
            <button
              key={preset.id}
              type="button"
              className={`loadout-preset${active ? ' loadout-preset--active' : ''}`}
              onClick={() => onChange({ ...preset.loadout })}
            >
              <span className="loadout-preset__name">{preset.name}</span>
              <span className="loadout-preset__sub">{preset.subtitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active 3-Slot Selector */}
      <div className="loadout-slots" role="tablist" aria-label="3 Ô Cổ Trùng xuất chiến">
        {SLOT_META.map((slot) => {
          const gu = GU_CATALOG[loadout[slot.key]];
          const isSelected = activeSlot === slot.key;
          return (
            <button
              key={slot.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`loadout-slot${isSelected ? ' loadout-slot--active' : ''}`}
              onClick={() => setActiveSlot(slot.key)}
            >
              <span className="loadout-slot__meta">
                <span>{slot.label}</span>
                <span className="loadout-slot__key">[{slot.keyHint}]</span>
              </span>
              <span className="loadout-slot__gu">
                <span className="loadout-slot__icon">{renderGuIcon(gu.id, 18)}</span>
                <span className="loadout-slot__name">{gu.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 5 Gu Worms Catalog */}
      <div className="gu-grid" aria-label="Danh sách Cổ Trùng">
        {ALL_GU_IDS.map((id) => {
          const gu = GU_CATALOG[id];
          const equippedSlot = SLOT_META.find((s) => loadout[s.key] === id);
          const isCurrentSlot = loadout[activeSlot] === id;
          const isImmortal = gu.rank === 'Thất Chuyển';
          return (
            <button
              key={id}
              type="button"
              className={`gu-card${isCurrentSlot ? ' gu-card--selected' : ''}${isImmortal ? ' gu-card--immortal' : ''}`}
              onClick={() => equipGu(id)}
            >
              <div className="gu-card__head">
                <span className="gu-card__title">
                  <span className="gu-card__icon">{renderGuIcon(id, 18)}</span>
                  <span>{gu.name}</span>
                </span>
                <span className={`gu-badge${isImmortal ? ' gu-badge--immortal' : ''}`}>
                  {gu.rank}
                </span>
              </div>
              <p className="gu-card__desc">{gu.description}</p>
              <div className="gu-card__stats">
                <span>{gu.path}</span>
                <span>{gu.qiCost} CN</span>
                <span>CD {gu.cooldown}s</span>
                {equippedSlot && (
                  <span className="gu-card__equipped">Đang gắn {equippedSlot.label.split(' · ')[0]}</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="loadout-footer">
        <Button variant="primary" onClick={onEnterArena}>
          Vào Đấu Trường ngay
        </Button>
      </div>
    </section>
  );
}
