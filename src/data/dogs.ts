import type { StaticImageData } from 'next/image';
import biscuit from '@/assets/dogs/biscuit.webp';
import luna from '@/assets/dogs/luna.webp';
import olga from '@/assets/dogs/olga.webp';

/** Sample data for the prototype. Photos are AI-generated placeholders; the real app shows each shelter's own photos. */

export type Shelter = { id: string; name: string; city: string };

export const SHELTERS: Shelter[] = [
  { id: 'happy-tails', name: 'Happy Tails Shelter', city: 'Bologna' },
  { id: 'second-chance', name: 'Second Chance Rescue', city: 'Bologna' },
  { id: 'hillside', name: 'Hillside Dog Home', city: 'Imola' },
];

export const shelterById = (id: string): Shelter => SHELTERS.find((s) => s.id === id) ?? SHELTERS[0];

export type Dog = {
  id: string;
  name: string;
  age: string;
  breed: string;
  shelterId: string;
  distanceKm: number;
  tags: string[];
  bio: string;
  photo?: StaticImageData;
  photoPosition?: string;
  /** Shown as a "Great fit" flag on the card. */
  fit?: string;
  /** In the prototype, whether this dog's shelter has already approved you, so liking it is an instant match. */
  shelterApprovesYou: boolean;
  /** The shelter's first message after a match. */
  greeting: string;
};

export const DOGS: Dog[] = [
  {
    id: 'biscuit', name: 'Biscuit', age: '3 yrs', breed: 'Beagle mix', shelterId: 'happy-tails', distanceKm: 4,
    tags: ['Good with kids', 'House-trained', 'Medium energy'],
    bio: 'Loves long sniffy walks and naps on the sofa. Gets along with other dogs.',
    photo: biscuit, photoPosition: 'center 40%', fit: 'Great fit', shelterApprovesYou: true,
    greeting: 'Hi! Biscuit would love to meet you. We have visit slots on Saturday morning. Does 10:00 work?',
  },
  {
    id: 'luna', name: 'Luna', age: '6 yrs', breed: 'Shepherd mix', shelterId: 'second-chance', distanceKm: 11,
    tags: ['Calm', 'Best as only pet', 'Leash-trained'],
    bio: 'A gentle, loyal girl who needs a quiet home and a patient first week.',
    photo: luna, photoPosition: 'center 45%', shelterApprovesYou: false,
    greeting: 'Hello! Luna is a sensitive girl, so we like to start with a calm walk together.',
  },
  {
    id: 'pepe', name: 'Pepe', age: '1 yr', breed: 'Jack Russell', shelterId: 'happy-tails', distanceKm: 4,
    tags: ['High energy', 'Playful', 'Still learning'],
    bio: 'Pure energy. Ideal for an active family who loves the outdoors.',
    shelterApprovesYou: false,
    greeting: 'Hi! Pepe has a lot of energy. Tell us about your daily routine?',
  },
  {
    id: 'olga', name: 'Olga', age: '9 yrs', breed: 'Labrador', shelterId: 'hillside', distanceKm: 18,
    tags: ['Senior', 'Good with cats', 'Very calm'],
    bio: 'A sweet senior looking for a soft bed and a slow life.',
    photo: olga, photoPosition: 'center 30%', fit: 'Great fit', shelterApprovesYou: true,
    greeting: 'Hi! Olga would love to meet you. When are you free this week?',
  },
  {
    id: 'nuvola', name: 'Nuvola', age: '4 yrs', breed: 'Maremma mix', shelterId: 'happy-tails', distanceKm: 4,
    tags: ['Gentle giant', 'Needs a garden', 'Good with cats'],
    bio: 'A fluffy, watchful guardian who melts for a belly rub.',
    shelterApprovesYou: true,
    greeting: 'Ciao! Nuvola is big but very gentle. Do you have a garden she can patrol?',
  },
  {
    id: 'rocco', name: 'Rocco', age: '7 yrs', breed: 'Boxer', shelterId: 'happy-tails', distanceKm: 4,
    tags: ['Goofy', 'Loves people', 'Medium energy'],
    bio: 'A clown with a big heart. Will lean on you until you pet him.',
    shelterApprovesYou: false,
    greeting: 'Hi! Rocco is a sweetheart. Would you like to come and meet him?',
  },
];

export const dogById = (id: string) => DOGS.find((d) => d.id === id);

/** The shelter dashboard shows Happy Tails Shelter's view. */
export const DASHBOARD_SHELTER = 'happy-tails';

export type Adopter = { id: string; name: string; dogId: string; tags: string[] };

export const ADOPTERS: Adopter[] = [
  { id: 'a1', name: 'Chiara R.', dogId: 'biscuit', tags: ['Apartment', 'Kids at home', 'Had dogs before', 'Alone 2–4 h'] },
  { id: 'a2', name: 'Marco T.', dogId: 'pepe', tags: ['House with garden', 'Other dogs', 'Very experienced', 'Alone < 2 h'] },
  { id: 'a3', name: 'Giulia S.', dogId: 'biscuit', tags: ['Apartment', 'Just me', 'First dog', 'Alone 4–6 h'] },
  { id: 'a4', name: 'Ahmed K.', dogId: 'nuvola', tags: ['Countryside', 'Cats', 'Had dogs before', 'Alone 2–4 h'] },
];
