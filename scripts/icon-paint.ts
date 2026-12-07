// The paint rules every Vital Design icon goes through, whatever it is built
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
const SHAPES = new Set([
  'path',
  'circle',
  'ellipse',
  'line',
  'polygon',
  'polyline',
  'rect',
]);

export const normalizeIconPaint = {
  name: 'normalizeIconPaint',
  fn: () => {
    const childStrokeWidths: PaintNode[] = [];
    let rootStrokes = false;
    let strokeWithoutWidth = false;
    const painted = new WeakMap<object, boolean>();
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
          if (node.name === 'svg') {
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
