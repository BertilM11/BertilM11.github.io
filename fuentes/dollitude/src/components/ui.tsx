import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { sfx } from '../audio/sfx';
import { useGame } from '../state/store';
import { Icon } from './Icon';

export function ScreenHeader({ title, icon, onBack, right }: { title: string; icon: string; onBack: () => void; right?: ReactNode }) {
  return (
    <header className="screen-header">
      <button
        className="icon-btn"
        aria-label="Volver al inicio"
        onClick={() => {
          sfx.play('whoosh');
          onBack();
        }}
      >
        <Icon name="back" />
      </button>
      <h1>
        <Icon name={icon} size={26} className="title-icon" />
        {title}
      </h1>
      <div className="header-right">{right}</div>
    </header>
  );
}

export function Modal({ title, children, onClose, actions }: { title: string; children: ReactNode; onClose: () => void; actions?: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal glass" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn small" aria-label="Cerrar" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

/* ---------- avisos ---------- */
interface Toast {
  id: number;
  text: string;
  tone: 'ok' | 'info' | 'warn';
}
const ToastCtx = createContext<(text: string, tone?: Toast['tone']) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((text: string, tone: Toast['tone'] = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2400);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.tone}`}>
            <Icon name={t.tone === 'warn' ? 'sparkle' : 'check'} size={16} /> {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);

/* ---------- destellos decorativos ---------- */
export function Sparkles({ count = 14 }: { count?: number }) {
  const { state } = useGame();
  if (!state.settings.sparkles) return null;
  return (
    <div className="sparkles" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 7) * 0.6}s`,
            transform: `scale(${0.5 + ((i * 13) % 10) / 10})`,
          }}
        />
      ))}
    </div>
  );
}

export function Coins({ value }: { value: number | 'inf' }) {
  return (
    <span className="coins">
      <span className="coin" aria-hidden="true">
        D
      </span>
      {value === 'inf' ? '∞' : value.toLocaleString('es')}
    </span>
  );
}

export function Slider({
  label,
  value,
  onChange,
  onStart,
  disabled,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  onStart?: () => void;
  disabled?: boolean;
}) {
  return (
    <label className={`slider ${disabled ? 'disabled' : ''}`}>
      <span>{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        disabled={disabled}
        onPointerDown={onStart}
        onKeyDown={onStart}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        style={{ ['--v' as string]: `${Math.round(value * 100)}%` }}
      />
      <b>{Math.round(value * 100)}%</b>
    </label>
  );
}
