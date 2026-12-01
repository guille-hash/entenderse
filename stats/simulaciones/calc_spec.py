"""Cálculos de apoyo para spec/datos-publicos.md (1-dic-2026).

k-RR con categoría «sin respuesta» aleatorizada, umbrales, tamaños de muestra
para la tasa de aceptación, intervalos de Wilson y peso de un envío falso.
"""
import math
import numpy as np


def pq(eps, k):
    e = math.exp(eps)
    return e / (e + k - 1), 1.0 / (e + k - 1)


print("=== 1. Parámetros k-RR ===")
for eps, k in ((2, 5), (2, 6), (2, 7), (3, 3), (3, 4), (3, 19)):
    p, q = pq(eps, k)
    print(f"eps={eps} k={k:2d}: p={p:.3f} q={q:.4f} p-q={p-q:.3f} peso_falso=(1-q)/(p-q)={(1-q)/(p-q):.2f}")


def d_ldp(eps, k, pi):
    p, q = pq(eps, k)
    lam = q + pi * (p - q)
    return lam * (1 - lam) / ((p - q) ** 2 * pi * (1 - pi))


print("\n=== 2. Inflación de varianza D_LDP (sin categoría SR) ===")
for k in (5, 6, 7):
    print(f"k={k}: pi=0.2 -> {d_ldp(2, k, 0.2):.2f}; pi=0.5 -> {d_ldp(2, k, 0.5):.2f}")


def se_conditional(theta, n, eps, v, cond_idx):
    """SE (delta) de theta_v / sum(theta[cond_idx]) con k-RR sobre todas las categorías."""
    k = len(theta)
    if eps is None:
        P = np.eye(k)
    else:
        p, q = pq(eps, k)
        P = np.full((k, k), q)
        np.fill_diagonal(P, p)
    lam = P @ theta
    cov_lam = (np.diag(lam) - np.outer(lam, lam)) / n
    Pi = np.linalg.inv(P)
    cov_t = Pi @ cov_lam @ Pi.T
    den = theta[cond_idx].sum()
    g = np.zeros(k)
    g[cond_idx] = -theta[v] / den ** 2
    g[v] += 1 / den
    return math.sqrt(g @ cov_t @ g)


print("\n=== 3. Coste de aleatorizar «sin respuesta» (SR) ===")
# Pregunta con 5 opciones + «no lo tengo claro» (NLTC): distribución entre quienes responden
resp = np.array([0.15, 0.20, 0.15, 0.20, 0.15, 0.15])  # 5 opciones + NLTC
for a in (1.0, 0.5, 1 / 6):
    for n in (2000, 10000):
        # A) SR dentro de la aleatorización: k = 7
        theta = np.append(resp * a, 1 - a)
        se_a = se_conditional(theta, n, 2.0, 1, list(range(6)))
        # B) presencia en claro: k-RR k = 6 sobre quienes respondieron (n*a)
        se_b = se_conditional(resp, n * a, 2.0, 1, list(range(6)))
        # C) sin ruido, presencia en claro
        se_c = math.sqrt(0.2 * 0.8 / (n * a))
        # D_total respecto a sin ruido con n*a
        print(f"a={a:.2f} n={n:6d}: SR aleatorizada {100*se_a:5.2f} pp | presencia en claro {100*se_b:5.2f} pp | sin ruido {100*se_c:5.2f} pp | D_total={(se_a/se_c)**2:5.2f}")

print("\n=== 4. Donantes necesarios por grupo para n_eff >= 100 y >= 300 ===")
for a in (1.0, 0.5, 1 / 6):
    theta = np.append(resp * a, 1 - a)
    n = 10000
    se_a = se_conditional(theta, n, 2.0, 1, list(range(6)))
    d_total_rel_n = (se_a ** 2) * n / (0.2 * 0.8)  # Var = d * pi(1-pi)/n  (n = donantes del grupo)
    for dw in (1.0, 1.5, 2.0):
        n100 = 100 * d_total_rel_n * dw
        n300 = 300 * d_total_rel_n * dw
        print(f"a={a:.2f} D_w={dw}: factor={d_total_rel_n*dw:6.2f} -> n para n_eff 100: {n100:7.0f}; 300: {n300:7.0f}")

print("\n=== 5. Tamaño por variante (dos proporciones, alfa 0,05 bilateral, potencia 0,8) ===")
za, zb = 1.959964, 0.841621
for p1, d in ((0.3, 0.05), (0.3, 0.03), (0.2, 0.05), (0.1, 0.03)):
    for p2 in (p1 - d, p1 + d):
        pb = (p1 + p2) / 2
        n = (za * math.sqrt(2 * pb * (1 - pb)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / d ** 2
        print(f"p1={p1} p2={p2:.2f}: n por variante = {math.ceil(n)}")


def wilson(x, n, z=1.959964):
    ph = x / n
    den = 1 + z * z / n
    c = (ph + z * z / (2 * n)) / den
    h = z * math.sqrt(ph * (1 - ph) / n + z * z / (4 * n * n)) / den
    return c - h, c + h


print("\n=== 6. Intervalo de Wilson para una tasa del 30 % ===")
for n in (20, 50, 300, 1300):
    lo, hi = wilson(round(0.3 * n), n)
    print(f"n={n}: {100*lo:.0f}-{100*hi:.0f} % (semiancho ~{100*(hi-lo)/2:.0f} pp)")

print("\n=== 7. Envenenamiento: 1 % de envíos falsos a una opción con pi=0,2 ===")
for k in (6, 7):
    p, q = pq(2, k)
    w = (1 - q) / (p - q)
    print(f"k={k}: desplazamiento ~ {100*0.01*(w-0.2):.1f} pp (sin ruido {100*0.01*(1-0.2):.1f} pp)")

print("\n=== 8. Días de 2027: veda municipal ===")
import datetime as dt
d = dt.date(2027, 5, 23)
print("votación", d, d.strftime('%A'))
print("decreto (55 días antes)", d - dt.timedelta(days=55), "publicación", d - dt.timedelta(days=54))
conv = d - dt.timedelta(days=54)
print("campaña desde (día 38 tras la convocatoria)", d - dt.timedelta(days=55) + dt.timedelta(days=38), "hasta", d - dt.timedelta(days=2))
print("veda", d - dt.timedelta(days=5), "a", d - dt.timedelta(days=1))
