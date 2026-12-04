# generator/images/ — figure scripts

Scripts that draw the two generated figures of every variant.
They are called by `generate.js` / `regen_images.js` with a plot-data JSON (computed
from `compute.js`) and write PNGs into the variant folder
(`Lucrare/Varianta <n>/` by default, or `<$LUCRARE_DIR>/Varianta <n>/`).
`apply.js` then embeds those PNGs into the docx: **Figura 1.2 (ciclograma)** →
`word/media/image2.png` and **Figura 2.1 (diagrame de sarcină)** → `word/media/image3.png`.

| File | What it does |
|---|---|
| `gen_images.py` | The current generator. Reads the plot-data JSON (kinematics, masses, moments, selected belt/wheel/reducer from `compute.js`) and produces both PNGs: `ciclograma.png` (the X-Y-Z cycle timeline over one cycle time) and `diagrame_sarcina.png` (load diagrams: force/torque/speed per axis across the cycle). Called as `python gen_images.py <plot_data.json> <variant_dir>`. |
| `ciclograma_v16.py` | Legacy standalone ciclograma script (variant-16 era, hardcoded data). Kept for reference; not used by the pipeline. |
| `diagrame_sarcina_v13.py` | Legacy standalone load-diagram script (variant-13 era). Kept for reference; not used by the pipeline. |
| `diagrame_sarcina_v16.py` | Legacy standalone load-diagram script (variant-16 era). Kept for reference; not used by the pipeline. |

Requirements: Python 3 with `matplotlib`.

The four static figures inside the docx (schema cinematică, structura de reglare,
diagrama stărilor, arhitectura de siguranță — `image1.png`, `image4–6.png`) come from
the v20 template and are intentionally never replaced.
