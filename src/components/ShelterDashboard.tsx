'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { ADOPTERS, DASHBOARD_SHELTER, DOGS, dogById, shelterById } from '@/data/dogs';
import { useApp } from '@/lib/app-state';
import { Field } from './Field';
import { Icon, type IconName } from './Icon';
import { ThemeToggle } from './ThemeToggle';
import { Badge, Button, Screen } from './ui';

type NewDog = { name: string; age: string; breed: string };

const NAV: Array<{ label: string; icon: IconName; href: string }> = [
  { label: 'Overview', icon: 'home', href: '#overview' },
  { label: 'Our dogs', icon: 'paw', href: '#dogs' },
  { label: 'Interested adopters', icon: 'heart', href: '#adopters' },
];

export function ShelterDashboard() {
  const shelter = shelterById(DASHBOARD_SHELTER);
  const { decisions, decide } = useApp();
  const [added, setAdded] = useState<NewDog[]>([]);
  const [draft, setDraft] = useState<NewDog>({ name: '', age: '', breed: '' });
  const [nameError, setNameError] = useState<string | undefined>();
  const dialog = useRef<HTMLDialogElement>(null);

  const ourDogs = DOGS.filter((d) => d.shelterId === DASHBOARD_SHELTER);
  const pendingCount = ADOPTERS.filter((a) => !decisions[a.id]).length;
  const likesFor = (id: string) => ADOPTERS.filter((a) => a.dogId === id).length;

  const addDog = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim()) { setNameError('Give the dog a name'); return; }
    setAdded([...added, { name: draft.name.trim(), age: draft.age.trim() || 'Age unknown', breed: draft.breed.trim() || 'Mixed breed' }]);
    setDraft({ name: '', age: '', breed: '' });
    dialog.current?.close();
  };

  return (
    <Screen accent="teal" style={{ minHeight: '100dvh', display: 'flex', flexWrap: 'wrap' }}>
      <aside style={{ flex: '1 1 220px', maxWidth: '100%', background: 'var(--surface-raised)', borderRight: '1px solid var(--line)', padding: '28px 16px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' }}>
          <Link href="/" className="brand" style={{ fontSize: 20 }}>
            <span className="brand-tile" style={{ width: 36, height: 36 }} aria-hidden="true"><Icon name="paw" /></span>Pawmatch
          </Link>
          <ThemeToggle />
        </div>
        <nav aria-label="Shelter" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {NAV.map((n, i) => (
            <a
              key={n.href} href={n.href} aria-current={i === 0 ? 'page' : undefined}
              style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, padding: '0 12px', borderRadius: 'var(--radius-md)', textDecoration: 'none', fontSize: 14, background: i === 0 ? 'var(--accent-soft)' : 'transparent', color: i === 0 ? 'var(--ink)' : 'var(--ink-muted)', fontWeight: i === 0 ? 700 : 500 }}
            >
              <span style={{ color: i === 0 ? 'var(--accent)' : 'inherit' }}><Icon name={n.icon} /></span>{n.label}
            </a>
          ))}
        </nav>
      </aside>

      <main id="overview" style={{ flex: '999 1 560px', minWidth: 0, padding: '32px clamp(16px, 4vw, 40px)', display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 1200 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <h1 className="page-title">{shelter.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--ink-muted)' }}>
              {shelter.city} <Badge tone="success" icon="check">Verified</Badge>
            </div>
          </div>
          <Button icon="plus" onClick={() => dialog.current?.showModal()}>Add a dog</Button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          {[
            { label: 'Dogs listed', value: ourDogs.length + added.length, accent: false },
            { label: 'Adopters waiting for review', value: pendingCount, accent: true },
            { label: 'Visits booked', value: 1, accent: false },
          ].map((s) => (
            <div key={s.label} style={{ background: 'var(--surface-raised)', borderRadius: 'var(--radius-lg)', padding: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{s.label}</span>
              <span className="stat" style={{ color: s.accent ? 'var(--accent)' : undefined }}>{s.value}</span>
            </div>
          ))}
        </div>

        <section id="adopters" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <h2 className="title" style={{ fontSize: 22, lineHeight: '28px' }}>Adopters who liked your dogs</h2>
            <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>Accept to create a match and open a chat. Declined adopters aren&apos;t told why.</p>
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, background: 'var(--surface-raised)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            {ADOPTERS.map((a) => {
              const d = decisions[a.id];
              return (
                <li key={a.id} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
                  <span aria-hidden="true" style={{ flex: 'none', width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{a.name[0]}</span>
                  <div style={{ flex: '1 1 220px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 700 }}>{a.name} <span style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>liked {dogById(a.dogId)?.name}</span></span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{a.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  </div>
                  {!d && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Button variant="secondary" onClick={() => decide(a.id, 'declined')}>Decline</Button>
                      <Button icon="check" onClick={() => decide(a.id, 'accepted')}>Accept &amp; match</Button>
                    </div>
                  )}
                  {d === 'accepted' && <Badge tone="success" icon="check">Matched · chat open</Badge>}
                  {d === 'declined' && <Badge>Declined</Badge>}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="dogs" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 className="title" style={{ fontSize: 22, lineHeight: '28px' }}>Our dogs</h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
            {[...ourDogs.map((dog) => ({ key: dog.id, name: dog.name, age: dog.age, breed: dog.breed, photo: dog.photo, pos: dog.photoPosition, likes: likesFor(dog.id), draft: false })),
              ...added.map((n, i) => ({ key: `new-${i}`, name: n.name, age: n.age, breed: n.breed, photo: undefined, pos: undefined, likes: 0, draft: true }))].map((c) => (
              <li key={c.key} style={{ background: 'var(--surface-raised)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', height: 140, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
                  {c.photo ? (
                    <Image src={c.photo} alt={`Photo of ${c.name}`} fill sizes="300px" style={{ objectFit: 'cover', objectPosition: c.pos }} />
                  ) : (
                    <><Icon name="paw" size={36} />Add photos of {c.name}</>
                  )}
                </div>
                <div style={{ padding: '12px 16px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>{c.name}</span>
                    <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{c.age}</span>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>{c.breed}</span>
                  <span>
                    {c.draft ? <Badge>Draft · add photos</Badge>
                      : c.name === 'Biscuit' ? <Badge tone="success" icon="check">Visit booked</Badge>
                      : <Badge tone="accent">Listed · {c.likes} {c.likes === 1 ? 'like' : 'likes'}</Badge>}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <dialog
        ref={dialog}
        aria-labelledby="add-dog-title"
        style={{ border: 0, borderRadius: 'var(--radius-xl)', padding: 0, width: 'min(420px, calc(100vw - 32px))', background: 'var(--surface-raised)', color: 'var(--ink)', boxShadow: 'var(--shadow-card)' }}
      >
        <form onSubmit={addDog} noValidate style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 id="add-dog-title" className="title" style={{ fontSize: 22, lineHeight: '28px' }}>Add a dog</h2>
          <Field label="Name" value={draft.name} error={nameError} onChange={(e) => { setNameError(undefined); setDraft({ ...draft, name: e.target.value }); }} />
          <Field label="Age" placeholder="e.g. 2 yrs" value={draft.age} onChange={(e) => setDraft({ ...draft, age: e.target.value })} />
          <Field label="Breed" placeholder="e.g. Mixed breed" value={draft.breed} onChange={(e) => setDraft({ ...draft, breed: e.target.value })} />
          <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>The dog is saved as a draft until you add photos. In this prototype it disappears when you reload.</p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button variant="secondary" onClick={() => dialog.current?.close()}>Cancel</Button>
            <Button type="submit" icon="plus">Add dog</Button>
          </div>
        </form>
      </dialog>
    </Screen>
  );
}
