'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-state';

/** Clears everything this prototype stored on the device. */
export function ResetDemo() {
  const { resetAll } = useApp();
  const router = useRouter();
  return (
    <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <p style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
        This is a prototype: your answers, likes and messages are only saved in this browser.
      </p>
      <button
        type="button"
        className="pm-btn pm-btn-ghost"
        style={{ alignSelf: 'flex-start', paddingLeft: 0 }}
        onClick={() => { if (window.confirm('Start the demo over? This clears your answers, likes and messages on this device.')) { resetAll(); router.push('/'); } }}
      >
        Start the demo over
      </button>
    </div>
  );
}
