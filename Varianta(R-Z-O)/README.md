# AETRI UTM — Robot cilindric R-Z-θ — project generator

A **Node.js + Python** pipeline that turns the variant-0 Word example into a complete,
verified university project (course: *Acționări Electrice*, Îndrumar AETRI) for **any
variant's input data**. It recomputes the whole calculation chain for the cylindrical robot
— cycle and kinematics on all three axes (R radial, Z vertical, θ rotation), masses and
inertias, statics, dynamics, the R/Z ball-screw transmissions, the θ harmonic reducer,
motor and reducer selection, the frequency converter, braking and safety — then regenerates
every formula, paragraph and table in the document, draws the diagrams and **embeds them
into the final .docx**, and verifies the result end-to-end.

The folder is **self-contained**: the read-only template, your input data and every
generated variant all live in `Lucrare/` — clone anywhere and it works.

## How to generate a variant

**A. The worked example (variant 0)** — one command, run from this folder:

```
node generator/generate.js 0
```

**B. Your own variant** (the classic flow: *replace the data in `varianta.csv`, run one
command, a folder with everything generated appears*):

1. Open **`Lucrare/varianta.csv`** and replace the values with your variant's row from the
   course table (same keys, new numbers — the R-Z-θ keys differ from the X-Y-Z ones):

   ```csv
   varianta,0      ← your variant number
   Mp,8            ← piece mass [kg]
   Mg,2.5          ← gripper mass [kg]
   mr,12           ← R carriage (arm) mass [kg]
   Sr,0.5          ← R stroke [m]
   tr,1            ← R move time [s]
   Rmax,0.9        ← maximum arm radius [m]
   rr,0.65         ← arm gyration radius [m]
   F0r,20          ← R extra (technological) force [N]
   hz,0.4          ← Z stroke [m]
   tz,0.8          ← Z move time [s]
   mz,25           ← Z moving mass [kg]
   a,0             ← α (counterweight coefficient)
   F0z,40          ← Z extra force [N]
   delta O,120     ← Δθ, column rotation per move [°]
   to,1.5          ← θ move time [s]
   j0,1.5          ← J0, base inertia [kg·m²]
   Mf0,8           ← base friction torque [N·m]
   u,0.01          ← μ (friction coefficient)
   tp,0.5          ← pick/place time [s]
   aadm,4          ← admissible acceleration [m/s²]
   delta S,0.1     ← Δs positioning precision [mm]
   Lh,20000        ← required lifetime [h]
   Tamb,25         ← ambient temperature [°C]
   alimintarea,400 ← supply: 400 = 3×400 V (default); 230 = 1×230 V, 50 Hz
   ```

2. Run from this folder:

   ```
   node generator/generate.js --data Lucrare/varianta.csv
   ```

   (add `--variant N` to force the number; a JSON file works too).

3. The command does everything automatically: creates the folder **`Lucrare/Varianta <N>\`**
   and fills it with the finished work, then verifies it — expected result:
   **`ALL CHECKS PASSED`**. Commit the folder and the work is on GitHub.

**What you get, every time** — `Lucrare/Varianta <N>\` containing:

| File | What it is |
|---|---|
| `Varianta <N>.docx` | the complete project: all formulas, tables and figures regenerated for your data, figures embedded |
| `varianta.csv` | your input data |
| `ciclograma.png` | the cycle timeline figure — Gantt-style, 4 bands Z/θ/R/prehensor (also inside the docx, Figura 1.2) |
| `diagrame_sarcina.png` | the motor torque diagrams, 3 panels Z/θ/R (also inside the docx, Figura 2.1) |

## Setup (once)

1. **Node.js ≥ 18** and **Python 3** with `matplotlib`.
2. `cd generator && npm install` (installs `adm-zip`, `fast-xml-parser`, `pdf-parse`).

That's all — the source template is already in `Lucrare/Varianta 0 Exemplu.docx`.

**Prefer a different working folder?** Set `LUCRARE_DIR` to any path and every command
reads/writes there instead of `Lucrare/` (e.g. PowerShell: `setx LUCRARE_DIR "D:\Lucrare"`,
then reopen the terminal). The template must exist in that folder.

## All commands

Run from this folder (paths are location-independent; the scripts live in `generator/`):

| Command | What it does |
|---|---|
| `node generator/generate.js <variant>` | Full pipeline: input data → figures → docx (figures embedded) → extraction → verification. |
| `node generator/generate.js --data <file.csv\|file.json> [--variant N]` | Generate a variant straight from a data file (the file becomes the variant's `varianta.csv`). |
| `node generator/apply.js [variant] [output.docx]` | Build only the docx (defaults to `Lucrare/Varianta <n>/`). |
| `node generator/plot_data.js <v> <out.json>` + `python generator/images/gen_images.py <out.json> <folder>` | Regenerate only the PNG figures. |
| `node generator/gen_dump.js <variant>` | Dump all generated texts (math/paras/tables) as JSON for review. |
| `node generator/verify_final.js <variant> "<docx>"` | Re-verify a written docx end-to-end. |
| `node generator/verify_regress.js <variant> [data/units.json]` | Regression vs the pristine variant-0 baseline (advanced). |

Canon parity tests (run inside `generator/`, they compare every generated text against the
exemplar extraction): `node test_ch.js 0 1234` (680 math formulas) · `node test_para.js 0 1234`
(148 paragraphs) · `node test_tbl.js` (799 table cells) — all must end in `DIFF 0`.

## Folder structure

```
README.md            ← you are here: setup, usage, structure
generator/           ← all the code
  compute.js         the calculation engine (verified 106/106 against the exemplu)
  templates.js       680 math formula generators (T(id, fn))
  para_partA.js, para_partB.js, para_templates.js   148 paragraph generators (§1–§6)
  tables.js          17 table generators (799 cells)
  omml.js            markup → OMML: stacked fractions, radicals, ∑ n-ary, delimiters,
                     upright units with real exponents; canonMath used by the verifiers
  apply.js           builds the docx from the exemplu template (paragraph/table/math
                     replacement, OMML rebuild, embedded figures, core.xml title)
  generate.js        the one-command pipeline
  plot_data.js       per-segment motor torques → JSON for the figures
  images/            gen_images.py — the ciclograma + load diagrams (Python/matplotlib)
  data/              catalogs, variant inputs, verification baselines
  test_*.js          canon parity tests
Lucrare/             working + versioned folder
  Varianta 0 Exemplu.docx   the read-only source template
  varianta.csv              your input data
  AETRI_*.pdf               the Îndrumar
  Varianta <N>/             every generated variant (docx + csv + figures)
```

## Links

- **GitHub repo:** https://github.com/StreletALEX/GENERATOR-Laborator-AETRI-UTM-Robot-industrial-portal-XYZ-RZO
- **Îndrumar PDF:** `Lucrare/AETRI_Proiect_de_an_Indrumar_*.pdf`
- **Source template (read-only, never edit):** `Lucrare/Varianta 0 Exemplu.docx`
- **Portal (X-Y-Z) generator:** `../Varianta(X-Y-Z)/README.md`

## Notes

- The variant-0 source docx must stay untouched — its extraction (`generator/data/units.json`)
  is the regression baseline.
- All 680 formulas are rebuilt from markup as real OMML (deterministic — no alignment, no
  digits sliding into exponents); paragraphs with inline math keep their original XML.
- Conventions: Romanian decimal comma, thin space as thousands separator, NBSP/thin space
  before units.
- Console output mangles Romanian diacritics — trust the files, not the console.
