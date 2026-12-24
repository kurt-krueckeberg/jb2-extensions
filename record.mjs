// record: show a transliteration or translation line by line, as it is laid out in
// the church book, in the normal proportional font inside the bordered doc-text box.
//
//   ```{record}
//   38)  d. 2ten Nov. Carl Frid. Bleecke in Leteln
//   Pr.  P. Christian Frid. Bleecke. M. Anne
//   Margarethe Volckenings. Sp. Carl Frid.
//   Bleecke u. Jobst Heinr. Adolph Volckening.
//   ```
//
// Every line typed is a line on the page. When a line starts with up to 20 characters
// followed by two or more spaces (or a tab), those characters go in the left margin.
// The text is shown exactly as typed: it is not read as Markdown.

const MARGIN = /^(\S(?:.{0,18}?\S)?)(?: {2,}| *\t\s*)(\S.*)$/;
const NBSP = '\u00a0';

// The table's look on the website is set here, so no book needs to change its stylesheet.
const TABLE_STYLE = { margin: '0', width: 'auto', fontSize: '1em', lineHeight: 'inherit' };
const MARGIN_STYLE = { padding: '0 1em 0 0', whiteSpace: 'nowrap', verticalAlign: 'top' };
const TEXT_STYLE = { padding: '0', verticalAlign: 'top' };

// The PDF gets the same layout, written directly in Typst. The lines are passed as
// strings, so Typst doesn't read "38." or "-" at the start of one as a list.
function typstRecord(rows) {
  const cells = rows.map((row) => `  ${row.map((text) => JSON.stringify(text)).join(', ')},\n`);
  // keep a record on one page, unless it is long enough that it might not fit
  const breakable = rows.length > 20;
  return (
    `#block(width: 100%, breakable: ${breakable}, stroke: 0.75pt + luma(120), radius: 3pt, inset: 10pt)[\n` +
    '#set par(justify: false, first-line-indent: 0pt)\n' +
    `#grid(columns: (auto, 1fr), column-gutter: 1em, row-gutter: 0.65em,\n${cells.join('')})\n]\n`
  );
}

// MyST also writes the website's table to the PDF, as a call to tablex. Around that
// table alone, make tablex print nothing.
const TYPST_SKIP_TABLE = { before: '#[\n#let tablex(..args) = none\n', after: ']\n' };

function splitLine(line) {
  const match = line.trim().match(MARGIN);
  // An indented line has nothing in the margin, whatever gaps it has further on.
  if (!match || /^\s/.test(line)) return ['', line.trim()];
  return [match[1], match[2]];
}

// A table row for each entry, not for each line: margin texts on consecutive lines, such
// as "38)" and "Pr.", share a cell. So where a narrow screen wraps the first line of the
// text, "Pr." still comes right under "38)". The next line that has a margin text after
// one that has none starts a new row, which keeps that margin text beside its line.
function groupRows(rows) {
  const groups = [];
  rows.forEach(([margin, text], i) => {
    if (i === 0 || (margin && !rows[i - 1][0])) groups.push({ margins: [], texts: [] });
    const group = groups[groups.length - 1];
    if (margin) group.margins.push(margin);
    group.texts.push(text);
  });
  return groups;
}

const cell = (lines, style) => ({
  type: 'tableCell',
  style,
  children: lines.flatMap((value, i) => [...(i ? [{ type: 'break' }] : []), { type: 'text', value }]),
});

const recordDirective = {
  name: 'record',
  doc: 'A church record, line by line, with entry numbers and the like in the left margin.',
  body: { type: String, required: true },
  run(data) {
    const lines = String(data.body).split(/\r?\n/);
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const rows = lines.map((line) => {
      const [margin, text] = splitLine(line);
      return [margin, text || NBSP]; // the no-break space keeps a blank line from collapsing
    });
    const table = {
      type: 'table',
      class: 'record',
      style: TABLE_STYLE,
      children: groupRows(rows).map(({ margins, texts }) => ({
        type: 'tableRow',
        children: [cell(margins, MARGIN_STYLE), cell(texts, TEXT_STYLE)],
      })),
    };
    return [
      { type: 'raw', typst: typstRecord(rows) + TYPST_SKIP_TABLE.before },
      { type: 'div', class: 'doc-text', children: [table] },
      { type: 'raw', typst: TYPST_SKIP_TABLE.after },
    ];
  },
};

export default { name: 'record', directives: [recordDirective] };
