// Mobile Landscape Guard — prompts touch/mobile portrait users to rotate
// horizontally and offers a one-tap Fullscreen + Landscape Lock button.
import { useState } from 'react';
import Button from './Button';
import { RotatePhoneIcon } from './icons';

export default function LandscapeGuard() {
  const [hint, setHint] = useState<string | null>(null);

  async function handleLockLandscape() {
    setHint(null);
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      const orientation = screen.orientation as ScreenOrientation & {
        lock?: (type: string) => Promise<void>;
      };
      if (orientation?.lock) {
        await orientation.lock('landscape');
      } else {
        setHint('Hãy bật tự xoay màn hình và xoay ngang điện thoại.');
      }
    } catch {
      setHint('Trình duyệt không hỗ trợ khóa tự động — hãy xoay ngang điện thoại thủ công.');
    }
  }

  return (
    <div className="landscape-guard" role="dialog" aria-modal="true" aria-label="Xoay ngang màn hình">
      <div className="landscape-guard__card">
        <div className="landscape-guard__icon">
          <RotatePhoneIcon size={48} />
        </div>
        <h2 className="landscape-guard__title">Xoay ngang điện thoại</h2>
        <p className="landscape-guard__text">
          Cổ Chân Nhân — Sinh Tử Đài được thiết kế cho màn hình ngang để điều khiển Joystick và tung Cổ Trùng mượt nhất.
        </p>
        <Button variant="primary" onClick={handleLockLandscape}>
          Toàn màn hình &amp; Khóa ngang
        </Button>
        {hint && <p className="landscape-guard__hint">{hint}</p>}
      </div>
    </div>
  );
}
