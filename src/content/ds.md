# Design system

This page collects the HTML elements Viper's styles need to handle: headings, running text, lists, quotes, code, rules, tables, an image, the color tokens, and the page grid. It stays in the site so later type, color, and layout changes can be checked in one place.

## Layout

The page grid has three placements. `main` is the reading column, `wide` is the band, and `full` reaches the viewport edges. Unmarked blocks sit on `main`.

{% layout %}
This sample sits on `main`.
{% /layout %}

{% layout placement="wide" %}
This sample sits on `wide`.
{% /layout %}

{% layout placement="full" %}
This sample sits on `full`.
{% /layout %}

## Color

The palette is five tokens. `--vi-bg` is the page, `--vi-text` is the ink, `--vi-muted` is secondary text, `--vi-accent` is the focus ring, and `--vi-bg-subtle` is the warm second ground.

{% swatch token="bg" /%} `--vi-bg`

{% swatch token="text" /%} `--vi-text`

{% swatch token="muted" /%} `--vi-muted`

{% swatch token="accent" /%} `--vi-accent`

{% swatch token="subtle" /%} `--vi-bg-subtle`

{% muted %}
This sentence is secondary text in `--vi-muted`.
{% /muted %}

{% panel %}
This panel sits on `--vi-bg-subtle`. Body text here stays `--vi-text`.
{% /panel %}

A small shop keeps a binder of notes beside the bench: how a piece was built, which tools stayed out, and what to try the next time the same joint shows up. The notes below are written the same way. They use **strong labels**, *quiet asides*, and the occasional `inline term` so a long page can be read without opening a second document.

Most of the work happens after the first cut. Someone asks a practical question, and the answer has to sit in running text:

> Can the notes keep their shape when a paragraph quotes a measurement, names a file such as `bench.md`, and still leaves room for the next step?

The binder is not a catalog. It is a working record. When a method is settled, the page points to the [work index](/work) or to an outside reference such as the [Markdown guide](https://commonmark.org/help/). Either link should stay easy to spot in the middle of a sentence.

A short snippet is enough to remember how a page is registered. The fenced block is here so a code sample can be read next to ordinary paragraphs:

```js
export const pages = [
  { path: '/', label: 'Home', title: 'Viper' },
  { path: '/work', label: 'Work', title: 'Work | Viper' },
]
```

A second fence holds one long line, so a code block that is wider than the column can be checked:

```txt
design-system-line: a single unwrapped code line that should scroll inside the column instead of widening the page
```

The rest of this page walks through the same kinds of blocks a project write-up would use.

---

## What the binder is for

The notes exist so a later visit does not start from memory. They cover setup, the order of operations, and the few measurements that actually matter.

Three habits keep the binder useful:

1. Write the step while the tool is still on the bench.
2. Name the part, not the feeling about the part.
3. Leave one blank line when a later reader will need to add a correction.

A second heading follows, because some entries start with a subheading and then a short explanation.

### A heading after a paragraph

When a heading comes after a paragraph, the space above it should still feel like a new section. The next list is longer on purpose: each item has a lead line and a second paragraph, the way a shop note often does.

- **Measure twice, then mark once.**

  A pencil line is cheap. Recutting a rail is not. The first paragraph states the rule. The second keeps the reason next to it so the item still reads as one step.

- **Keep the offcuts labeled.**

  A leftover strip looks interchangeable until two of them sit in the same bin. Write the project name on the face that will be hidden later.

- **Stop before the last coat.**

  Finish work hides small gaps and also hides mistakes. Check the joints in raking light, then decide whether the last coat is worth starting.

A closing paragraph after a list like that keeps the section from ending on a bullet.

## Notes from the last build

The last cabinet used a simple order: carcass, shelves, then the back. The sequence mattered more than the hardware.

### Nested steps

An ordered list can hold a second list when a step has its own checks. The nested items stay short.

1. Square the carcass before the glue sets.
   - Check both diagonals.
   - Clamp across the opening, not only at the corners.
   - Wipe squeeze-out before it skins over.
2. Fit the shelves to the actual opening.
   - Measure at the front and at the back.
   - Leave a hair of clearance if the sides bowed.
3. Hang the back last.
   - Confirm the cabinet still sits flat.
   - Drive the fasteners into the rails, not into air.

Markdown does not wrap a one-line list item in a paragraph. A second paragraph in the same item does. Both shapes appear below.

- A tight item with a nested list.

  The parent item has two paragraphs, then short children.

  - These nested lines stay on one line.
  - They should still read as a group.
- The next parent item also has children.

  One of those children needs a second line, so it wraps.

  - This nested item has a second sentence after the first. The extra line is here to force the wrapped shape.
  - A sibling nested item stays short.
- A final parent item with no nested list.

A short sentence closes the nested-list section.

### Three levels of bullets

A third level is rare, but the markers should still change and the indent should stay inside the column.

- Shop floor
  - Bench row
    - Left vise
    - Right vise
  - Finish rack
- Stock room
  - Sheet goods
  - Solid lumber

## Samples, links, and a wide table

Inline code belongs in ordinary sentences, as when a note mentions the `<article>` wrapper or the `pages.ts` list. A later sentence puts a `code` span inside a link so the underline can be checked.

The table records a few tools from the last session. A second table is wider than the column on purpose, so a sideways scroll can be checked.

| Tool | Station | Last used |
| --- | --- | --- |
| Combination square | Bench | Carcass layout |
| Card scraper | Finish rack | Shelf edges |
| Marking knife | Bench | Dovetail baselines |
| Block plane | Finish rack | Door fitting |

| Identifier | Source file | Selector that must stay unique on a narrow screen | Notes for the next pass |
| --- | --- | --- | --- |
| `design-system-table` | `src/content/ds.md` | `main table` with a long unbreakable token such as `VeryLongUnbrokenTableCellTokenForHorizontalScrollCheck` | Sample row |

### A heading that contains `code`

Code in a heading is awkward, and it still shows up in technical notes. The line under this heading checks that the smaller monospace does not collide with the heading weight.

A paragraph can also carry a [link whose text is `layout.css`](/). The underline and the monospace have to share the same line.

#### Fourth-level heading

This level is the same size as the body text, so weight has to carry the distinction. The next two headings check the same size at the remaining levels.

##### Fifth-level heading

A fifth-level heading should still look like a heading, even when it is no larger than the paragraph under it.

###### Sixth-level heading

The last heading level sits here so the scale can be read from the top of the page to the bottom.

### Stacked headings again

#### A fourth-level heading directly under a third-level heading

Stacked headings of nearby sizes are easy to miss. This pair is here so the gap between them can be compared with the gap above a heading that follows a paragraph.

## An image in a paragraph

Markdoc turns a Markdown image into an `img` inside a paragraph. It does not emit `figure` or `figcaption` unless a custom tag is added, so this page uses the image the site can already render.

![Workbench with a few colored blocks](/ds.svg)

The caption-like sentence under the image is ordinary paragraph text, because a real figure caption is not available in the current Markdoc setup.

## An ordered list past nine items

Two-digit markers need more room than a single bullet. This list runs past ten so the indent can be checked on a narrow screen.

1. Clear the bench.
2. Lay out the parts.
3. Mark the faces.
4. Cut the shoulders.
5. Pare the cheeks.
6. Dry-fit the joint.
7. Glue and clamp.
8. Check the diagonals.
9. Plane the proud faces.
10. Scrape the pencil lines.
11. Sand the show faces.
12. Wipe on the first coat.

A quote can also hold more than one paragraph. The first states the rule. The second adds the exception.

> Leave the clamps on until the glue has taken a set, even if the shop is closing.
>
> If the room is cold, wait longer. A joint that feels firm can still creep when the clamps come off.

The page ends with a normal paragraph so the last block is running text. These notes exercise headings, lists, quotes, code, rules, tables, links, an image, the color samples, and the page grid.
