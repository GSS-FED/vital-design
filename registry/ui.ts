import type { VitalRegistryItem } from './types';

export const ui = [
  {
    name: 'pagination',
    type: 'registry:ui',
    title: 'Pagination',
    description:
      'Composable pagination with page links, first/last navigation, and ellipsis',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
      '@vital-design/dropdown-menu',
      '@vital-design/icon-angle-left-solid',
      '@vital-design/icon-angle-left-to-line',
      '@vital-design/icon-angle-right-solid',
      '@vital-design/icon-angle-right-to-line',
      '@vital-design/icon-ellipsis',
    ],
    files: [
      {
        path: 'src-v2/components/pagination/Pagination.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'alert',
    type: 'registry:ui',
    title: 'Alert',
    description:
      'Composable alert component with title, description, and action slots',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/alert/Alert.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'avatar',
    type: 'registry:ui',
    title: 'Avatar',
    description:
      'Avatar component with image, fallback, and multiple color variants',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-ban',
      '@vital-design/icon-user',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/avatar/Avatar.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'button',
    type: 'registry:ui',
    title: 'Button',
    description:
      'Button and LinkButton components with default, text, and ghost variants, multiple themes and sizes',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/button/Button.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'button-group',
    type: 'registry:ui',
    title: 'Button Group',
    description: 'Composable button group layout primitive',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/separator',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/button/button-group/ButtonGroup.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'split-button',
    type: 'registry:ui',
    title: 'Split Button',
    description:
      'Split button component with main action and dropdown trigger',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/button',
      '@vital-design/button-group',
      '@vital-design/icon-angle-down',
      '@vital-design/icon-angle-down-solid',
      '@vital-design/icon-angle-up',
      '@vital-design/icon-angle-up-solid',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/button/split-button/SplitButton.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'checkbox',
    type: 'registry:ui',
    title: 'Checkbox',
    description:
      'Checkbox component with indeterminate state support',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-check-solid',
      '@vital-design/icon-minus-solid',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/checkbox/Checkbox.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'chip',
    type: 'registry:ui',
    title: 'Chip',
    description: 'Chip component for selection and filtering',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-xmark',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/chip/Chip.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'radio-group',
    type: 'registry:ui',
    title: 'Radio Group',
    description: 'Composable radio group component',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/radio-group/RadioGroup.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'field',
    type: 'registry:ui',
    title: 'Field',
    description:
      'Composable form field layout with labels, descriptions, errors, and groups',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/label',
      '@vital-design/separator',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/field/Field.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'label',
    type: 'registry:ui',
    title: 'Label',
    description: 'Accessible label associated with form controls',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/label/Label.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'switch',
    type: 'registry:ui',
    title: 'Switch',
    description: 'Toggle switch for boolean on/off settings',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/switch/Switch.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'tag',
    type: 'registry:ui',
    title: 'Tag',
    description:
      'Status and category label with 11 colors, solid/tint variants, and removable option',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-xmark',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/tag/Tag.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'skeleton',
    type: 'registry:ui',
    title: 'Skeleton',
    description: 'Loading placeholder with pulse animation',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/skeleton/Skeleton.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'spinner',
    type: 'registry:ui',
    title: 'Spinner',
    description: 'Loading indicator with accessible status text',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-spinner',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/spinner/Spinner.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'progress',
    type: 'registry:ui',
    title: 'Progress',
    description:
      'Progress primitives and segmented status indicators styled with VD tokens',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/progress/Progress.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'search-bar',
    type: 'registry:ui',
    title: 'Search Bar',
    description: 'Search input with icon and enter key support',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/input-group',
      '@vital-design/icon-magnifying-glass',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/search-bar/SearchBar.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'input-group',
    type: 'registry:ui',
    title: 'Input Group',
    description: 'Composable input group with addons and actions',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/button',
      '@vital-design/input',
      '@vital-design/textarea',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/input/input-group/InputGroup.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'input',
    type: 'registry:ui',
    title: 'Input',
    description: 'Single-line input primitive',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/input/input/Input.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'editable',
    type: 'registry:ui',
    title: 'Editable',
    description:
      'Inline editable text field with display, input, and textarea parts',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/input',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/editable/Editable.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'textarea',
    type: 'registry:ui',
    title: 'Textarea',
    description: 'Multiline text input component',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/textarea/Textarea.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'password-input',
    type: 'registry:ui',
    title: 'Password Input',
    description: 'Password input with visibility toggle',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/input-group',
      '@vital-design/icon-eye',
      '@vital-design/icon-eye-slash',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/input/password-input/PasswordInput.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'item',
    type: 'registry:ui',
    title: 'Item',
    description:
      'Content row with media, title, description, and actions',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/separator',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/item/Item.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'breadcrumb',
    type: 'registry:ui',
    title: 'Breadcrumb',
    description:
      'Navigation trail with links, current page, separator, and ellipsis parts',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-angle-right',
      '@vital-design/icon-ellipsis',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/breadcrumb/Breadcrumb.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'separator',
    type: 'registry:ui',
    title: 'Separator',
    description: 'Horizontal or vertical divider',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/separator/Separator.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'scroll-area',
    type: 'registry:ui',
    title: 'Scroll Area',
    description:
      'Scrollable viewport with optional edge fade and custom scrollbars',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/scroll-area/ScrollArea.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'select',
    type: 'registry:ui',
    title: 'Select',
    description: 'Single and multiple dropdown for flat option lists',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-check',
      '@vital-design/icon-check-solid',
      '@vital-design/icon-angle-down',
      '@vital-design/icon-angle-up',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/select/Select.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'autocomplete',
    type: 'registry:ui',
    title: 'Autocomplete',
    description:
      'Free-form text input with filtered suggestions and optional inline completion',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-angle-down',
      '@vital-design/icon-angle-up',
      '@vital-design/icon-clear',
      '@vital-design/icon-magnifying-glass',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/autocomplete/Autocomplete.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'combobox',
    type: 'registry:ui',
    title: 'Combobox',
    description: 'Searchable input picker with chip selection',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-check',
      '@vital-design/icon-check-solid',
      '@vital-design/icon-angle-down',
      '@vital-design/icon-angle-up',
      '@vital-design/icon-clear',
      '@vital-design/icon-xmark',
      '@vital-design/icon-magnifying-glass',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/combobox/Combobox.tsx',
        type: 'registry:ui',
      },
      {
        path: 'src-v2/components/combobox/ComboboxTagsValue.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'command',
    type: 'registry:ui',
    title: 'Command',
    description:
      'Composable command palette primitive with input, list, and items',
    dependencies: ['cmdk@^1.1.1', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-angle-left',
      '@vital-design/icon-magnifying-glass',
      '@vital-design/spinner',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/command/Command.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'popover',
    type: 'registry:ui',
    title: 'Popover',
    description:
      'Floating panel anchored to a trigger; for tooltips with rich content, profile cards, and contextual overlays',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/popover/Popover.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'tooltip',
    type: 'registry:ui',
    title: 'Tooltip',
    description:
      'Composable tooltip primitive with provider, trigger, content, and arrow parts',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/tooltip/Tooltip.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'toast',
    type: 'registry:ui',
    title: 'Toast',
    description:
      'Toast primitives plus a Vittal-styled Toaster preset for app notifications',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-circle-check-solid',
      '@vital-design/icon-circle-exclamation-solid',
      '@vital-design/icon-circle-info-solid',
      '@vital-design/icon-circle-xmark-solid',
      '@vital-design/icon-xmark',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/toast/Toast.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'dropdown-menu',
    type: 'registry:ui',
    title: 'Dropdown Menu',
    description:
      'Action menu with checkbox items, radio items, and submenus',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-check',
      '@vital-design/icon-angle-right',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/dropdown-menu/DropdownMenu.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'alert-dialog',
    type: 'registry:ui',
    title: 'Alert Dialog',
    description:
      'Modal confirmation that interrupts the user and needs a response, with icon, title, description, and footer actions',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/alert-dialog/AlertDialog.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'dialog',
    type: 'registry:ui',
    title: 'Dialog',
    description:
      'Accessible modal dialog with composed trigger, overlay, popup, header, body, and footer parts',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-xmark',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/dialog/Dialog.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'slider',
    type: 'registry:ui',
    title: 'Slider',
    description:
      'Simple slider component built on Base UI primitives',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/slider/Slider.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'table',
    type: 'registry:ui',
    title: 'Table',
    description:
      'Semantic table primitives (Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption) styled with VD tokens',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/table/Table.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'table-of-contents',
    type: 'registry:ui',
    title: 'Table of Contents',
    description:
      'Compact rail of section ticks that expands into the full heading list on hover or focus',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/table-of-contents/TableOfContents.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'tabs',
    type: 'registry:ui',
    title: 'Tabs',
    description:
      'Composable tabs primitive with underline and pill variants plus optional bordered underline list',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/tabs/Tabs.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'toolbar',
    type: 'registry:ui',
    title: 'Toolbar',
    description:
      'Flex layout primitive with role="toolbar" plus ToolbarGroup, ToolbarSpacer, and ToolbarSeparator parts',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/separator',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/toolbar/Toolbar.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'calendar',
    type: 'registry:ui',
    title: 'Calendar',
    description:
      'Date picker calendar built on react-day-picker; supports single, range, and multi-select modes plus full classNames/components overrides',
    dependencies: ['react-day-picker@^10.0.2', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/popover',
      '@vital-design/icon-angles-left',
      '@vital-design/icon-angles-right',
      '@vital-design/icon-angle-down',
      '@vital-design/icon-angle-left',
      '@vital-design/icon-angle-right',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/calendar/Calendar.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'time-picker',
    type: 'registry:ui',
    title: 'Time Picker',
    description:
      'Three-column time picker (hours, minutes, seconds) with click-to-select and CSS scroll-snap',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/time-picker/TimePicker.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'collapsible',
    type: 'registry:ui',
    title: 'Collapsible',
    description:
      'Expand and collapse a panel with a trigger button; built on Base UI primitives',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/collapsible/Collapsible.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'sheet',
    type: 'registry:ui',
    title: 'Sheet',
    description:
      'Side-anchored dialog that slides in from any edge; modal by default, supports docked panel mode via `modal={false}`',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-xmark',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/sheet/Sheet.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'sidebar',
    type: 'registry:ui',
    title: 'Sidebar',
    description:
      'Composable app sidebar with provider state, collapsible modes, mobile sheet, and menu parts — aligned with shadcn/ui Sidebar',
    dependencies: [
      '@base-ui/react',
      'class-variance-authority',
      'cn',
    ],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
      '@vital-design/input',
      '@vital-design/separator',
      '@vital-design/sheet',
      '@vital-design/skeleton',
      '@vital-design/tooltip',
      '@vital-design/use-is-mobile',
      '@vital-design/icon-panel-left',
    ],
    files: [
      {
        path: 'src-v2/components/sidebar/Sidebar.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'badge',
    type: 'registry:ui',
    title: 'Badge',
    description:
      'Notification count and dot indicator in solid semantic colors; use Tag for status labels',
    dependencies: ['class-variance-authority', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/badge/Badge.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'card',
    type: 'registry:ui',
    title: 'Card',
    description:
      'Composable card primitive with header, title, description, action, content, and footer parts',
    dependencies: ['cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/card/Card.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'number-input',
    type: 'registry:ui',
    title: 'Number Input',
    description:
      'Numeric input with increment/decrement steppers and scrub area',
    dependencies: ['@base-ui/react', 'cn'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/icon-caret-down-solid',
      '@vital-design/icon-caret-up-solid',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/input/number-input/NumberInput.tsx',
        type: 'registry:ui',
      },
    ],
  },
  {
    name: 'resizable',
    type: 'registry:ui',
    title: 'Resizable',
    description:
      'Accessible resizable panel group backed by react-resizable-panels',
    dependencies: ['cn', 'react-resizable-panels@^4.14.5'],
    registryDependencies: [
      '@vital-design/utils',
      '@vital-design/vital-theme',
    ],
    files: [
      {
        path: 'src-v2/components/resizable/Resizable.tsx',
        type: 'registry:ui',
      },
    ],
  },
] satisfies VitalRegistryItem[];
