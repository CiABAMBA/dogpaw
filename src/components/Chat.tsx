'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { dogById, shelterById } from '@/data/dogs';
import { useApp } from '@/lib/app-state';
import { DogAvatar } from './DogAvatar';
import { Icon } from './Icon';
import { BackLink, Badge, Button, Screen } from './ui';

export function Chat({ dogId }: { dogId: string }) {
  const dog = dogById(dogId)!;
  const shelter = shelterById(dog.shelterId);
  const { messages, send, isMatch, ready } = useApp();
  const [text, setText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const thread = messages[dogId] ?? [];
  const matched = isMatch(dogId);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [thread.length]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    send(dogId, t);
    setText('');
  };

  return (
    <div className="phone-shell">
      <Screen accent="sky" className="phone" style={{ height: '100dvh' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 12px', borderBottom: '1px solid var(--line)', background: 'var(--surface-raised)' }}>
          <BackLink href="/matches" label="Back to matches" />
          <DogAvatar dog={dog} size={44} />
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 20, lineHeight: '24px', fontWeight: 700 }}>{dog.name}</h1>
            <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{shelter.name}</span>
          </div>
        </header>

        <main style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {ready && !matched ? (
            <div style={{ margin: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
              <p className="page-intro">You can chat once {shelter.name} says yes to you for {dog.name}.</p>
              <Button href="/discover" variant="secondary">Back to Discover</Button>
            </div>
          ) : (
            <>
              <div style={{ alignSelf: 'center' }}><Badge tone="sun" icon="heart">You matched with {dog.name}</Badge></div>
              {thread.map((m, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: m.from === 'you' ? 'flex-end' : 'flex-start', maxWidth: '80%',
                    padding: '10px 14px', borderRadius: 18, fontSize: 15, lineHeight: '22px',
                    background: m.from === 'you' ? 'var(--accent)' : 'var(--surface-raised)',
                    color: m.from === 'you' ? 'var(--on-accent)' : 'var(--ink)',
                    borderBottomRightRadius: m.from === 'you' ? 6 : 18,
                    borderBottomLeftRadius: m.from === 'you' ? 18 : 6,
                  }}
                >
                  {m.text}
                </div>
              ))}
              {thread.length > 0 && thread[thread.length - 1].from === 'you' && (
                <p style={{ alignSelf: 'flex-end', fontSize: 12, color: 'var(--ink-muted)' }}>Sent. In this prototype the shelter doesn&apos;t reply.</p>
              )}
              <div ref={endRef} />
            </>
          )}
        </main>

        {matched && (
          <form onSubmit={submit} style={{ display: 'flex', gap: 8, padding: '10px 12px calc(10px + env(safe-area-inset-bottom, 0px))', borderTop: '1px solid var(--line)', background: 'var(--surface-raised)' }}>
            <label htmlFor="msg" className="visually-hidden">Message to {shelter.name}</label>
            <input
              id="msg" className="pm-field-input" placeholder={`Message ${shelter.name}`} autoComplete="off"
              value={text} onChange={(e) => setText(e.target.value)} style={{ flex: 1 }}
            />
            <button type="submit" className="pm-btn pm-btn-primary" aria-label="Send" style={{ width: 48, padding: 0, flex: 'none' }} disabled={!text.trim()}>
              <Icon name="send" />
            </button>
          </form>
        )}
      </Screen>
    </div>
  );
}
