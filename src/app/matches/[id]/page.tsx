import { notFound } from 'next/navigation';
import { Chat } from '@/components/Chat';
import { DOGS, dogById } from '@/data/dogs';

export function generateStaticParams() {
  return DOGS.map((d) => ({ id: d.id }));
}

export default async function ChatPage({ params }: PageProps<'/matches/[id]'>) {
  const { id } = await params;
  if (!dogById(id)) notFound();
  return <Chat dogId={id} />;
}
