import math
import numpy as np

def krr_pq(eps, k):
    e = math.exp(eps)
    return e / (e + k - 1), 1.0 / (e + k - 1)

def se_krr(pi, n, eps, k):
    """SE of the unbiased k-RR estimator (includes sampling variance)."""
    if eps is None:
        return math.sqrt(pi * (1 - pi) / n)
    p, q = krr_pq(eps, k)
    lam = q + pi * (p - q)
    return math.sqrt(lam * (1 - lam) / n) / (p - q)

def se_oue(pi, n, eps):
    """OUE (Wang et al. 2017): p=1/2, q=1/(e^eps+1); total var incl. sampling."""
    p, q = 0.5, 1.0 / (math.exp(eps) + 1)
    lam = q + pi * (p - q)
    return math.sqrt(lam * (1 - lam) / n) / (p - q)

print("=== 1. k-RR k=6, SE in percentage points ===")
for pi in (0.2, 0.5):
    print(f"pi={pi}")
    for eps in (None, 3.0, 2.0, math.log(6), 1.0, 0.5):
        row = []
        for n in (500, 2000, 10000, 50000):
            row.append(100 * se_krr(pi, n, eps, 6))
        lab = 'inf' if eps is None else f"{eps:.2f}"
        p, q = krr_pq(eps, 6) if eps else (1, 0)
        infl = (se_krr(pi, 1, eps, 6) / se_krr(pi, 1, None, 6)) ** 2
        print(f"  eps={lab:>5} p={p:.3f} q={q:.4f} varInfl={infl:5.2f}  " + "  ".join(f"{x:5.2f}" for x in row))

print("\n=== 2. Sampling m of d questions per donor, eps_q each; SE (pp) at pi=0.2 ===")
for d in (40, 120):
    for (m, eq) in ((1, 8.0), (2, 4.0), (4, 2.0), (8, 1.0), (2, 2.0), (4, 1.0), (1, 4.0), (1, 2.0), (d, 2.0), (d, 1.0)):
        row = []
        for n in (500, 2000, 10000, 50000):
            nq = n * m / d
            row.append(100 * se_krr(0.2, nq, eq, 6))
        print(f"  d={d:3d} m={m:3d} eps_q={eq:.1f} total={m*eq:6.1f}  " + "  ".join(f"{x:6.2f}" for x in row))

print("\n=== 3. k-RR vs OUE for large k (SE pp, pi=0.05, n=10000) ===")
for k in (5, 7, 19):
    for eps in (1.0, 2.0, 3.0):
        print(f"  k={k:2d} eps={eps} kRR={100*se_krr(0.05,10000,eps,k):.2f} OUE={100*se_oue(0.05,10000,eps):.2f}  rule 3e^eps+2={3*math.exp(eps)+2:.1f}")

# 4. Cross-tab with both randomized: exact delta-method covariance
def P_matrix(eps, k):
    if eps is None:
        return np.eye(k)
    p, q = krr_pq(eps, k)
    M = np.full((k, k), q)
    np.fill_diagonal(M, p)
    return M  # column j = distribution of report given true j

def crosstab_se(theta, n, eps_y, eps_g, v_index, g_index):
    ky, kg = theta.shape
    M = np.kron(P_matrix(eps_y, ky), P_matrix(eps_g, kg))
    t = theta.reshape(-1)  # order: y major, g minor (matches kron)
    lam = M @ t
    cov_lam = (np.diag(lam) - np.outer(lam, lam)) / n
    Minv = np.linalg.inv(M)
    cov_t = Minv @ cov_lam @ Minv.T
    # conditional pi(v|g) = theta[v,g] / sum_v theta[.,g]
    idx = lambda v, g: v * kg + g
    num = t[idx(v_index, g_index)]
    den = sum(t[idx(v, g_index)] for v in range(ky))
    grad = np.zeros_like(t)
    for v in range(ky):
        grad[idx(v, g_index)] = -num / den**2
    grad[idx(v_index, g_index)] += 1 / den
    return math.sqrt(grad @ cov_t @ grad)

op = np.array([0.15, 0.20, 0.15, 0.20, 0.15, 0.15])
print("\n=== 4. Cross-tab SE (pp) of pi(v=+1 | group), opinion k=6 ===")
groups = {
    'edad4 (16/24/35/25%)': np.array([0.16, 0.24, 0.35, 0.25]),
    'zona NUTS1 7 (Canarias 4.7%)': np.array([0.093, 0.094, 0.145, 0.115, 0.30, 0.206, 0.047]),
}
for gname, gs in groups.items():
    theta = np.outer(op, gs)
    gi = int(np.argmin(gs))
    for n in (2000, 10000, 50000):
        out = []
        for (ey, eg) in ((None, None), (2.0, None), (2.0, 3.0), (2.0, 2.0), (2.0, 1.0)):
            out.append(100 * crosstab_se(theta, n, ey, eg, 3, gi))
        print(f"  {gname:30s} smallest group share={gs[gi]:.3f} n={n:6d}: none={out[0]:.2f} y2={out[1]:.2f} y2g3={out[2]:.2f} y2g2={out[3]:.2f} y2g1={out[4]:.2f}")

# 5. Uniqueness under independence with approximate Spanish margins
def frac_small(margins, n, kmax):
    # probabilities of all cells under independence
    probs = np.array([1.0])
    for m in margins:
        probs = np.outer(probs, np.array(m) / sum(m)).reshape(-1)
    res = {}
    for k in kmax:
        # P(record's cell has < k members incl itself) = sum_c p_c * P(Bin(n-1,p_c) <= k-2)
        tot = 0.0
        for pc in probs:
            if pc == 0:
                continue
            # binomial cdf up to k-2
            s = 0.0
            for j in range(0, k - 1):
                s += math.comb(n - 1, j) * pc**j * (1 - pc)**(n - 1 - j)
            tot += pc * s
        res[k] = tot
    return len(probs), res

age6 = [16, 12, 12, 18, 17, 25]           # 18-29,30-39,40-49,50-59,60-69? (approx) -> 6 bands
age4 = [16, 24, 35, 25]
sex2 = [49, 51]
ccaa19 = [17.9, 2.8, 2.1, 2.5, 4.6, 1.2, 4.3, 5.0, 16.4, 10.9, 2.2, 5.6, 14.5, 3.3, 1.4, 4.6, 0.7, 0.18, 0.18]
zona7 = [9.3, 9.4, 14.5, 11.5, 30.0, 20.6, 4.7]
size5 = [8, 13, 26, 20, 33]
size3 = [20, 40, 40]
edu4 = [15, 25, 26, 34]
edu3 = [40, 26, 34]
emp5 = [52, 6, 22, 6, 14]
emp4 = [52, 6, 22, 20]
hou3 = [75, 19, 6]
designs = {
    'A amplio: edad6 x sexo x CCAA19 x tam5 x estud4 x lab5 x viv3': [age6, sex2, ccaa19, size5, edu4, emp5, hou3],
    'B grueso: edad4 x sexo x zona7 x tam3 x estud3 x lab4 x viv3': [age4, sex2, zona7, size3, edu3, emp4, hou3],
    'C nucleo: edad4 x sexo x zona7 x estud3': [age4, sex2, zona7, edu3],
    'D nucleo+tam: edad4 x sexo x zona7 x tam3 x estud3': [age4, sex2, zona7, size3, edu3],
}
print("\n=== 5. Share of records in cells with <k donors (independence, pop margins) ===")
for name, mg in designs.items():
    for n in (500, 2000, 10000, 50000):
        ncell, res = frac_small(mg, n, (2, 5, 11))
        print(f"  {name[:60]:60s} cells={ncell:7d} n={n:6d}: unique={100*res[2]:5.1f}%  k<5={100*res[5]:5.1f}%  k<11={100*res[11]:5.1f}%")

# 6. Kish deff illustration
def deff_from(pop, samp):
    pop = np.array(pop) / sum(pop); samp = np.array(samp) / sum(samp)
    return float(np.sum(pop**2 / samp))
print("\n=== 6. Kish deff from post-stratification ===")
print("  estudios pop 40/26/34 vs muestra 15/25/60:", round(deff_from([40, 26, 34], [15, 25, 60]), 2))
print("  edad pop 16/24/35/25 vs muestra 30/32/28/10:", round(deff_from([16, 24, 35, 25], [30, 32, 28, 10]), 2))
# joint (independent) cells
pop_j = np.outer(np.array([40, 26, 34]) / 100, np.array([16, 24, 35, 25]) / 100).reshape(-1)
samp_j = np.outer(np.array([15, 25, 60]) / 100, np.array([30, 32, 28, 10]) / 100).reshape(-1)
w = pop_j / samp_j
print("  conjunto estudios x edad: deff=", round(float(np.sum(pop_j**2 / samp_j)), 2), " max/min peso=", round(float(w.max() / w.min()), 1), " peso max rel. media=", round(float(w.max()), 2))

# 7. Shuffle amplification (FMT 2021 Thm 3.1)
def fmt(eps0, n, delta):
    if eps0 > math.log(n / (16 * math.log(2 / delta))):
        return float('nan')
    e = math.exp(eps0)
    return math.log(1 + (e - 1) / (e + 1) * (8 * math.sqrt(e * math.log(4 / delta)) / math.sqrt(n) + 8 * e / n))
print("\n=== 7. Shuffling amplification eps0 -> central eps (delta=1e-6) ===")
for eps0 in (1.0, 2.0, 3.0):
    print("  eps0=", eps0, " ".join(f"n={n}: {fmt(eps0, n, 1e-6):.3f}" for n in (2000, 10000, 50000)))
