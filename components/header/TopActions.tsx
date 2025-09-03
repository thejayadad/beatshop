'use client';

import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import { LuUpload, LuPlay, LuPlus } from 'react-icons/lu';

export default function TopActions() {
  // On mobile, show 3 icon buttons. On md+ show labeled buttons.
  return (
    <div className="flex items-center gap-3">
      <div className="flex md:hidden gap-2">
        <IconButton label="Upload"><LuUpload size={18} /></IconButton>
        <IconButton label="Study Games"><LuPlay size={18} /></IconButton>
        <IconButton label="New Class"><LuPlus size={18} /></IconButton>
      </div>

      <div className="hidden md:flex gap-3">
        <Button variant="solid" leftIcon={<LuUpload size={18} />}>Upload</Button>
        <Button variant="solid" leftIcon={<LuPlay size={18} />}>Study Games</Button>
        <Button variant="solid" leftIcon={<LuPlus size={18} />}>
          New Class
        </Button>
      </div>
    </div>
  );
}
