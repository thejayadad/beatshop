import { ClassItem } from '@/lib/types';
import ClassCard from './ClassCard';
import TopActions from '../header/TopActions';

export default function ClassList({ items }: { items: ClassItem[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6">
    <div className='flex items-center justify-between'>
        <h2 className="py-6 text-2xl font-bold tracking-tight text-white">
        My Classes
      </h2>
      <TopActions />

    </div>
      {/* list */}
      <ul className="flex flex-col gap-4">
        {items.map((it) => (
          <ClassCard key={it.id} item={it} />
        ))}
      </ul>
    </section>
  );
}
