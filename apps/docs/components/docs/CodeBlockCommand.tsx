'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { CopySourceButton } from '../preview/CopySourceButton';
import { scrollableCode } from './scrollableCode';

type Manager = 'pnpm' | 'npm' | 'yarn' | 'bun';
const MANAGERS: Manager[] = ['pnpm', 'npm', 'yarn', 'bun'];
const STORAGE_KEY = 'vital-design:pm';

const ManagerContext = createContext<{
  manager: Manager;
  select: (manager: Manager) => void;
} | null>(null);

export function CommandProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [manager, setManager] = useState<Manager>('pnpm');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const saved = MANAGERS.find((item) => item === stored);
      if (saved) setManager(saved);
    } catch {
      // Browser storage is optional. Keep the in-memory preference.
    }
  }, []);

  function select(next: Manager) {
    setManager(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The preference still applies to every command in this session.
    }
  }

  return (
    <ManagerContext.Provider value={{ manager, select }}>
      {children}
    </ManagerContext.Provider>
  );
}

export function CodeBlockCommand({
  __npm__,
  __pnpm__,
  __yarn__,
  __bun__,
}: {
  __npm__?: string;
  __pnpm__?: string;
  __yarn__?: string;
  __bun__?: string;
}) {
  const commands: Record<Manager, string | undefined> = {
    pnpm: __pnpm__,
    npm: __npm__,
    yarn: __yarn__,
    bun: __bun__,
  };

  const { locale } = useI18n();
  const isZh = locale === 'zh-tw';
  const preference = useContext(ManagerContext);
  if (!preference) throw new Error('Missing CommandProvider');
  const { manager, select } = preference;
  const active = commands[manager]
    ? manager
    : MANAGERS.find((m) => commands[m]);
  if (!active) return null;
  const value = commands[active] ?? '';

  return (
    <BaseTabs.Root
      data-docs-tabs=""
      className="docs-command not-prose my-4 overflow-hidden border border-border"
      value={active}
      onValueChange={(v) => select(v as Manager)}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border bg-background px-2 dark:bg-grayscale-200">
        <BaseTabs.List
          aria-label={isZh ? '套件管理器' : 'Package manager'}
          className="relative flex items-center"
        >
          {MANAGERS.map((m) => (
            <BaseTabs.Tab
              key={m}
              value={m}
              disabled={!commands[m]}
              className="docs-toolbar-tab h-11 cursor-pointer font-mono text-caption-1 text-grayscale-700 hover:text-foreground data-[active]:text-(color:--docs-fg-link) disabled:cursor-not-allowed disabled:text-grayscale-400"
            >
              {m}
            </BaseTabs.Tab>
          ))}
          <BaseTabs.Indicator className="docs-tab-indicator" />
        </BaseTabs.List>
        <CopySourceButton key={active} source={value} />
      </div>
      <BaseTabs.Panel
        key={active}
        value={active}
        render={<pre />}
        tabIndex={undefined}
        ref={scrollableCode}
        className="overflow-auto font-mono"
      >
        <code>{value}</code>
      </BaseTabs.Panel>
    </BaseTabs.Root>
  );
}
