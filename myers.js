// SPDX-License-Identifier: MIT
// Exact greedy Myers search. Coordinates count consumed lines, not last-line indices.
export function editScript(a, b, prefix, suffix) {
  const n = a.length - prefix - suffix;
  const m = b.length - prefix - suffix;
  const reversed = new Uint8Array(n + m);
  let used = 0;
  if (!n || !m) {
    reversed.fill(n ? 1 : 2);
    return reversed;
  }
  const trace = [new Int32Array([0])];
  let distance = 0;
  search: for (let d = 1; d <= n + m; d++) {
    const previous = trace[d - 1];
    const row = new Int32Array(d + 1);
    row.fill(-1);
    trace.push(row);
    for (let j = 0, k = -d; j <= d; j++, k += 2) {
      const left = j ? previous[j - 1] : -1;
      const right = j < d ? previous[j] : -1;
      const deletion = left >= 0 && left < n ? left + 1 : -1;
      const insertion = right >= 0 && right - (k + 1) < m ? right : -1;
      let x = deletion >= insertion ? deletion : insertion;
      if (x < 0) continue;
      let y = x - k;
      while (x < n && y < m && a[prefix + x] === b[prefix + y]) { x++; y++; }
      row[j] = x;
      if (x === n && y === m) { distance = d; break search; }
    }
  }
  let x = n, y = m;
  for (let d = distance; d > 0; d--) {
    const k = x - y;
    const j = (k + d) / 2;
    const previous = trace[d - 1];
    const left = j ? previous[j - 1] : -1;
    const right = j < d ? previous[j] : -1;
    const deletion = left >= 0 && left < n ? left + 1 : -1;
    const insertion = right >= 0 && right - (k + 1) < m ? right : -1;
    const remove = deletion >= insertion;
    const start = remove ? deletion : insertion;
    while (x > start) { reversed[used++] = 0; x--; y--; }
    reversed[used++] = remove ? 1 : 2;
    if (remove) x--; else y--;
  }
  return reversed.subarray(0, used).reverse();
}
