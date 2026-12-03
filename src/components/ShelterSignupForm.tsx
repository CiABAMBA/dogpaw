'use client';

import { useRouter } from 'next/navigation';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Field } from './Field';
import { Icon } from './Icon';
import { Button } from './ui';

type Values = { name: string; reg: string; address: string; contact: string; email: string; password: string };
const REQUIRED: Record<keyof Values, string> = {
  name: 'Enter your shelter’s name',
  reg: 'Enter a registration number',
  address: 'Enter the shelter’s address',
  contact: 'Enter a contact person',
  email: 'Enter an email address',
  password: 'Use at least 8 characters',
};

export function ShelterSignupForm() {
  const router = useRouter();
  const [v, setV] = useState<Values>({ name: 'Happy Tails Shelter', reg: '', address: '', contact: '', email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});

  const set = (k: keyof Values) => (e: ChangeEvent<HTMLInputElement>) => {
    setV({ ...v, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Values, string>> = {};
    (Object.keys(REQUIRED) as Array<keyof Values>).forEach((k) => {
      if (k === 'password' ? v.password.length < 8 : !v[k].trim()) next[k] = REQUIRED[k];
    });
    if (!next.email && v.email && !/^\S+@\S+\.\S+$/.test(v.email)) next.email = 'Enter an email like adoptions@yourshelter.org';
    setErrors(next);
    if (Object.keys(next).length === 0) router.push('/shelter/dashboard');
  };

  return (
    <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Shelter name" value={v.name} onChange={set('name')} error={errors.name} autoComplete="organization" />
        <Field label="Registration number" placeholder="e.g. charity or association ID" value={v.reg} onChange={set('reg')} error={errors.reg} />
        <Field label="Address" placeholder="Street, city" value={v.address} onChange={set('address')} error={errors.address} autoComplete="street-address" />
        <Field label="Contact person" placeholder="Full name" value={v.contact} onChange={set('contact')} error={errors.contact} autoComplete="name" />
        <Field label="Work email" type="email" placeholder="adoptions@yourshelter.org" value={v.email} onChange={set('email')} error={errors.email} autoComplete="email" />
        <Field label="Password" type="password" value={v.password} onChange={set('password')} error={errors.password} hint="At least 8 characters" autoComplete="new-password" />
      </div>

      <div style={{ display: 'flex', gap: 12, padding: 14, borderRadius: 'var(--radius-lg)', background: 'var(--accent-soft)' }}>
        <span style={{ color: 'var(--accent)' }}><Icon name="check" /></span>
        <p style={{ fontSize: 13, lineHeight: '18px' }}>
          We check every shelter before its dogs go live, so adopters know they&apos;re dealing with a real organisation.
          In this prototype nothing is sent anywhere.
        </p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <Button type="submit" size="lg" block>Create shelter account</Button>
      </div>
    </form>
  );
}
