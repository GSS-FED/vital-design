'use client';

import { Button } from '@/components/button/Button';

export function ButtonExample() {
  return (
    <div className="flex gap-2">
      <Button theme="default">Cancel</Button>
      <Button theme="primary">Save</Button>
    </div>
  );
}
