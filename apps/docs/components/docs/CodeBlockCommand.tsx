'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useEffect, useState } from 'react';
import { CopySourceButton } from '../preview/CopySourceButton';

type Manager = 'pnpm' | 'npm' | 'yarn' | 'bun';
const MANAGERS: Manager[] = ['pnpm', 'npm', 'yarn', 'bun'];
const STORAGE_KEY = 'vital-design:pm';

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
  const [active, setActive] = useState<Manager>('pnpm');

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && MANAGERS.includes(stored as Manager)) {
      setActive(stored as Manager);
    }
  }, []);

  const select = (next: Manager) => {
    setActive(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const value = commands[active] ?? '';

  return (
    <div className="docs-command not-prose my-4 overflow-hidden border border-border">
      <BaseTabs.Root
        value={active}
        onValueChange={(v) => select(v as Manager)}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border bg-background px-2 dark:bg-grayscale-200">
          <BaseTabs.List
            aria-label={isZh ? '套件管理器' : 'Package manager'}
            className="flex items-center"
          >
            {MANAGERS.map((m) => (
              <BaseTabs.Tab
                key={m}
                value={m}
                disabled={!commands[m]}
                className="docs-toolbar-tab h-11 cursor-pointer font-mono text-caption-1 text-grayscale-700 hover:text-foreground data-[active]:text-primary-700 disabled:cursor-not-allowed disabled:text-grayscale-400"
              >
                {m}
              </BaseTabs.Tab>
            ))}
          </BaseTabs.List>
          <CopySourceButton key={active} inline source={value} />
        </div>
      </BaseTabs.Root>
      <pre className="overflow-auto font-mono">
        <code>{value}</code>
      </pre>
    </div>
  );
}
