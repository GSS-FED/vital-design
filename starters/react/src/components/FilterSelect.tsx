import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemCheck,
  SelectItemText,
  SelectTrigger,
} from '@/components/select/Select';
import { cn } from '@/lib/utils';

/**
 * 篩選列的條件（vd-rules/patterns/list-page.md filterBar.filters）：
 * Select 去掉外框做成「文字＋▾」；選了值時顯示「條件：值」並變主色。
 */
export function FilterSelect({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: { value: string; label: string }[];
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const selected = items.find((item) => item.value === value);
  return (
    <Select items={items} value={value} onValueChange={onChange}>
      <SelectTrigger
        aria-label={label}
        className={cn(
          'w-auto shrink-0 gap-1 rounded-sm border-none bg-transparent px-0 text-body hover:border-none focus-visible:shadow-focus-ring-primary',
          'focus-visible:shadow-focus-ring-primary',
          selected
            ? 'text-primary-500'
            : 'text-grayscale-opacity-800',
        )}
      >
        <span>
          {selected ? `${label}：${selected.label}` : label}
        </span>
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <SelectItemText>{item.label}</SelectItemText>
            <SelectItemCheck />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
