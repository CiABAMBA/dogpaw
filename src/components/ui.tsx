import Link from 'next/link';
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

export type Accent = 'tangerine' | 'berry' | 'sky' | 'grape' | 'teal';

/** Wraps one whole screen and sets its accent colour. */
export function Screen({ accent = 'tangerine', className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { accent?: Accent }) {
  return <div {...rest} data-accent={accent} className={cx('pm-screen', className)}>{children}</div>;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  block?: boolean;
  icon?: IconName;
  href?: string;
};

export function Button({ variant = 'primary', size = 'md', block, icon, href, className, children, type, ...rest }: ButtonProps) {
  const cls = cx('pm-btn', `pm-btn-${variant}`, size === 'lg' && 'pm-btn-lg', block && 'pm-btn-block', className);
  const inner = (<>{icon && <Icon name={icon} />}<span>{children}</span></>);
  if (href) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type ?? 'button'} {...rest} className={cls}>{inner}</button>;
}

const ACTIONS = {
  pass: { icon: 'x' as const, label: 'Pass', size: 28, stroke: 2.4, filled: false },
  like: { icon: 'heart' as const, label: 'Like', size: 28, stroke: 1.6, filled: true },
  info: { icon: 'info' as const, label: 'More about this dog', size: 22, stroke: 2, filled: false },
};

export function ActionButton({ kind, label, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { kind: keyof typeof ACTIONS; label?: string }) {
  const a = ACTIONS[kind];
  return (
    <button type="button" {...rest} className={cx('pm-action', `pm-action-${kind}`, className)} aria-label={label ?? a.label}>
      <Icon name={a.icon} size={a.size} strokeWidth={a.stroke} filled={a.filled} />
    </button>
  );
}

export function Chip({ selected, icon, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; icon?: IconName }) {
  return (
    <button type="button" {...rest} className={cx('pm-chip', className)} aria-pressed={selected ? 'true' : 'false'}>
      {selected ? <Icon name="check" size={16} strokeWidth={2.4} /> : icon ? <Icon name={icon} size={16} /> : null}
      {children}
    </button>
  );
}

export type BadgeTone = 'neutral' | 'accent' | 'solid' | 'sun' | 'success' | 'danger' | 'scrim';

export function Badge({ tone = 'neutral', icon, className, children }: { tone?: BadgeTone; icon?: IconName; className?: string; children: ReactNode }) {
  return (
    <span className={cx('pm-badge', `pm-badge-${tone}`, className)}>
      {icon && <Icon name={icon} size={14} strokeWidth={2.4} />}
      {children}
    </span>
  );
}

export function BackLink({ href, label = 'Back' }: { href: string; label?: string }) {
  return (
    <Link href={href} aria-label={label} className="pm-icon-btn">
      <Icon name="back" />
    </Link>
  );
}

export function Brand({ size = 22, href = '/' }: { size?: number; href?: string }) {
  return (
    <Link href={href} className="brand" style={{ fontSize: size }}>
      <span className="brand-tile" aria-hidden="true"><Icon name="paw" size={22} /></span>
      Pawmatch
    </Link>
  );
}
