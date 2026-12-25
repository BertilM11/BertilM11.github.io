/** Logotipo DANITUDE (antes DOLLITUDE; misma tipografía con acabado cromado rosa). */
export function Logo({ size = 'lg', subtitle = 'Fashion Studio' }: { size?: 'sm' | 'md' | 'lg'; subtitle?: string }) {
  return (
    <div className={`logo logo-${size}`}>
      <span className="logo-swoosh" aria-hidden="true" />
      <h1 className="logo-word" data-text="Danitude">
        Danitude
      </h1>
      <span className="logo-sub">{subtitle}</span>
      <svg className="logo-star" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l2.6 6.6 7 .6-5.3 4.6 1.6 6.9L12 17l-5.9 3.7 1.6-6.9L2.4 9.2l7-.6Z" />
      </svg>
    </div>
  );
}
