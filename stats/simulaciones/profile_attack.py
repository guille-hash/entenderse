import math
import numpy as np

rng = np.random.default_rng(20261201)
VALS = np.array([-2, -1, 0, 1, 2])  # category 5 = "no lo tengo claro"

def simulate(n_people, m_q, eps):
    a = rng.uniform(-2, 2, n_people)
    lat = a[:, None] + rng.normal(0, 0.7, (n_people, m_q))
    ans = np.clip(np.rint(lat), -2, 2).astype(int) + 2  # 0..4
    ns = rng.random((n_people, m_q)) < 0.08
    ans[ns] = 5
    if eps is not None:
        k = 6
        e = math.exp(eps)
        p = e / (e + k - 1)
        keep = rng.random((n_people, m_q)) < p
        other = rng.integers(0, k - 1, (n_people, m_q))
        other = other + (other >= ans)  # uniform over the other k-1 categories
        ans = np.where(keep, ans, other)
    num = np.where(ans < 5, ans - 2, np.nan)
    est = np.nanmean(num, axis=1)
    est = np.nan_to_num(est, nan=0.0)
    return a, est

for m_q in (4, 12):
    for eps in (None, 3.0, 2.0, 1.0):
        a, est = simulate(200000, m_q, eps)
        r = np.corrcoef(a, est)[0, 1]
        strong = np.abs(a) >= 1
        acc = np.mean(np.sign(est[strong]) == np.sign(a[strong]))
        # best linear calibration RMSE (attacker can calibrate by simulation)
        A = np.vstack([est, np.ones_like(est)]).T
        coef, *_ = np.linalg.lstsq(A, a, rcond=None)
        rmse = math.sqrt(np.mean((A @ coef - a) ** 2))
        lab = 'sin ruido' if eps is None else f'eps={eps}'
        print(f"preguntas/eje={m_q:2d} {lab:10s} r={r:.2f}  acierto signo (|a|>=1)={100*acc:.0f}%  RMSE calibrado={rmse:.2f} (escala -2..2)")
