import { ClassItem } from '@/lib/types';
import StarRating from '@/components/ui/StarRating';
import Kebab from '@/components/ui/Kebab';
import { LuShare2, LuLayers, LuFileText } from 'react-icons/lu';

export default function ClassCard({ item }: { item: ClassItem }) {
  return (
    <li className="group relative rounded-2xl bg-white p-4 shadow ring-1 ring-slate-200/70 hover:shadow-md md:p-5">
      {/* left colored square with share icon */}
      <div className="absolute left-0 top-0 h-full w-16 rounded-l-2xl bg-yellow-400/90" />
      <div className="relative ml-16 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold text-slate-800">
            {item.title}
          </h3>
          <p className="mt-1 text-slate-500">{item.owner}</p>

          {/* meta row */}
          <div className="mt-2 flex flex-wrap items-center gap-4 text-slate-500">
            <span className="inline-flex items-center gap-1">
              <LuLayers size={18} />
              <span className="text-sm">{item.stacks}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <LuFileText size={18} />
              <span className="text-sm">{item.docs}</span>
            </span>
            <StarRating value={item.rating} />
          </div>
        </div>

        {/* right actions */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block rounded-xl bg-yellow-400/90 p-3 text-white shadow">
            <LuShare2 size={18} />
          </div>
          <Kebab />
        </div>
      </div>
    </li>
  );
}
