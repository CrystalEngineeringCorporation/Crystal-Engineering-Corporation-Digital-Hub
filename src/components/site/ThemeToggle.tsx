import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n/useI18n';
import { readJSON, STORAGE_KEYS, writeJSON } from '../../lib/storage';

export type Mode = 'day' | 'night';

function initialMode(): Mode {
  const saved = readJSON<Mode | null>(STORAGE_KEYS.theme, null);
  if (saved === 'day' || saved === 'night') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

/** Day / night switch: sets <html data-mode> and remembers the choice in this browser. */
export function ThemeToggle({ full = false }: { full?: boolean }) {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>(initialMode);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'night' ? '#0e0e0d' : '#151616');
  }, [mode]);

  const next: Mode = mode === 'night' ? 'day' : 'night';
  const label = next === 'night' ? t.topbar.nightMode : t.topbar.dayMode;
  const choose = (m: Mode) => {
    writeJSON(STORAGE_KEYS.theme, m);
    setMode(m);
  };

  if (full) {
    return (
      <div className="lang-switch lang-switch--full mode-switch" role="group" aria-label={`${t.topbar.dayMode} / ${t.topbar.nightMode}`}>
        {(['day', 'night'] as const).map((m) => (
          <button key={m} type="button" className={`lang-switch__btn${mode === m ? ' is-active' : ''}`} aria-pressed={mode === m} onClick={() => choose(m)}>
            {m === 'day' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            {m === 'day' ? t.topbar.dayMode : t.topbar.nightMode}
          </button>
        ))}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`mode-toggle mode-toggle--${mode}`}
      aria-label={label}
      title={label}
      onClick={() => choose(next)}
    >
      <span className="mode-toggle__track" aria-hidden="true">
        <span className="mode-toggle__knob">{mode === 'night' ? <Moon size={14} strokeWidth={2.2} /> : <Sun size={14} strokeWidth={2.2} />}</span>
      </span>
    </button>
  );
}
