# generator/ — how the code works

The generator takes the **variant-20 Word template** (`Proiect_Varianta20_verificat.docx`,
untouched, read-only) plus a variant's numeric data and produces a complete, verified
docx for that variant. Every formula, paragraph, table cell and figure in the document is
regenerated to match the variant's numbers.

## The pipeline

```
variant data ──▶ compute.js ──▶ templates.js + para_partA/B.js + tables.js
                                 (all texts for the variant)
                                        │
                                        ▼
              apply.js ── reads the v20 docx, surgically replaces text in place,
                          rebuilds markup formulas as real OMML,
                          embeds the variant's figures, writes the new docx
                                        │
                                        ▼
              extract.js ── linearizes the written docx back into units (JSON)
                                        │
                                        ▼
              verify_final.js ── generated text vs extracted text:
                                 227 math units, 588 paragraphs, 757 table cells,
                                 core.xml title, XML parse, zip parts, embedded
                                 figures byte-for-byte → ALL CHECKS PASSED
```

`generate.js` chains all of it (images first, so `apply.js` can embed the fresh PNGs).

Two ways a formula is written into the docx:

1. **Slot redistribution** — the original formula's OMML structure (fractions,
   sub/superscripts) is kept and only the text inside each `m:t` is replaced via a
   char-level LCS alignment (`slot_lib.js`).
2. **Markup rebuild** — formulas written with `{num/den}`, `_{sub}`, `^{exp}`, `√{…}`,
   `\left(…\right)` in `templates.js` are rebuilt from scratch as real OMML
   (`omml.js`): proper stacked fractions, sub/superscripts, radicals, delimiters,
   upright units. Deterministic — no alignment, no digits sliding into exponents.

## Commands

Run from the repo root (paths are location-independent; scripts live in `generator/`):

| Command | Purpose |
|---|---|
| `node generator/generate.js <variant>` | One command: CSV → images → docx (figures embedded) → extract → verify. |
| `node generator/generate.js --data <file.json> [--variant N]` | Add a new variant from a JSON/CSV file (`data/variants.json` + `compute.js` branch). |
| `node generator/apply.js <variant> ["<out.docx>"]` | Build only the docx. |
| `node generator/extract.js "<docx>" data/units_<v>.json` | Extract a written docx into ordered units. |
| `node generator/verify_final.js <variant> "<docx>"` | End-to-end verification of a written docx. |
| `node generator/verify_regress.js <variant> [data/units.json]` | Regression vs the pristine v20 baseline. |
| `node generator/gen_dump.js <variant>` | Dump all generated texts (math/paras/tables) as JSON for review. |
| `node generator/regen_images.js <v> [<v>…]` | Regenerate only the figures. |
| `node generator/number_equations.js <in.docx> <out.docx>` | Utility: append (chapter.n) numbering to every displayed equation. |

Expected result of verification: **`ALL CHECKS PASSED`**.

## File-by-file

| File | What it does |
|---|---|
| `generate.js` | One-command orchestrator: creates the variant folder + CSV, generates images, builds the docx, extracts, verifies. |
| `apply.js` | The builder: paragraph/`table`/math replacement into the v20 source docx, OMML rebuild for markup formulas, embedded figures (`word/media/image2.png` = Figura 1.2 ciclograma, `image3.png` = Figura 2.1 diagrame), core.xml title. |
| `compute.js` | The calculation engine: `getInputs(v)` (variant data; 12/13/20 hardcoded, others from `data/variants.json`) + `compute(V)` producing every number the document needs. |
| `templates.js` | 227 math generators (`T(id, fn)`). Uses the markup below. |
| `para_partA.js` / `para_partB.js` / `para_templates.js` | 148 paragraph generators (cover, intro, §1–§6, conclusions). |
| `tables.js` | 13 table generators (T21, T33, T99, T188, …, T826). |
| `omml.js` | Markup → OMML converter: fractions `{a/b}`, sub/superscripts `_{}`/`^{}` (bind to the preceding token), radicals `√{…}` / `\sqrt{…}`, delimiters `\left(…\right)`, `m:sSubSup` merges, upright trailing units with real exponents (m/s², kg·m²), `canonMath` used by the verifiers. |
| `slot_lib.js` | Char-level LCS alignment that redistributes new text across the original runs/slots (paragraphs, cells, math). |
| `extract.js` | Reads a docx and writes the ordered replaceable units (math / para / table) as JSON; formulas are linearized inside `⟦…⟧`. |
| `verify_final.js` | Verifies a written docx end-to-end vs the generators (incl. embedded figures byte-for-byte). |
| `verify_regress.js` | Regression of the generators vs an existing extraction (default: pristine v20 `data/units.json`). Known diffs: wheel/belt selection logic evolved vs the v20 document — content, not formatting. |
| `gen_dump.js` | Dumps all generated texts for a variant (for eyeballing). |
| `regen_images.js` | Standalone figure regeneration for delivered variants. |
| `number_equations.js` | Legacy utility: adds equation numbers `(chapter.n)` to a docx. |
| `package.json` | Dependencies: `adm-zip`, `fast-xml-parser`, `pdf-parse`. |

Subfolders: [images/](images/README.md) — figure scripts · [data/](data/README.md) — catalogs, variants, baselines.

## Formula markup (in `templates.js`)

| Markup | Renders as |
|---|---|
| `{3S/2t}` | stacked fraction |
| `v_{max}`, `t_{min}`, `a_{adm}` | subscripts |
| `2t^2`, `10^{-4}` | superscripts (bind to the preceding token/number) |
| `√{{9S/2a_{adm}}}` | square root over a fraction |
| `\left(124,4+25,7+0,2\right)` | adaptive parentheses (Word delimiter) |
| trailing ` m/s²`, ` kg·m2` | upright unit runs with real exponents |

## Conventions

- Romanian decimal comma (`2,5`); thin space for ≥5-digit groups; NBSP before units.
- The number of units (227 math / 588 paras / 757 cells) is fixed by the v20 template —
  variants change text, never structure; `verify_final.js` rejects count mismatches.
- Output goes to the repo's `Lucrare/Varianta <n>/` by default (`BASE` in
  `generate.js` / `apply.js`); set the `LUCRARE_DIR` environment variable to work in
  another folder.
