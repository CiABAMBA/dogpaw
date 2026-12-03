import { AdopterForm } from '@/components/AdopterForm';
import { BackLink, Screen } from '@/components/ui';

export const metadata = { title: 'Tell shelters about your home — Pawmatch' };

export default function AdopterSignup() {
  return (
    <div className="phone-shell">
      <Screen accent="tangerine" className="phone">
        <main className="phone-pad">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BackLink href="/" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-muted)' }}>Step 2 of 3</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--accent)' }} />
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--accent)' }} />
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--line)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h1 className="page-title">Tell shelters about your home</h1>
            <p className="page-intro">Shelters see this when you like one of their dogs. It helps us suggest dogs that fit your life.</p>
          </div>
          <AdopterForm submitLabel="Start matching" next="/discover" />
        </main>
      </Screen>
    </div>
  );
}
