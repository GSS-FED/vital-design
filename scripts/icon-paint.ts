// The paint rules every Vittal Design icon goes through, whatever it is built
// into: the React components (scripts/build-icons.ts) and Vital UI's icon
// files and CSS (packages/vital-ui/scripts/build-icons.ts). An svgo plugin.

type PaintNode = {
  name: string;
  attributes: Record<string, string>;
};

const isPaint = (value: string | undefined) =>
  value != null && value !== 'none' && !value.startsWith('url(');

// Every painted colour becomes currentColor; "none" stays "none", so outline
// shapes keep their empty fill. The root fill defaults to currentColor (SVG's
// default fill is black), so sources with unpainted shapes still render.
// When every stroked child carries the same stroke-width (Figma exports), it is
// hoisted onto the root so one strokeWidth prop changes the whole icon.
// linecap / linejoin stay where the source put them.
// A shape with no fill or stroke of its own or from an ancestor would render
// blank (e.g. a Figma export whose colour was stripped), so it fails the build.
// So does a source with two painted colours: both become currentColor, so a
// white line drawn over a filled shape would vanish. Cut it out of the fill
// (fill-rule="evenodd") instead.
const SHAPES = new Set([
  'path',
  'circle',
  'ellipse',
  'line',
  'polygon',
  'polyline',
  'rect',
]);

const NAMED: Record<string, string> = {
  white: '#ffffff',
  black: '#000000',
};

const normalizeColour = (value: string) => {
  const colour = value.trim().toLowerCase();
  if (NAMED[colour] != null) return NAMED[colour];
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(colour);
  return short
    ? '#' +
        short[1] +
        short[1] +
        short[2] +
        short[2] +
        short[3] +
        short[3]
    : colour;
};

export const normalizeIconPaint = {
  name: 'normalizeIconPaint',
  fn: () => {
    const childStrokeWidths: PaintNode[] = [];
    let rootStrokes = false;
    let strokeWithoutWidth = false;
    const painted = new WeakMap<object, boolean>();
    const colours = new Set<string>();
    const noteColour = (value: string | undefined) => {
      if (isPaint(value)) colours.add(normalizeColour(value!));
    };
    return {
      element: {
        enter: (node: PaintNode, parent: object) => {
          const { attributes } = node;
          painted.set(
            node,
            node.name === 'svg'
              ? attributes.fill !== 'none' ||
                  isPaint(attributes.stroke)
              : isPaint(attributes.fill) ||
                  isPaint(attributes.stroke) ||
                  (painted.get(parent) ?? false),
          );
          if (SHAPES.has(node.name) && !painted.get(node)) {
            throw new Error(`<${node.name}> has no fill or stroke`);
          }
          noteColour(attributes.fill);
          noteColour(attributes.stroke);
          if (node.name === 'svg') {
            colours.clear();
            noteColour(attributes.fill);
            noteColour(attributes.stroke);
            childStrokeWidths.length = 0;
            rootStrokes =
              isPaint(attributes.stroke) ||
              attributes['stroke-width'] != null;
            strokeWithoutWidth = false;
            for (const attr of [
              'preserveAspectRatio',
              'overflow',
              'style',
            ]) {
              delete attributes[attr];
            }
            if (attributes.fill !== 'none')
              attributes.fill = 'currentColor';
            if (isPaint(attributes.stroke))
              attributes.stroke = 'currentColor';
            return;
          }
          if (isPaint(attributes.fill))
            attributes.fill = 'currentColor';
          if (isPaint(attributes.stroke)) {
            attributes.stroke = 'currentColor';
            if (attributes['stroke-width'] == null)
              strokeWithoutWidth = true;
          }
          if (attributes['stroke-width'] != null) {
            childStrokeWidths.push(node);
          }
        },
        exit: (node: PaintNode) => {
          if (node.name === 'svg' && colours.size > 1) {
            throw new Error(
              'paints more than one colour (' +
                [...colours].join(', ') +
                '); an icon is one colour, so the second would turn into currentColor and disappear. Cut the shape out of the fill instead',
            );
          }
          if (
            node.name !== 'svg' ||
            childStrokeWidths.length === 0 ||
            rootStrokes ||
            strokeWithoutWidth
          ) {
            return;
          }
          const widths = new Set(
            childStrokeWidths.map(
              (child) => child.attributes['stroke-width'],
            ),
          );
          if (widths.size !== 1) {
            console.warn(
              `Keep per-shape stroke-width; values differ: ${[...widths].join(', ')}`,
            );
            return;
          }
          const width = [...widths][0];
          for (const child of childStrokeWidths) {
            delete child.attributes['stroke-width'];
          }
          node.attributes['stroke-width'] = width;
        },
      },
    };
  },
};
