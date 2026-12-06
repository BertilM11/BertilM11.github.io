/** Iconos de línea propios (SVG), sin emojis. */
const P: Record<string, string> = {
  hanger: 'M12 6a2 2 0 1 1 2 2c-1 .4-2 1-2 2v1 M12 11 3 17.5c-.8.6-.4 1.5.5 1.5h17c.9 0 1.3-.9.5-1.5L12 11',
  brush: 'M14 4l6 6-7.5 7.5-6-6Z M6.5 11.5 4 14c-1.5 1.5-1 4 1 5s4 .5 5-1l2-2 M15.5 5.5l3 3',
  bag: 'M5 8h14l-1 12H6Z M9 8V6a3 3 0 0 1 6 0v2',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21c1-4 4-6 8-6s7 2 8 6',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6 6 18',
  undo: 'M9 7 4 12l5 5 M4 12h10a6 6 0 0 1 0 12',
  trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13',
  check: 'M5 12l5 5 9-10',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  top: 'M8 4 4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-.5 1.5-2 2.5-4 2.5S8.5 5.5 8 4Z',
  pants: 'M7 3h10l1 18h-4l-2-11-2 11H6Z',
  dress: 'M9 3h6l-1 5 5 13H5l5-13Z',
  jacket: 'M9 3 4 6v15h5V9 M15 3l5 3v15h-5V9 M9 3l3 4 3-4',
  shoe: 'M4 8v10h16c0-3-3-4-6-5l-3-5Z M4 15h16',
  jewel: 'M12 21a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M9 4h6l2 3-5 4-5-4Z',
  glasses: 'M3 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z M13 13a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z M11 13c.6-.6 1.4-.6 2 0 M3 13 2 9 M21 13l1-4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  lips: 'M2 12c3-4 6-5 8-3 1 .6 1.4.6 2 .6s1 0 2-.6c2-2 5-1 8 3-3 4-6 6-10 6s-7-2-10-6Z M2 12h20',
  cheek: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M7 14a2.5 1.5 0 1 0 5 0 2.5 1.5 0 0 0-5 0',
  brow: 'M3 13c4-5 10-6 18-2',
  nail: 'M8 21V9a4 4 0 0 1 8 0v12 M8 13h8',
  sparkle: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z',
  cart: 'M3 4h2l2 11h11l2-8H6 M9 20a1 1 0 1 0 0-.1 M17 20a1 1 0 1 0 0-.1',
  compare: 'M12 3v18 M5 6h4v12H5Z M15 6h4v12h-4Z',
  reset: 'M4 4v6h6 M4 10a8 8 0 1 1 2 6',
  hair: 'M12 3c-5 0-8 4-8 9v9h3v-8c0-3 2-5 5-6 3 1 5 3 5 6v8h3v-9c0-5-3-9-8-9Z',
  palette: 'M12 3a9 9 0 1 0 0 18c1 0 2-1 1.5-2s0-2 1.5-2H18a3 3 0 0 0 3-3c0-6-4-11-9-11Z M7.5 11a1 1 0 1 0 0-.1 M10 7a1 1 0 1 0 0-.1 M15 7a1 1 0 1 0 0-.1',
  star: 'M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.8 6.7 19.4l1.2-6L3.4 9.3l6-.7Z',
  sound: 'M4 9h4l5-4v14l-5-4H4Z M16 9a4 4 0 0 1 0 6 M18.5 6.5a8 8 0 0 1 0 11',
  mute: 'M4 9h4l5-4v14l-5-4H4Z M17 9l5 6M22 9l-5 6',
  edit: 'M4 20h4L19 9l-4-4L4 16Z',
  play: 'M7 4l13 8-13 8Z',
};

export function Icon({ name, size = 22, className, strokeWidth = 1.8 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] ?? P.sparkle} />
    </svg>
  );
}
