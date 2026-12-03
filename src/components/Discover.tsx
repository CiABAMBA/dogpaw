'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { DOGS, shelterById, type Dog } from '@/data/dogs';
import { useApp } from '@/lib/app-state';
import { DogCard } from './DogCard';
import { Icon } from './Icon';
import { TabBar } from './TabBar';
import { ThemeToggle } from './ThemeToggle';
import { ActionButton, Badge, Button, Screen } from './ui';

const THRESHOLD = 110;

type Fly = { dir: 'like' | 'pass' } | null;

export function Discover() {
  const { deck, like, pass, resetDeck, ready, profile, passed } = useApp();
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [fly, setFly] = useState<Fly>(null);
  const [match, setMatch] = useState<Dog | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [info, setInfo] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  const current = deck[0];
  const next = deck[1];

  const commit = useCallback((dir: 'like' | 'pass') => {
    if (!current || fly) return;
    setInfo(false);
    setFly({ dir });
    window.setTimeout(() => {
      if (dir === 'like') {
        const matched = like(current.id);
        if (matched) setMatch(current);
        else setToast(`Liked! ${shelterById(current.shelterId).name} will look at your profile.`);
      } else {
        pass(current.id);
      }
      setFly(null);
      setDrag({ x: 0, y: 0, active: false });
    }, 220);
  }, [current, fly, like, pass]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (match || (el && ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))) return;
      if (e.key === 'ArrowRight') commit('like');
      if (e.key === 'ArrowLeft') commit('pass');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commit, match]);

  const onDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (fly) return;
    start.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ x: 0, y: 0, active: true });
  };
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.3, active: true });
  };
  const onUp = () => {
    if (!start.current) return;
    start.current = null;
    if (drag.x > THRESHOLD) commit('like');
    else if (drag.x < -THRESHOLD) commit('pass');
    else setDrag({ x: 0, y: 0, active: false });
  };

  const x = fly ? (fly.dir === 'like' ? 600 : -600) : drag.x;
  const transform = `translate(${x}px, ${drag.y}px) rotate(${x / 18}deg)`;
  const transition = drag.active && !fly ? 'none' : 'transform .22s ease-out';
  const hint = x > 40 ? 'like' : x < -40 ? 'pass' : null;
  const position = current ? `${DOGS.length - deck.length + 1} of ${DOGS.length} nearby` : undefined;

  return (
    <div className="phone-shell">
      <Screen accent="berry" className="phone" style={{ height: '100dvh', overflow: 'hidden' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px' }}>
          <Link href="/" className="brand" style={{ fontSize: 20 }}>
            <span style={{ color: 'var(--accent)' }}><Icon name="paw" size={24} /></span>Pawmatch
          </Link>
          <div style={{ display: 'flex', gap: 8 }}>
            <ThemeToggle />
            <Link href="/profile" className="pm-icon-btn" aria-label="Your preferences"><Icon name="filter" /></Link>
          </div>
        </header>

        {ready && !profile && (
          <p style={{ margin: '0 16px 8px', padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--accent-soft)', fontSize: 14 }}>
            Shelters decide faster when they know your home. <Link href="/adopt" style={{ fontWeight: 700 }}>Tell them about it</Link>
          </p>
        )}

        <main style={{ flex: 1, minHeight: 0, position: 'relative', margin: '4px 16px 0' }}>
          {!ready ? null : current ? (
            <>
              {next && (
                <DogCard dog={next} aria-hidden="true" style={{ position: 'absolute', inset: 0, transform: 'scale(.95) translateY(10px)', opacity: 0.7 }} />
              )}
              <DogCard
                key={current.id}
                dog={current}
                position={position}
                priority
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                style={{ position: 'absolute', inset: 0, transform, transition, touchAction: 'none', cursor: drag.active ? 'grabbing' : 'grab', userSelect: 'none' }}
              />
              {hint && (
                <div aria-hidden="true" style={{ position: 'absolute', top: 60, [hint === 'like' ? 'left' : 'right']: 20, transform: `rotate(${hint === 'like' ? -12 : 12}deg)`, pointerEvents: 'none' }}>
                  <Badge tone={hint === 'like' ? 'solid' : 'neutral'} icon={hint === 'like' ? 'heart' : 'x'}>
                    <span style={{ fontSize: 16 }}>{hint === 'like' ? 'Like' : 'Pass'}</span>
                  </Badge>
                </div>
              )}
              {info && (
                <div role="dialog" aria-label={`About ${current.name}`} style={{ position: 'absolute', left: 12, right: 12, bottom: 12, padding: 16, borderRadius: 'var(--radius-lg)', background: 'var(--surface-raised)', boxShadow: 'var(--shadow-card)', display: 'flex', flexDirection: 'column', gap: 8, zIndex: 3 }}>
                  <strong style={{ fontSize: 15 }}>{shelterById(current.shelterId).name}</strong>
                  <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
                    {shelterById(current.shelterId).city} · {current.distanceKm} km away. Liking {current.name} sends your home profile to the shelter. If they say yes too, you can chat and book a visit.
                  </p>
                  <Button variant="ghost" onClick={() => setInfo(false)} style={{ alignSelf: 'flex-end' }}>Close</Button>
                </div>
              )}
            </>
          ) : (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, textAlign: 'center', padding: 24 }}>
              <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="paw" size={36} />
              </span>
              <h1 className="title">You&apos;ve met every dog nearby</h1>
              <p className="page-intro">New dogs arrive at shelters every week. Meanwhile, check your matches or look again at the dogs you passed.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
                <Button href="/matches" block icon="chat">See your matches</Button>
                {passed.length > 0 && <Button variant="secondary" block onClick={resetDeck}>Show the dogs I passed</Button>}
              </div>
            </div>
          )}
        </main>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '18px 0 14px' }}>
          <ActionButton kind="pass" onClick={() => commit('pass')} disabled={!current} />
          <ActionButton kind="info" onClick={() => setInfo((v) => !v)} disabled={!current} aria-expanded={info} />
          <ActionButton kind="like" onClick={() => commit('like')} disabled={!current} />
        </div>

        <TabBar />

        <div role="status" aria-live="polite" style={{ position: 'absolute', left: 16, right: 16, bottom: 96, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
          {toast && (
            <span style={{ padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--scrim)', color: 'var(--on-scrim)', fontSize: 14, fontWeight: 600 }}>{toast}</span>
          )}
        </div>

        {match && (
          <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)', display: 'flex', alignItems: 'flex-end', zIndex: 10 }}>
            <div role="dialog" aria-modal="true" aria-labelledby="match-title" style={{ width: '100%', background: 'var(--surface-raised)', borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0', padding: '28px 20px 36px', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', textAlign: 'center' }}>
              <div style={{ position: 'relative', width: 96, height: 96 }}>
                {match.photo ? (
                  <Image src={match.photo} alt={match.name} fill sizes="96px" style={{ borderRadius: '50%', objectFit: 'cover', objectPosition: match.photoPosition, boxShadow: '0 0 0 4px var(--sun)' }} />
                ) : (
                  <span style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--sun)', color: 'var(--on-sun)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="heart" size={40} filled /></span>
                )}
                <span style={{ position: 'absolute', right: -4, bottom: -4, width: 36, height: 36, borderRadius: '50%', background: 'var(--sun)', color: 'var(--on-sun)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="heart" size={18} filled strokeWidth={1.5} />
                </span>
              </div>
              <h2 id="match-title" className="display">It&apos;s a match!</h2>
              <p style={{ fontSize: 15, lineHeight: '22px', color: 'var(--ink-muted)' }}>
                {shelterById(match.shelterId).name} thinks your home is a good fit for {match.name}. Say hi and book a visit.
              </p>
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Button href={`/matches/${match.id}`} size="lg" block icon="chat">Send a message</Button>
                <Button variant="ghost" block onClick={() => setMatch(null)} autoFocus>Keep swiping</Button>
              </div>
            </div>
          </div>
        )}
      </Screen>
    </div>
  );
}
