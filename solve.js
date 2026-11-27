// SPDX-License-Identifier: MIT
import { editScript } from './myers.js';
import { serialize } from './patch.js';

function lines(text) {
  const result = [];
  let start = 0, end;
  while ((end = text.indexOf('\n', start)) !== -1) {
    result.push(text.slice(start, end + 1));
    start = end + 1;
  }
  if (start < text.length) result.push(text.slice(start));
  return result;
}

export function run(input) {
  if (input === null || typeof input !== 'object' || typeof input.old !== 'string' || typeof input.new !== 'string') {
    throw new TypeError('makefun-diff: the input is { old, new }, two strings');
  }
  const a = lines(input.old), b = lines(input.new);
  let prefix = 0, suffix = 0;
  while (prefix < a.length && prefix < b.length && a[prefix] === b[prefix]) prefix++;
  while (suffix < a.length - prefix && suffix < b.length - prefix && a[a.length - suffix - 1] === b[b.length - suffix - 1]) suffix++;
  return serialize(a, b, editScript(a, b, prefix, suffix), prefix);
}
