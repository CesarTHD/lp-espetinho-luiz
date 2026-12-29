"""Gera as artes do cardápio (relevo + luz, só numpy e Pillow).
Uso: python arte/render.py <id do espetinho|molhos|brasa|hero>"""
import sys, zlib
from pathlib import Path
import numpy as np
from PIL import Image
OUT = Path(__file__).resolve().parent.parent / 'public' / 'images'
W, H = 1400, 340
C = lambda *a: np.array(a, float) / 255

def up(a, w, h): return np.asarray(Image.fromarray(a.astype('f4')).resize((w, h), Image.BICUBIC))
def noise(r, w, h, cell, oct=4, gain=.5):
    out, amp, tot = np.zeros((h, w)), 1, 0
    for _ in range(oct):
        g = r.random((int(h / cell) + 3, int(w / cell) + 3)) * 2 - 1
        out += amp * up(g, w, h); tot += amp; amp *= gain; cell = max(cell / 2, 1.5)
    return out / tot
def blur(a, s):
    p = int(s * 3); b = np.pad(a, p, mode='edge'); h, w = b.shape
    k = np.exp(-2 * (np.pi * s) ** 2 * (np.fft.fftfreq(h)[:, None] ** 2 + np.fft.rfftfreq(w)[None] ** 2))
    return np.fft.irfft2(np.fft.rfft2(b) * k, (h, w))[p:-p, p:-p]
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): return a + (b - a) * t[..., None]

# material: cor, cor2, tostado, brilho, rugosidade, quadratura, carvão
M = {
 'carne':   (C(134,68,40),  C(82,37,23),   C(26,13,9),  .75, 11, 2.6, .52),
 'frango':  (C(230,150,58), C(196,98,34),  C(66,27,10), .70, 8, 2.5, .36),
 'sambi':   (C(222,128,40), C(172,74,22),  C(58,22,8),  1.0, 9, 2.2, .44),
 'porco':   (C(192,108,58), C(142,66,32),  C(56,22,12), .70, 8, 2.8, .38),
 'bbq':     (C(172,62,22),  C(112,32,12),  C(36,12,6),  1.35, 7, 2.8, .42),
 'bacon':   (C(158,58,30),  C(232,166,98),C(58,20,9), 1.15, 7, 2.5, .46),
 'linguica':(C(158,58,30),  C(116,34,17),  C(38,13,7),  1.3, 3, 3.6, .46),
 'coracao': (C(126,50,34),  C(80,26,20),   C(28,11,8),  1.25, 5, 2.1, .30),
 'queijo':  (C(252,222,142),C(242,190,92), C(128,58,14),.55, 4, 5.0, .52),
 'kafta':   (C(138,72,40),  C(94,44,24),   C(34,16,9),  .65, 11, 3.0, .42),
 'verde':   (C(92,150,34),  C(48,104,22),  C(28,34,10), 1.2, 3, 4.0, .16),
 'vermelho':(C(222,40,24),  C(168,20,14),  C(50,12,8),  1.3, 3, 4.0, .16),
 'amarelo': (C(250,186,24), C(224,140,12), C(84,40,8),  1.2, 3, 4.0, .16),
 'cebola':  (C(246,226,206),C(214,164,150),C(120,66,30),.9, 3, 3.6, .16),
}
# (material, comprimento, meia altura)
def rep(m, n, l, h): return [(m, l, h)] * n
E = {
 'carne-pimentao': [('carne',156,98),('verde',52,100),('cebola',36,92),('carne',150,102),('vermelho',52,102),('cebola',36,90),('carne',154,98),('amarelo',52,98),('carne',160,100),('verde',52,96),('carne',150,94)],
 'carne':          rep('carne',7,146,102),
 'kafta-queijo':   [('kafta',1010,84)],
 'medalhao-frango':rep('bacon',5,202,112),
 'file-frango':    rep('frango',7,146,96),
 'coracao':        rep('coracao',9,114,76),
 'sambiquira':     rep('sambi',8,128,88),
 'lombo-barbecue': rep('bbq',6,170,106),
 'medalhao-porco': rep('porco',5,204,112),
 'linguica':       rep('linguica',3,334,78),
 'queijo-coalho':  [('queijo',1000,80)],
}

def skewer(name):
    r = np.random.default_rng(zlib.crc32(name.encode()) + 5)
    Y, X = np.mgrid[0:H, 0:W].astype(float); cy = H / 2
    z = np.full((H, W), -1.0); mat = np.full((H, W), -1); keys = list(M); tone = np.zeros((H, W)); U = np.zeros((H, W)); V = np.zeros((H, W))
    ps = E[name]; total = sum(p[1] for p in ps); x = 1310 - total
    x0 = x
    for m, l, h in ps:
        q = M[m][5]; l2 = l * r.uniform(.96, 1.05); h2 = h * r.uniform(.9, 1.07); c = x + l / 2; dy = r.uniform(-6, 6); a = r.uniform(-.1, .1) if l < 300 else 0
        wob = 1 if m not in ('queijo','linguica') else .3
        nx = noise(r, W, H, 85, 3) * 24 * wob; ny = noise(r, W, H, 85, 3) * 26 * wob
        dx = X - c + nx * min(1, l / 100); dyy = Y - cy - dy + ny
        u = (dx * np.cos(a) + dyy * np.sin(a)) / (l2 / 2 * 1.07); v = (-dx * np.sin(a) + dyy * np.cos(a)) / h2
        qx = q if l < 300 else 9 if m != 'linguica' else 5
        d = np.abs(u) ** qx + np.abs(v) ** (q if m != 'queijo' else 5)
        zz = h2 * .82 * np.sqrt(np.clip(1 - d, 0, 1)) + np.where(d < 1, r.uniform(0, 9), -2)
        w = zz > z; z = np.where(w, zz, z); mat[w] = keys.index(m); tone[w] = r.uniform(-1, 1); U[w] = u[w]; V[w] = v[w]
        x += l
    inside = z > 0
    fine = noise(r, W, H, 26, 4, .6); mid = noise(r, W, H, 60, 4); fib = up(r.random((H // 5, W // 26)) * 2 - 1, W, H)
    patch = noise(r, W, H, 110, 4, .55)
    col = np.zeros((H, W, 3)); gloss = np.zeros((H, W)); rough = np.zeros((H, W)); ch = np.zeros((H, W))
    grill = ss(.55, .95, np.sin((X + Y * .28) / 74 * 2 * np.pi + 1) + patch * .8)
    hn = np.clip(z / 90, 0, 1)
    for i, k in enumerate(keys):
        s = mat == i
        if not s.any(): continue
        a, b, t, g, ro, q, cc = M[k]
        base = mix(a, b, np.clip(.45 + mid * 1.3 + fib * .16 + tone * .13, 0, 1))
        if k == 'bacon':
            st = np.sin(V * 9 + U * 1.2 + mid * 3); base = mix(a, b, ss(.1, .55, st)); base = base * (1 + fine[..., None] * .3)
        burn = ss(.60 - cc * .6, 1.0 - cc * .4, patch * .75 + fine * .5 + hn * .42)
        burn = np.maximum(burn * .9, grill * cc * 1.5 * ss(.3, .75, hn))
        if k in ('queijo',):
            burn = np.clip(ss(0, .95, patch * .9 + fine * .6 + .16) * .85 + grill * ss(-.5, .5, fine + patch) * .5, 0, .9)
            base = mix(base, C(206,122,34) * np.ones(3), np.clip(ss(-.5, .55, patch + fine * .5) * .8, 0, 1))
        base = mix(base, t, np.clip(burn, 0, .94))
        col[s] = base[s]; gloss[s] = g; rough[s] = ro; ch[s] = burn[s]
    if name == 'kafta-queijo':
        che = ss(.36, .46, noise(r, W, H, 44, 3) + fine * .22) * inside; col = mix(col, C(255,206,92) * (1 + fine[..., None] * .12), che * .95); z = z + che * 6; gloss = gloss + che * .3
    if name == 'linguica':
        for c in np.arange(x0 + 40, 1290, 62):
            cut = np.exp(-((X - c + (Y - cy) * .45) / 5) ** 2) * (np.abs(Y - cy) < 48) * inside; z = z - cut * 13; col = mix(col, C(238,132,84), cut * .55)
    # salsinha / pimenta
    if name not in ('queijo-coalho','coracao','linguica','lombo-barbecue'):
        f = noise(r, W, H, 9, 2); col = mix(col, C(84,122,30), ss(.56, .66, f) * inside * .8)
    zb = z + (fine * rough + fib * rough * .22) * inside
    zb = np.where(inside, blur(zb, 1.3), 0)
    # espeto de bambu
    r0 = 7.5; sy = (Y - cy) / r0; tip = np.clip((1392 - X) / 46, 0, 1)
    st = (np.abs(sy) < tip) & (X > 12) & ~inside
    gy, gx = np.gradient(zb); n = np.stack([-gx, -gy, np.full_like(gx, 1.0)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    L = np.array([-.42, -.66, .62]); L /= np.linalg.norm(L); hv = L + [0, 0, 1]; hv /= np.linalg.norm(hv)
    dif = np.clip(n @ L, 0, 1); spec = np.clip(n @ hv, 0, 1)
    rim = np.clip(n @ (np.array([.3, .85, .32]) / .957), 0, 1) ** 2
    ao = np.clip(1 - (blur(np.maximum(z, 0), 13) - np.maximum(z, 0)) / 30, .22, 1.08)
    wet = ss(-.25, .35, noise(r, W, H, 34, 3))
    lit = col * (.30 + 1.12 * dif[..., None]) * ao[..., None] + col * rim[..., None] * C(255,120,40) * .6
    lit += (spec ** 46 * .62 * gloss * wet * (1 - ch * .45) + spec ** 9 * .11 * gloss)[..., None] * C(255,236,205)
    wood = mix(C(226,180,112), C(176,122,62), np.clip(.5 + noise(r, W, H, 40, 3) + fib * .3, 0, 1)) * np.clip(1.08 - .5 * np.abs(sy + .35), .3, 1.1)[..., None]
    wood = wood * (1 - .55 * np.exp(-np.abs(X - x0) / 34) - .0)[..., None]
    rgb = np.where(inside[..., None], lit, wood)
    a = np.maximum(blur(inside.astype(float), .9) * 1.0, blur(st.astype(float), .7)); a = np.where(inside, np.clip(a * 1.6 - .5, 0, 1), blur(st.astype(float), .7))
    rgb = np.clip(rgb, 0, 1) ** .9
    im = Image.fromarray((np.dstack([rgb, np.clip(a, 0, 1)]) * 255).astype('u1'), 'RGBA')
    im.save(OUT / 'cardapio' / f'{name}.webp', quality=86, method=6)

SAUCE = { # cor, cor2, pedaços[(cor, quantidade, tamanho)]
 'pimenta':   (C(196,28,12), C(140,12,6),  [(C(250,206,120),46,5),(C(236,52,20),90,11),(C(96,8,4),40,6)]),
 'alho':      (C(250,244,226),C(228,216,184),[(C(74,120,40),70,5),(C(255,252,240),40,12)]),
 'chimichurri':(C(92,84,20), C(52,50,12),  [(C(56,96,22),210,8),(C(196,40,18),46,7),(C(236,214,150),36,6)]),
 'verde':     (C(98,146,30), C(60,104,18), [(C(46,88,16),150,6),(C(150,186,66),70,6)]),
 '3-em-1':    (C(238,132,50),C(214,100,30),[(C(170,54,16),46,4),(C(70,100,30),18,4)]),
 'goiabada':  (C(142,14,28), C(88,4,16),   [(C(176,28,40),26,16)]),
}
def sauces():
    S = 420; Y, X = np.mgrid[0:S, 0:S].astype(float); X -= S / 2; Y -= S / 2; R = np.hypot(X, Y)
    for k, (a, b, bits) in SAUCE.items():
        r = np.random.default_rng(zlib.crc32(k.encode()))
        zz = noise(r, S, S, 70, 3) * 16 + noise(r, S, S, 22, 2) * (2.5 if k in ('3-em-1','goiabada') else 5)
        ang = np.arctan2(Y, X); zz += 7 * np.sin(R / 15 + ang * 1.0) * ss(150, 30, R) * (k in ('3-em-1','goiabada','alho'))
        col = mix(a, b, np.clip(.5 + noise(r, S, S, 60, 4), 0, 1))
        for c, n, sz in bits:
            for _ in range(n):
                t, d = r.uniform(0, 6.28), 146 * np.sqrt(r.random()); s = sz * r.uniform(.6, 1.4); th = r.uniform(0, 3.14)
                dx, dy = X - d * np.cos(t), Y - d * np.sin(t); u = dx * np.cos(th) + dy * np.sin(th); v = -dx * np.sin(th) + dy * np.cos(th)
                q = np.clip(1 - (u / s) ** 2 - (v / (s * .6)) ** 2, 0, 1); m = ss(0, .25, q); col = mix(col, c * r.uniform(.85, 1.12), m * .92); zz = zz + np.sqrt(q) * s * .6
        gy, gx = np.gradient(blur(zz, 1.2)); n = np.stack([-gx, -gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
        L = np.array([-.42, -.6, .68]); L /= np.linalg.norm(L); hv = L + [0, 0, 1]; hv /= np.linalg.norm(hv)
        s = col * (.34 + .9 * np.clip(n @ L, 0, 1))[..., None] + (np.clip(n @ hv, 0, 1) ** 60 * .55)[..., None]
        s *= np.clip(.35 + ss(158, 118, R) * .7 + .35 * ss(-40, 150, X + Y), 0, 1.05)[..., None]
        rimz = np.exp(-((R - 178) / 17) ** 2) * 26; gy, gx = np.gradient(rimz); n = np.stack([-gx, -gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
        bowl = C(44,38,36) * (.35 + 1.0 * np.clip(n @ L, 0, 1))[..., None] + (np.clip(n @ hv, 0, 1) ** 24 * .5)[..., None] * C(255,226,190)
        out = mix(bowl, s, ss(159, 156, R)); al = ss(204, 201, R)
        Image.fromarray((np.dstack([np.clip(out, 0, 1) ** .88, al]) * 255).astype('u1'), 'RGBA').save(OUT / 'molhos' / f'{k}.webp', quality=86)

def coals(w=1800, h=1200):
    r = np.random.default_rng(11); s = 2; ww, hh = w // s, h // s; Y, X = np.mgrid[0:hh, 0:ww].astype(float)
    X2 = X + noise(r, ww, hh, 60, 4) * 26; Y2 = Y + noise(r, ww, hh, 60, 4) * 26
    d1 = np.full((hh, ww), 1e9); d2 = d1.copy(); idv = np.zeros((hh, ww)); P = 78
    for gy in range(-1, hh // P + 2):
        for gx in range(-1, ww // P + 2):
            px, py = (gx + r.random()) * P, (gy + r.random()) * P; d = np.hypot(X2 - px, Y2 - py); m = d < d1
            d2 = np.where(m, d1, np.minimum(d2, d)); idv = np.where(m, r.random(), idv); d1 = np.where(m, d, d1)
    e = d2 - d1; hot = np.clip(.62 + noise(r, ww, hh, 230, 3) * 1.1, .08, 1)
    ht = 30 * np.sqrt(np.clip(e / 34, 0, 1)) + noise(r, ww, hh, 20, 4, .6) * 9; gy, gx = np.gradient(ht)
    dif = np.clip((-gx * -.4 - gy * -.6 + .6) / np.sqrt(gx ** 2 + gy ** 2 + 1), 0, 1)
    hot = hot ** 1.7; glow = np.exp(-e / 7) * hot * .62 + np.exp(-e / 26) * .6 * hot * (.3 + idv)
    glow += ss(.05, .7, noise(r, ww, hh, 30, 5, .65)) * hot * .75; glow *= np.clip(.75 + noise(r, ww, hh, 12, 3) * 1.1, 0, 1.4)
    base = ((.028 + .13 * dif) * (1 + ss(.1, .5, noise(r, ww, hh, 40, 5, .65)) * 1.6))[..., None] * C(255,232,222)
    g = np.clip(glow, 0, 1.3)[..., None]; g = np.concatenate([g * 1.25, g ** 2.0 * .62, g ** 4 * .16], -1)
    rgb = np.clip(base + g, 0, 1); gl = np.dstack([blur(rgb[..., i], 14) for i in range(3)]); rgb = np.clip(rgb + gl * [.5, .22, .05], 0, 1)
    return Image.fromarray((rgb * 255).astype('u1')).resize((w, h), Image.LANCZOS)

def hero():
    from PIL import ImageFilter, ImageDraw
    w, h = 1800, 1200; im = coals(w, h).convert('RGBA')
    bars = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(bars)
    for i, x in enumerate(range(-20, w + 60, 92)):
        for j in range(17):
            t = j / 16; v = max(0, 1 - abs(t - .3) * 1.9); c = (int(26 + 92 * v), int(20 + 66 * v), int(18 + 54 * v)); 
            if t > .82: c = (150, 52, 14)
            d.rectangle([x + j, 0, x + j + 1, h], fill=c + (255,))
    sh = Image.new('RGBA', (w, h)); sh.paste((0, 0, 0, 150), (8, 12), bars.split()[3].crop((0, 0, w - 8, h - 12))); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(9))); im.alpha_composite(bars)
    for n, (k, x, y) in enumerate([('queijo-coalho',300,-110),('carne-pimentao',240,115),('file-frango',340,345),('linguica',235,560),('medalhao-frango',330,775),('carne',240,1010)]):
        s = Image.open(OUT / 'cardapio' / f'{k}.webp').convert('RGBA').resize((1440, 350), Image.LANCZOS).rotate(11 + (n % 3 - 1) * 1.6, Image.BICUBIC, expand=True)
        x, y = x - 60, y - 120
        lay = Image.new('RGBA', (w, h)); lay.paste(s, (x, y), s); shd = Image.new('RGBA', (w, h)); shd.paste((0, 0, 0, 235), (x + 16, y + 34), s.split()[3]); im.alpha_composite(shd.filter(ImageFilter.GaussianBlur(17))); im.alpha_composite(lay)
    im.convert('RGB').save(OUT / 'hero.webp', quality=80, method=6)

if __name__ == '__main__':
    k = sys.argv[1]
    if k == 'molhos': sauces()
    elif k == 'brasa': coals(1600, 900).save(OUT / 'brasa.webp', quality=72, method=6)
    elif k == 'hero': hero()
    else: skewer(k)
