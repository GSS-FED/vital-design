/*
 * The showcase scenes (demo/showcase, shown on the docs site's /zh-tw/showcase
 * page): each scene is written four times, as plain HTML with no JavaScript
 * and with @ui-sdk/react, @ui-sdk/svelte and @ui-sdk/web. Every contract part
 * must get the same computed styles in all four, and every VD data-* value
 * must be one support.yaml allows. The landing page runs the same check live.
 *
 * Each scene's styles are also pinned in __snapshots__/showcase-<scene>.txt,
 * one line per part, so a @ui-sdk upgrade or a contract CSS change shows up as
 * a reviewable diff even when all runtimes still agree. After an intended
 * change, update them with `pnpm exec vitest run test/showcase.test.tsx -u`.
 */
import type { ComponentType } from 'react';
import type { Component } from 'svelte';
import { describe, expect, test } from 'vitest';
import { render as renderReact } from 'vitest-browser-react';
import { render as renderSvelte } from 'vitest-browser-svelte';
import { parse } from 'yaml';
import DialogsReact from '../demo/showcase/dialogs/Scene';
import DialogsSvelte from '../demo/showcase/dialogs/Scene.svelte';
import dialogsPlain from '../demo/showcase/dialogs/plain.html?raw';
import dialogsWeb from '../demo/showcase/dialogs/web';
import ProjectsReact from '../demo/showcase/projects/Scene';
import ProjectsSvelte from '../demo/showcase/projects/Scene.svelte';
import projectsPlain from '../demo/showcase/projects/plain.html?raw';
import projectsWeb from '../demo/showcase/projects/web';
import SettingsReact from '../demo/showcase/settings/Scene';
import SettingsSvelte from '../demo/showcase/settings/Scene.svelte';
import settingsPlain from '../demo/showcase/settings/plain.html?raw';
import settingsWeb from '../demo/showcase/settings/web';
import '../demo/showcase/showcase.css';
import {
  type Contract,
  type SlotStyles,
  checkAttributes,
  contractSlots,
  diffSlotStyles,
  slotStyles,
} from '../src/verify';
import supportYaml from '../support.yaml?raw';

const contract = (parse(supportYaml) as { components: Contract })
  .components;
const slots = contractSlots(contract);

const scenes: Record<
  string,
  {
    plain: string;
    react: ComponentType;
    svelte: Component;
    web: string;
  }
> = {
  settings: {
    plain: settingsPlain,
    react: SettingsReact,
    svelte: SettingsSvelte,
    web: settingsWeb,
  },
  projects: {
    plain: projectsPlain,
    react: ProjectsReact,
    svelte: ProjectsSvelte,
    web: projectsWeb,
  },
  dialogs: {
    plain: dialogsPlain,
    react: DialogsReact,
    svelte: DialogsSvelte,
    web: dialogsWeb,
  },
};

/** The markup inside <body> of a plain HTML scene. */
const bodyOf = (html: string) =>
  new DOMParser().parseFromString(html, 'text/html').body.innerHTML;

// Measure end states: a part caught mid-transition (a dialog moving focus to
// its first input, a hover color fading out) reads a color in between.
const still = document.createElement('style');
still.textContent =
  '*, *::before, *::after { transition: none !important; animation: none !important; }';
document.head.append(still);

// Same width as the landing page's stage.
const host = () => {
  const el = document.createElement('div');
  el.style.width = '860px';
  document.body.append(el);
  return el;
};
/**
 * One line per part. Width is left out: text widths depend on the fonts the
 * machine has, while heights, spacing and colors come from the contract.
 */
const snapshotOf = (styles: SlotStyles) =>
  Object.entries(styles)
    .map(
      ([part, props]) =>
        `${part}\n  ${Object.entries(props)
          .filter(([property]) => property !== 'width')
          .map(([property, value]) => `${property}: ${value}`)
          .join('; ')}`,
    )
    .join('\n') + '\n';

const settle = () =>
  new Promise((resolve) => setTimeout(resolve, 300));

describe('showcase scenes', () => {
  for (const [name, scene] of Object.entries(scenes)) {
    test(`${name}: plain HTML, React, Svelte and Web Components match`, async () => {
      // Overlays portal to <body>, so read the whole document.
      const plainHost = host();
      plainHost.innerHTML = bodyOf(scene.plain);
      await settle();
      const plain = slotStyles(document, slots);
      const plainCheck = checkAttributes(document, contract);
      plainHost.remove();

      const reactHost = host();
      const SceneReact = scene.react;
      const { unmount: unmountReact } = await renderReact(
        <SceneReact />,
        {
          container: reactHost,
        },
      );
      await settle();
      const reactStyles = slotStyles(document, slots);
      await unmountReact();
      reactHost.remove();

      const svelteHost = host();
      const { unmount: unmountSvelte } = await renderSvelte(
        scene.svelte,
        {
          target: svelteHost,
        },
      );
      await settle();
      const svelteStyles = slotStyles(document, slots);
      await unmountSvelte();
      svelteHost.remove();

      const webHost = host();
      webHost.innerHTML = scene.web;
      await settle();
      const webStyles = slotStyles(document, slots);
      webHost.remove();

      expect(Object.keys(plain).length).toBeGreaterThan(10);
      expect(plainCheck.issues).toEqual([]);
      expect(diffSlotStyles(plain, reactStyles)).toEqual([]);
      expect(diffSlotStyles(plain, svelteStyles)).toEqual([]);
      expect(diffSlotStyles(plain, webStyles)).toEqual([]);
      await expect(snapshotOf(reactStyles)).toMatchFileSnapshot(
        `./__snapshots__/showcase-${name}.txt`,
      );
    });
  }

  test('the scenes together use every component in the contract', () => {
    const present = new Set<string>();
    for (const scene of Object.values(scenes)) {
      const el = host();
      el.innerHTML = bodyOf(scene.plain);
      for (const part of el.querySelectorAll('[data-slot]'))
        present.add(part.getAttribute('data-slot')!);
      el.remove();
    }
    // A component counts when one of its own slots (not shared with
    // another component) is on a page; Input has only the shared `input`.
    const used = new Set(
      Object.entries(contract)
        .filter(([, { slots: names }]) => {
          const own = names.filter(
            (slot) => slots.get(slot)!.length === 1,
          );
          return (own.length ? own : names).some((slot) =>
            present.has(slot),
          );
        })
        .map(([component]) => component),
    );
    expect(
      Object.keys(contract).filter(
        (component) => !used.has(component),
      ),
    ).toEqual([]);
  });
});
