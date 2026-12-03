import Image from 'next/image';
import type { HTMLAttributes } from 'react';
import type { Dog } from '@/data/dogs';
import { shelterById } from '@/data/dogs';
import { Icon } from './Icon';
import { Badge } from './ui';

type Props = HTMLAttributes<HTMLElement> & { dog: Dog; position?: string; priority?: boolean };

/** The swipe card: a big photo of one dog with name, age, distance, traits and a short bio. */
export function DogCard({ dog, position, priority, className, ...rest }: Props) {
  const shelter = shelterById(dog.shelterId);
  return (
    <article {...rest} className={['pm-dogcard', className].filter(Boolean).join(' ')}>
      <div className="pm-dogcard-photo">
        {dog.photo ? (
          <Image
            src={dog.photo}
            alt={`Photo of ${dog.name}`}
            fill
            sizes="(max-width: 440px) 100vw, 440px"
            priority={priority}
            draggable={false}
            style={{ objectPosition: dog.photoPosition ?? 'center' }}
          />
        ) : (
          <>
            <Icon name="paw" size={56} strokeWidth={1.4} />
            <span>Photo of {dog.name} coming soon</span>
          </>
        )}
        {dog.fit && <Badge tone="sun" className="pm-dogcard-fit">{dog.fit}</Badge>}
        {position && <Badge tone="scrim" className="pm-dogcard-pos">{position}</Badge>}
      </div>
      <div className="pm-dogcard-body">
        <h2 className="pm-dogcard-name">
          {dog.name}<span className="pm-dogcard-age">{dog.age}</span>
        </h2>
        <p className="pm-dogcard-meta">
          <Icon name="pin" size={16} />
          {dog.breed} · {shelter.name} · {dog.distanceKm} km
        </p>
        <div className="pm-dogcard-tags">
          {dog.tags.map((t) => <Badge key={t}>{t}</Badge>)}
        </div>
        <p className="pm-dogcard-bio">{dog.bio}</p>
      </div>
    </article>
  );
}
