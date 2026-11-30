import { createCn } from 'cn/config';

/**
 * Class merging utility: conditional joining (clsx) + Tailwind conflict
 * resolution (tailwind-merge), both provided by the `cn` engine.
 *
 * Registers the theme's type scale (`text-h1` … `text-caption-2`) as font
 * sizes. Otherwise `cn` reads them as text colors, so `text-body` is dropped
 * when a `text-grayscale-*` color follows it.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [
        {
          text: ['h1', 'h2', 'h3', 'body', 'caption-1', 'caption-2'],
        },
      ],
    },
  },
});

/** Strip CVA `VariantProps` `| null`; `cva()` uses null to unset defaultVariants. */
export type CvaProps<T> = {
  [K in keyof T]?: NonNullable<T[K]>;
};
