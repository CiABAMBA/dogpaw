'use client';

import Link from 'next/link';
import { shelterById } from '@/data/dogs';
import { useApp } from '@/lib/app-state';
import { DogAvatar } from './DogAvatar';
import { Icon } from './Icon';
import { TabBar } from './TabBar';
import { Badge, Button, Screen } from './ui';

function timeLabel(at: number) {
  const d = new Date(at);
  const today = new Date();
  return d.toDateString() === today.toDateString()
    ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString([], { weekday: 'short' });
}

export function MatchesList() {
  const { matches, pending, messages, ready } = useApp();
  const empty = ready && matches.length === 0 && pending.length === 0;

  return (
    <div className="phone-shell">
      <Screen accent="sky" className="phone">
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '48px 20px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <h1 className="page-title">Matches</h1>
            <p className="page-intro">Dogs whose shelter said yes to you too.</p>
          </div>

          {empty && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 32, textAlign: 'center' }}>
              <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="heart" size={32} />
              </span>
              <h2 className="title">No matches yet</h2>
              <p className="page-intro">Like a few dogs on Discover. When a shelter says yes to you too, the chat opens here.</p>
              <Button href="/discover" icon="cards">Start swiping</Button>
            </div>
          )}

          {(matches.length > 0 || pending.length > 0) && (
            <div style={{ padding: '16px 20px 8px', display: 'flex', gap: 16, overflowX: 'auto' }}>
              {matches.map((d) => (
                <Link key={d.id} href={`/matches/${d.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 72, textDecoration: 'none', color: 'var(--ink)', paddingTop: 4 }}>
                  <DogAvatar dog={d} size={64} ring />
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</span>
                </Link>
              ))}
              {pending.map((d) => (
                <div key={d.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 72 }}>
                  <span style={{ width: 72, height: 72, borderRadius: '50%', border: '2px dashed var(--line-strong)', padding: 3, display: 'flex' }}>
                    <DogAvatar dog={d} size={62} faded />
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Pending</span>
                </div>
              ))}
            </div>
          )}

          {(matches.length > 0 || pending.length > 0) && (
            <>
              <h2 className="section-label" style={{ padding: '16px 20px 8px' }}>Messages</h2>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {matches.map((d) => {
                  const thread = messages[d.id] ?? [];
                  const last = thread[thread.length - 1];
                  const unread = last?.from === 'shelter';
                  return (
                    <li key={d.id}>
                      <Link href={`/matches/${d.id}`} style={{ display: 'flex', gap: 12, padding: '14px 20px', borderBottom: '1px solid var(--line)', textDecoration: 'none', color: 'var(--ink)' }}>
                        <DogAvatar dog={d} size={52} />
                        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                            <span style={{ fontSize: 15, fontWeight: 700 }}>{d.name} <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>· {shelterById(d.shelterId).name}</span></span>
                            {last && <span style={{ fontSize: 12, color: 'var(--ink-muted)', flex: 'none' }}>{timeLabel(last.at)}</span>}
                          </span>
                          <span style={{ fontSize: 14, lineHeight: '20px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {last ? `${last.from === 'you' ? 'You: ' : ''}${last.text}` : 'Say hi to start the conversation.'}
                          </span>
                          <span>{unread ? <Badge tone="accent">New message</Badge> : <Badge tone="success" icon="check">Matched</Badge>}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                {pending.map((d) => (
                  <li key={d.id} style={{ display: 'flex', gap: 12, padding: '14px 20px', borderBottom: '1px solid var(--line)' }}>
                    <DogAvatar dog={d} size={52} faded />
                    <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span style={{ fontSize: 15, fontWeight: 700 }}>{d.name} <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>· {shelterById(d.shelterId).name}</span></span>
                      <span style={{ fontSize: 14, lineHeight: '20px' }}>You liked {d.name}. The shelter is reviewing your profile.</span>
                      <span><Badge>Waiting for shelter</Badge></span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </main>
        <TabBar />
      </Screen>
    </div>
  );
}
