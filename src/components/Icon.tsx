export type IconName =
  | 'paw' | 'heart' | 'x' | 'info' | 'chat' | 'user' | 'home' | 'cards'
  | 'filter' | 'plus' | 'back' | 'check' | 'pin' | 'send' | 'sun' | 'moon';

const PAW = 'M12 12c-3 0-5.5 3-5.5 5.5 0 1.7 1.3 2.5 2.8 2.5 1.2 0 1.8-.6 2.7-.6s1.5.6 2.7.6c1.5 0 2.8-.8 2.8-2.5C17.5 15 15 12 12 12z';
const HEART = 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z';

function shapes(name: IconName) {
  switch (name) {
    case 'paw':
      return (<><circle cx="5" cy="10" r="2" /><circle cx="9.5" cy="5.5" r="2" /><circle cx="14.5" cy="5.5" r="2" /><circle cx="19" cy="10" r="2" /><path d={PAW} /></>);
    case 'heart': return <path d={HEART} />;
    case 'x': return <path d="M6 6l12 12M18 6L6 18" />;
    case 'info': return (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>);
    case 'chat': return <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />;
    case 'user': return (<><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>);
    case 'home': return (<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>);
    case 'cards': return <rect x="5" y="3" width="14" height="18" rx="3" />;
    case 'filter': return <path d="M4 6h16M7 12h10M10 18h4" />;
    case 'plus': return <path d="M12 5v14M5 12h14" />;
    case 'back': return <path d="M15 18l-6-6 6-6" />;
    case 'check': return <path d="M5 12.5l4.5 4.5L19 7.5" />;
    case 'pin': return (<><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>);
    case 'send': return <path d="M4 12l16-8-6 16-2.5-6.5L4 12z" />;
    case 'sun': return (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
    case 'moon': return <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />;
  }
}

export function Icon({ name, size = 20, strokeWidth = 2, filled = false, label, className }: {
  name: IconName; size?: number; strokeWidth?: number; filled?: boolean; label?: string; className?: string;
}) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round"
      className={['pm-icon', className].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
    >
      {shapes(name)}
    </svg>
  );
}
