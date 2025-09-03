import ClassList from '@/components/classes/ClistList';
import AppHeader from '@/components/header/AppHeader';
import { ClassItem } from '@/lib/types';

const MOCK: ClassItem[] = [
  {
    id: 'c1',
    title: 'First Class',
    owner: 'Into Math',
    stacks: 2,
    docs: 1,
    rating: 3,
  },
];

export default async function HomePage() {
  // Later: fetch classes via Prisma
  // const items = await prisma.class.findMany(...)

  return (
    <main className="min-h-dvh bg-sky-600">
      <AppHeader />
      <div className="pb-16 pt-2">
        <ClassList items={MOCK} />
      </div>
    </main>
  );
}
