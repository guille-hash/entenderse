"""Modo A (presencia en claro) frente a modo B (presencia aleatorizada), k = 7 en ambos.
Categorías: 5 opciones + «no lo tengo claro» + «sin respuesta cerrada» (SR).
Entre quienes ven la pregunta: 5 % salta; el resto se reparte como resp."""
import math
import numpy as np

def pq(eps, k):
    e = math.exp(eps); return e/(e+k-1), 1/(e+k-1)

def se_cond(theta, n, eps, v, cond):
    k = len(theta); p, q = pq(eps, k)
    P = np.full((k, k), q); np.fill_diagonal(P, p)
    lam = P @ theta
    cov = (np.diag(lam) - np.outer(lam, lam)) / n
    Pi = np.linalg.inv(P); ct = Pi @ cov @ Pi.T
    den = theta[cond].sum(); g = np.zeros(k); g[cond] = -theta[v]/den**2; g[v] += 1/den
    return math.sqrt(g @ ct @ g)

resp = np.array([0.15, 0.20, 0.15, 0.20, 0.15, 0.15])  # 5 opciones + NLTC; opción v=1 con 20 %
skip = 0.05
cond = list(range(6))
print("error típico (pp) de una opción del 20 % entre quienes dan respuesta cerrada")
for a in (1.0, 0.5, 1/6):
    for n in (2000, 10000):
        thA = np.append(resp*(1-skip), skip)                 # modo A: solo quienes la vieron (n*a)
        thB = np.append(resp*(1-skip)*a, 1-(1-skip)*a)       # modo B: todos los donantes
        seA = se_cond(thA, n*a, 2.0, 1, cond)
        seB = se_cond(thB, n, 2.0, 1, cond)
        base = math.sqrt(0.2*0.8/(n*a*(1-skip)))
        print(f"a={a:.2f} n={n:6d}: A={100*seA:5.2f}  B={100*seB:5.2f}  sin ruido={100*base:5.2f}  D_A={(seA/base)**2:5.2f} D_B={(seB/base)**2:5.2f}")
print()
print("donantes por grupo para n_eff 100 / 300 en modo A (n_eff = n*a*(1-skip)/(D*Dw))")
for a in (1.0, 0.5):
    thA = np.append(resp*(1-skip), skip)
    n = 10000
    seA = se_cond(thA, n*a, 2.0, 1, cond)
    D = (seA**2) * n*a*(1-skip) / (0.2*0.8)
    for dw in (1.0, 1.5, 2.0):
        f = D*dw/(a*(1-skip))
        print(f"a={a} D_LDP={D:.2f} Dw={dw}: n100={100*f:6.0f} n300={300*f:6.0f}")
