<!-- The control that takes the Grid's focus in place of its cell. -->
<script lang="ts">
  import { dataTable } from '@fed/vital-ui/primitives';
  import { Part, usePart } from '@ui-sdk/svelte/primitive';

  let {
    row,
    col,
    ...props
  }: { row: number; col: number; [prop: string]: unknown } = $props();

  const part = usePart(dataTable, 'control', () => ({
    value: `${row}:${col}`,
    row,
    col,
  }));
</script>

<Part tag="button" {part} {props} />
