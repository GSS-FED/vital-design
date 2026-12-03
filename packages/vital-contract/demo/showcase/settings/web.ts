import '@ui-sdk/web/button';
import '@ui-sdk/web/checkbox';
import '@ui-sdk/web/date-picker';
import type { UiDatePickerElement } from '@ui-sdk/web/date-picker';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/number-input';
import '@ui-sdk/web/radio';
import '@ui-sdk/web/segmented-control';
import '@ui-sdk/web/select';
import '@ui-sdk/web/separator';
import '@ui-sdk/web/slider';
import '@ui-sdk/web/switch';
import '@ui-sdk/web/tabs';
import '@ui-sdk/web/textarea';
import '../../../test/bindings/split-button-web';
import markup from './web.html?raw';

const addMonths = (month: string, months: number) => {
  const [year, m] = month.split('-').map(Number);
  const index = year * 12 + (m - 1) + months;
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`;
};

const pickerOf = (target: EventTarget | null) =>
  target instanceof Element
    ? target.closest<UiDatePickerElement>('.sc-settings-date')
    : null;

// The markup is set with innerHTML, so the date picker's behavior is wired
// here by delegation. openchange doesn't bubble; listen in the capture phase.
// Keep the calendar open when focus or the window leaves, as happens between
// the landing page's frames.
document.addEventListener(
  'openchange',
  (event) => {
    const { detail } = event as CustomEvent<{
      value: boolean;
      reason: string;
    }>;
    if (
      pickerOf(event.target) &&
      !detail.value &&
      (detail.reason === 'focus-out' ||
        detail.reason === 'window-blur')
    )
      event.preventDefault();
  },
  true,
);

document.addEventListener('click', (event) => {
  const picker = pickerOf(event.target);
  if (!picker || !(event.target instanceof Element)) return;
  const step = event.target
    .closest('[data-slot]')
    ?.getAttribute('data-slot');
  // The clear button replaces the calendar icon once there is a value, so
  // clicking the input opens the calendar too.
  if (step === 'date-picker-input') picker.open = true;
  // The year buttons move the month by 12.
  if (step === 'calendar-previous-year')
    picker.month = addMonths(picker.month, -12);
  if (step === 'calendar-next-year')
    picker.month = addMonths(picker.month, 12);
});

// Nickname and status message allow 20 characters: keep the count in step
// with the text, and past the limit turn it red and the field invalid.
const LIMIT = 20;
document.addEventListener('input', (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const field = event.target.closest<HTMLElement>(
    '.sc-settings-counted',
  );
  const counter = field?.querySelector('[data-slot="input-count"]');
  if (!field || !counter) return;
  const length = event.target.value.length;
  counter.textContent = `${length}/${LIMIT}`;
  counter.toggleAttribute('data-invalid', length > LIMIT);
  field.toggleAttribute('invalid', length > LIMIT);
});

// zh-TW writes a day as "1日", so the day template holds a <span data-day>
// that shows just the number (React and Svelte render it as the child).
const numberDays = () => {
  for (const day of document.querySelectorAll(
    '.sc-settings-date [data-slot="calendar-day"]',
  )) {
    const label = day.querySelector('[data-day]');
    const text = String(
      Number(day.getAttribute('data-value')?.slice(8)),
    );
    if (label && label.textContent !== text) label.textContent = text;
  }
};
new MutationObserver(numberDays).observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributeFilter: ['data-value'],
});

export default markup;
