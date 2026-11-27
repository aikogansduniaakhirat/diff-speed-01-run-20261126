// SPDX-License-Identifier: MIT
function line(op, text) {
  return text.charCodeAt(text.length - 1) === 10 ? op + text : op + text + '\n%\n';
}

export function serialize(a, b, script, prefix) {
  const changes = [];
  let old = prefix, neu = prefix, deleted = 0, inserted = 0, current;
  for (let i = 0; i < script.length; i++) {
    const op = script[i];
    if (op === 0) { old++; neu++; current = undefined; continue; }
    if (!current) { current = { old, neu, del: 0, ins: 0 }; changes.push(current); }
    if (op === 1) { current.del++; old++; deleted++; }
    else { current.ins++; neu++; inserted++; }
  }
  const output = [''];
  let hunks = 0;
  for (let i = 0; i < changes.length;) {
    const first = changes[i];
    let end = i + 1;
    while (end < changes.length && changes[end].old - changes[end - 1].old - changes[end - 1].del <= 6) end++;
    const last = changes[end - 1];
    const startOld = Math.max(0, first.old - 3);
    const startNew = first.neu - first.old + startOld;
    const trailing = Math.min(3, a.length - last.old - last.del);
    const endOld = last.old + last.del + trailing;
    const endNew = last.neu + last.ins + trailing;
    output.push(`@ ${startOld + 1} ${endOld - startOld} ${startNew + 1} ${endNew - startNew}\n`);
    let at = startOld;
    for (; i < end; i++) {
      const c = changes[i];
      for (; at < c.old; at++) output.push(line('=', a[at]));
      for (let j = 0; j < c.del; j++) output.push(line('-', a[c.old + j]));
      for (let j = 0; j < c.ins; j++) output.push(line('+', b[c.neu + j]));
      at = c.old + c.del;
    }
    for (; at < endOld; at++) output.push(line('=', a[at]));
    hunks++;
  }
  output[0] = `makefun-diff/1 old=${a.length} new=${b.length} hunks=${hunks} deleted=${deleted} inserted=${inserted}\n`;
  return output.join('');
}
