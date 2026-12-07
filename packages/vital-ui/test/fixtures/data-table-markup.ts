// Markup for @ui-sdk/core/testing's mount and checkServer: each tag is a
// dataTable slot, its attributes the slot's props.

/** A 2 × 3 grid: a row checkbox, a sortable and resizable name, a date. */
export const grid = `
<root as="table" aria-label="Members">
  <thead>
    <tr>
      <head as="th" value="select"><select-all aria-label="Select all"><select-all-indicator></select-all-indicator></select-all></head>
      <head as="th" value="name"><column-header value="name">Name</column-header><resize-handle value="name" aria-label="Resize Name"></resize-handle></head>
      <head as="th" value="joined">Joined</head>
    </tr>
  </thead>
  <tbody>
    <row as="tr" value="a">
      <cell as="td" value="0:0" row="0" col="0" control="true"><select value="a" row="0" col="0" aria-label="Select A"><select-indicator value="a"></select-indicator></select></cell>
      <cell as="td" value="0:1" row="0" col="1">A</cell>
      <cell as="td" value="0:2" row="0" col="2">2024</cell>
    </row>
    <row as="tr" value="b">
      <cell as="td" value="1:0" row="1" col="0" control="true"><select value="b" row="1" col="0" aria-label="Select B"><select-indicator value="b"></select-indicator></select></cell>
      <cell as="td" value="1:1" row="1" col="1">B</cell>
      <cell as="td" value="1:2" row="1" col="2">2025</cell>
    </row>
  </tbody>
</root>`;
