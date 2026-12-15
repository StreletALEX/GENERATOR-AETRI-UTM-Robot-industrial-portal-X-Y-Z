#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
gen_images.py — diagrame pentru robotul cilindric R-Z-θ.
Input:  python gen_images.py <plot_data.json> <output_dir>
Output: ciclograma.png, diagrame_sarcina.png

Valorile se citesc din JSON (generate de plot_data.js din compute.js);
pentru test standalone, dacă lipsesc cheile, se folosesc valorile exemplu (v0).
"""
import json, os, sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

# ---------- input ----------
data_file = sys.argv[1] if len(sys.argv) > 1 else None
out_dir   = sys.argv[2] if len(sys.argv) > 2 else "."
d = {}
if data_file and os.path.exists(data_file):
    with open(data_file) as f:
        d = json.load(f)

# ---------- DATE (din JSON, cu fallback la valorile v0) ----------
t_Z   = d.get("tZ", 0.8)
t_th  = d.get("tO", 1.5)
t_R   = d.get("tR", 1.0)
t_p   = d.get("tp", 0.5)

# per-segment motor moments [acc, uniform, braking] from compute.js
Z_cob_gol    = d.get("Z_cob_gol",    [-0.373, -0.823, -1.273])
Z_rid_piesa  = d.get("Z_rid_piesa",  [+1.938, +1.385, +0.832])
Z_cob_piesa  = d.get("Z_cob_piesa",  [-0.505, -1.009, -1.512])
Z_rid_gol    = d.get("Z_rid_gol",    [+1.662, +1.170, +0.679])
Z_hold_piesa  = d.get("Mho_p",        1.276)
Z_hold_gol   = d.get("Mho_g",         1.061)

TH_cu_piesa  = d.get("TH_cu_piesa",  [+0.868, +0.089, -0.422])
TH_gol       = d.get("TH_gol",       [+0.567, +0.089, -0.253])

R_cu_piesa   = d.get("R_cu_piesa",   [+0.271, +0.061, -0.138])
R_gol        = d.get("R_gol",        [+0.219, +0.059, -0.098])

MN_Z,  MOT_Z  = d.get("MN_Z",  2.39), d.get("motZ_tip", "SM-08-075")
MN_TH, MOT_TH = d.get("MN_O",  2.39), d.get("motO_tip", "SM-08-075")
MN_R,  MOT_R  = d.get("MN_R",  1.27), d.get("motR_tip", "SM-06-040")
# ==================================================================

def ro(x, nd=2):
    return f"{x:.{nd}f}".replace(".", ",")

C_BLUE, C_GREEN, C_ORANGE = "#dfe7f5", "#e3efe3", "#fbe5c8"
E_BLUE, E_GREEN, E_ORANGE = "#7d92bd", "#7fa77f", "#d9a55a"
C_TXT = "#c8602a"

plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 9})

# ------------------------------------------------------------------
def timeline():
    T_move = max(t_th, t_R)
    Tc = 4 * t_Z + 2 * T_move + 2 * t_p
    t = 0.0
    ev = {}
    ev["z1"] = (t, t + t_Z); t += t_Z
    ev["g1"] = (t, t + t_p); t += t_p
    ev["z2"] = (t, t + t_Z); t += t_Z
    ev["m1"] = (t, t + T_move); t += T_move
    ev["z3"] = (t, t + t_Z); t += t_Z
    ev["g2"] = (t, t + t_p); t += t_p
    ev["z4"] = (t, t + t_Z); t += t_Z
    ev["m2"] = (t, t + T_move); t += T_move
    return ev, Tc, T_move

def ciclograma(path, dpi=200):
    ev, Tc, T_move = timeline()
    N = 3600 / Tc
    rows = {"axa Z": 3, "axa θ": 2, "axa R": 1, "prehensor": 0}
    h = 0.62
    fig, ax = plt.subplots(figsize=(9.5, 4.0))

    def box(key_or_span, row, text, fc, ec, end=None):
        a, b = ev[key_or_span] if end is None else (key_or_span, end)
        ax.add_patch(Rectangle((a, rows[row] - h / 2), b - a, h, fc=fc, ec=ec, lw=0.9))
        ax.text((a + b) / 2, rows[row], text, ha="center", va="center", fontsize=7.5)

    box("z1", "axa Z", "coborâre\n(gol)", C_BLUE, E_BLUE)
    box("z2", "axa Z", "ridicare\n(cu piesă)", C_BLUE, E_BLUE)
    box("z3", "axa Z", "coborâre\n(cu piesă)", C_BLUE, E_BLUE)
    box("z4", "axa Z", "ridicare\n(gol)", C_BLUE, E_BLUE)
    box("m1", "axa θ", "rotire +Δθ (cu piesă)", C_GREEN, E_GREEN)
    box("m2", "axa θ", "rotire −Δθ (gol)", C_GREEN, E_GREEN)
    a, _ = ev["m1"]; box(a, "axa R", "retragere (cu piesă)", C_GREEN, E_GREEN, a + t_R)
    a, _ = ev["m2"]; box(a, "axa R", "extindere (gol)", C_GREEN, E_GREEN, a + t_R)
    box("g1", "prehensor", "prindere", C_ORANGE, E_ORANGE)
    box("g2", "prehensor", "eliberare", C_ORANGE, E_ORANGE)

    ax.set_yticks(list(rows.values()))
    ax.set_yticklabels(list(rows.keys()))
    ax.set_xlim(0, Tc + 0.05); ax.set_ylim(-0.6, 4.1)
    ax.set_xticks(range(0, int(Tc) + 1))
    ax.set_xlabel("timp [s]")
    for s in ("top", "right"): ax.spines[s].set_visible(False)
    ax.tick_params(axis="y", length=0)

    ax.annotate("", xy=(Tc, 3.85), xytext=(0, 3.85),
                arrowprops=dict(arrowstyle="<->", color=C_TXT, lw=1.2))
    tz, tth, tr, tp = ro(t_Z, 1), ro(t_th, 1), ro(t_R, 1), ro(t_p, 1)
    ax.text(Tc / 2, 3.97,
            f"$T_c$ = 4$t_Z$ + 2·max($t_θ$, $t_R$) + 2$t_p$ = {ro(Tc,1)} s  →  "
            f"N = 3600/$T_c$ = {N:.0f} cicluri/h",
            ha="center", va="bottom", color=C_TXT, fontsize=8.5)
    fig.tight_layout()
    fig.savefig(path, dpi=dpi); plt.close(fig)

# ------------------------------------------------------------------
def segs_Z():
    ev, Tc, Tm = timeline()
    s = []
    def add(key, vals=None, const=None):
        a, b = ev[key]
        if vals:
            dt = (b - a) / 3
            s.extend([(a + i * dt, a + (i + 1) * dt, v) for i, v in enumerate(vals)])
        else:
            s.append((a, b, const))
    add("z1", Z_cob_gol);  add("g1", const=Z_hold_gol)
    add("z2", Z_rid_piesa); add("m1", const=Z_hold_piesa)
    add("z3", Z_cob_piesa); add("g2", const=Z_hold_piesa)
    add("z4", Z_rid_gol);  add("m2", const=Z_hold_gol)
    return s

def segs_move(vals1, vals2, t_ax):
    ev, Tc, Tm = timeline()
    s = []
    for key, vals in (("m1", vals1), ("m2", vals2)):
        a, _ = ev[key]; dt = t_ax / 3
        s.extend([(a + i * dt, a + (i + 1) * dt, v) for i, v in enumerate(vals)])
    return s

def mech(segs, Tc):
    return np.sqrt(sum(v * v * (b - a) for a, b, v in segs) / Tc)

def fill_zero(segs, Tc):
    segs = sorted(segs); out = []; t = 0.0
    for a, b, v in segs:
        if a > t + 1e-9: out.append((t, a, 0.0))
        out.append((a, b, v)); t = b
    if t < Tc - 1e-9: out.append((t, Tc, 0.0))
    return out

def panel(ax, segs, Tc, title, Mn, mot, ymax, show_x):
    segs = fill_zero(segs, Tc)
    edges = [s[0] for s in segs] + [Tc]
    vals = [s[2] for s in segs] + [segs[-1][2]]
    ax.fill_between(edges, vals, 0, step="post", color=C_BLUE, alpha=0.9, lw=0)
    ax.step(edges, vals, where="post", color="#3a68c4", lw=1.3)
    ax.axhline(0, color="#3a68c4", lw=0.6)
    Me = mech(segs, Tc)
    ax.axhline(Me, color="#e0742f", ls="--", lw=1.2)
    ax.text(Tc - 0.05, Me + ymax * 0.03, f"$M_{{ech}}$ = {ro(Me, 2)} N·m",
            color="#e0742f", fontsize=7.5, ha="right", va="bottom")
    for y in (Mn, -Mn):
        ax.axhline(y, color="#444444", ls=":", lw=1.0)
    ax.text(0.05, Mn + ymax * 0.02, f"$M_N$ = {ro(Mn,2)} N·m ({mot})",
            fontsize=7.5, va="bottom", ha="left")
    ax.set_ylim(-ymax, ymax); ax.set_xlim(0, Tc)
    ax.set_ylabel("M [N·m]")
    ax.set_title(title, loc="left", fontsize=9, fontweight="bold")
    ax.set_xticks(range(0, int(Tc) + 1))
    ax.grid(axis="x", color="#dddddd", lw=0.5)
    for s in ("top", "right"): ax.spines[s].set_visible(False)
    if show_x: ax.set_xlabel("timp în ciclu [s]")
    return Me

def diagrame(path, dpi=200):
    ev, Tc, Tm = timeline()
    sZ = segs_Z()
    sT = segs_move(TH_cu_piesa, TH_gol, t_th)
    sR = segs_move(R_cu_piesa, R_gol, t_R)
    fig, axs = plt.subplots(3, 1, figsize=(7.4, 8.2), sharex=True)
    Z_ech = panel(axs[0], sZ, Tc, "axa Z (vertical)", MN_Z, MOT_Z, MN_Z * 1.18, False)
    T_ech = panel(axs[1], sT, Tc, "axa θ (rotire)",   MN_TH, MOT_TH, MN_TH * 1.18, False)
    R_ech = panel(axs[2], sR, Tc, "axa R (radial)",   MN_R, MOT_R, MN_R * 1.18, True)
    # phase labels on Z axis
    yl = axs[0].get_ylim()[1] * 0.80
    for key, txt in (("z1", "cob. gol"), ("z2", "rid. piesă"), ("m1", "menținere (transport)"),
                     ("z3", "cob. piesă"), ("z4", "rid. gol")):
        a, b = ev[key]
        axs[0].text((a + b) / 2, yl, txt, fontsize=6.5, color="#666666", ha="center", va="top")
    fig.tight_layout()
    fig.savefig(path, dpi=dpi); plt.close(fig)
    print(f"M_ech: Z = {Z_ech:.3f}, θ = {T_ech:.3f}, R = {R_ech:.3f} N·m   (Tc = {Tc:.2f} s)")

if __name__ == "__main__":
    os.makedirs(out_dir, exist_ok=True)
    ciclograma(os.path.join(out_dir, "ciclograma.png"))
    diagrame(os.path.join(out_dir, "diagrame_sarcina.png"))
    print(f"Done. Images saved to {out_dir}")
