# What each extension does

| File | What it adds |
|---|---|
| [`flat-table.mjs`](#flat-tablemjs) | `{flat-table}`, for tables with cells that span rows or columns |
| [`link-images.mjs`](#link-imagesmjs) | Click any image on the website to open it full size in a new tab |
| [`record.mjs`](#recordmjs) | `{record}`, for a church record laid out line by line as in the book |

To use an extension, list it in the book's `myst.yml`:

```yaml
project:
  plugins:
    - jb2-extensions/flat-table.mjs
    - jb2-extensions/link-images.mjs
    - jb2-extensions/record.mjs
```

## flat-table.mjs

Adds the `{flat-table}` directive that JB1 had through `linuxdoc`. You type it like a `list-table`: each `*` starts a
row and each `-` starts a cell. It works on the website and in the PDF.

````markdown
```{flat-table} Children of the family
:header-rows: 1
:widths: 20 30 50

* - Event
  - Date
  - Name
* - {rspan}`1` Baptism
  - 12 Aug 1806
  - Johann Heinrich
* - 21 May 1807
  - Carl Friedrich
* - {cspan}`2` No later entries were found.
```
````

The title after `{flat-table}` is optional.

### Spanning cells

Type these at the start of a cell. The number is how many **more** rows or columns the cell covers, so `1` makes it two
rows tall or two columns wide.

- ``{rspan}`1` `` extends the cell down. Leave that cell out of the rows below, as in the example.
- ``{cspan}`1` `` extends the cell to the right.
- Both can be used in one cell: ``{rspan}`1` {cspan}`1` Text``.

If a row has too few cells, its last cell stretches to fill the row. Use `:fill-cells:` to get empty cells instead.
A cell that spans the whole table is centered.

### Options

| Option | What it does |
|---|---|
| `:header-rows: 1` | Makes the first row a header (or the first 2, 3, ...) |
| `:stub-columns: 1` | Makes the first column a header |
| `:widths: 20 30 50` | Relative column widths, one whole number per column |
| `:width: 40%` | Width of the whole table (website only) |
| `:align: center` | Accepted, so JB1 tables still build, but doesn't move the table on the website or in the PDF |
| `:fill-cells:` | Fills short rows with empty cells |
| `:class: wide-table` | A style from the book's stylesheet |
| `:label: my-table` | A name for linking to the table (`:name:` also works) |
| `:enumerated: false` | Leaves the table out of the numbering (`:numbered:` also works) |
| `:enumerator: A1` | Uses this table number instead of the automatic one (`:number:` also works) |

On the website, a table shows its number only if it has both a title and a label.

### Needed in the book's stylesheet

For a list inside a cell to line up with the text in the cells beside it, the book's `_static/overrides.css` needs this
rule. All five books already have it.

```css
table.flat-table :is(td, th) > :is(ul, ol):first-child { margin-top: 0; }
```

## link-images.mjs

Makes every image on the website clickable, including images in a `{figure}`. The full-size image opens in a new browser
tab, where you can zoom in. There is nothing to type in your pages.

- An image that already has a link keeps its own link.
- Images in the PDF are not linked.
- Build the website with `myst start` or `myst build --html`. A plain `myst build`, or one that makes the PDF in the
  same command, leaves the website's images unlinked.

## record.mjs

Adds the `{record}` directive, for a transliteration or translation laid out line by line as in the church book. It is
shown in the normal proportional font inside the `doc-text` box, on the website and in the PDF.

````markdown
```{record}
38)  d. 2ten Nov. Carl Frid. Bleecke in Leteln
Pr.  P. Christian Frid. Bleecke. M. Anne
Margarethe Volckenings. Sp. Carl Frid.
Bleecke u. Jobst Heinr. Adolph Volckening.
```
````

- Each line you type is a line on the page. No backslashes are needed.
- To put something in the left margin, such as `38)` or `Pr.`, start the line with it and type two or more spaces after
  it. It can be up to 20 characters long. All other text lines up to the right of the margin.
- On a phone, long lines wrap, but margin entries typed on consecutive lines, such as `38)` and `Pr.`, stay directly
  under each other.
- To keep a line out of the margin even though it has a wide gap in it, start the line with a space.
- The text is shown exactly as typed, so Markdown such as `*italics*` or links isn't read inside it.

`{record}` has no options.

### Needed in the book's stylesheet

The PDF needs nothing. On the website, the box's border and the hiding of the table lines between the rows come from the
book's `_static/overrides.css`:

```css
.doc-text {
    border: 1.5px solid #777;
    border-radius: 0.35rem;
    padding: 1rem 1.25rem;
    margin-bottom: 1.5rem;
}
.doc-text table, .doc-text table * { border: none !important; }
```

jb2-gen, jb2-nla and jb2-research already have both rules. jb2-ancestry has only the first, and jb2-immanuel has neither.
