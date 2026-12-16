# GENERATOR-Laborator-AETRI-UTM-Robot-industrial-portal-XYZ-RZO

Two **self-contained project generators** for the AETRI UTM course (*Acționări Electrice* —
proiect de an, Îndrumar AETRI). Each one takes a robot variant's input data and produces the
complete, verified Word document: every formula, paragraph, table and figure is regenerated
for that data, the figures are embedded into the .docx, and the result is verified end-to-end.

| Folder | Robot kinematics | Details |
|---|---|---|
| `Varianta(X-Y-Z)/` | portal (gantry) robot, axes X-Y-Z | [Varianta(X-Y-Z)/README.md](Varianta(X-Y-Z)/README.md) |
| `Varianta(R-Z-O)/` | cylindrical robot, axes R-Z-θ | [Varianta(R-Z-O)/README.md](Varianta(R-Z-O)/README.md) |

## Quick start (either generator)

1. Install **Node.js ≥ 18** and **Python 3** with `matplotlib`.
2. Install the dependencies (once): `cd Varianta(X-Y-Z)/generator && npm install`
   — and the same for `Varianta(R-Z-O)/generator` (`adm-zip`, `fast-xml-parser`, `pdf-parse`).
3. From the chosen variant folder, generate the worked example:

   ```
   node generator/generate.js 0
   ```

   Result: `Lucrare/Varianta 0/` containing `Varianta 0.docx`, `varianta.csv`,
   `ciclograma.png`, `diagrame_sarcina.png` — and the pipeline ends in
   **`ALL CHECKS PASSED`**.

**Your own variant:** replace the values in that folder's `Lucrare/varianta.csv` with your
row from the course table, then run `node generator/generate.js --data Lucrare/varianta.csv`.
Step-by-step guide (including the CSV key reference) in each folder's README.

## What every folder is

```
Varianta(X-Y-Z)/     portal robot generator  (template: Lucrare/Proiect_Varianta20_verificat.docx)
Varianta(R-Z-O)/     cylindrical robot generator  (template: Lucrare/Varianta 0 Exemplu.docx)
   ├─ generator/     all the code: compute engine, formula/paragraph/table generators,
   │                docx builder, figure scripts, verifier, canon tests
   └─ Lucrare/      read-only template + varianta.csv + Îndrumar PDF + every generated variant
_archive/            one-off analysis scripts kept from development — not part of any pipeline
```

Both generators share the same architecture — `compute.js` (the numbers) → `templates.js` /
`para_*.js` / `tables.js` (every text) → `apply.js` (builds the docx, embeds the figures) →
`extract.js` + `verify_final.js` (proves the output matches, formula by formula) — chained by
`generate.js`. See each folder's README for the full command list.
