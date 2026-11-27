'use client';

import { useState } from 'react';

// The eight Figma comparisons on feat/vital-contract. Batches 1–4 compared
// the existing contract with Figma (mismatches found and fixed); batches 5–8
// added components (Figma spec points written into new CSS).
const BATCHES = [
  {
    name: '試行',
    components: 'Button、Select、Field／Input、Switch、Popover',
    mismatches: 13,
    fixes:
      'Button 字重 500、取消 hover 位移；Select 與 Input padding；Switch 52×24；Popover 實心箭頭、最寬 400px',
  },
  {
    name: '2',
    components: 'Checkbox、Radio、Tag、Tooltip',
    mismatches: 16,
    fixes:
      '全部是從 src-v2 沿用的差異：Checkbox 圓角 2px、disabled 與錯誤狀態、群組間距 16、Tag 字重與 padding、Tooltip 箭頭',
  },
  {
    name: '3',
    components: 'Tabs、Badge、Dialog、Textarea',
    mismatches: 8,
    fixes:
      'Tabs 間距與行高；Dialog 標題區改白底、25% 背景加模糊、新增 footer；Textarea padding 12',
  },
  {
    name: '4',
    components: 'SplitButton、Alert、Menu',
    mismatches: 8,
    fixes:
      'SplitButton 字重、框線與分隔線；Menu 寬 120–400、padding 6 16、危險項目只有文字變紅',
  },
  {
    name: '5',
    components: 'Number Input、Chips、Avatar、Pagination',
    specs: null,
    fixes: '新元件；4 項決定，15 個問題留給設計確認',
  },
  {
    name: '6',
    components: 'Toast、Breadcrumb、Search bar、Progress、Slider',
    specs: 11,
    fixes:
      '新元件；Search bar 兩種 data-variant、Progress 的 data-status',
  },
  {
    name: '7',
    components: 'Segmented、Combobox／Autocomplete、Toolbar',
    specs: 7,
    fixes:
      '新元件；Segmented 的 Hug 與 Fill、Combobox 搜尋在面板裡、浮動批次 Toolbar',
  },
  {
    name: '8',
    components: 'DatePicker、Calendar',
    specs: 7,
    fixes: '新元件；32px 欄位、區間色帶、34px 日期圓、時分秒面板',
  },
] as const;

export function FigmaBatches() {
  const [selected, setSelected] = useState(0);
  const batch = BATCHES[selected];
  const value = (b: (typeof BATCHES)[number]) =>
    'mismatches' in b ? b.mismatches : (b.specs ?? 0);

  return (
    <div className="rounded-2xl border border-grayscale-opacity-200 bg-background p-4">
      <div className="mb-3 flex items-center justify-between">
        <b className="text-[15px] font-medium">
          和 Figma 比，一批一批
        </b>
        <span className="text-xs text-grayscale-opacity-500">
          {BATCHES.length} 批
        </span>
      </div>
      <div className="flex h-28 items-end gap-2">
        {BATCHES.map((b, index) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setSelected(index)}
            className={`flex h-full flex-1 cursor-pointer flex-col items-center justify-end text-[11px] ${index === selected ? 'text-grayscale-opacity-900' : 'text-grayscale-opacity-600'}`}
          >
            {value(b) || '–'}
            <i
              className={`block w-full rounded-t ${'mismatches' in b ? 'bg-destructive-500/80' : 'bg-primary-500/55'} ${index === selected ? 'ring-2 ring-grayscale-opacity-900/30' : ''}`}
              style={{ height: value(b) * 5 }}
            />
            <small className="mt-1 text-grayscale-opacity-500">
              {b.name}
            </small>
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-3 text-[11px] text-grayscale-opacity-600">
        <span>
          <i className="mr-1 inline-block size-2 rounded-sm bg-destructive-500/80" />
          找到並修正的差異
        </span>
        <span>
          <i className="mr-1 inline-block size-2 rounded-sm bg-primary-500/55" />
          新元件寫進 CSS 的規格點
        </span>
      </div>
      <p className="mt-3 mb-0 rounded-lg bg-grayscale-opacity-100 p-2.5 text-xs text-grayscale-opacity-700">
        <b className="font-medium text-grayscale-opacity-900">
          {batch.name === '試行' ? '試行' : `第 ${batch.name} 批`}：
          {batch.components}
        </b>
        <br />
        {batch.fixes}
      </p>
    </div>
  );
}
