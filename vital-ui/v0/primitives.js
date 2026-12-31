import { createController, definePrimitive, openAttrs, createChange, dispatch, selects, byCell, createGridFocus, createInlineEdit } from "https://esm.sh/@ui-sdk/core@0.1.0-beta.23";
function createSplitButtonController() {
  return createController();
}
function disabledButtonAttrs(state) {
  if (!state.disabled) {
    return {
      disabled: void 0,
      "aria-disabled": void 0,
      "data-disabled": void 0
    };
  }
  return {
    disabled: state.focusableWhenDisabled ? void 0 : "",
    "aria-disabled": state.focusableWhenDisabled ? "true" : void 0,
    "data-disabled": ""
  };
}
const splitButton = definePrimitive({
  name: "split-button",
  options: {
    open: "boolean",
    defaultOpen: "boolean",
    onOpenChange: "callback",
    onAction: "callback",
    disabled: "boolean",
    focusableWhenDisabled: "boolean",
    size: "string",
    theme: "string",
    splitLabel: "string",
    controller: "value"
  },
  state: (options) => ({
    open: options.open ?? options.defaultOpen ?? false,
    disabled: options.disabled ?? false,
    focusableWhenDisabled: options.focusableWhenDisabled ?? false,
    size: options.size ?? "md",
    theme: options.theme ?? "default",
    splitLabel: options.splitLabel
  }),
  sync: (options) => ({
    ...options.open === void 0 ? {} : { open: options.open },
    disabled: options.disabled ?? false,
    focusableWhenDisabled: options.focusableWhenDisabled ?? false,
    size: options.size ?? "md",
    theme: options.theme ?? "default",
    splitLabel: options.splitLabel
  }),
  api(context) {
    const { store } = context;
    const change = createChange(context);
    function setOpen(next, {
      reason = "imperative",
      event
    } = {}) {
      const state = store.get();
      if (state.disabled || state.open === next) {
        return false;
      }
      return change("open", next, { reason, event });
    }
    function triggerAction({
      reason = "imperative",
      event
    } = {}) {
      if (store.get().disabled) {
        return false;
      }
      return !dispatch(context, "onAction", void 0, {
        reason,
        event
      });
    }
    return {
      isOpen: () => store.get().open,
      setOpen,
      open: (details) => setOpen(true, details),
      close: (details) => setOpen(false, details),
      toggle: (details) => setOpen(!store.get().open, details),
      triggerAction,
      focusAction: () => context.element("action")?.focus(),
      focusTrigger: () => context.element("trigger")?.focus()
    };
  },
  slots: (slot) => ({
    root: slot({
      state: (state) => state,
      attrs: (state) => ({
        role: "group",
        "data-size": state.size,
        "data-theme": state.theme,
        "data-disabled": state.disabled ? "" : void 0,
        ...openAttrs(state.open)
      })
    }),
    action: slot({
      state: (state) => state,
      attrs: (state, { id }) => ({
        id: `${id}-action`,
        type: "button",
        ...disabledButtonAttrs(state)
      }),
      press({ api, store }, event) {
        if (store.get().disabled) {
          event?.preventDefault();
          return;
        }
        api.triggerAction({ reason: "action-press", event });
      }
    }),
    separator: slot({
      state: (state) => state,
      attrs: () => ({
        "aria-hidden": "true"
      })
    }),
    trigger: slot({
      state: (state) => state,
      attrs: (state, { id }) => ({
        id: `${id}-trigger`,
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": String(state.open),
        "aria-label": state.splitLabel ?? (state.open ? "Collapse options" : "Expand options"),
        ...openAttrs(state.open),
        ...disabledButtonAttrs(state)
      }),
      press({ api, store }, event) {
        if (store.get().disabled) {
          event?.preventDefault();
          return;
        }
        api.toggle({ reason: "trigger-press", event });
      },
      on: {
        keydown(event, { api, store }) {
          if (store.get().disabled) {
            return;
          }
          if (event.key === "ArrowDown" && !store.get().open) {
            event.preventDefault();
            api.open({ reason: "trigger-press", event });
          } else if (event.key === "Escape" && store.get().open) {
            event.preventDefault();
            api.close({ reason: "escape", event });
          }
        }
      }
    })
  }),
  agent: {
    actions: ["setOpen", "triggerAction"],
    reveals: true
  }
});
const cellId = (row, col) => `${row}:${col}`;
const cellOf = (id) => {
  const [row, col] = id.split(":").map(Number);
  return { row, col };
};
const checkedAttrs = (checked) => ({
  "aria-checked": checked === "mixed" ? "mixed" : String(checked),
  "data-checked": checked === true ? "" : void 0,
  "data-indeterminate": checked === "mixed" ? "" : void 0
});
const RESIZE_STEP = 16;
const dataTable = definePrimitive({
  name: "data-table",
  options: {
    rowIds: "list",
    cols: "number",
    selectable: "boolean",
    cellValue: "callback",
    onCellCommit: "callback",
    sort: "value",
    defaultSort: "value",
    onSortChange: "callback",
    selected: "list",
    defaultSelected: "list",
    onSelectedChange: "callback",
    widths: "value",
    defaultWidths: "value",
    onWidthsChange: "callback",
    minColumnWidth: "number"
  },
  controlled: ["sort", "selected", "widths"],
  state: (options) => ({
    rowIds: options.rowIds ?? [],
    cols: options.cols ?? 0,
    selectable: options.selectable ?? false,
    minColumnWidth: options.minColumnWidth ?? 80,
    active: null,
    editing: null,
    sort: options.sort ?? options.defaultSort ?? null,
    selected: options.selected ?? options.defaultSelected ?? [],
    widths: options.widths ?? options.defaultWidths ?? {},
    resizing: null
  }),
  sync: (options) => ({
    rowIds: options.rowIds ?? [],
    cols: options.cols ?? 0,
    selectable: options.selectable ?? false,
    minColumnWidth: options.minColumnWidth ?? 80,
    ...options.sort === void 0 ? {} : { sort: options.sort },
    ...options.selected === void 0 ? {} : { selected: options.selected },
    ...options.widths === void 0 ? {} : { widths: options.widths }
  }),
  api(context) {
    const { store } = context;
    const change = createChange(context);
    const grid = createGridFocus(context, {
      key: "active",
      rows: () => store.get().rowIds.length,
      cols: () => store.get().cols
    });
    const edit = createInlineEdit(context, {
      key: "editing",
      value: (id) => {
        const { row, col } = cellOf(id);
        return context.options().cellValue?.(row, col) ?? "";
      },
      commit: (id, text) => {
        const { row, col } = cellOf(id);
        return context.options().onCellCommit?.(row, col, text) !== false;
      }
    });
    let shownIds = store.get().rowIds;
    store.subscribe((_live, _delivered, changed) => {
      if (!changed.includes("rowIds") && !changed.includes("cols")) {
        return;
      }
      const before = shownIds;
      const { active, editing, rowIds, cols } = store.get();
      shownIds = rowIds;
      const moved = ({ row, col }) => {
        const index = rowIds.indexOf(before[row]);
        return index === -1 || col >= cols ? null : { row: index, col };
      };
      const patch = {};
      if (editing) {
        const cell = moved(cellOf(editing));
        if (!cell) {
          edit.cancel();
        } else if (cellId(cell.row, cell.col) !== editing) {
          patch.editing = cellId(cell.row, cell.col);
        }
      }
      if (active) {
        const cell = moved(active) ?? (rowIds.length && cols ? {
          row: Math.min(active.row, rowIds.length - 1),
          col: Math.min(active.col, cols - 1)
        } : null);
        if (cell?.row !== active.row || cell?.col !== active.col) {
          patch.active = cell;
        }
      }
      if (Object.keys(patch).length) {
        store.set(patch);
      }
    });
    function setSort(sort, {
      reason = "imperative",
      event
    } = {}) {
      const current = store.get().sort;
      if (current?.column === sort?.column && current?.direction === sort?.direction) {
        return false;
      }
      return change("sort", sort, { reason, event });
    }
    function setSelected(ids, {
      reason = "imperative",
      event
    } = {}) {
      return change("selected", ids, { reason, event });
    }
    function checkedState() {
      const { rowIds, selected } = store.get();
      const count = rowIds.filter(
        (id) => selected.includes(id)
      ).length;
      return count === 0 ? false : count === rowIds.length ? true : "mixed";
    }
    function setColumnWidth(column, width, {
      reason = "imperative",
      event
    } = {}) {
      const { widths, minColumnWidth } = store.get();
      const next = Math.max(minColumnWidth, Math.round(width));
      if (widths[column] === next) {
        return false;
      }
      return change(
        "widths",
        { ...widths, [column]: next },
        { reason, event }
      );
    }
    return {
      grid,
      edit,
      focusCell: (row, col) => grid.focus({ row, col }),
      editCell: (row, col) => grid.focus({ row, col }) && edit.start(cellId(row, col), { reason: "imperative" }),
      setSort,
      toggleSort: (column, details) => {
        const current = store.get().sort;
        const next = current?.column !== column ? { column, direction: "asc" } : current.direction === "asc" ? { column, direction: "desc" } : null;
        return setSort(next, details);
      },
      isSelected: (id) => store.get().selected.includes(id),
      setSelected,
      toggleRow: (id, details) => {
        const { selected } = store.get();
        return setSelected(
          selected.includes(id) ? selected.filter((other) => other !== id) : [...selected, id],
          details
        );
      },
      // Only the rows on show: selections outside rowIds, like on other
      // pages, stay as they are.
      toggleAll: (details) => {
        const { rowIds, selected } = store.get();
        return setSelected(
          checkedState() === true ? selected.filter((id) => !rowIds.includes(id)) : [
            ...selected,
            ...rowIds.filter((id) => !selected.includes(id))
          ],
          details
        );
      },
      checkedState,
      setColumnWidth
    };
  },
  slots: (slot) => ({
    /** The <table>: Grid look and the grid role. */
    root: slot({
      attrs: (state) => ({
        "data-slot": "table",
        "data-variant": "grid",
        role: "grid",
        "aria-rowcount": String(state.rowIds.length + 1),
        "aria-multiselectable": state.selectable ? "true" : void 0
      })
    }),
    /** A header <th>; `value` is the column key its sort and width use. */
    head: slot({
      props: { value: "string" },
      attrs: (state, { props }) => {
        const width = state.widths[props.value];
        const sort = state.sort?.column === props.value ? state.sort : null;
        return {
          "data-slot": "table-head",
          role: "columnheader",
          "aria-sort": sort ? sort.direction === "asc" ? "ascending" : "descending" : void 0,
          style: width === void 0 ? void 0 : `width:${width}px`
        };
      }
    }),
    /** The sort button inside a header; the styles draw its arrow. */
    "column-header": slot({
      props: { value: "string" },
      attrs: (state, { props }) => ({
        type: "button",
        "data-sort": state.sort && state.sort.column === props.value ? state.sort.direction : void 0
      }),
      press: ({ api, props }, event) => api.toggleSort(props.value, {
        reason: "header-press",
        event
      })
    }),
    /** Drag, or focus and press Left / Right, to resize a column. */
    "resize-handle": slot({
      props: { value: "string" },
      attrs: (state, { props }) => ({
        role: "separator",
        tabindex: "0",
        "aria-orientation": "vertical",
        "aria-valuenow": state.widths[props.value] === void 0 ? void 0 : String(state.widths[props.value]),
        "aria-valuemin": String(state.minColumnWidth),
        "data-resizing": state.resizing === props.value ? "" : void 0
      }),
      on: {
        pointerdown(event, { el, api, props, store }) {
          if (event.button !== 0 || !el) {
            return;
          }
          const head = el.closest("th") ?? el.parentElement;
          if (!head) {
            return;
          }
          event.preventDefault();
          const { pointerId } = event;
          const startX = event.clientX;
          const startWidth = head.getBoundingClientRect().width;
          store.set({ resizing: props.value });
          el.setPointerCapture(pointerId);
          const move = (moveEvent) => {
            if (moveEvent.pointerId !== pointerId) return;
            api.setColumnWidth(
              props.value,
              startWidth + moveEvent.clientX - startX,
              { reason: "drag", event: moveEvent }
            );
          };
          const end = (endEvent) => {
            if (endEvent.pointerId !== pointerId) return;
            store.set({ resizing: null });
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerup", end);
            el.removeEventListener("pointercancel", end);
            el.removeEventListener("lostpointercapture", end);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerup", end);
          el.addEventListener("pointercancel", end);
          el.addEventListener("lostpointercapture", end);
        },
        keydown(event, { el, api, props, store }) {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
          }
          const head = el?.closest("th") ?? el?.parentElement;
          const current = store.get().widths[props.value] ?? head?.getBoundingClientRect().width ?? store.get().minColumnWidth;
          event.preventDefault();
          api.setColumnWidth(
            props.value,
            current + (event.key === "ArrowRight" ? RESIZE_STEP : -RESIZE_STEP),
            { reason: "keyboard", event }
          );
        }
      }
    }),
    /** A data row; `value` is its id, one of `rowIds`. */
    row: slot({
      props: { value: "string" },
      attrs: (state, { props }) => {
        const selected = state.selected.includes(props.value);
        return {
          "data-slot": "table-row",
          role: "row",
          "aria-selected": state.selectable ? String(selected) : void 0,
          "data-selected": selected ? "" : void 0
        };
      }
    }),
    /**
     * A body cell at `row`, `col` (zero-based, among data rows), keyed by
     * `value` = `row:col`. It holds the
     * Tab stop itself unless a `control` part in it does. `editable` cells
     * edit in place: render `display` while not editing, `editor` while
     * editing (the cell's state says which).
     */
    cell: slot({
      props: {
        value: "string",
        row: "number",
        col: "number",
        editable: "boolean",
        control: "boolean"
      },
      selects: selects({ active: byCell }),
      state: (state, { props }) => ({
        editing: state.editing === cellId(props.row, props.col)
      }),
      attrs: (state, { props, api }) => ({
        "data-slot": "table-cell",
        role: "gridcell",
        tabindex: props.control ? void 0 : api.grid.tabIndex(state, props),
        "data-active": api.grid.isActive(state, props) ? "" : void 0,
        "data-editable": props.editable ? "" : void 0,
        "aria-readonly": props.editable ? void 0 : "true"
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
          if (props.control || store.get().editing === cellId(props.row, props.col)) {
            return;
          }
          api.grid.focus(props, { reason: "item-press", event });
        },
        dblclick(event, { api, props }) {
          if (props.editable) {
            api.edit.dblclick(event, cellId(props.row, props.col));
          }
        }
      },
      bind: (el, { api, props }) => props.control ? void 0 : api.grid.bind(el, props)
    }),
    /** What an editable cell shows while it isn't being edited. */
    display: slot({
      attrs: () => ({ "data-slot": "editable-display" })
    }),
    /** The input that replaces `display` while a cell is edited. */
    editor: slot({
      attrs: () => ({
        "data-slot": "editable-input",
        autocomplete: "off"
      }),
      on: {
        keydown(event, { api, store }) {
          const active = store.get().active;
          if (!api.edit.inputKeydown(event) || !active) {
            return;
          }
          const step = event.shiftKey ? -1 : 1;
          const next = event.key === "Enter" ? { row: active.row + step, col: active.col } : event.key === "Tab" ? { row: active.row, col: active.col + step } : null;
          if (next && !api.grid.focus(next)) {
            api.grid.focus(active);
          }
        },
        // Leaving the cell saves; text that doesn't save (onCellCommit
        // returns false) is dropped, so the grid isn't left with an editor
        // nobody is in.
        focusout: (event, { api }) => {
          if (!api.edit.end("focus-out", event)) api.edit.cancel();
        }
      },
      bind: (el, { api }) => api.edit.bindInput(el)
    }),
    /**
     * The control that takes the grid's focus in place of its cell, like a
     * popup trigger or the ⋯ button. Give its cell `control`. Enter and Space
     * stay with the control.
     */
    control: slot({
      props: { value: "string", row: "number", col: "number" },
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => ({
        "data-slot": void 0,
        tabindex: api.grid.tabIndex(state, props)
      }),
      on: {
        keydown: (event, { api }) => api.grid.keydown(event),
        pointerdown: (event, { api, props }) => api.grid.focus(props, { reason: "item-press", event })
      },
      bind: (el, { api, props }) => api.grid.bind(el, props)
    }),
    /** A row's checkbox (`value` is the row id), in the grid at `row`, `col`; Space selects the row. */
    select: slot({
      props: { value: "string", row: "number", col: "number" },
      selects: selects({ active: byCell }),
      attrs: (state, { props, api }) => ({
        "data-slot": "checkbox",
        type: "button",
        role: "checkbox",
        tabindex: api.grid.tabIndex(state, props),
        ...checkedAttrs(state.selected.includes(props.value))
      }),
      on: {
        keydown: (event, { api }) => api.grid.keydown(event),
        pointerdown: (event, { api, props }) => api.grid.focus(props, { reason: "item-press", event })
      },
      press: ({ api, props }, event) => api.toggleRow(props.value, { reason: "item-press", event }),
      bind: (el, { api, props }) => api.grid.bind(el, props)
    }),
    /** The header checkbox: selects every row, or none. */
    "select-all": slot({
      attrs: (_state, { api }) => ({
        "data-slot": "checkbox",
        type: "button",
        role: "checkbox",
        ...checkedAttrs(api.checkedState())
      }),
      press: ({ api }, event) => api.toggleAll({ reason: "item-press", event })
    }),
    /** The check inside `select` (same `value`); present only while the row is selected. */
    "select-indicator": slot({
      props: { value: "string" },
      present: (state, { props }) => state.selected.includes(props.value),
      attrs: () => ({
        "data-slot": "checkbox-indicator",
        "data-checked": ""
      })
    }),
    /** The check or dash inside `select-all`. */
    "select-all-indicator": slot({
      present: (_state, { api }) => api.checkedState() !== false,
      attrs: (_state, { api }) => {
        const checked = api.checkedState();
        return {
          "data-slot": "checkbox-indicator",
          "data-checked": checked === true ? "" : void 0,
          "data-indeterminate": checked === "mixed" ? "" : void 0
        };
      }
    })
  }),
  agent: {
    // editCell isn't one: it opens an input in the user's focus that an
    // agent can't fill in.
    actions: ["setSort", "setSelected", "setColumnWidth"]
  }
});
export {
  createSplitButtonController,
  dataTable,
  splitButton
};
