# les fontaines : pierre moulurée, bronzes, dauphins, tritons et naïades. L'eau qui jaillit n'est pas dans l'image : le jeu l'anime (jets, nappes, ronds dans l'eau), à partir des points jA, jN, jC et jB notés ici
from lib import *
import math, numpy as np
Gr = 8.0
def _mats():
    M('bronzV', '#4a6a5c', '#2c443a', metal=.55, rough=.42, scale=2, bump=.12, var=.16) if 'bronzV' not in MATS else 0
    M('orF', '#e8b44c', '#9a6420', metal=1, rough=.28, scale=2, bump=.08, var=.12) if 'orF' not in MATS else 0
    M('margF', '#c9bda2', '#9a8c72', scale=2.2, bump=.10, var=.18, rough=.62) if 'margF' not in MATS else 0
    M('margS', '#ab9d82', '#7a6c54', scale=2.4, bump=.12, var=.2, rough=.7) if 'margS' not in MATS else 0
    Water('eauB', '#123c4a', .05, 2.2, .28)
def note(k, v): P = G.sem['pts']; P[k + str(len([q for q in P if q.startswith(k)]))] = [round(float(a), 3) for a in v]
def arcs(x, y, z, n, R0, a0, vr, vz, zf, w=.05): note('jA', [x, y, z, n, R0, a0, vr, vz, zf, w])
def rond(cx, cy, s, r, dz, nom, a, rz, mat, sc): sculpture(nom, cx + s * r * math.cos(a), cy + s * r * math.sin(a), dz, mat, s * sc, rz)
def vasque(z, r, mat, eau, nb, dents=True, perles='orF'):
    lathe(0, 0, z, [(.16 * r, -.16 * r), (.34 * r, -.10 * r), (.62 * r, .02 * r), (.86 * r, .14 * r), (.97 * r, .25 * r), (1.03 * r, .28 * r), (1.05 * r, .32 * r), (1.02 * r, .355 * r), (.95 * r, .345 * r), (.88 * r, .27 * r), (.3 * r, .22 * r), (0, .22 * r)], mat, 72)
    [tube([(.30 * r * c, .30 * r * d, z - .115 * r), (.60 * r * c, .60 * r * d, z + .005 * r), (.84 * r * c, .84 * r * d, z + .115 * r), (.96 * r * c, .96 * r * d, z + .225 * r)], [.012 * r, .042 * r, .052 * r, .03 * r], mat, 7) for c, d in ((math.cos(a), math.sin(a)) for a in np.arange(nb) * 2 * pi / nb)]   # les godrons
    lathe(0, 0, z + .315 * r, [(.90 * r, 0), (0, .004)], eau, 48, smooth=False); n = nb * 2; blobs([(1.045 * r * math.cos(a), 1.045 * r * math.sin(a), z + .318 * r) for a in np.arange(n) * 2 * pi / n], [(.05 * r,) * 3] * n, perles) if perles else 0
def cuve(R, h, zE, n):   # le grand bassin : socle, panneaux, tore, tablettes de margelle
    lathe(0, 0, 0, [(R + .34, 0), (R + .34, .10), (R + .28, .13), (R + .20, .15), (R + .20, .19), (R + .10, .23), (R + .08, h - .20), (R + .12, h - .17), (R + .22, h - .12), (R + .26, h - .06), (R + .24, h), (R - .06, h), (R - .10, h - .05), (R - .10, .1), (0, .1)], 'margF', 72)
    for k in range(n):
        a = (k + .5) * 2 * pi / n; a1 = k * 2 * pi / n; w = 2 * pi * R / n
        with G.at((R + .09) * math.cos(a), (R + .09) * math.sin(a), 0, rz=a + pi / 2): bx(-w * .36, w * .36, -.035, .03, .27, h - .25, 'margS', .012); bx(-w * .30, w * .30, -.05, .03, .31, h - .29, 'margF', .01)
        with G.at((R + .10) * math.cos(a1), (R + .10) * math.sin(a1), 0, rz=a1 + pi / 2): bx(-.09, .09, -.07, .05, .18, h - .13, 'margF', .015); ball(0, -.075, (h + .12) / 2, .045, 'margS')
        with G.at(0, 0, 0): line(((R - .08) * math.cos(a1), (R - .08) * math.sin(a1), h + .001), ((R + .22) * math.cos(a1), (R + .22) * math.sin(a1), h + .001), .006, 'joint', 4)
    lathe(0, 0, zE, [(R - .09, 0), (0, .004)], 'eauB', 64, smooth=False)
def fontaine_ville(x, y, R=1.35, k=1.0, z=0, bronze='bronzV'):
    """la fontaine des places : quatre dauphins, deux vasques à godrons, huit mufles de lion"""
    _mats(); h, zE = .62, .47
    with G.at(x, y, z):
        lathe(0, 0, -.02, [(R + .62, 0), (R + .62, .07), (R + .55, .09), (0, .09)], 'margS', 64); cuve(R, h, zE, 12)
        lathe(0, 0, .1, [(.40, 0), (.40, .42), (.34, .46), (.30, .50)], 'margF', 24)
        for q in range(4): a = q * pi / 2 + pi / 4; sculpture('dauphin', .30 * math.cos(a), .30 * math.sin(a), .52, bronze, .72, a + pi / 2)
        lathe(0, 0, .55, [(.17, 0), (.14, .1), (.12, .4), (.17, .68), (.24, .78), (.12, .82)], bronze, 28); rv = .60 * R; zv = 1.40
        vasque(zv, rv, bronze, 'eauB', 20)
        for q in range(8): a = q * pi / 4 + pi / 8; sculpture('lion_m', 1.0 * rv * math.cos(a), 1.0 * rv * math.sin(a), zv + .20 * rv, 'orF', .44 * rv, a + pi / 2)
        lathe(0, 0, zv + .22 * rv, [(.15, 0), (.13, .05), (.07, .12), (.065, .30), (.13, .40), (.15, .44), (.08, .47)], bronze, 24); zh = zv + .22 * rv + .50; rh = .30 * R
        vasque(zh, rh, bronze, 'eauB', 14); lathe(0, 0, zh + .2 * rh, [(.07, 0), (.05, .06), (.045, .10), (.085, .17), (.09, .23), (.055, .33), (.02, .38), (0, .40)], 'orF', 18)
    zt = z + zh + .2 * rh + .40; note('eau', [x, y, zt, R]); note('jB', [x, y, z + zE + .012, R - .1, .40]); note('jB', [x, y, z + zv + .325 * rv, rv * .9, .10])
    note('jC', [x, y, zt, .62, z + zh + .32 * rh]); note('jN', [x, y, z + zh + .33 * rh, 1.05 * rh, .34, z + zv + .33 * rv]); arcs(x, y, z + zv + .175 * rv, 8, 1.10 * rv, pi / 8, .42, .15, z + zE + .02, .052)
    note('jN', [x, y, z + zv + .33 * rv, 1.05 * rv, .20, z + zE + .02, .35]); arcs(x, y, z + .62, 4, .56, pi / 4, .75, .75, z + zE + .02, .032); G.sem['block'].append((x, y, R + .55))
def fontaine_cortot(x, y, R=1.7):
    """place des Vosges : deux vasques de pierre volcanique, seize mufles de lion"""
    _mats()
    with G.at(x, y, 0):
        lathe(0, 0, -.02, [(R + .55, 0), (R + .55, .07), (0, .08)], 'margS', 64); cuve(R, .60, .45, 14)
        lathe(0, 0, .1, [(.46, 0), (.46, .40), (.36, .46), (.24, .60), (.20, .95), (.30, 1.14), (.40, 1.22)], 'margF', 32); vasque(1.42, 1.0, 'margF', 'eauB', 24, perles=None)
        for q in range(8): a = q * pi / 4 + pi / 8; sculpture('lion_m', 1.02 * math.cos(a), 1.02 * math.sin(a), 1.62, 'margF', .50, a + pi / 2)
        lathe(0, 0, 1.64, [(.24, 0), (.17, .08), (.13, .30), (.17, .52), (.24, .62)], 'margF', 28); vasque(2.34, .56, 'margF', 'eauB', 18, perles=None)
        for q in range(8): a = q * pi / 4; sculpture('lion_m', .57 * math.cos(a), .57 * math.sin(a), 2.455, 'margF', .30, a + pi / 2)
        lathe(0, 0, 2.45, [(.10, 0), (.07, .08), (.10, .18), (.05, .26), (0, .30)], 'margF', 18)
    note('eau', [x, y, 2.75, R]); note('jB', [x, y, .462, R - .1, .46]); note('jB', [x, y, 1.742, .9, .24]); note('jC', [x, y, 2.75, .55, 2.52]); arcs(x, y, 2.44, 8, .64, 0, .30, .12, 1.75, .035); arcs(x, y, 1.60, 8, 1.13, pi / 8, .38, .14, .47, .046); note('jN', [x, y, 2.53, .588, .18, 1.75, .45]); note('jN', [x, y, 1.76, 1.05, .16, .47, .3]); G.sem['block'].append((x, y, R + .5))
def fontaine_mers(cx, cy, s=1.0, z=.16):
    """la fontaine de la Concorde : tritons aux poissons, naïades assises, deux vasques de bronze et d'or"""
    _mats(); R = 4.3; W_ = lambda q: z + q * s
    with G.at(cx, cy, z, sc=s):
        cuve(R, .86, .62, 24); lathe(0, 0, .1, [(1.65, 0), (1.65, .55), (1.55, .62), (1.40, .70), (1.30, .95), (1.42, 1.02), (1.36, 1.12), (.6, 1.16)], 'margF', 6, smooth=False)
        for q in range(6):
            a = q * pi / 3 + pi / 6; c, d = math.cos(a), math.sin(a); sculpture('naiade', 1.28 * c, 1.28 * d, 1.20, 'bronzV', .92, a + pi / 2); lathe(1.36 * c, 1.36 * d, 1.16, [(.42, 0), (.38, .06), (0, .07)], 'bronzV', 16)
            b = q * pi / 3; e, f = math.cos(b), math.sin(b); sculpture('dauphin', .98 * e, .98 * f, 1.20, 'orF', .95, b + pi / 2)
            t = q * pi / 3 + pi / 6; g, h = math.cos(t), math.sin(t); sculpture('triton', 3.12 * g, 3.12 * h, .50, 'bronzV', .92, t - pi / 2); lathe(3.12 * g, 3.12 * h, .1, [(.62, 0), (.58, .40), (.40, .50), (0, .52)], 'margS', 14)
        lathe(0, 0, 1.2, [(.70, 0), (.55, .12), (.46, .5), (.50, 1.0), (.66, 1.35), (.78, 1.45)], 'bronzV', 32); [lathe(0, 0, zz, [(rr, 0), (rr + .05, .04), (rr, .09)], 'orF', 32, cap=False) for zz, rr in ((1.36, .60), (2.30, .56))]
        vasque(3.0, 2.35, 'bronzV', 'eauB', 36)
        for q in range(12): a = q * pi / 6; sculpture('lion_m', 2.42 * math.cos(a), 2.42 * math.sin(a), 3.0 + .24 * 2.35, 'orF', .80, a + pi / 2)
        lathe(0, 0, 3.5, [(.50, 0), (.40, .10), (.30, .35), (.34, .75), (.48, 1.0), (.56, 1.08)], 'bronzV', 30)
        for q in range(4): a = q * pi / 2 + .4; sculpture('dauphin', .46 * math.cos(a), .46 * math.sin(a), 3.52, 'orF', .85, a + pi / 2)
        vasque(4.78, 1.22, 'bronzV', 'eauB', 24); [sculpture('lion_m', 1.25 * math.cos(a), 1.25 * math.sin(a), 4.78 + .24 * 1.22, 'orF', .46, a + pi / 2) for a in np.arange(8) * pi / 4]
        lathe(0, 0, 5.05, [(.26, 0), (.18, .10), (.15, .30), (.26, .46), (.28, .56), (.16, .70), (.11, .84), (.16, .92), (.05, 1.05), (0, 1.12)], 'orF', 24)
    zT = W_(6.17); note('eau', [cx, cy, zT, (R - .1) * s]); note('jB', [cx, cy, W_(.63), (R - .1) * s, 1.7 * s]); note('jB', [cx, cy, W_(3.745), 2.1 * s, .5 * s]); note('jC', [cx, cy, zT, 1.5, W_(5.17)])
    note('jN', [cx, cy, W_(5.18), 1.28 * s, .5, W_(3.75), .75]); arcs(cx, cy, W_(5.0), 8, 1.37 * s, 0, .55, .2, W_(3.75), .05); arcs(cx, cy, W_(3.50), 12, 2.62 * s, 0, .65, .3, W_(.64), .085); note('jN', [cx, cy, W_(3.76), 2.47 * s, .42, W_(.64), .42])
    z0, z1 = W_(.50 + 1.65 * .92), W_(3.76); r0, r1 = (3.12 - .62 * .92) * s, 1.75 * s; H = (z1 - z0) + .75 * s; vz = math.sqrt(2 * Gr * H); T = vz / Gr + math.sqrt(2 * .75 * s / Gr); arcs(cx, cy, z0, 6, r0, pi / 6, -(r0 - r1) / T, vz, z1, .075)
    G.sem['block'].append((cx, cy, 5.0 * s))
