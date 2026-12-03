'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useApp, type Profile } from '@/lib/app-state';
import { Field, SelectField } from './Field';
import { Button, Chip } from './ui';

const HOMES = ['Apartment', 'House with garden', 'Countryside'];
const HOUSEHOLD = ['Kids', 'Other dogs', 'Cats', 'Just me'];
const ALONE = ['Less than 2 hours', '2–4 hours', '4–6 hours', 'More than 6 hours'];
const LEVELS = [
  { id: 'First dog', hint: 'Happy to learn, prefer an easy-going dog' },
  { id: 'I have had dogs before', hint: 'Comfortable with basic training' },
  { id: 'Very experienced', hint: 'Open to dogs with special needs' },
];

const DEFAULTS: Profile = { city: '', home: 'Apartment', household: [], aloneHours: '2–4 hours', experience: 'I have had dogs before' };

/** The adopter's home questionnaire, used for sign-up and for editing the profile. */
export function AdopterForm(props: { submitLabel: string; next: string }) {
  const { profile, ready } = useApp();
  // Wait until the saved answers are read from this browser, then start the form from them.
  if (!ready) return <div style={{ flex: 1 }} />;
  return <AdopterFormFields {...props} initial={profile ?? DEFAULTS} />;
}

function AdopterFormFields({ submitLabel, next, initial }: { submitLabel: string; next: string; initial: Profile }) {
  const { setProfile } = useApp();
  const router = useRouter();
  const [p, setP] = useState<Profile>(initial);
  const [error, setError] = useState<string | undefined>();
  const [saved, setSaved] = useState(false);

  const toggle = (h: string) => {
    setSaved(false);
    setP((cur) => {
      if (h === 'Just me') return { ...cur, household: cur.household.includes(h) ? [] : ['Just me'] };
      const rest = cur.household.filter((x) => x !== 'Just me');
      return { ...cur, household: rest.includes(h) ? rest.filter((x) => x !== h) : [...rest, h] };
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!p.city.trim()) { setError('Enter the city you live in'); return; }
    setProfile({ ...p, city: p.city.trim() });
    setSaved(true);
    if (next) router.push(next);
  };

  return (
    <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
      <Field
        label="Where do you live?" placeholder="e.g. Bologna" autoComplete="address-level2"
        value={p.city} error={error}
        onChange={(e) => { setError(undefined); setSaved(false); setP({ ...p, city: e.target.value }); }}
      />

      <fieldset>
        <legend>Type of home</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {HOMES.map((h) => (
            <Chip key={h} selected={p.home === h} onClick={() => { setSaved(false); setP({ ...p, home: h }); }}>{h}</Chip>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Who else lives with you?</legend>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {HOUSEHOLD.map((h) => <Chip key={h} selected={p.household.includes(h)} onClick={() => toggle(h)}>{h}</Chip>)}
        </div>
      </fieldset>

      <SelectField
        label="Hours the dog would be alone on a typical day" options={ALONE}
        value={p.aloneHours} onChange={(e) => { setSaved(false); setP({ ...p, aloneHours: e.target.value }); }}
      />

      <fieldset>
        <legend>Experience with dogs</legend>
        <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {LEVELS.map((l) => (
            <button
              key={l.id} type="button" role="radio" aria-checked={p.experience === l.id} className="pm-option"
              onClick={() => { setSaved(false); setP({ ...p, experience: l.id }); }}
            >
              <span className="pm-option-dot" />
              <span>
                <span className="pm-option-label">{l.id}</span>
                <span className="pm-option-hint">{l.hint}</span>
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 8 }}>
        <Button type="submit" size="lg" block>{submitLabel}</Button>
        <p role="status" style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-muted)', minHeight: 18 }}>
          {saved && !next ? 'Saved. Shelters will see your updated answers.' : 'You can change this any time in your profile.'}
        </p>
      </div>
    </form>
  );
}
