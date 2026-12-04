# AETRI UTM — Robot portal X-Y-Z — project generator

A **Node.js + Python** pipeline that turns the variant-20 Word template into a complete,
verified university project (course: *Acționări Electrice*, Îndrumar AETRI) for **any
variant's input data**. It recomputes the whole calculation chain (kinematics, dynamics,
transmissions, motor/converter selection, braking, safety), regenerates every formula,
paragraph and table in the document, draws the diagrams and **embeds them into the final
.docx** — then verifies the result end-to-end.

One command, one finished project:

```
node generator/generate.js 12
```

→ `C:/Users/DSV/Desktop/Lucrare/Varianta 12/` containing `Varianta 12.docx`,
`varianta.csv`, `ciclograma.png`, `diagrame_sarcina.png` — all verified (`ALL CHECKS PASSED`).

## Repo structure

```
README.md            ← you are here: setup, usage, structure, links
generator/           ← all the code (see generator/README.md for how it works)
  apply.js           build a variant docx from the v20 template (surgical replacement)
  generate.js        one-command pipeline: data → images → docx → verify
  compute.js        the calculation engine (kinematics → dynamics → selection)
  templates.js      227 math generators (real OMML: fractions, sub/superscripts, radicals)
  ...
  images/           scripts that create the figures (ciclograma, load diagrams)
  data/             catalogs, variant inputs, verification baselines
Lucrare/             versioned snapshot of the deliverables (docx + png + csv per variant)
```

## Setup

1. **Node.js ≥ 18** and **Python 3** with `matplotlib`.
2. Install dependencies: `cd generator && npm install`
   (`adm-zip`, `fast-xml-parser`, `pdf-parse`).
3. The working folder **`C:/Users/DSV/Desktop/Lucrare`** must exist and contain the
   read-only source template **`Proiect_Varianta20_verificat.docx`** — all generated
   variants are written there, one folder per variant. (The repo's `Lucrare/` folder is
   just the versioned snapshot of the same deliverables; copy files there when you want
   them committed.)

## Usage

| Command | What it does |
|---|---|
| `node generator/generate.js <variant>` | Full pipeline: images → docx (figures embedded) → extraction → verification. |
| `node generator/generate.js --data <file.json> [--variant N]` | Register a new variant from a JSON/CSV data file, then generate it. |
| `node generator/apply.js <variant> ["<out.docx>"]` | Build only the docx (defaults: variant 13, output on Desktop). |
| `node generator/regen_images.js <v> [<v>…]` | Regenerate only the PNG figures for given variants. |
| `node generator/verify_final.js <variant> "<docx>"` | Re-verify a written docx (math/paras/tables/core/zip parts). |
| `node generator/verify_regress.js <variant> [<extract.json>]` | Regression vs the pristine v20 baseline (`data/units.json`). |

Variants shipped so far: **12, 13, 16, 18** (variant 20 = the template itself).

Details, file-by-file documentation and the formula markup language:
**[generator/README.md](generator/README.md)** · figures: **[generator/images/README.md](generator/images/README.md)** · data files: **[generator/data/README.md](generator/data/README.md)**

## Links

- **GitHub repo:** https://github.com/StreletALEX/GENERATOR-AETRI-UTM-Robot-industrial-portal-X-Y-Z
- **Google Sheets (own calculations):** https://docs.google.com/spreadsheets/d/1bRw9yzjg03oeN_UIkqtAu2Wey8ANcNXVui0gPObW4Vw/edit?usp=sharing
- **Îndrumar PDF:** `Lucrare/AETRI_Proiect_de_an_Indrumar_*.pdf`
- **Source template (read-only, never edit):** `Lucrare/Proiect_Varianta20_verificat.docx`

## Notes

- The v20 source docx must stay untouched — it is the regression baseline.
- Conventions: Romanian decimal comma, thin space as thousands separator, NBSP before units.
- Console output mangles Romanian diacritics — trust the files, not the console.
