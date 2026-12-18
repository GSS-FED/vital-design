'use client';

import {
  ScrollArea,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from '@/components/scroll-area/ScrollArea';

const items = Array.from({ length: 24 }, (_, index) => ({
  label: `Activity ${index + 1}`,
  description:
    index % 3 === 0
      ? 'Needs review before publish'
      : 'Synced with the workspace',
}));

export function ScrollAreaVerticalExample() {
  return (
    <ScrollArea className="h-64 w-80 rounded border border-grayscale-opacity-200 bg-background">
      <ScrollAreaViewport className="h-full">
        <div className="flex flex-col py-2">
          {items.map((item) => (
            <div key={item.label} className="px-4 py-2">
              <div className="text-body leading-5 font-medium text-grayscale-opacity-800">
                {item.label}
              </div>
              <div className="text-caption-2 leading-4 text-grayscale-opacity-500">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar>
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
    </ScrollArea>
  );
}
