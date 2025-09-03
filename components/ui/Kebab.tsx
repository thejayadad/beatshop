'use client';

import { FiMoreVertical } from 'react-icons/fi';

export default function Kebab() {
  return (
    <button
      aria-label="More options"
      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
    >
      <FiMoreVertical size={22} />
    </button>
  );
}
