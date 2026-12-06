import { mkdirSync, writeFileSync } from "node:fs";

// Best One Line of Python — a single line that draws a Sierpinski triangle
// from one bitwise test: a cell is filled exactly when (x & y) == 0.
// A 32-row fractal falls out of pure integer arithmetic, no library, no
// recursion, no data. Verified with python3: prints the triangle.
const entry =
  "print('\\n'.join(''.join('██' if (x&y)==0 else '  ' for x in range(32)) for y in range(32)))";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
