<!-- A body cell of the Grid primitive, keyed by its row and column. Its
     children snippet receives { editing }. -->
<script lang="ts">
  import { dataTable } from '@fed/vital-ui/primitives';
  import { Part, usePart } from '@ui-sdk/svelte/primitive';

  let {
    row,
    col,
    editable = false,
    control = false,
    ...props
  }: {
    row: number;
    col: number;
    editable?: boolean;
    control?: boolean;
    [prop: string]: unknown;
  } = $props();

  const part = usePart(dataTable, 'cell', () => ({
    value: `${row}:${col}`,
    row,
    col,
    editable,
    control,
  }));
</script>

<Part tag="td" {part} {props} />
