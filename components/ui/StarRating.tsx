import { LuStar } from 'react-icons/lu';

export default function StarRating({ value = 0 }: { value?: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < value);
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {stars.map((filled, i) => (
        <LuStar
          key={i}
          className={filled ? 'fill-amber-400' : 'fill-transparent'}
          size={18}
        />
      ))}
    </div>
  );
}
