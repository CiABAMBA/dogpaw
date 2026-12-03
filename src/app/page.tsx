import Image from 'next/image';
import Link from 'next/link';
import { Brand, Button, Screen } from '@/components/ui';
import { ThemeToggle } from '@/components/ThemeToggle';
import biscuit2 from '@/assets/dogs/biscuit-2.webp';
import luna from '@/assets/dogs/luna.webp';
import olga from '@/assets/dogs/olga.webp';

const tile = { borderRadius: 'var(--radius-xl)', objectFit: 'cover' as const, width: '100%', height: '100%' };

export default function Welcome() {
  return (
    <div className="phone-shell">
      <Screen accent="tangerine" className="phone">
        <main className="phone-pad" style={{ paddingTop: 48 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Brand />
            <ThemeToggle />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gridTemplateRows: 'repeat(2, minmax(0, 1fr))', gap: 10, height: 260 }}>
            <div style={{ gridRow: 'span 2', position: 'relative' }}>
              <Image src={biscuit2} alt="Biscuit, a beagle mix, sitting in a living room" fill priority sizes="220px" style={tile} />
            </div>
            <div style={{ position: 'relative' }}>
              <Image src={luna} alt="Luna, a shepherd mix, resting on a sofa" fill sizes="220px" style={tile} />
            </div>
            <div style={{ position: 'relative' }}>
              <Image src={olga} alt="Olga, a golden Labrador, sitting in a field" fill sizes="220px" style={{ ...tile, objectPosition: 'center 30%' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h1 className="display-xl">Find the dog who&apos;s been waiting for you.</h1>
            <p className="body-lg" style={{ color: 'var(--ink-muted)' }}>
              Swipe through dogs from shelters near you. When you both say yes, you can book a visit.
            </p>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Button href="/adopt" size="lg" block icon="heart">I want to adopt</Button>
            <Button href="/shelter" variant="secondary" size="lg" block icon="home">I&apos;m a shelter</Button>
            <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--ink-muted)', marginTop: 4 }}>
              Already have an account? <Link href="/discover" style={{ fontWeight: 600 }}>Log in</Link>
            </p>
          </div>
        </main>
      </Screen>
    </div>
  );
}
