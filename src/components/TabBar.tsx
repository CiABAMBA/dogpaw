'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from './Icon';
import { useApp } from '@/lib/app-state';

const ITEMS: Array<{ label: string; icon: IconName; href: string }> = [
  { label: 'Discover', icon: 'cards', href: '/discover' },
  { label: 'Matches', icon: 'chat', href: '/matches' },
  { label: 'Profile', icon: 'user', href: '/profile' },
];

/** The adopter's bottom navigation. The active tab takes the screen's accent. */
export function TabBar() {
  const path = usePathname();
  const { matchCount } = useApp();
  return (
    <nav className="pm-tabbar phone-sticky-bottom" aria-label="Main">
      {ITEMS.map((it) => {
        const active = path === it.href || path.startsWith(it.href + '/');
        return (
          <Link key={it.href} href={it.href} className="pm-tab" aria-current={active ? 'page' : undefined}>
            <span style={{ position: 'relative' }}>
              <Icon name={it.icon} size={22} />
              {it.href === '/matches' && matchCount > 0 && (
                <span
                  aria-label={`${matchCount} matches`}
                  style={{ position: 'absolute', top: -6, right: -10, minWidth: 18, height: 18, padding: '0 5px', borderRadius: 9, background: 'var(--sky)', color: 'var(--on-sky)', fontSize: 11, fontWeight: 700, lineHeight: '18px', textAlign: 'center' }}
                >
                  {matchCount}
                </span>
              )}
            </span>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
