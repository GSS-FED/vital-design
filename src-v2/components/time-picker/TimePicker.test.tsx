import {
  fireEvent,
  queryAllByAttribute,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TimePicker } from './TimePicker';

const at = (h: number, m: number, s = 0) => {
  const d = new Date(2024, 0, 15);
  d.setHours(h, m, s, 0);
  return d;
};

describe('TimePicker', () => {
  it('renders three columns by default', () => {
    const { baseElement } = render(<TimePicker value={at(9, 30)} />);
    const columns = queryAllByAttribute(
      'data-slot',
      baseElement,
      'time-picker-column',
    );
    expect(columns).toHaveLength(3);
    expect(
      screen.getByRole('spinbutton', { name: 'Hours' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('spinbutton', { name: 'Minutes' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('spinbutton', { name: 'Seconds' }),
    ).toBeInTheDocument();
  });

  it('allows column names to be localised', () => {
    render(
      <TimePicker
        value={at(9, 30)}
        labels={{ hours: '小時', minutes: '分鐘', seconds: '秒' }}
      />,
    );

    expect(
      screen.getByRole('spinbutton', { name: '小時' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('spinbutton', { name: '分鐘' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('spinbutton', { name: '秒' }),
    ).toBeInTheDocument();
  });

  it('hides the seconds column when showSeconds is false', () => {
    const { baseElement } = render(
      <TimePicker value={at(9, 30)} showSeconds={false} />,
    );
    const columns = queryAllByAttribute(
      'data-slot',
      baseElement,
      'time-picker-column',
    );
    expect(columns).toHaveLength(2);
  });

  it('marks the selected item with data-selected', () => {
    const { baseElement } = render(
      <TimePicker value={at(9, 30, 0)} />,
    );
    const selected = queryAllByAttribute(
      'data-selected',
      baseElement,
      'true',
    );
    const values = selected.map((el) =>
      el.getAttribute('data-value'),
    );
    expect(values).toEqual(['9', '30', '0']);
  });

  it('emits a Date with the chosen hours when an item is clicked', () => {
    const onValueChange = vi.fn<(value: Date) => void>();
    const initial = at(9, 30, 0);
    render(
      <TimePicker value={initial} onValueChange={onValueChange} />,
    );

    const hourFive = screen.getAllByText('05')[0];
    if (!hourFive) throw new Error('hour 05 not found');
    fireEvent.click(hourFive);

    expect(onValueChange).toHaveBeenCalledTimes(1);
    const arg = onValueChange.mock.calls[0]?.[0];
    expect(arg).toBeInstanceOf(Date);
    expect(arg?.getHours()).toBe(5);
    expect(arg?.getMinutes()).toBe(30);
    expect(arg?.getSeconds()).toBe(0);
    // Date portion preserved
    expect(arg?.getFullYear()).toBe(2024);
    expect(arg?.getMonth()).toBe(0);
    expect(arg?.getDate()).toBe(15);
  });

  it('tabs through the columns and selects times with the keyboard', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <TimePicker value={at(9, 30)} onValueChange={onValueChange} />,
    );

    await user.tab();
    expect(
      screen.getByRole('spinbutton', {
        name: 'Hours',
        value: { now: 9, min: 0, max: 23, text: '09' },
      }),
    ).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(onValueChange).toHaveBeenLastCalledWith(at(10, 30));

    await user.tab();
    expect(
      screen.getByRole('spinbutton', { name: 'Minutes' }),
    ).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(onValueChange).toHaveBeenLastCalledWith(at(9, 29));

    await user.tab();
    expect(
      screen.getByRole('spinbutton', { name: 'Seconds' }),
    ).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(onValueChange).toHaveBeenCalledTimes(2);
    await user.keyboard('{End}');
    expect(onValueChange).toHaveBeenLastCalledWith(at(9, 30, 59));
  });

  it('does not emit when disabled', () => {
    const onValueChange = vi.fn();
    render(
      <TimePicker
        value={at(9, 30)}
        onValueChange={onValueChange}
        disabled
      />,
    );

    const hourFive = screen.getAllByText('05')[0];
    if (!hourFive) throw new Error('hour 05 not found');
    fireEvent.click(hourFive);

    const hours = screen.getByRole('spinbutton', { name: 'Hours' });
    expect(hours.tabIndex).toBe(-1);
    fireEvent.keyDown(hours, { key: 'ArrowDown' });
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('respects hourStep / minuteStep / secondStep', () => {
    const onValueChange = vi.fn();
    render(
      <TimePicker
        value={at(6, 15)}
        onValueChange={onValueChange}
        hourStep={6}
        minuteStep={15}
        secondStep={30}
      />,
    );
    const hours = screen.getByRole('spinbutton', { name: 'Hours' });
    const minutes = screen.getByRole('spinbutton', {
      name: 'Minutes',
    });
    const seconds = screen.getByRole('spinbutton', {
      name: 'Seconds',
    });
    expect(within(hours).queryByText('05')).not.toBeInTheDocument();
    fireEvent.keyDown(hours, { key: 'Home' });
    expect(onValueChange).toHaveBeenLastCalledWith(at(0, 15));
    fireEvent.keyDown(hours, { key: 'ArrowUp' });
    expect(onValueChange).toHaveBeenLastCalledWith(at(0, 15));
    fireEvent.keyDown(minutes, { key: 'ArrowDown' });
    expect(onValueChange).toHaveBeenLastCalledWith(at(6, 30));
    fireEvent.keyDown(seconds, { key: 'End' });
    expect(onValueChange).toHaveBeenLastCalledWith(at(6, 15, 30));
  });
});
