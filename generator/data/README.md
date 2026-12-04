# generator/data/ — catalogs, variants, verification baselines

All data files the generator reads (and the baselines it verifies against).
Nothing in here needs editing to generate an existing variant.

| File | What it is |
|---|---|
| `catalog.json` | The course catalog: servomotors (SM-*), planetary reducers (RP-*), toothed belts (AT10-*), frequency converters (SC-*), ball screws (ȘB) — with all ratings used by the selection logic in `compute.js` / `tables.js`. |
| `variants.json` | Input data for the data-driven variants (14, 16, 18, …). Variants 12, 13 and 20 are hardcoded in `compute.js → getInputs(v)`; any new variant added via `generate.js --data <file>` lands here. |
| `sample_variant14.json` | Example of the `--data` JSON format (a full variant input set). |
| `units.json` | **Regression baseline**: the linearized extraction of the pristine variant-20 docx (`Proiect_Varianta20_verificat.docx`) — 828 ordered units (227 math, 588 paragraphs, 13 tables). Used by `apply.js` (unit order/slots) and `verify_regress.js`. Regenerate only with `extract.js` on the pristine source, never edit by hand. |
| `units_out.json` | Extraction of the delivered variant-13 docx — the baseline `verify_final.js 13` compares against. |
| `units_<v>.json` | (generated, git-ignored) Per-variant extractions written by the pipeline during verification. |

Adding a variant: `node generator/generate.js --data mydata.json --variant 21`
(the file may also be a `key,value` CSV; see `README.md` at the repo root).
