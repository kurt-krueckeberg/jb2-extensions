# jb2-extensions

Thuis repo contains extensions to Jupyter Book 2:

- `flat-table.mjs` adds the `flat-table` support found in JB1 projects once the `linuxdoc` package
  has been installed using pip: `pip install linuxdoc`.
- `link-images.mjs` makes every image on the website clickable, so it displays in a new tab and
  can be zoomed
- `record.mjs` adds `{record}`, which shows a transliteration or translation line by line, as it is laid out in the
  church book, in the normal proportional font inside the `doc-text` box:

  ````markdown
  ```{record}
  38)  d. 2ten Nov. Carl Frid. Bleecke in Leteln
  Pr.  P. Christian Frid. Bleecke. M. Anne
  Margarethe Volckenings. Sp. Carl Frid.
  Bleecke u. Jobst Heinr. Adolph Volckening.
  ```
  ````

  - Each line you type is a line on the page. No backslashes are needed.
  - When a line starts with up to 20 characters followed by two or more spaces, those characters go in the left margin
    ("38)" and "Pr." above). All other text lines up to the right of the margin.
  - The text is shown exactly as typed, so Markdown such as `*italics*` or links isn't read inside it.

To use an extension, list it under `plugins` in the book's `myst.yml`, for example `- jb2-extensions/record.mjs`.
