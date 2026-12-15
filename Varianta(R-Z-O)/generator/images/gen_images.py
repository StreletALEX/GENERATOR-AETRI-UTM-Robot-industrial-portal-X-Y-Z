#!/usr/bin/env python3
# gen_images.py - figures for the cylindrical robot (R-Z-θ) project generator
# Usage: python gen_images.py <plot_data.json> <output_dir>
#
# Produces, in <output_dir>:
#   ciclograma.png       - cycle timeline, Gantt style (Z, θ, R tracks)
#   diagrame_sarcina.png - load diagrams (force / torque per axis over one cycle)
#
# Only json, math, sys and matplotlib are imported.

import json
import math
import sys

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Patch
from matplotlib.ticker import FuncFormatter

G = 9.81

# exemplu (variant 0) values, used when a key is missing from the plot data
NUM_DEFAULTS = {
    'mp': 8.0, 'mg': 2.5, 'mR': 12.0, 'mZ': 25.0, 'alpha': 0.0,
    'SR': 0.5, 'Rmax': 0.9, 'rR': 0.65, 'hZ': 0.4,
    'tZ': 0.8, 'tO': 1.5, 'tR': 1.0, 'tp': 0.5,
    'dTheta_deg': 120.0, 'J0': 1.5, 'Mf0': 8.0,
    'mu': 0.01, 'F0Z': 40.0, 'F0R': 20.0, 'i_red': 120.0,
}
DEFAULT_RRED = 0.016 / (2.0 * math.pi)   # ball screw ȘB 16×16: P/(2π), m
DEFAULT_TC = 7.2

COL = {'Z': '#1f77b4', 'theta': '#ff7f0e', 'R': '#2ca02c', 'pause': '#bdbdbd'}
REF_COL = {'Mech': '#d62728', 'Mmax': '#9467bd'}


# ---------- small helpers ----------

def ro(x, dec=1):
    """Number with the Romanian decimal comma ('7,2'); a trailing ',0' is dropped."""
    s = ('%.*f' % (dec, x)).replace('.', ',')
    if ',' in s and s.endswith(',0'):
        s = s[:-2]
    if s == '-0':
        s = '0'
    return s


def getnum(d, key):
    """Numeric value from the data dict, or None."""
    v = d.get(key)
    if v is None or isinstance(v, bool):
        return None
    try:
        v = float(v)
    except (TypeError, ValueError):
        return None
    return v if math.isfinite(v) else None


def pick(d, key, fallback):
    v = getnum(d, key)
    return fallback if v is None else v


def join_path(d, name):
    if not d or d == '.':
        return name
    return d + ('' if d.endswith(('/', '\\')) else '/') + name


def save_fig(fig, out_dir, name):
    path = join_path(out_dir, name)
    try:
        fig.savefig(path, dpi=150, bbox_inches='tight')
    except OSError as err:
        print(f'WARNING: cannot write {path} ({err}); saving {name} in the current directory',
              file=sys.stderr)
        fig.savefig(name, dpi=150, bbox_inches='tight')
    plt.close(fig)


# ---------- parameters ----------

def params(d):
    """All numeric values needed for the figures, with defaults for missing keys."""
    p = {}
    for k, dflt in NUM_DEFAULTS.items():
        p[k] = pick(d, k, dflt)
    p['z_motor'] = str(d.get('z_motor') or '')
    p['r_motor'] = str(d.get('r_motor') or '')
    p['rred'] = pick(d, 'rred', DEFAULT_RRED)
    if p['rred'] <= 0:
        p['rred'] = DEFAULT_RRED
    for k in ('tZ', 'tO', 'tR', 'tp'):
        p[k] = max(p[k], 0.0)

    # masses / weights (compute.js §2.1-2.2)
    p['mmort'] = p['mZ'] + p['mR'] + p['mg']
    p['mcw'] = p['alpha'] * p['mmort']
    p['mSZ_p'] = p['mmort'] + p['mp'] + p['mcw']
    p['mSZ_g'] = p['mmort'] + p['mcw']
    p['mSR_p'] = p['mR'] + p['mg'] + p['mp']
    p['mSR_g'] = p['mR'] + p['mg']
    p['FG_p'] = (p['mmort'] + p['mp'] - p['mcw']) * G
    p['FG_g'] = (p['mmort'] - p['mcw']) * G
    p['FfR_p'] = p['mu'] * p['mSR_p'] * G + p['F0R']
    p['FfR_g'] = p['mu'] * p['mSR_g'] * G + p['F0R']

    # kinematics: trapezoid with equal thirds -> a = 9S/(2t²), ε = 9Δθ/(2tθ²)
    def accel(S, t):
        return 9.0 * S / (2.0 * t * t) if t > 0 else 0.0

    dTheta = math.radians(p['dTheta_deg'])
    p['aZ'] = pick(d, 'aZ', accel(p['hZ'], p['tZ']))
    p['aR'] = pick(d, 'aR', accel(p['SR'], p['tR']))
    p['eps'] = pick(d, 'eps', accel(dTheta, p['tO']))

    # θ axis: output inertia and torque (compute.js §2.1, §2.3)
    p['Jout_p'] = p['J0'] + p['mR'] * p['rR'] ** 2 + (p['mg'] + p['mp']) * p['Rmax'] ** 2
    p['Jout_g'] = p['J0'] + p['mR'] * p['rR'] ** 2 + p['mg'] * p['Rmax'] ** 2
    p['Mdin_p'] = p['Jout_p'] * p['eps']
    p['Mdin_g'] = p['Jout_g'] * p['eps']
    p['Mout_p'] = pick(d, 'Mout_piesa', p['Mf0'] + p['Mdin_p'])
    p['Mout_g'] = pick(d, 'Mout_gol', p['Mf0'] + p['Mdin_g'])
    p['Mdin_p'] = p['Mout_p'] - p['Mf0']
    p['Mdin_g'] = p['Mout_g'] - p['Mf0']

    # dynamic forces: prefer the computed peaks from the data, else m·a
    FZmax = getnum(d, 'FZmax')
    FRmax = getnum(d, 'FRmax')
    p['dinZ_p'] = pick(d, 'FdinZ_piesa',
                       max(FZmax - p['FG_p'] - p['F0Z'], 0.0)
                       if FZmax is not None else p['mSZ_p'] * p['aZ'])
    p['dinZ_g'] = pick(d, 'FdinZ_gol', p['mSZ_g'] * p['aZ'])
    p['dinR_p'] = pick(d, 'FdinR_piesa',
                       max(FRmax - p['FfR_p'], 0.0)
                       if FRmax is not None else p['mSR_p'] * p['aR'])
    p['dinR_g'] = pick(d, 'FdinR_gol', p['mSR_g'] * p['aR'])

    # motor reference values (equivalent / peak torque)
    for k in ('MechZ', 'MmaxZ', 'MechO', 'MmaxO', 'MechR', 'MmaxR'):
        p[k] = pick(d, k, 0.0)
    return p


# ---------- cycle timeline ----------

def timeline(p):
    """Phases of one cycle in order; returns (phases, Tc).

    Tc = 4·tZ + 2·max(tθ,tR) + 2·tp  (7,2 s for the exemplu)
    """
    th = max(p['tO'], p['tR'])
    phases = []
    t = 0.0

    def add(name, dur):
        nonlocal t
        phases.append({'name': name, 't0': t, 't1': t + dur, 'dur': dur})
        t += dur

    add('pauseA', p['tp'])      # pause at A (picking)
    add('zdownA', p['tZ'])      # Z down at A (empty)
    add('zupA', p['tZ'])        # Z up at A (with piece)
    add('horiz1', th)          # θ rotates + R moves inward, simultaneously
    add('pauseB', p['tp'])      # pause at B (releasing)
    add('zdownB', p['tZ'])      # Z down at B (with piece)
    add('zupB', p['tZ'])        # Z up at B (empty)
    add('horiz2', th)          # θ and R move back
    return phases, t


def thirds(t0, dur, values):
    """Split [t0, t0+dur] into the three equal parts of the trapezoid."""
    dt = dur / 3.0
    return [(t0 + i * dt, t0 + (i + 1) * dt, v) for i, v in enumerate(values)]


# ---------- load segments (force / torque per axis) ----------

def z_segments(p, phases):
    F0 = p['F0Z']
    segs = []
    for ph in phases:
        t0, dur, n = ph['t0'], ph['dur'], ph['name']
        if n in ('pauseA', 'horiz2'):                 # holding, empty
            segs.append((t0, t0 + dur, p['FG_g']))
        elif n in ('horiz1', 'pauseB'):               # holding, with piece
            segs.append((t0, t0 + dur, p['FG_p']))
        elif n == 'zdownA':                          # descending, empty
            base = -p['FG_g'] + F0
            segs += thirds(t0, dur, [base + p['dinZ_g'], base, base - p['dinZ_g']])
        elif n == 'zupA':                            # lifting, with piece
            base = p['FG_p'] + F0
            segs += thirds(t0, dur, [base + p['dinZ_p'], base, base - p['dinZ_p']])
        elif n == 'zdownB':                          # descending, with piece
            base = -p['FG_p'] + F0
            segs += thirds(t0, dur, [base + p['dinZ_p'], base, base - p['dinZ_p']])
        elif n == 'zupB':                            # lifting, empty
            base = p['FG_g'] + F0
            segs += thirds(t0, dur, [base + p['dinZ_g'], base, base - p['dinZ_g']])
    return segs


def theta_segments(p, phases):
    segs = []
    for ph in phases:
        t0, dur, n = ph['t0'], ph['dur'], ph['name']
        if n in ('horiz1', 'horiz2'):
            Mout = p['Mout_p'] if n == 'horiz1' else p['Mout_g']
            tr = min(p['tO'], dur)
            segs += thirds(t0, tr, [Mout, p['Mf0'], 2.0 * p['Mf0'] - Mout])
            if dur - tr > 1e-12:
                segs.append((t0 + tr, t0 + dur, 0.0))
        else:
            segs.append((t0, t0 + dur, 0.0))
    return segs


def r_segments(p, phases):
    segs = []
    for ph in phases:
        t0, dur, n = ph['t0'], ph['dur'], ph['name']
        if n in ('horiz1', 'horiz2'):
            Ff = p['FfR_p'] if n == 'horiz1' else p['FfR_g']
            din = p['dinR_p'] if n == 'horiz1' else p['dinR_g']
            tr = min(p['tR'], dur)
            segs += thirds(t0, tr, [Ff + din, Ff, Ff - din])
            if dur - tr > 1e-12:
                segs.append((t0 + tr, t0 + dur, 0.0))
        else:
            segs.append((t0, t0 + dur, 0.0))
    return segs


def plot_step(ax, segs, color, label=None, lw=1.8):
    """Step-like polyline through the piecewise-constant segments."""
    xs, ys = [], []
    for t0, t1, v in segs:
        if t1 - t0 <= 1e-12:
            continue
        xs += [t0, t1]
        ys += [v, v]
    ax.plot(xs, ys, color=color, lw=lw, label=label, solid_capstyle='butt')


def time_ticks(Tc, step=0.5):
    ticks = [i * step for i in range(int(math.floor(Tc / step + 1e-9)) + 1)]
    return ticks or [0.0]


# ---------- ciclograma.png ----------

def draw_ciclograma(p, phases, Tc, out_dir):
    fig, ax = plt.subplots(figsize=(12, 4))
    by = {ph['name']: ph for ph in phases}
    yZ, yT, yR = 2.0, 1.0, 0.0

    def block(y, t0, t1, label, color, dur=None):
        if t1 - t0 <= 1e-9:
            return
        ax.barh(y, t1 - t0, left=t0, height=0.56, color=color,
                edgecolor='black', linewidth=0.7, zorder=3)
        if not label or t1 - t0 < 0.22:
            return
        xm = (t0 + t1) / 2.0
        if dur is not None and t1 - t0 > 0.55:
            ax.text(xm, y + 0.09, label, ha='center', va='center', fontsize=8.5, zorder=4)
            ax.text(xm, y - 0.15, f'{ro(dur)} s', ha='center', va='center',
                    fontsize=7, color='0.25', zorder=4)
        else:
            ax.text(xm, y, label, ha='center', va='center', fontsize=8.5, zorder=4)

    # pauses across the whole diagram
    for name, lab in (('pauseA', 'Pauză A'), ('pauseB', 'Pauză B')):
        ph = by[name]
        if ph['dur'] > 0:
            ax.axvspan(ph['t0'], ph['t1'], color=COL['pause'], alpha=0.45, lw=0, zorder=0)
            ax.text((ph['t0'] + ph['t1']) / 2.0, yZ + 0.42, lab,
                    ha='center', va='bottom', fontsize=8, color='0.3')

    # Z axis: the four vertical strokes
    for name, lab in (('zdownA', 'Z↓ A'), ('zupA', 'Z↑ A'),
                      ('zdownB', 'Z↓ B'), ('zupB', 'Z↑ B')):
        ph = by[name]
        block(yZ, ph['t0'], ph['t1'], lab, COL['Z'], dur=ph['dur'])

    # θ axis: rotation during the horizontal moves
    for name, lab in (('horiz1', 'θ+R→'), ('horiz2', 'θ+R←')):
        ph = by[name]
        tr = min(p['tO'], ph['dur'])
        block(yT, ph['t0'], ph['t0'] + tr, lab, COL['theta'], dur=tr)

    # R axis: radial stroke during the horizontal moves
    for name, lab in (('horiz1', 'R→'), ('horiz2', 'R←')):
        ph = by[name]
        tr = min(p['tR'], ph['dur'])
        block(yR, ph['t0'], ph['t0'] + tr, lab, COL['R'], dur=tr)

    # segment boundaries
    bounds = [0.0] + [ph['t1'] for ph in phases]
    for t in bounds[1:-1]:
        ax.axvline(t, color='black', ls='--', lw=0.6, alpha=0.45, zorder=1)

    ax.set_xlim(0, Tc)
    ax.set_ylim(-0.85, 2.78)
    ax.set_yticks([yR, yT, yZ])
    ax.set_yticklabels(['R (radial)', 'θ (rotație)', 'Z (vertical)'])
    ticks = time_ticks(Tc)
    ax.set_xticks(ticks)
    ax.xaxis.set_major_formatter(FuncFormatter(lambda v, _pos: ro(v)))
    ax.tick_params(labelsize=8.5)
    ax.grid(axis='x', color='0.6', alpha=0.3, lw=0.7, zorder=0)
    ax.set_xlabel('Timp [s]')
    ax.set_title('Ciclograma ciclului de lucru al robotului cilindric (R–Z–θ)', fontsize=11)

    # total cycle time
    ax.annotate('', xy=(Tc, -0.48), xytext=(0, -0.48),
                arrowprops=dict(arrowstyle='<->', lw=0.9, color='black'))
    ax.text(Tc / 2.0, -0.56, f'Tc = {ro(Tc)} s', ha='center', va='top', fontsize=9)

    handles = [Patch(facecolor=COL['Z'], edgecolor='black'),
               Patch(facecolor=COL['theta'], edgecolor='black'),
               Patch(facecolor=COL['R'], edgecolor='black'),
               Patch(facecolor=COL['pause'], edgecolor='black', alpha=0.45)]
    ax.legend(handles, ['Z (vertical)', 'θ (rotație)', 'R (radial)', 'Pauză'],
              loc='upper center', bbox_to_anchor=(0.5, -0.18), ncol=4,
              frameon=False, fontsize=8.5)
    fig.tight_layout()
    save_fig(fig, out_dir, 'ciclograma.png')


# ---------- diagrame_sarcina.png ----------

def draw_loads(p, phases, Tc, out_dir):
    fig, axes = plt.subplots(3, 1, figsize=(12, 8), sharex=True)
    bounds = [0.0] + [ph['t1'] for ph in phases]

    panels = [
        dict(ax=axes[0], segs=z_segments(p, phases), color=COL['Z'], curve='FZ(t)',
             title='a) Axa Z (vertical)' + (f' — motor {p["z_motor"]}' if p['z_motor'] else ''),
             ylab='FZ [N]', ref_dec=0, ref_unit=' N',
             refs=[('Mech/rred', p['MechZ'] / p['rred'], 'Mech'),
                   ('Mmax/rred', p['MmaxZ'] / p['rred'], 'Mmax')]),
        dict(ax=axes[1], segs=theta_segments(p, phases), color=COL['theta'], curve='Mθ(t)',
             title='b) Axa θ (rotație)' + (' — reductor i = ' + ro(p['i_red'], 0) if p['i_red'] else ''),
             ylab='Mθ [N·m]', ref_dec=2, ref_unit=' N·m',
             refs=[('Mech', p['MechO'], 'Mech'),
                   ('Mmax', p['MmaxO'], 'Mmax')]),
        dict(ax=axes[2], segs=r_segments(p, phases), color=COL['R'], curve='FR(t)',
             title='c) Axa R (radial)' + (f' — motor {p["r_motor"]}' if p['r_motor'] else ''),
             ylab='FR [N]', ref_dec=0, ref_unit=' N',
             refs=[('Mech/rred', p['MechR'] / p['rred'], 'Mech'),
                   ('Mmax/rred', p['MmaxR'] / p['rred'], 'Mmax')]),
    ]

    for pn in panels:
        ax = pn['ax']
        plot_step(ax, pn['segs'], pn['color'], label=pn['curve'])
        ax.axhline(0.0, color='black', lw=0.6, zorder=1)
        vals = [v for _, _, v in pn['segs']]
        for name, val, kind in pn['refs']:
            if val > 0:
                ax.axhline(val, color=REF_COL[kind], ls='--', lw=1.0,
                           label=f'{name} = {ro(val, pn["ref_dec"])}{pn["ref_unit"]}')
                vals.append(val)
        for t in bounds[1:-1]:
            ax.axvline(t, color='0.5', ls=':', lw=0.6, alpha=0.6, zorder=1)
        lo, hi = min(vals), max(vals)
        pad = (hi - lo) * 0.08 or 1.0
        ax.set_ylim(lo - pad, hi + pad)
        ax.set_xlim(0, Tc)
        ax.set_ylabel(pn['ylab'], fontsize=9)
        ax.set_title(pn['title'], loc='left', fontsize=10)
        ax.grid(True, color='0.7', alpha=0.3, lw=0.7)
        ax.legend(loc='upper right', fontsize=8, framealpha=0.95)
        ax.yaxis.set_major_formatter(FuncFormatter(lambda v, _pos: ro(v, 0)))
        ax.tick_params(labelsize=8.5)

    ticks = time_ticks(Tc)
    axes[-1].set_xticks(ticks)
    axes[-1].xaxis.set_major_formatter(FuncFormatter(lambda v, _pos: ro(v)))
    axes[-1].set_xlabel('Timp [s]')
    fig.suptitle(f'Diagrame de sarcină pe un ciclu (R–Z–θ), Tc = {ro(Tc)} s', fontsize=11)
    fig.tight_layout(rect=(0, 0, 1, 0.97))
    save_fig(fig, out_dir, 'diagrame_sarcina.png')


# ---------- main ----------

def main(argv):
    if len(argv) < 2:
        print('Usage: python gen_images.py <plot_data.json> [output_dir]')
        return 1
    data = {}
    try:
        with open(argv[1], 'r', encoding='utf-8') as fh:
            loaded = json.load(fh)
        if isinstance(loaded, dict):
            data = loaded
    except (OSError, ValueError) as err:
        print(f'WARNING: cannot read {argv[1]} ({err}); using default values', file=sys.stderr)

    out_dir = argv[2] if len(argv) > 2 else '.'
    p = params(data)
    phases, Tc = timeline(p)
    if Tc <= 1e-9:
        Tc = DEFAULT_TC
    draw_ciclograma(p, phases, Tc, out_dir)
    draw_loads(p, phases, Tc, out_dir)
    print(f'Done. Images saved to {out_dir}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
