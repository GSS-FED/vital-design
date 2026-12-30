import {
  type ChangeDetails,
  type ChangeOptions,
  type GridCell,
  type PrimitiveOptions,
  byCell,
  createChange,
  createGridFocus,
  createInlineEdit,
  definePrimitive,
  selects,
} from '@ui-sdk/core';

export type DataTableSortDirection = 'asc' | 'desc';

/** The column the table is sorted by, or `null` for the original order. */
export type DataTableSort = {
  column: string;
  direction: DataTableSortDirection;
} | null;

/** Whether every row, some rows or none are selected. */
export type DataTableCheckedState = boolean | 'mixed';

export type DataTableSortChangeReason = 'header-press' | 'imperative';
export type DataTableSelectedChangeReason =
  | 'item-press'
  | 'imperative';
export type DataTableWidthsChangeReason =
  | 'drag'
  | 'keyboard'
  | 'imperative';

export type DataTableState = {
  rowIds: string[];
  cols: number;
  selectable: boolean;
  minColumnWidth: number;
  /** The cell with the Tab stop, or `null` before the grid is entered. */
  active: GridCell | null;
  /** The `row:col` of the cell being edited, or `null`. */
  editing: string | null;
  sort: DataTableSort;
  selected: string[];
  /** Column widths in px, by column key, once a column has been resized. */
  widths: Record<string, number>;
  /** The column whose resize handle is being dragged. */
  resizing: string | null;
};

export type DataTableOptions = PrimitiveOptions & {
  /** The ids of the data rows, in the order they show. Row `i` is `rowIds[i]`. */
  rowIds: string[];
  /** How many columns, the checkbox column included. */
  cols: number;
  /** Rows can be selected: rows carry aria-selected, the root aria-multiselectable. */
  selectable?: boolean;
  /** The text a cell shows, put in the input when editing starts. */
  cellValue?: (row: number, col: number) => string;
  /** Saves an edited cell. Return `false` to keep editing, like when the text isn't valid. */
  onCellCommit?: (
    row: number,
    col: number,
    text: string,
  ) => boolean | void;
  sort?: DataTableSort;
  defaultSort?: DataTableSort;
  onSortChange?: (
    sort: DataTableSort,
    details: ChangeDetails<DataTableSortChangeReason>,
  ) => void;
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (
    selected: string[],
    details: ChangeDetails<DataTableSelectedChangeReason>,
  ) => void;
  widths?: Record<string, number>;
  defaultWidths?: Record<string, number>;
  onWidthsChange?: (
    widths: Record<string, number>,
    details: ChangeDetails<DataTableWidthsChangeReason>,
  ) => void;
  /** The narrowest a column can be resized to, in px. Defaults to 80. */
  minColumnWidth?: number;
};

export type DataTableApi = {
  grid: ReturnType<typeof createGridFocus<DataTableState>>;
  edit: ReturnType<typeof createInlineEdit<DataTableState>>;
  /** Moves the Tab stop to a cell and focuses it. */
  focusCell: (row: number, col: number) => boolean;
  /** Starts editing a cell, as Enter or a double click does. */
  editCell: (row: number, col: number) => boolean;
  setSort: (
    sort: DataTableSort,
    details?: ChangeOptions<DataTableSortChangeReason>,
  ) => boolean;
  /** Sorts by a column: ascending, then descending, then the original order. */
  toggleSort: (
    column: string,
    details?: ChangeOptions<DataTableSortChangeReason>,
  ) => boolean;
  isSelected: (id: string) => boolean;
  setSelected: (
    ids: string[],
    details?: ChangeOptions<DataTableSelectedChangeReason>,
  ) => boolean;
  toggleRow: (
    id: string,
    details?: ChangeOptions<DataTableSelectedChangeReason>,
  ) => boolean;
  /** Selects every row, or none when every row is selected already. */
  toggleAll: (
    details?: ChangeOptions<DataTableSelectedChangeReason>,
  ) => boolean;
  /** `true` when every row is selected, `'mixed'` for some, `false` for none. */
  checkedState: () => DataTableCheckedState;
  setColumnWidth: (
    column: string,
    width: number,
    details?: ChangeOptions<DataTableWidthsChangeReason>,
  ) => boolean;
};

/** A grid cell; `value` keys the part, `row:col` (the bindings fill it in). */
type CellProps = { value: string; row: number; col: number };

const cellId = (row: number, col: number) => `${row}:${col}`;

const cellOf = (id: string): GridCell => {
  const [row, col] = id.split(':').map(Number);
  return { row, col };
};

const checkedAttrs = (checked: DataTableCheckedState) => ({
  'aria-checked': checked === 'mixed' ? 'mixed' : String(checked),
  'data-checked': checked === true ? '' : undefined,
  'data-indeterminate': checked === 'mixed' ? '' : undefined,
});

/** Px a resize handle moves a column per arrow key press. */
const RESIZE_STEP = 16;

/**
 * Vittal Design Grid (data-table) primitive built on `@ui-sdk/core`.
 *
 * The parts write the contract's own slots, so the Grid styles
 * (styles/data-table.css) apply unchanged: `table[data-variant="grid"]`,
 * `table-head` with `data-table-column-header` (sorting) and
 * `data-table-resize-handle`, `table-row` (`data-selected`), `table-cell`
 * (`data-editable`) with `editable-display` / `editable-input`, and the
 * row and header checkboxes as `checkbox` / `checkbox-indicator`.
 *
 * The grid has one Tab stop: arrow keys move between the body cells
 * (createGridFocus); Enter, F2, typing or a double click edits an editable
 * cell (createInlineEdit), Enter and Tab save, Escape cancels; Space on a
 * row checkbox selects the row. Group rows and the add row are plain
 * markup outside the grid.
 */
export const dataTable = definePrimitive({
  name: 'data-table',
  options: {
    rowIds: 'list',
    cols: 'number',
    selectable: 'boolean',
    cellValue: 'callback',
    onCellCommit: 'callback',
    sort: 'value',
    defaultSort: 'value',
    onSortChange: 'callback',
    selected: 'list',
    defaultSelected: 'list',
    onSelectedChange: 'callback',
    widths: 'value',
    defaultWidths: 'value',
    onWidthsChange: 'callback',
    minColumnWidth: 'number',
  },
  controlled: ['sort', 'selected', 'widths'],
  state: (options: DataTableOptions): DataTableState => ({
    rowIds: options.rowIds ?? [],
    cols: options.cols ?? 0,
    selectable: options.selectable ?? false,
    minColumnWidth: options.minColumnWidth ?? 80,
    active: null,
    editing: null,
    sort: options.sort ?? options.defaultSort ?? null,
    selected: options.selected ?? options.defaultSelected ?? [],
    widths: options.widths ?? options.defaultWidths ?? {},
    resizing: null,
  }),
  sync: (options) => ({
    rowIds: options.rowIds ?? [],
    cols: options.cols ?? 0,
    selectable: options.selectable ?? false,
    minColumnWidth: options.minColumnWidth ?? 80,
    ...(options.sort === undefined ? {} : { sort: options.sort }),
    ...(options.selected === undefined
      ? {}
      : { selected: options.selected }),
    ...(options.widths === undefined
      ? {}
      : { widths: options.widths }),
  }),
  api(context): DataTableApi {
    const { store } = context;
    const change = createChange(context);

    const grid = createGridFocus<DataTableState>(context, {
      key: 'active',
      rows: () => store.get().rowIds.length,
      cols: () => store.get().cols,
    });

    const edit = createInlineEdit<DataTableState>(context, {
      key: 'editing',
      value: (id) => {
        const { row, col } = cellOf(id);
        return context.options().cellValue?.(row, col) ?? '';
      },
      commit: (id, text) => {
        const { row, col } = cellOf(id);
        return (
          context.options().onCellCommit?.(row, col, text) !== false
        );
      },
    });

    // The active cell and an edit in progress belong to a record, not a
    // position: when rowIds change (sorted, filtered, deleted, another
    // page), they follow their row id to its new index, so the Tab stop
    // stays on the cell that has focus. When the record is gone, the Tab
    // stop moves to the nearest cell that's left, so the grid stays
    // reachable, and the edit ends unsaved.
    let shownIds = store.get().rowIds;
    store.subscribe((_live, _delivered, changed) => {
      if (!changed.includes('rowIds') && !changed.includes('cols')) {
        return;
      }
      const before = shownIds;
      const { active, editing, rowIds, cols } = store.get();
      shownIds = rowIds;
      /** Where a cell's record is now, or null when it's gone. */
      const moved = ({ row, col }: GridCell): GridCell | null => {
        const index = rowIds.indexOf(before[row]);
        return index === -1 || col >= cols
          ? null
          : { row: index, col };
      };
      const patch: Partial<DataTableState> = {};
      if (editing) {
        const cell = moved(cellOf(editing));
        if (!cell) {
          edit.cancel();
        } else if (cellId(cell.row, cell.col) !== editing) {
          patch.editing = cellId(cell.row, cell.col);
        }
      }
      if (active) {
        const cell =
          moved(active) ??
          (rowIds.length && cols
            ? {
                row: Math.min(active.row, rowIds.length - 1),
                col: Math.min(active.col, cols - 1),
              }
            : null);
        if (cell?.row !== active.row || cell?.col !== active.col) {
          patch.active = cell;
        }
      }
      if (Object.keys(patch).length) {
        store.set(patch);
      }
    });

    function setSort(
      sort: DataTableSort,
      {
        reason = 'imperative',
        event,
      }: ChangeOptions<DataTableSortChangeReason> = {},
    ) {
      const current = store.get().sort;
      if (
        current?.column === sort?.column &&
        current?.direction === sort?.direction
      ) {
        return false;
      }
      return change('sort', sort, { reason, event });
    }

    function setSelected(
      ids: string[],
      {
        reason = 'imperative',
        event,
      }: ChangeOptions<DataTableSelectedChangeReason> = {},
    ) {
      return change('selected', ids, { reason, event });
    }

    function checkedState(): DataTableCheckedState {
      const { rowIds, selected } = store.get();
      const count = rowIds.filter((id) =>
        selected.includes(id),
      ).length;
      return count === 0
        ? false
        : count === rowIds.length
          ? true
          : 'mixed';
    }

    function setColumnWidth(
      column: string,
      width: number,
      {
        reason = 'imperative',
        event,
      }: ChangeOptions<DataTableWidthsChangeReason> = {},
    ) {
      const { widths, minColumnWidth } = store.get();
      const next = Math.max(minColumnWidth, Math.round(width));
      if (widths[column] === next) {
        return false;
      }
      return change(
        'widths',
        { ...widths, [column]: next },
        { reason, event },
      );
    }

    return {
      grid,
      edit,
      focusCell: (row, col) => grid.focus({ row, col }),
      editCell: (row, col) =>
        grid.focus({ row, col }) &&
        edit.start(cellId(row, col), { reason: 'imperative' }),
      setSort,
      toggleSort: (column, details) => {
        const current = store.get().sort;
        const next: DataTableSort =
          current?.column !== column
            ? { column, direction: 'asc' }
            : current.direction === 'asc'
              ? { column, direction: 'desc' }
              : null;
        return setSort(next, details);
      },
      isSelected: (id) => store.get().selected.includes(id),
      setSelected,
      toggleRow: (id, details) => {
        const { selected } = store.get();
        return setSelected(
          selected.includes(id)
            ? selected.filter((other) => other !== id)
            : [...selected, id],
          details,
        );
      },
      // Only the rows on show: selections outside rowIds, like on other
      // pages, stay as they are.
      toggleAll: (details) => {
        const { rowIds, selected } = store.get();
        return setSelected(
          checkedState() === true
            ? selected.filter((id) => !rowIds.includes(id))
            : [
                ...selected,
                ...rowIds.filter((id) => !selected.includes(id)),
              ],
          details,
        );
      },
      checkedState,
      setColumnWidth,
    };
  },
  slots: (slot) => ({
    /** The <table>: Grid look and the grid role. */
    root: slot({
      attrs: (state) => ({
        'data-slot': 'table',
        'data-variant': 'grid',
        role: 'grid',
        'aria-rowcount': String(state.rowIds.length + 1),
        'aria-multiselectable': state.selectable ? 'true' : undefined,
      }),
    }),
    /** A header <th>; `value` is the column key its sort and width use. */
    head: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, { props }) => {
        const width = state.widths[props.value];
        const sort =
          state.sort?.column === props.value ? state.sort : null;
        return {
          'data-slot': 'table-head',
          role: 'columnheader',
          'aria-sort': sort
            ? sort.direction === 'asc'
              ? 'ascending'
              : 'descending'
            : undefined,
          style: width === undefined ? undefined : `width:${width}px`,
        };
      },
    }),
    /** The sort button inside a header; the styles draw its arrow. */
    'column-header': slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, { props }) => ({
        type: 'button',
        'data-sort':
          state.sort && state.sort.column === props.value
            ? state.sort.direction
            : undefined,
      }),
      press: ({ api, props }, event) =>
        api.toggleSort(props.value, {
          reason: 'header-press',
          event,
        }),
    }),
    /** Drag, or focus and press Left / Right, to resize a column. */
    'resize-handle': slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, { props }) => ({
        role: 'separator',
        tabindex: '0',
        'aria-orientation': 'vertical',
        'aria-valuenow':
          state.widths[props.value] === undefined
            ? undefined
            : String(state.widths[props.value]),
        'aria-valuemin': String(state.minColumnWidth),
        'data-resizing':
          state.resizing === props.value ? '' : undefined,
      }),
      on: {
        pointerdown(event, { el, api, props, store }) {
          if (event.button !== 0 || !el) {
            return;
          }
          const head = el.closest('th') ?? el.parentElement;
          if (!head) {
            return;
          }
          event.preventDefault();
          const { pointerId } = event;
          const startX = event.clientX;
          const startWidth = head.getBoundingClientRect().width;
          store.set({ resizing: props.value });
          // The handle captures this pointer, so the drag follows it past
          // the 8px handle, ignores other pointers and ends with it, also
          // when the handle leaves the page mid-drag.
          el.setPointerCapture(pointerId);
          const move = (moveEvent: PointerEvent) => {
            if (moveEvent.pointerId !== pointerId) return;
            api.setColumnWidth(
              props.value,
              startWidth + moveEvent.clientX - startX,
              { reason: 'drag', event: moveEvent },
            );
          };
          const end = (endEvent: PointerEvent) => {
            if (endEvent.pointerId !== pointerId) return;
            store.set({ resizing: null });
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerup', end);
            el.removeEventListener('pointercancel', end);
            el.removeEventListener('lostpointercapture', end);
          };
          el.addEventListener('pointermove', move);
          el.addEventListener('pointerup', end);
          el.addEventListener('pointercancel', end);
          el.addEventListener('lostpointercapture', end);
        },
        keydown(event, { el, api, props, store }) {
          if (
            event.key !== 'ArrowLeft' &&
            event.key !== 'ArrowRight'
          ) {
            return;
          }
          const head = el?.closest('th') ?? el?.parentElement;
          const current =
            store.get().widths[props.value] ??
            head?.getBoundingClientRect().width ??
            store.get().minColumnWidth;
          event.preventDefault();
          api.setColumnWidth(
            props.value,
            current +
              (event.key === 'ArrowRight'
                ? RESIZE_STEP
                : -RESIZE_STEP),
            { reason: 'keyboard', event },
          );
        },
      },
    }),
    /** A data row; `value` is its id, one of `rowIds`. */
    row: slot<{ value: string }>({
      props: { value: 'string' },
      attrs: (state, { props }) => {
        const selected = state.selected.includes(props.value);
        return {
          'data-slot': 'table-row',
          role: 'row',
          'aria-selected': state.selectable
            ? String(selected)
            : undefined,
          'data-selected': selected ? '' : undefined,
        };
      },
    }),
    /**
     * A body cell at `row`, `col` (zero-based, among data rows), keyed by
     * `value` = `row:col`. It holds the
     * Tab stop itself unless a `control` part in it does. `editable` cells
     * edit in place: render `display` while not editing, `editor` while
     * editing (the cell's state says which).
     */
    cell: slot<
      CellProps & { editable?: boolean; control?: boolean },
      { editing: boolean }
    >({
      props: {
        value: 'string',
        row: 'number',
        col: 'number',
        editable: 'boolean',
        control: 'boolean',
      },
      selects: selects({ active: byCell }),
      state: (state, { props }) => ({
        editing: state.editing === cellId(props.row, props.col),
      }),
      attrs: (state, { props, api }) => ({
        'data-slot': 'table-cell',
        role: 'gridcell',
        tabindex: props.control
          ? undefined
          : api.grid.tabIndex(state, props),
        'data-active': api.grid.isActive(state, props)
          ? ''
          : undefined,
        'data-editable': props.editable ? '' : undefined,
        'aria-readonly': props.editable ? undefined : 'true',
      }),
      on: {
        keydown(event, { api, props, store }) {
          if (props.control) {
            return;
          }
          const id = cellId(props.row, props.col);
          if (store.get().editing === id) {
            return;
          }
          if (props.editable && api.edit.keydown(event, id)) {
            return;
          }
          api.grid.keydown(event);
        },
        pointerdown(event, { api, props, store }) {
          if (
            props.control ||
            store.get().editing === cellId(props.row, props.col)
          ) {
            return;
          }
          api.grid.focus(props, { reason: 'item-press', event });
        },
        dblclick(event, { api, props }) {
          if (props.editable) {
            api.edit.dblclick(event, cellId(props.row, props.col));
          }
        },
      },
      bind: (el, { api, props }) =>
        props.control ? undefined : api.grid.bind(el, props),
    }),
    /** What an editable cell shows while it isn't being edited. */
    display: slot({
      attrs: () => ({ 'data-slot': 'editable-display' }),
    }),
    /** The input that replaces `display` while a cell is edited. */
    editor: slot({
      attrs: () => ({
        'data-slot': 'editable-input',
        autocomplete: 'off',
      }),
      on: {
        keydown(event, { api, store }) {
          const active = store.get().active;
          if (!api.edit.inputKeydown(event) || !active) {
            return;
          }
          // Enter saves and moves down, Tab saves and moves on, as a
          // spreadsheet does; Shift goes the other way. At the edge, focus
          // stays on the cell.
          const step = event.shiftKey ? -1 : 1;
          const next =
            event.key === 'Enter'
              ? { row: active.row + step, col: active.col }
              : event.key === 'Tab'
                ? { row: active.row, col: active.col + step }
                : null;
          if (next && !api.grid.focus(next)) {
            api.grid.focus(active);
          }
        },
        // Leaving the cell saves; text that doesn't save (onCellCommit
        // returns false) is dropped, so the grid isn't left with an editor
        // nobody is in.
        focusout: (event, { api }) => {
          if (!api.edit.end('focus-out', event)) api.edit.cancel();
        },
      },
      bind: (el, { api }) =>
        api.edit.bindInput(el as HTMLInputElement),
    }),
    /**
     * The control that takes the grid's focus in place of its cell, like a
     * popup trigger or the ⋯ button. Give its cell `control`. Enter and Space
     * stay with the control.
     */
    control: slot<CellProps>({
      props: { value: 'string', row: 'number', col: 'number' },
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => ({
        'data-slot': undefined,
        tabindex: api.grid.tabIndex(state, props),
      }),
      on: {
        keydown: (event, { api }) => api.grid.keydown(event),
        pointerdown: (event, { api, props }) =>
          api.grid.focus(props, { reason: 'item-press', event }),
      },
      bind: (el, { api, props }) => api.grid.bind(el, props),
    }),
    /** A row's checkbox (`value` is the row id), in the grid at `row`, `col`; Space selects the row. */
    select: slot<{ value: string; row: number; col: number }>({
      props: { value: 'string', row: 'number', col: 'number' },
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => ({
        'data-slot': 'checkbox',
        type: 'button',
        role: 'checkbox',
        tabindex: api.grid.tabIndex(state, props),
        ...checkedAttrs(state.selected.includes(props.value)),
      }),
      on: {
        keydown: (event, { api }) => api.grid.keydown(event),
        pointerdown: (event, { api, props }) =>
          api.grid.focus(props, { reason: 'item-press', event }),
      },
      press: ({ api, props }, event) =>
        api.toggleRow(props.value, { reason: 'item-press', event }),
      bind: (el, { api, props }) => api.grid.bind(el, props),
    }),
    /** The header checkbox: selects every row, or none. */
    'select-all': slot({
      attrs: (_state, { api }) => ({
        'data-slot': 'checkbox',
        type: 'button',
        role: 'checkbox',
        ...checkedAttrs(api.checkedState()),
      }),
      press: ({ api }, event) =>
        api.toggleAll({ reason: 'item-press', event }),
    }),
    /** The check inside `select` (same `value`); present only while the row is selected. */
    'select-indicator': slot<{ value: string }>({
      props: { value: 'string' },
      present: (state, { props }) =>
        state.selected.includes(props.value),
      attrs: () => ({
        'data-slot': 'checkbox-indicator',
        'data-checked': '',
      }),
    }),
    /** The check or dash inside `select-all`. */
    'select-all-indicator': slot({
      present: (_state, { api }) => api.checkedState() !== false,
      attrs: (_state, { api }) => {
        const checked = api.checkedState();
        return {
          'data-slot': 'checkbox-indicator',
          'data-checked': checked === true ? '' : undefined,
          'data-indeterminate': checked === 'mixed' ? '' : undefined,
        };
      },
    }),
  }),
  agent: {
    // editCell isn't one: it opens an input in the user's focus that an
    // agent can't fill in.
    actions: ['setSort', 'setSelected', 'setColumnWidth'],
  },
});

export type DataTablePrimitive = typeof dataTable;
