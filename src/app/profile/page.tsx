import { AdopterForm } from '@/components/AdopterForm';
import { ResetDemo } from '@/components/ResetDemo';
import { TabBar } from '@/components/TabBar';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Screen } from '@/components/ui';

export const metadata = { title: 'Your profile — Pawmatch' };

export default function Profile() {
  return (
    <div className="phone-shell">
      <Screen accent="grape" className="phone">
        <main className="phone-pad">
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h1 className="page-title">Your profile</h1>
              <p className="page-intro">What shelters see when you like one of their dogs.</p>
            </div>
            <ThemeToggle />
          </div>
          <AdopterForm submitLabel="Save changes" next="" />
          <ResetDemo />
        </main>
        <TabBar />
      </Screen>
    </div>
  );
}
