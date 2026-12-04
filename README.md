# AETRI UTM — Robot portal X-Y-Z — project generator

A **Node.js + Python** pipeline that turns the variant-20 Word template into a complete,
verified university project (course: *Acționări Electrice*, Îndrumar AETRI) for **any
variant's input data**. It recomputes the whole calculation chain (kinematics, dynamics,
transmissions, motor/converter selection, braking, safety), regenerates every formula,
paragraph and table in the document, draws the diagrams and **embeds them into the final
.docx** — then verifies the result end-to-end.

## How to generate a variant

**A. An already-registered variant** (12, 13, 16, 18) — one command:

```
node generator/generate.js <variant>
```

**B. Your own variant** (the classic flow: *replace the data in `varianta.csv`, run one
command, a folder with everything generated appears*):

1. Open `C:\Users\DSV\Desktop\Lucrare\varianta.csv` and replace the values with your
   variant's row from the course table (same keys, new numbers; the key reference is in
   **[Lucrare/README.md](Lucrare/README.md)**). Set `varianta,<N>` to the number you want
   — or leave it out and the next free number is picked.
2. Run:

   ```
   node generator/generate.js --data "C:\Users\DSV\Desktop\Lucrare\varianta.csv"
   ```

   (add `--variant N` to force the number; a JSON file works too).
3. The command does everything automatically: registers the variant, creates the folder
   `C:\Users\DSV\Desktop\Lucrare\Varianta <N>\` and fills it with the finished work, then
   verifies it.

**What you get, every time** — `Varianta <N>\` containing:

| File | What it is |
|---|---|
| `Varianta <N>.docx` | the complete project: all formulas, tables and figures regenerated for your data, figures embedded |
| `varianta.csv` | your input data |
| `ciclograma.png` | the cycle timeline figure (also inside the docx, Figura 1.2) |
| `diagrame_sarcina.png` | the load diagrams figure (also inside the docx, Figura 2.1) |

Verification must end with **`ALL CHECKS PASSED`** — if it does, the docx is consistent
with your data. Step-by-step guide with the CSV key reference:
**[Lucrare/README.md](Lucrare/README.md)**.

## Repo structure

```
README.md            ← you are here: setup, usage, structure, links
generator/           ← all the code (see generator/README.md for how it works)
  compute.js         the calculation engine; templates.js 227 formula generators;
  apply.js           builds the docx from the v20 template; generate.js one-command pipeline
  images/            figure scripts (+ README)
  data/              catalogs, variant inputs, verification baselines (+ README)
Lucrare/             deliverables: template, varianta.csv, generated variants (+ README)
```

## Setup (once)

1. **Node.js ≥ 18** and **Python 3** with `matplotlib`.
2. `cd generator && npm install` (installs `adm-zip`, `fast-xml-parser`, `pdf-parse`).
3. The working folder **`C:\Users\DSV\Desktop\Lucrare`** must exist and contain the
   read-only source template **`Proiect_Varianta20_verificat.docx`** (copy it from
   `Lucrare/` in this repo). Generated variants are always written there.

## All commands

| Command | What it does |
|---|---|
| `node generator/generate.js <variant>` | Full pipeline for a registered variant: images → docx (figures embedded) → extraction → verification. |
| `node generator/generate.js --data <file.csv\|file.json> [--variant N]` | Register a NEW variant from your data file and generate it in one go. |
| `node generator/apply.js <variant> ["<out.docx>"]` | Build only the docx. |
| `node generator/regen_images.js <v> [<v>…]` | Regenerate only the PNG figures. |
| `node generator/extract.js "<docx>" data/units_<v>.json` | Extract a written docx into units (advanced). |
| `node generator/verify_final.js <variant> "<docx>"` | Re-verify a written docx end-to-end. |
| `node generator/verify_regress.js <variant> [data/units.json]` | Regression vs the pristine v20 baseline (advanced). |

## Links

- **GitHub repo:** https://github.com/StreletALEX/GENERATOR-AETRI-UTM-Robot-industrial-portal-X-Y-Z
- **Google Sheets (own calculations):** https://docs.google.com/spreadsheets/d/1bRw9yzjg03oeN_UIkqtAu2Wey8ANcNXVui0gPObW4Vw/edit?usp=sharing
- **Îndrumar PDF:** `Lucrare/AETRI_Proiect_de_an_Indrumar_*.pdf`
- **Source template (read-only, never edit):** `Lucrare/Proiect_Varianta20_verificat.docx`

## Notes

- The v20 source docx must stay untouched — it is the regression baseline.
- Conventions: Romanian decimal comma, thin space as thousands separator, NBSP before units.
- Console output mangles Romanian diacritics — trust the files, not the console.
