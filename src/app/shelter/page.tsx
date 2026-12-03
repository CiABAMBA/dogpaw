import { ShelterSignupForm } from '@/components/ShelterSignupForm';
import { BackLink, Badge, Screen } from '@/components/ui';

export const metadata = { title: 'Register your shelter — Pawmatch' };

export default function ShelterSignup() {
  return (
    <div className="phone-shell">
      <Screen accent="teal" className="phone">
        <main className="phone-pad" style={{ gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BackLink href="/" />
            <Badge tone="accent" icon="home">Shelter account</Badge>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h1 className="page-title">Register your shelter</h1>
            <p className="page-intro">List your dogs, review adopters who liked them, and chat with the ones you approve.</p>
          </div>
          <ShelterSignupForm />
        </main>
      </Screen>
    </div>
  );
}
