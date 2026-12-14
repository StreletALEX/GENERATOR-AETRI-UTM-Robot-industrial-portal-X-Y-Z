# Lucrare/ — the working folder, step by step

This folder does double duty: it holds the **read-only source template** and your **input
data**, and it is also where every **generated variant** lands — already inside the repo,
so committing is trivial.

> Want the generated files somewhere else (e.g. a Desktop folder)? Set the environment
> variable `LUCRARE_DIR` to that path (PowerShell:
> `setx LUCRARE_DIR "<your folder>"`, then reopen the terminal) and put the template
> there — every command will use it instead of this folder.

## Step-by-step: generate your variant

**Step 1 — your data.** Open `varianta.csv` in this folder and replace the values with
your variant's row from the course table (keep the same keys, change only the numbers):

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
alimintarea,230 ← network supply: 230 = 1×230 V, 50 Hz (single-phase); 400 = 3×400 V (default when the row is missing)
```

(If your table has no `varianta` value, the generator picks the next free number.)

**Step 2 — one command** (from the repo root):

```
node generator/generate.js --data Lucrare/varianta.csv
```

**Step 3 — automatic result.** The command registers your variant (so next time you can
just run `node generator/generate.js <N>`) and creates, all by itself:

```
Lucrare/Varianta <N>\
 ├── Varianta <N>.docx          ← the finished project (formulas, tables, embedded figures)
 ├── varianta.csv                ← your data, copied
 ├── ciclograma.png              ← Figura 1.2 (also embedded in the docx)
 └── diagrame_sarcina.png        ← Figura 2.1 (also embedded in the docx)
```

It ends with **`ALL CHECKS PASSED`** — that is the guarantee the docx matches your data.
Open the docx in Word: no repair dialogs, no update prompts.

**Step 4 — version it.** The folder is already inside the repo: `git add Lucrare/Varianta <N>` →
commit → push, and the work is on GitHub.

## Files in this folder

| File / folder | What it is |
|---|---|
| `Proiect_Varianta20_verificat.docx` | The read-only variant-20 template — the model for every generated docx. **Never edit.** |
| `varianta.csv` | The input file you edit in Step 1. |
| `Varianta 12/ 13/ 16/ 18/` | The delivered projects (docx + png + csv), generated and versioned. |
| `AETRI_Proiect_de_an_Indrumar_*.pdf` | The course handbook (Îndrumar) with the formulas and the variant tables. |
| `Proiect_robot_portal_editabil_*.pdf` | Editable reference PDF of the project. |

## Troubleshooting

- **`EBUSY`/locked file** — the docx is open in Word; close it (without saving) and rerun.
- **Missing template** — restore it with `git checkout -- Lucrare/Proiect_Varianta20_verificat.docx`
  (or copy it back from the repo), otherwise no variant can be built.
- **Wrong figures inside the docx** — they are taken from the PNGs next to the output
  docx at build time; regenerate with the same command and they re-embed automatically.
- **Using `LUCRARE_DIR`?** The template and `varianta.csv` must exist in that folder too.
