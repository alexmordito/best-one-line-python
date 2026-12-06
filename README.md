# Best One Line of Python

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/alexmordito/best-one-line-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/alexmordito/best-one-line-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that draws a Sierpinski triangle from a single bitwise
test — no library, no recursion, no data:

```python
print('\n'.join(''.join('██' if (x&y)==0 else '  ' for x in range(32)) for y in range(32)))
```

A cell is filled exactly when `(x & y) == 0`, so a 32-row fractal falls out
of pure integer arithmetic. Run it with `python3` and a Sierpinski triangle
appears. `main.ts` writes this line to `/output/entry.txt`.

## Files

- `main.ts` — the entry program (Node 22, deterministic, stdlib only).
- `LICENSE` — MIT.
