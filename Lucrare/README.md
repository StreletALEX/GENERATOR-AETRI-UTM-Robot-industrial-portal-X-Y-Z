# Lucrare/ — setup, step by step

This repo folder is the **versioned copy** of the deliverables. The **live working
folder** with the same name lives on your Desktop:

```
C:\Users\DSV\Desktop\Lucrare\
```

The generator always writes there; you copy the results here only when you want them
committed.

## Step-by-step: generate your variant

**Step 0 — once.** Make sure the working folder exists and contains the source template:

```
C:\Users\DSV\Desktop\Lucrare\Proiect_Varianta20_verificat.docx   (copy it from this repo folder)
```

Never edit this file — it is the model every variant is built from.

**Step 1 — your data.** Open the CSV and replace the values with your variant's row from
the course table (keep the same keys, change only the numbers):

```
C:\Users\DSV\Desktop\Lucrare\varianta.csv
```

```csv
varianta,12     ← your variant number
Mp,15           ← mass on X carriage [kg]
Mg,5            ← gimbal mass [kg]
sx,3            ← X stroke [m]
tx,3            ← X move time [s]
Mx,90           ← X payload mass [kg]
F0x,80          ← X extra force (technological) [N]
sy,1.2          ← Y stroke [m]
ty,1.5          ← Y move time [s]
My,30           ← Y payload mass [kg]
F0y,40          ← Y extra force [N]
sz,0.5          ← Z stroke (lift) [m]
tz,1            ← Z move time [s]
Mz,25           ← Z payload mass [kg]
a,0.5           ← α (counterweight coefficient)
F0z,45          ← Z extra force [N]
?,0.01          ← μ (friction coefficient — the course table's μ shows as "?")
Tp,0.6          ← holding/pick time [s]
Aadm,3          ← admissible acceleration [m/s²]
S,0.3           ← Δs positioning precision [mm]
Lh,25000        ← required lifetime [h]
Tamb,40         ← ambient temperature [°C]
```

(If your table has no `varianta` value, the generator picks the next free number.)

**Step 2 — one command** (from the repo root):

```
node generator/generate.js --data "C:\Users\DSV\Desktop\Lucrare\varianta.csv"
```

**Step 3 — automatic result.** The command registers your variant (so next time you can
just run `node generator/generate.js <N>`) and creates, all by itself:

```
C:\Users\DSV\Desktop\Lucrare\Varianta <N>\
 ├── Varianta <N>.docx          ← the finished project (formulas, tables, embedded figures)
 ├── varianta.csv                ← your data, copied
 ├── ciclograma.png              ← Figura 1.2 (also embedded in the docx)
 └── diagrame_sarcina.png        ← Figura 2.1 (also embedded in the docx)
```

It ends with **`ALL CHECKS PASSED`** — that is the guarantee the docx matches your data.
Open the docx in Word: no repair dialogs, no update prompts.

**Step 4 — optional: version it.** Copy the generated folder's files into
`Lucrare/Varianta <N>\` in the repo and commit, so the work is on GitHub too.

## Files in this folder

| File / folder | What it is |
|---|---|
| `Proiect_Varianta20_verificat.docx` | The read-only variant-20 template — the model for every generated docx. **Never edit.** |
| `varianta.csv` | Example input file (the format from Step 1). The live one is edited on the Desktop. |
| `Varianta 12/ 13/ 16/ 18/` | The delivered projects (docx + png + csv), versioned snapshots of the Desktop folders. |
| `AETRI_Proiect_de_an_Indrumar_*.pdf` | The course handbook (Îndrumar) with the formulas and the variant tables. |
| `Proiect_robot_portal_editabil_*.pdf` | Editable reference PDF of the project. |

## Troubleshooting

- **`EBUSY`/locked file** — the docx is open in Word; close it (without saving) and rerun.
- **Missing template** — put `Proiect_Varianta20_verificat.docx` back into the Desktop folder (copy from this repo).
- **Wrong figures inside the docx** — they are taken from the PNGs next to the output
  docx at build time; regenerate with the same command and they re-embed automatically.
