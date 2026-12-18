'use client';
// Tiny runtime that lets the design's page logic (a class with state + renderVals)
// drive a React component, and turns the design's inline style strings into style objects.
import { useReducer, useRef } from 'react';

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
  }
  setState() {}
}

export function useDC(Logic, props) {
  const ref = useRef(null);
  const [, rerender] = useReducer((x) => x + 1, 0);
  if (!ref.current) {
    const inst = new Logic(props || {});
    inst.setState = function setState(patch) {
      const next = typeof patch === 'function' ? patch(this.state) : patch;
      this.state = { ...this.state, ...next };
      rerender();
    };
    ref.current = inst;
  }
  ref.current.props = props || {};
  return ref.current.renderVals();
}

const cache = new Map();

function splitDecls(str) {
  const out = [];
  let depth = 0;
  let quote = null;
  let cur = '';
  for (const ch of str) {
    if (quote) {
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ';' && depth === 0) {
      out.push(cur);
      cur = '';
      continue;
    }
    cur += ch;
  }
  out.push(cur);
  return out;
}

function propName(p) {
  if (p.startsWith('--')) return p;
  const isVendor = p.startsWith('-');
  const c = p.replace(/^-/, '').replace(/-([a-z])/g, (_, l) => l.toUpperCase());
  return isVendor ? c.charAt(0).toUpperCase() + c.slice(1) : c;
}

export function css(str) {
  if (!str) return undefined;
  if (cache.has(str)) return cache.get(str);
  const obj = {};
  for (const d of splitDecls(str)) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    const k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (k && v) obj[propName(k)] = v;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(str, obj);
  return obj;
}
