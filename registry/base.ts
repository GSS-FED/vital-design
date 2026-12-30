import type { VitalRegistryItem } from './types';
import { vitalThemeCssVars } from './vital-theme-vars';

type IconFile = { path: string; target: string };
const iconFile = (name: string): IconFile => ({
  path: `src-v2/icons/${name}.tsx`,
  target: `src/components/icons/${name}.tsx`,
});

const iconGroups = [
  { name: 'icon-bars', title: 'Bars Icon', files: ['BarsIcon'] },
  { name: 'icon-bell', title: 'Bell Icon', files: ['BellIcon'] },
  {
    name: 'icon-bell-slash',
    title: 'Bell Slash Icon',
    files: ['BellSlashIcon'],
  },
  {
    name: 'icon-calendar-days',
    title: 'Calendar Days Icon',
    files: ['CalendarDaysIcon'],
  },
  {
    name: 'icon-caret-down-solid',
    title: 'Caret Down Solid Icon',
    files: ['CaretDownSolidIcon'],
  },
  {
    name: 'icon-caret-up-solid',
    title: 'Caret Up Solid Icon',
    files: ['CaretUpSolidIcon'],
  },
  {
    name: 'icon-caret-left-solid',
    title: 'Caret Left Solid Icon',
    files: ['CaretLeftSolidIcon'],
  },
  {
    name: 'icon-caret-right-solid',
    title: 'Caret Right Solid Icon',
    files: ['CaretRightSolidIcon'],
  },
  // Deprecated alias of icon-caret-down-solid, kept because it shipped before
  // the Solid suffix. Installs both files; CaretDownIcon re-exports the solid one.
  {
    name: 'icon-caret-down',
    title: 'Caret Down Icon (deprecated)',
    files: ['CaretDownIcon', 'CaretDownSolidIcon'],
  },
  // Deprecated alias of icon-caret-up-solid (see icon-caret-down).
  {
    name: 'icon-caret-up',
    title: 'Caret Up Icon (deprecated)',
    files: ['CaretUpIcon', 'CaretUpSolidIcon'],
  },
  { name: 'icon-check', title: 'Check Icon', files: ['CheckIcon'] },
  {
    name: 'icon-check-solid',
    title: 'Check Solid Icon',
    files: ['CheckSolidIcon'],
  },
  {
    name: 'icon-angle-down',
    title: 'Angle Down Icon',
    files: ['AngleDownIcon'],
  },
  {
    name: 'icon-angle-down-solid',
    title: 'Angle Down Solid Icon',
    files: ['AngleDownSolidIcon'],
  },
  {
    name: 'icon-angle-up',
    title: 'Angle Up Icon',
    files: ['AngleUpIcon'],
  },
  {
    name: 'icon-angle-up-solid',
    title: 'Angle Up Solid Icon',
    files: ['AngleUpSolidIcon'],
  },
  {
    name: 'icon-circle-user',
    title: 'Circle User Icon',
    files: ['CircleUserIcon'],
  },
  {
    name: 'icon-angle-left',
    title: 'Angle Left Icon',
    files: ['AngleLeftIcon'],
  },
  {
    name: 'icon-angle-left-solid',
    title: 'Angle Left Solid Icon',
    files: ['AngleLeftSolidIcon'],
  },
  {
    name: 'icon-angle-left-to-line',
    title: 'Angle Left To Line Icon',
    files: ['AngleLeftToLineIcon'],
  },
  {
    name: 'icon-angle-right',
    title: 'Angle Right Icon',
    files: ['AngleRightIcon'],
  },
  {
    name: 'icon-angle-right-solid',
    title: 'Angle Right Solid Icon',
    files: ['AngleRightSolidIcon'],
  },
  {
    name: 'icon-angle-right-to-line',
    title: 'Angle Right To Line Icon',
    files: ['AngleRightToLineIcon'],
  },
  {
    name: 'icon-angles-left',
    title: 'Angles Left Icon',
    files: ['AnglesLeftIcon'],
  },
  {
    name: 'icon-angles-right',
    title: 'Angles Right Icon',
    files: ['AnglesRightIcon'],
  },
  { name: 'icon-clear', title: 'Clear Icon', files: ['ClearIcon'] },
  { name: 'icon-clock', title: 'Clock Icon', files: ['ClockIcon'] },
  { name: 'icon-xmark', title: 'Xmark Icon', files: ['XmarkIcon'] },
  {
    name: 'icon-ban',
    title: 'Ban Icon',
    files: ['BanIcon'],
  },
  {
    name: 'icon-ellipsis',
    title: 'Ellipsis Icon',
    files: ['EllipsisIcon'],
  },
  { name: 'icon-eye', title: 'Eye Icon', files: ['EyeIcon'] },
  {
    name: 'icon-eye-slash',
    title: 'Eye Slash Icon',
    files: ['EyeSlashIcon'],
  },
  { name: 'icon-flag', title: 'Flag Icon', files: ['FlagIcon'] },
  { name: 'icon-gear', title: 'Gear Icon', files: ['GearIcon'] },
  { name: 'icon-home', title: 'Home Icon', files: ['HomeIcon'] },
  { name: 'icon-inbox', title: 'Inbox Icon', files: ['InboxIcon'] },
  // Deprecated alias of icon-circle-info, kept because it shipped before the
  // Notion name. Installs both files; InfoIcon re-exports CircleInfoIcon.
  {
    name: 'icon-info',
    title: 'Info Icon (deprecated)',
    files: ['InfoIcon', 'CircleInfoIcon'],
  },
  {
    name: 'icon-life-ring',
    title: 'Life Ring Icon',
    files: ['LifeRingIcon'],
  },
  { name: 'icon-minus', title: 'Minus Icon', files: ['MinusIcon'] },
  {
    name: 'icon-minus-solid',
    title: 'Minus Solid Icon',
    files: ['MinusSolidIcon'],
  },
  {
    name: 'icon-panel-left',
    title: 'Panel Left Icon',
    files: ['PanelLeftIcon'],
  },
  {
    name: 'icon-planet-ringed',
    title: 'Planet Ringed Icon',
    files: ['PlanetRingedIcon'],
  },
  { name: 'icon-note', title: 'Note Icon', files: ['NoteIcon'] },
  {
    name: 'icon-placeholder',
    title: 'Placeholder Icon',
    files: ['PlaceholderIcon'],
  },
  {
    name: 'icon-placeholder-solid',
    title: 'Placeholder Solid Icon',
    files: ['PlaceholderSolidIcon'],
  },
  { name: 'icon-plus', title: 'Plus Icon', files: ['PlusIcon'] },
  {
    name: 'icon-magnifying-glass',
    title: 'Magnifying Glass Icon',
    files: ['MagnifyingGlassIcon'],
  },
  {
    name: 'icon-shield-check',
    title: 'Shield Check Icon',
    files: ['ShieldCheckIcon'],
  },
  {
    name: 'icon-sidebar',
    title: 'Sidebar Icon',
    files: ['SidebarIcon'],
  },
  {
    name: 'icon-spinner',
    title: 'Spinner Icon',
    files: ['SpinnerIcon'],
  },
  // Deprecated alias of icon-arrow-up-right-from-square, kept because it shipped
  // before the Notion name. Installs both files; SquareArrowOutUpRightIcon
  // re-exports ArrowUpRightFromSquareIcon.
  {
    name: 'icon-square-arrow-out-up-right',
    title: 'Square Arrow Out Up Right Icon (deprecated)',
    files: [
      'SquareArrowOutUpRightIcon',
      'ArrowUpRightFromSquareIcon',
    ],
  },
  {
    name: 'icon-thumbtack',
    title: 'Thumbtack Icon',
    files: ['ThumbtackIcon'],
  },
  {
    name: 'icon-thumbtack-solid',
    title: 'Thumbtack Solid Icon',
    files: ['ThumbtackSolidIcon'],
  },
  { name: 'icon-user', title: 'User Icon', files: ['UserIcon'] },
  {
    name: 'icon-arrow-right-long',
    title: 'Arrow Right Long Icon',
    files: ['ArrowRightLongIcon'],
  },
  {
    name: 'icon-arrow-up-right-from-square',
    title: 'Arrow Up Right From Square Icon',
    files: ['ArrowUpRightFromSquareIcon'],
  },
  {
    name: 'icon-arrow-up-right-from-square-solid',
    title: 'Arrow Up Right From Square Solid Icon',
    files: ['ArrowUpRightFromSquareSolidIcon'],
  },
  {
    name: 'icon-circle-check',
    title: 'Circle Check Icon',
    files: ['CircleCheckIcon'],
  },
  {
    name: 'icon-circle-check-solid',
    title: 'Circle Check Solid Icon',
    files: ['CircleCheckSolidIcon'],
  },
  {
    name: 'icon-circle-dashed',
    title: 'Circle Dashed Icon',
    files: ['CircleDashedIcon'],
  },
  {
    name: 'icon-circle-dot',
    title: 'Circle Dot Icon',
    files: ['CircleDotIcon'],
  },
  {
    name: 'icon-circle-exclamation-solid',
    title: 'Circle Exclamation Solid Icon',
    files: ['CircleExclamationSolidIcon'],
  },
  {
    name: 'icon-circle-info',
    title: 'Circle Info Icon',
    files: ['CircleInfoIcon'],
  },
  {
    name: 'icon-circle-info-solid',
    title: 'Circle Info Solid Icon',
    files: ['CircleInfoSolidIcon'],
  },
  {
    name: 'icon-circle-minus-solid',
    title: 'Circle Minus Solid Icon',
    files: ['CircleMinusSolidIcon'],
  },
  {
    name: 'icon-circle-question',
    title: 'Circle Question Icon',
    files: ['CircleQuestionIcon'],
  },
  {
    name: 'icon-circle-xmark',
    title: 'Circle Xmark Icon',
    files: ['CircleXmarkIcon'],
  },
  {
    name: 'icon-circle-xmark-solid',
    title: 'Circle Xmark Solid Icon',
    files: ['CircleXmarkSolidIcon'],
  },
  {
    name: 'icon-clock-solid',
    title: 'Clock Solid Icon',
    files: ['ClockSolidIcon'],
  },
  {
    name: 'icon-ellipsis-vertical',
    title: 'Ellipsis Vertical Icon',
    files: ['EllipsisVerticalIcon'],
  },
  {
    name: 'icon-exclamation-solid',
    title: 'Exclamation Solid Icon',
    files: ['ExclamationSolidIcon'],
  },
  {
    name: 'icon-file-arrow-up-solid',
    title: 'File Arrow Up Solid Icon',
    files: ['FileArrowUpSolidIcon'],
  },
  {
    name: 'icon-file-lines',
    title: 'File Lines Icon',
    files: ['FileLinesIcon'],
  },
  {
    name: 'icon-grip-dots-vertical',
    title: 'Grip Dots Vertical Icon',
    files: ['GripDotsVerticalIcon'],
  },
] as const;

const iconItems = iconGroups.map((group) => ({
  name: group.name,
  type: 'registry:ui',
  title: group.title,
  description: `${group.title} component`,
  files: group.files.map((name: string) => ({
    ...iconFile(name),
    type: 'registry:ui' as const,
  })),
})) satisfies VitalRegistryItem[];

const allIconFiles = Array.from(
  new Set<string>(iconGroups.flatMap((g) => g.files)),
).map((name) => ({
  ...iconFile(name),
  type: 'registry:ui' as const,
}));

// Also the start of vital-design-app (registry/starters.ts).
export const vitalDesignBase = {
  name: 'vital-design-base',
  type: 'registry:base',
  title: 'Vittal Design Base',
  description:
    'One-command setup for Vittal Design: installs theme, utils, icons, fonts, the design lint policy, agent skills, and vd-doctor. Use as a preset: shadcn init -p https://vittal.design/r/vital-design-base.json',
  // Without this, init also installs shadcn's own theme, lucide, and
  // shadcn/tailwind.css on top of vital-theme.
  extends: 'none',
  config: {
    style: 'base-nova',
    // init resolves the dependencies below through these registries, so
    // a new project knows @vital-design before components.json exists.
    registries: {
      '@vital-design': 'https://vittal.design/r/{name}.json',
    },
  },
  css: {
    '@import "tw-animate-css"': {},
  },
  // Every VD component uses these; the Vite template's own button.tsx
  // fails to build without them.
  dependencies: ['@base-ui/react', 'class-variance-authority'],
  // Turns on the design lint. Only in the preset: vital-design-lint
  // alone must not overwrite an existing project's .oxlintrc.json.
  files: [
    {
      path: 'registry/oxlintrc.json',
      target: '~/.oxlintrc.json',
      type: 'registry:file',
    },
  ],
  registryDependencies: [
    '@vital-design/vital-theme',
    '@vital-design/utils',
    '@vital-design/vital-icons',
    '@vital-design/vital-design-lint',
    '@vital-design/font-roboto',
    '@vital-design/font-noto-sans-tc',
    '@vital-design/vital-design-skills',
    '@vital-design/vd-doctor',
  ],
} satisfies VitalRegistryItem;

export const base = [
  {
    name: 'utils',
    type: 'registry:lib',
    title: 'Utils',
    description: 'Utility functions including cn() for class merging',
    dependencies: ['cn'],
    files: [{ path: 'src-v2/lib/utils.ts', type: 'registry:lib' }],
  },
  {
    name: 'vital-theme',
    type: 'registry:theme',
    title: 'Vittal Design Theme',
    description:
      'CSS variables and Tailwind v4 theme tokens for vital-design components',
    dependencies: ['tw-animate-css'],
    cssVars: vitalThemeCssVars,
    css: {
      '@custom-variant not-disabled (&:not(:disabled))': {},
      '@custom-variant dark (&:is(.dark *))': {},
      '@layer base': {
        '*, *::before, *::after': {
          'box-sizing': 'border-box',
        },
        '*, ::after, ::before, ::backdrop, ::file-selector-button': {
          'border-color': 'var(--border, currentColor)',
        },
        '.dark': {
          'color-scheme': 'dark',
          'background-color': 'var(--background)',
          color: 'var(--foreground)',
        },
      },
    },
  },
  vitalDesignBase,
  {
    name: 'vital-design-skills',
    type: 'registry:file',
    title: 'Vittal Design Skills',
    description:
      'Agent skills for apps on Vittal Design: use-vital-design (start a project, install and compose components) and upgrade-vital-design (bring installed files up to the registry). Installs into .agents/skills/.',
    files: [
      'use-vital-design/SKILL.md',
      'use-vital-design/references/composition-guide.md',
      'upgrade-vital-design/SKILL.md',
    ].map((file) => ({
      path: `skills/${file}`,
      target: `~/.agents/skills/${file}`,
      type: 'registry:file' as const,
    })),
  },
  // Not in the preset: a new project has nothing to migrate. use-vital-design
  // asks the user before installing it.
  {
    name: 'migrate-to-vital-design',
    type: 'registry:file',
    title: 'Migrate to Vittal Design (skill)',
    description:
      'Agent skill for migrating existing screens to Vittal Design in stages using the React registry or experimental CSS for plain HTML and other non-React hosts. Installs into .agents/skills/.',
    files: [
      'SKILL.md',
      'references/design-reference.md',
      'references/from-bootstrap.md',
      'references/plain-html.md',
    ].map((file) => ({
      path: `skills/migrate-to-vital-design/${file}`,
      target: `~/.agents/skills/migrate-to-vital-design/${file}`,
      type: 'registry:file' as const,
    })),
  },
  // Variable fonts for the --font-sans stack. Both set the same family as
  // the token, so installing either one leaves --font-sans unchanged.
  ...(
    [
      ['font-roboto', 'Roboto', 'Roboto', ['latin'], 'roboto'],
      [
        'font-noto-sans-tc',
        'Noto Sans TC',
        'Noto_Sans_TC',
        ['chinese-traditional'],
        'noto-sans-tc',
      ],
    ] as const
  ).map(([name, title, googleImport, subsets, pkg]) => ({
    name,
    type: 'registry:font' as const,
    title: `${title} (variable)`,
    description: `Loads ${title} as a variable font for --font-sans`,
    font: {
      family: vitalThemeCssVars.theme['font-sans'],
      provider: 'google' as const,
      import: googleImport,
      variable: '--font-sans',
      subsets: [...subsets],
      dependency: `@fontsource-variable/${pkg}`,
    },
  })),
  {
    name: 'vital-design-lint',
    type: 'registry:file',
    title: 'Vittal Design Lint',
    description:
      'Design system lint policy for @shadcn/lint (Oxlint): theme tokens and the VD type scale only, no unknown Tailwind classes',
    devDependencies: ['@shadcn/lint', 'oxlint'],
    files: [
      {
        path: 'vital-design.lint.json',
        target: '~/vital-design.lint.json',
        type: 'registry:file',
      },
      {
        path: 'vital-design.lint.mjs',
        target: '~/vital-design.lint.mjs',
        type: 'registry:file',
      },
    ],
  },
  {
    name: 'vd-doctor',
    type: 'registry:file',
    title: 'vd-doctor',
    description:
      'Checks that a project is set up the way the registry expects: registry URL, theme tokens, fonts, design lint and CI, agent skills, dependency versions, renamed icons, workarounds newer VD made unnecessary, and installed files that differ from the registry. Run node scripts/vd-doctor.mjs; no dependencies.',
    files: [
      {
        path: 'registry/vd-doctor.mjs',
        target: '~/scripts/vd-doctor.mjs',
        type: 'registry:file',
      },
    ],
  },
  ...iconItems,
  {
    name: 'vital-icons',
    type: 'registry:ui',
    title: 'Vittal Icons',
    description: 'Custom SVG icon components',
    files: allIconFiles,
  },
] satisfies VitalRegistryItem[];
