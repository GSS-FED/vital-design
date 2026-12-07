import { Tag } from '@/components/tag/Tag';
import type { StatusColor, StatusVariant } from '../data/repairs';

/**
 * 狀態標籤（vd-rules/components/status.md）。
 * VD 沒有 StatusTag 元件，待補；這裡包一層 VD Tag，顏色一律來自資料。
 */
export function StatusTag({
  color,
  variant,
  children,
}: {
  color: StatusColor;
  variant: StatusVariant;
  children: string;
}) {
  return (
    <Tag color={color} colorVariant={variant}>
      {children}
    </Tag>
  );
}
