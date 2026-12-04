/// <reference types="unplugin-icons/types/react" />

/*
 * The two bundler recipes for Vital Design icons, run for real: the Iconify
 * Tailwind 4 plugin reading icons.json (test/icons-tailwind.css), and
 * unplugin-icons loading @fed/vital-ui/icons.json as React components
 * (vitest.config.ts). Each must draw the same artwork as
 * dist/icons/<name>.svg and size like an <svg> inside a Button.
 */
import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import BellIcon from '~icons/vd/bell';
import MagnifyingGlassIcon from '~icons/vd/magnifying-glass';
import bellSvg from '../dist/icons/bell.svg?raw';
import magnifyingGlassSvg from '../dist/icons/magnifying-glass.svg?raw';
import './icons-tailwind.css';

const host = () => {
  const el = document.createElement('div');
  document.body.append(el);
  return el;
};

/** The shapes of an icon: its path data, in order. */
const shapes = (svg: string) =>
  [...svg.matchAll(/ d=["']([^"']+)["']/g)].map((match) => match[1]);

describe('Tailwind 4 with @iconify/tailwind4', () => {
  test("icon-[vd--name] masks the set's artwork and sizes like an <svg>", async () => {
    const root = host();
    await render(
      <div>
        <button type="button" data-slot="button" data-theme="default">
          <span
            className="icon-[vd--bell]"
            data-icon="inline-start"
          />
          通知
        </button>
        <span className="icon-[vd--magnifying-glass] text-[24px]" />
      </div>,
      { container: root },
    );
    const [inButton, alone] = [
      ...root.querySelectorAll<HTMLElement>('[class*="icon-[vd--"]'),
    ];
    const mask = (el: HTMLElement) =>
      decodeURIComponent(
        getComputedStyle(el).maskImage.match(
          /^url\("data:image\/svg\+xml,(.+)"\)$/,
        )![1],
      );

    expect(shapes(mask(inButton))).toEqual(shapes(bellSvg));
    expect(shapes(mask(alone))).toEqual(shapes(magnifyingGlassSvg));
    expect(inButton.getBoundingClientRect().width).toBe(18);
    expect(alone.getBoundingClientRect().width).toBe(24);
  });
});

describe('Vite with unplugin-icons', () => {
  test("~icons/vd/name renders the set's artwork as an <svg>", async () => {
    const root = host();
    await render(
      <div>
        <button
          type="button"
          data-slot="button"
          data-theme="default"
          data-size="lg"
        >
          <BellIcon data-icon="inline-start" aria-hidden="true" />
          通知
        </button>
        <MagnifyingGlassIcon
          aria-hidden="true"
          style={{ fontSize: 24 }}
        />
      </div>,
      { container: root },
    );
    const [inButton, alone] = [...root.querySelectorAll('svg')];

    expect(shapes(inButton.outerHTML)).toEqual(shapes(bellSvg));
    expect(shapes(alone.outerHTML)).toEqual(
      shapes(magnifyingGlassSvg),
    );
    expect(inButton).toHaveAttribute('viewBox', '0 0 20 20');
    // lg buttons size their icons to 20px; alone it is 1em.
    expect(inButton.getBoundingClientRect().width).toBe(20);
    expect(alone.getBoundingClientRect().width).toBe(24);
  });
});
