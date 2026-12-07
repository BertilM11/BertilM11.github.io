import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';

/**
 * Escenario de la muñeca: plataforma con brillo, foco de luz y una ráfaga de
 * destellos cada vez que cambia `sparkleKey` (por ejemplo al ponerse una prenda).
 */
export function Stage({ children, sparkleKey, className = '', dropzone, label, ref, style }: { children: ReactNode; sparkleKey?: string; className?: string; dropzone?: boolean; label?: string; ref?: Ref<HTMLElement>; style?: CSSProperties }) {
  const [burst, setBurst] = useState(0);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setBurst((b) => b + 1);
  }, [sparkleKey]);
  return (
    <section ref={ref} style={style} className={`stage ${className}`} data-dropzone={dropzone ? 'doll' : undefined} aria-label={label}>
      <div className="stage-light" aria-hidden="true" />
      <div className="stage-platform" aria-hidden="true" />
      {children}
      {burst > 0 && (
        <div className="stage-burst" key={burst} aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => (
            <i key={i} style={{ ['--a' as string]: `${i * 36}deg`, ['--d' as string]: `${(i % 3) * 0.05}s` }} />
          ))}
        </div>
      )}
    </section>
  );
}

/** Panel inferior (móvil) o lateral (escritorio) que se puede expandir. */
export function Sheet({ title, children, toolbar }: { title: string; children: ReactNode; toolbar?: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className={`sheet glass ${expanded ? 'expanded' : ''}`} aria-label={title}>
      <button className="sheet-handle" aria-label={expanded ? 'Reducir panel' : 'Ampliar panel'} aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
        <span />
      </button>
      <div className="sheet-head">
        <h2 className="sheet-title">{title}</h2>
        {toolbar}
      </div>
      {children}
    </section>
  );
}
