import Image from 'next/image';
import type { Dog } from '@/data/dogs';

/** A round photo of a dog, or its initial on the screen's tint when there's no photo yet. */
export function DogAvatar({ dog, size, ring, faded }: { dog: Dog; size: number; ring?: boolean; faded?: boolean }) {
  const common = {
    width: size, height: size, borderRadius: '50%', flex: 'none' as const,
    boxShadow: ring ? '0 0 0 3px var(--surface), 0 0 0 5px var(--accent)' : undefined,
    opacity: faded ? 0.55 : 1,
  };
  if (!dog.photo) {
    return (
      <span aria-hidden="true" style={{ ...common, background: 'var(--accent-soft)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: Math.round(size / 2.6) }}>
        {dog.name[0]}
      </span>
    );
  }
  return (
    <span style={{ ...common, position: 'relative', overflow: 'hidden', display: 'block' }}>
      <Image src={dog.photo} alt={dog.name} fill sizes={`${size}px`} style={{ objectFit: 'cover', objectPosition: dog.photoPosition }} />
    </span>
  );
}
