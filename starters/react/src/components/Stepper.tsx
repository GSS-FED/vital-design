import { CheckIcon } from '@/icons/CheckIcon';
import { cn } from '@/lib/utils';

/**
 * 步驟條（vd-rules/patterns/edit-mode.md header.center、form-page.md wizard.stepper）。
 * VD 沒有，待補（Notion I4；樣式待定 H2）。
 * 🆕 兩份規則描述不同（edit-mode：目前主色、其他深灰；form-page：已完成綠勾、目前主色、未到灰色），
 * 這裡取 form-page 的三態：已完成綠勾、目前主色、未到灰色；已完成的步驟可以點回去（free-jump）。
 */
export function Stepper({
  steps,
  current,
  reached,
  onStepClick,
  label = '步驟',
}: {
  steps: string[];
  /** 目前步驟（0 起算） */
  current: number;
  /** 已到過的最遠步驟；小於等於它且不是目前的步驟可以點回去 */
  reached: number;
  onStepClick?: (index: number) => void;
  label?: string;
}) {
  return (
    <nav aria-label={label}>
      <ol className="flex items-center gap-3">
        {steps.map((name, i) => {
          const done = i < current || (i <= reached && i !== current);
          const isCurrent = i === current;
          const clickable =
            Boolean(onStepClick) && i <= reached && !isCurrent;
          const content = (
            <>
              <span
                aria-hidden
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full text-caption-2 font-medium text-primary-foreground',
                  isCurrent
                    ? 'bg-primary-500'
                    : done
                      ? 'bg-success-500'
                      : 'bg-grayscale-opacity-400',
                )}
              >
                {done && !isCurrent ? (
                  <CheckIcon className="size-3" />
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={cn(
                  'text-body',
                  isCurrent
                    ? 'font-medium text-primary-500'
                    : done
                      ? 'text-grayscale-opacity-800'
                      : 'text-grayscale-opacity-600',
                )}
              >
                {name}
                <span className="sr-only">
                  {isCurrent
                    ? '（目前步驟）'
                    : done
                      ? '（已完成）'
                      : '（未開始）'}
                </span>
              </span>
            </>
          );
          return (
            <li
              key={name}
              className="flex items-center gap-3"
              aria-current={isCurrent ? 'step' : undefined}
            >
              {i > 0 ? (
                <span
                  aria-hidden
                  className="h-px w-8 bg-grayscale-opacity-300"
                />
              ) : null}
              {clickable ? (
                <button
                  type="button"
                  onClick={() => onStepClick?.(i)}
                  className="flex cursor-pointer items-center gap-2 rounded-sm hover:underline focus-visible:shadow-focus-ring-primary focus-visible:outline-none"
                >
                  {content}
                </button>
              ) : (
                <span className="flex items-center gap-2">
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
