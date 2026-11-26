import { create, all, type MathJsInstance } from 'mathjs';
import type { AngleUnit } from '../types/curriculum';

// Create an isolated mathjs instance so we don't mutate globals
const math: MathJsInstance = create(all, {
  number: 'number',
  precision: 64,
});

export type MemoryVarName = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'X' | 'Y' | 'M' | 'Ans';

export interface CalculatorMemory {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number;
  X: number;
  Y: number;
  M: number;
  Ans: number;
  PreAns?: number;
}

export const DEFAULT_MEMORY: CalculatorMemory = {
  A: 0,
  B: 0,
  C: 0,
  D: 0,
  E: 0,
  F: 0,
  X: 0,
  Y: 0,
  M: 0,
  Ans: 0,
  PreAns: 0,
};

export interface EvalResult {
  ok: boolean;
  numericValue?: number;
  complexValue?: { re: number; im: number };
  decimalDisplay: string;
  exactDisplay: string | null;
  error?: string;
}

export interface SolveResult {
  ok: boolean;
  root?: number;
  residual?: number;
  iterations?: number;
  decimalDisplay: string;
  exactDisplay: string | null;
  error?: string;
}

export interface TableRow {
  x: number;
  fx: number | null;
  gx: number | null;
  fxError?: string;
  gxError?: string;
}

export interface TableResult {
  ok: boolean;
  rows: TableRow[];
  truncated: boolean;
  error?: string;
}

export type VectorData = number[]; // length 2 or 3

export interface StatDataPoint {
  x: number;
  freq: number;
}

export interface OneVarStatsResult {
  ok: boolean;
  n: number;
  mean: number;
  sumX: number;
  sumX2: number;
  popVar: number;
  popStd: number;
  sampleVar: number | null;
  sampleStd: number | null;
  minX: number;
  maxX: number;
  error?: string;
}

export interface PolyRoot {
  re: number;
  im: number;
  decimalText: string;
  exactText: string | null;
}

export interface PolyEqnResult {
  ok: boolean;
  degree: 2 | 3;
  roots: PolyRoot[];
  error?: string;
}

export interface LinearSystemResult {
  ok: boolean;
  status: 'unique' | 'infinite' | 'none' | 'error';
  solutions: Array<{
    variable: string;
    value: number;
    decimalText: string;
    exactText: string | null;
  }>;
  message: string;
}

const MAX_TABLE_ROWS = 60;
const MAX_SUMMATION_TERMS = 5000;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Compute integer GCD
 */
export function integerGcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/**
 * Compute integer LCM
 */
export function integerLcm(a: number, b: number): number {
  const x = Math.abs(Math.round(a));
  const y = Math.abs(Math.round(b));
  if (x === 0 || y === 0) return 0;
  return (x / integerGcd(x, y)) * y;
}

/**
 * Prime factorization (Casio SHIFT + ° ' " -> FACT)
 * e.g. primeFactorization(360) -> "2^3 × 3^2 × 5"
 */
export function primeFactorization(rawVal: number): string {
  if (!Number.isFinite(rawVal) || !Number.isInteger(rawVal)) {
    return 'Math ERROR';
  }
  const absN = Math.abs(rawVal);
  if (absN <= 1) return String(rawVal);
  if (absN > 1e12) return String(rawVal);

  const factors: Array<{ p: number; exp: number }> = [];
  let n = absN;
  let d = 2;
  while (d * d <= n) {
    if (n % d === 0) {
      let exp = 0;
      while (n % d === 0) {
        n /= d;
        exp++;
      }
      factors.push({ p: d, exp });
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (n > 1) {
    factors.push({ p: n, exp: 1 });
  }

  const sign = rawVal < 0 ? '-' : '';
  return (
    sign +
    factors
      .map(({ p, exp }) => (exp === 1 ? `${p}` : `${p}^${exp}`))
      .join(' × ')
  );
}

/**
 * Continued-fraction rational approximation p/q with maxDen
 */
function approximateFraction(value: number, maxDen = 1000, tol = 1e-9): { p: number; q: number } | null {
  if (!Number.isFinite(value)) return null;
  const sign = value < 0 ? -1 : 1;
  const x = Math.abs(value);

  if (Math.abs(x - Math.round(x)) < tol) {
    return { p: sign * Math.round(x), q: 1 };
  }

  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;

  for (let i = 0; i < 30; i++) {
    const a = Math.floor(b);
    const h = a * h1 + h2;
    const k = a * k1 + k2;
    if (k > maxDen) break;
    h2 = h1;
    h1 = h;
    k2 = k1;
    k1 = k;
    if (Math.abs(x - h1 / k1) <= tol * Math.max(1, x)) {
      const g = integerGcd(h1, k1);
      return { p: sign * (h1 / g), q: k1 / g };
    }
    const frac = b - a;
    if (frac < 1e-12) break;
    b = 1 / frac;
  }

  return null;
}

const SQUARE_FREE_RADICALS = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23, 26, 29, 30];

/**
 * Format decimal degrees into DMS (Degrees° Minutes' Seconds")
 */
export function formatDMS(degVal: number): string {
  if (!Number.isFinite(degVal)) return 'Math ERROR';
  const sign = degVal < 0 ? '-' : '';
  const abs = Math.abs(degVal);
  const d = Math.floor(abs);
  const minFloat = (abs - d) * 60;
  const m = Math.floor(minFloat);
  const s = Number(((minFloat - m) * 60).toFixed(2));
  return `${sign}${d}°${m}'${s}"`;
}

/**
 * Format a finite real number into clean Casio decimal string (up to 10 significant digits)
 */
export function formatDecimal(val: number): string {
  if (!Number.isFinite(val)) {
    if (Number.isNaN(val)) return 'Math ERROR';
    return val > 0 ? '∞' : '-∞';
  }
  if (Math.abs(val) < 1e-13) return '0';

  const abs = Math.abs(val);
  if (abs >= 1e10 || abs < 1e-4) {
    const expStr = val.toExponential(8);
    const [mantissa, exponent] = expStr.split('e');
    const cleanMantissa = mantissa.replace(/\.?0+$/, '');
    const expNum = parseInt(exponent, 10);
    return `${cleanMantissa}×10^${expNum}`;
  }

  const fixed = Number(val.toPrecision(10));
  return String(fixed);
}

/**
 * Format a complex number cleanly
 */
export function formatComplex(re: number, im: number): string {
  const cleanRe = Math.abs(re) < 1e-12 ? 0 : re;
  const cleanIm = Math.abs(im) < 1e-12 ? 0 : im;
  if (cleanIm === 0) return formatDecimal(cleanRe);
  const imAbs = Math.abs(cleanIm);
  const imStr = Math.abs(imAbs - 1) < 1e-12 ? 'i' : `${formatDecimal(imAbs)}i`;
  if (cleanRe === 0) {
    return cleanIm < 0 ? `-${imStr}` : imStr;
  }
  const sign = cleanIm < 0 ? ' - ' : ' + ';
  return `${formatDecimal(cleanRe)}${sign}${imStr}`;
}

/**
 * S<=>D exact formatter: detects integers, simple fractions, rational multiples of pi,
 * simple radicals (p*sqrt(n)/q), and simple quadratic surds ((a + b*sqrt(n))/q).
 */
export function toExactForm(val: number): string | null {
  if (!Number.isFinite(val)) return null;
  if (Math.abs(val) < 1e-12) return '0';
  if (Math.abs(val) > 1e7) return null;

  // 1. Simple fraction p/q
  const frac = approximateFraction(val, 500, 1e-9);
  if (frac) {
    if (frac.q === 1) return null;
    return `${frac.p}/${frac.q}`;
  }

  // 2. Rational multiple of pi
  const piRatio = approximateFraction(val / Math.PI, 120, 1e-9);
  if (piRatio && piRatio.p !== 0) {
    const sign = piRatio.p < 0 ? '-' : '';
    const absP = Math.abs(piRatio.p);
    const numStr = absP === 1 ? 'π' : `${absP}π`;
    return piRatio.q === 1 ? `${sign}${numStr}` : `${sign}${numStr}/${piRatio.q}`;
  }

  // 3. Simple radical: (p/q) * sqrt(n)
  for (const n of SQUARE_FREE_RADICALS) {
    const radRatio = approximateFraction(val / Math.sqrt(n), 60, 1e-9);
    if (radRatio && radRatio.p !== 0) {
      const sign = radRatio.p < 0 ? '-' : '';
      const absP = Math.abs(radRatio.p);
      const numStr = absP === 1 ? `√${n}` : `${absP}√${n}`;
      return radRatio.q === 1 ? `${sign}${numStr}` : `${sign}${numStr}/${radRatio.q}`;
    }
  }

  // 4. Quadratic surd: (a + b*sqrt(n)) / q
  for (const n of [2, 3, 5, 6, 7, 10, 13, 17]) {
    const sq = Math.sqrt(n);
    for (let q = 1; q <= 12; q++) {
      const scaled = val * q;
      for (let b = -10; b <= 10; b++) {
        if (b === 0) continue;
        const aCandidate = scaled - b * sq;
        const aRound = Math.round(aCandidate);
        if (aRound !== 0 && Math.abs(aRound) <= 20 && Math.abs(aCandidate - aRound) < 1e-8) {
          const g = integerGcd(integerGcd(aRound, b), q);
          const A = aRound / g;
          const B = b / g;
          const Q = q / g;
          const bAbs = Math.abs(B);
          const bSign = B < 0 ? ' - ' : ' + ';
          const bTerm = bAbs === 1 ? `√${n}` : `${bAbs}√${n}`;
          if (Q === 1) return `${A}${bSign}${bTerm}`;
          return `(${A}${bSign}${bTerm})/${Q}`;
        }
      }
    }
  }

  return null;
}

function balanceParentheses(expr: string): string {
  let open = 0;
  for (const ch of expr) {
    if (ch === '(') open++;
    else if (ch === ')') open = Math.max(0, open - 1);
  }
  return open > 0 ? expr + ')'.repeat(open) : expr;
}

/**
 * Preprocess Casio-style expression into mathjs-compatible expression.
 */
export function preprocessExpression(raw: string): string {
  let expr = raw.trim();
  if (!expr) return '';

  // Normalize display symbols
  expr = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/π/g, 'pi')
    .replace(/³√\(/g, 'cbrt(')
    .replace(/√\(/g, 'sqrt(')
    .replace(/√(\d+(\.\d+)?|[A-Za-z])/g, 'sqrt($1)')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁻¹/g, '^(-1)')
    .replace(/Abs\(/gi, 'abs(')
    .replace(/Conjg\(/gi, 'conjg(')
    .replace(/Arg\(/gi, 'arg(')
    .replace(/GCD\(/gi, 'gcd(')
    .replace(/LCM\(/gi, 'lcm(')
    .replace(/Ceil\(/gi, 'ceil(')
    .replace(/Intg\(/gi, 'floor(')
    .replace(/RanInt\(/gi, 'ranInt(')
    .replace(/Rnd\(/gi, 'rnd(')
    .replace(/Ran#/gi, 'ranNum()')
    .replace(/d\/dx\(/gi, 'deriv(')
    .replace(/∫\(/g, 'int(')
    .replace(/Σ\(/g, 'sigma(')
    .replace(/Π\(/g, 'prod(')
    .replace(/log□\(/g, 'logBase(')
    .replace(/log_\(/g, 'logBase(')
    .replace(/10\^\(/g, '10^(')
    .replace(/e\^\(/g, 'exp(');

  // Percentage: "50%" -> "(50/100)", "(2+3)%" -> "((2+3)/100)"
  expr = expr.replace(/(\d+(?:\.\d+)?|\([^()]+\)|Ans|[A-FMXY])%/g, '($1/100)');

  // Casio infix combinatorics & mod: "5 nCr 2" -> "nCr(5,2)", "17 mod 5" -> "mod(17,5)"
  expr = expr.replace(
    /(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])\s*nCr\s*(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])/g,
    'nCr($1,$2)'
  );
  expr = expr.replace(
    /(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])\s*nPr\s*(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])/g,
    'nPr($1,$2)'
  );
  expr = expr.replace(
    /(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])\s*mod\s*(\d+(?:\.\d+)?|\([^()]+\)|[A-FMXY])/gi,
    'mod($1,$2)'
  );

  // Implicit multiplication
  expr = expr.replace(/(\d)\s*\(/g, '$1*(');
  expr = expr.replace(
    /(\d)\s*(pi|Ans|sin|cos|tan|asin|acos|atan|ln|logBase|log|sqrt|cbrt|nthRoot|abs|conjg|arg|exp|deriv|int|sigma|sum|gcd|lcm|root|rnd|ranNum|[A-FMXYxyei])/g,
    '$1*$2'
  );
  expr = expr.replace(/\)\s*\(/g, ')*(');
  expr = expr.replace(/\)\s*(\d|[A-Za-z])/g, ')*$1');
  expr = expr.replace(/!\s*(\(|\d|[A-Za-z])/g, '!*$1');
  expr = expr.replace(/\b(pi|Ans)\s*\(/g, '$1*(');
  expr = expr.replace(/\b(pi|Ans)\s*([A-FMXYxyi])/g, '$1*$2');
  expr = expr.replace(
    /(?<![A-Za-z])([A-FMXYxy])\s*(?=\(|pi\b|Ans\b|sin\b|cos\b|tan\b|asin\b|acos\b|atan\b|ln\b|log\b|logBase\b|sqrt\b|cbrt\b|nthRoot\b|abs\b|conjg\b|arg\b|exp\b)/g,
    '$1*'
  );

  return balanceParentheses(expr);
}

/**
 * Extract free Casio variables (X, Y, A, B, C, D, E, F, M) present in an expression.
 */
export function extractVariables(
  rawExpr: string
): Array<'X' | 'Y' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'M'> {
  const expr = preprocessExpression(rawExpr);
  const stripped = expr.replace(
    /\b(sin|cos|tan|asin|acos|atan|csc|sec|cot|sinh|cosh|tanh|ln|logBase|log|sqrt|cbrt|nthRoot|abs|conjg|arg|exp|nCr|nPr|deriv|int|sigma|gcd|lcm|root|rnd|ranNum|pi|Ans)\b/g,
    ' '
  );
  const found = new Set<'X' | 'Y' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'M'>();
  const matches = stripped.match(/(?<![A-Za-z])([A-FMXY]|x|y)(?![A-Za-z])/g);
  if (matches) {
    for (const m of matches) {
      const upper = m.toUpperCase();
      if (
        upper === 'X' ||
        upper === 'Y' ||
        upper === 'A' ||
        upper === 'B' ||
        upper === 'C' ||
        upper === 'D' ||
        upper === 'E' ||
        upper === 'F' ||
        upper === 'M'
      ) {
        found.add(upper);
      }
    }
  }
  const order: Array<'X' | 'Y' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'M'> = [
    'X',
    'Y',
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'M',
  ];
  return order.filter((v) => found.has(v));
}

function evalRealAtX(
  expr: string,
  xVal: number,
  angleUnit: AngleUnit,
  memory: CalculatorMemory
): number {
  const res = evaluateExpression(expr, angleUnit, { ...memory, X: xVal });
  if (!res.ok || res.numericValue === undefined || !Number.isFinite(res.numericValue)) {
    return NaN;
  }
  return res.numericValue;
}

/**
 * High-precision Numerical Derivative at x0 using 5-point central difference + Richardson extrapolation.
 */
export function numericalDerivative(
  expr: string,
  x0: number,
  angleUnit: AngleUnit = 'RAD',
  memory: CalculatorMemory = DEFAULT_MEMORY
): number {
  const h = Math.max(1e-5, Math.abs(x0) * 1e-5);
  const f = (x: number) => evalRealAtX(expr, x, angleUnit, memory);

  const fp1 = f(x0 + h);
  const fm1 = f(x0 - h);
  const fp2 = f(x0 + 2 * h);
  const fm2 = f(x0 - 2 * h);

  if (Number.isFinite(fp1) && Number.isFinite(fm1) && Number.isFinite(fp2) && Number.isFinite(fm2)) {
    const d1 = (-fp2 + 8 * fp1 - 8 * fm1 + fm2) / (12 * h);
    const h2 = h / 2;
    const fp1b = f(x0 + h2);
    const fm1b = f(x0 - h2);
    if (Number.isFinite(fp1b) && Number.isFinite(fm1b)) {
      const d2 = (-fp1 + 8 * fp1b - 8 * fm1b + fm1) / (12 * h2);
      return (16 * d2 - d1) / 15;
    }
    return d1;
  }

  if (Number.isFinite(fp1) && Number.isFinite(fm1)) {
    return (fp1 - fm1) / (2 * h);
  }
  const f0 = f(x0);
  if (Number.isFinite(f0) && Number.isFinite(fp1)) return (fp1 - f0) / h;
  if (Number.isFinite(f0) && Number.isFinite(fm1)) return (f0 - fm1) / h;
  return NaN;
}

// Gauss-Kronrod 7-15 nodes and weights on [-1, 1]
const GK15_X = [
  0.0,
  0.2077849550078985,
  0.4058451513773972,
  0.5860872354676911,
  0.7415311855993944,
  0.8648644233597691,
  0.9491079123427585,
  0.9914553711208126,
];

const GK15_W = [
  0.2094821410847278,
  0.2044329400752989,
  0.1903505780647854,
  0.1690047266392679,
  0.1406532597155259,
  0.1047900103222502,
  0.06309209262997855,
  0.02293532201052922,
];

const G7_W = [
  0.4179591836734694,
  0.0,
  0.3818300505051189,
  0.0,
  0.2797053914892766,
  0.0,
  0.1294849661688697,
  0.0,
];

function gk15Panel(f: (x: number) => number, a: number, b: number): { val: number; err: number } {
  const half = 0.5 * (b - a);
  const mid = 0.5 * (a + b);
  const fMid = f(mid);
  if (!Number.isFinite(fMid)) return { val: NaN, err: Infinity };

  let resG = G7_W[0] * fMid;
  let resK = GK15_W[0] * fMid;

  for (let i = 1; i < GK15_X.length; i++) {
    const dx = half * GK15_X[i];
    const f1 = f(mid - dx);
    const f2 = f(mid + dx);
    if (!Number.isFinite(f1) || !Number.isFinite(f2)) {
      return { val: NaN, err: Infinity };
    }
    const fSum = f1 + f2;
    resK += GK15_W[i] * fSum;
    if (G7_W[i] !== 0) resG += G7_W[i] * fSum;
  }

  const valK = resK * half;
  const valG = resG * half;
  return { val: valK, err: Math.abs(valK - valG) };
}

function adaptiveGK15(
  f: (x: number) => number,
  a: number,
  b: number,
  tol: number,
  depth: number
): number {
  const { val, err } = gk15Panel(f, a, b);
  if (!Number.isFinite(val)) return NaN;
  if (err <= tol || depth >= 12) return val;
  const mid = 0.5 * (a + b);
  return (
    adaptiveGK15(f, a, mid, tol * 0.5, depth + 1) +
    adaptiveGK15(f, mid, b, tol * 0.5, depth + 1)
  );
}

/**
 * High-accuracy Numerical Definite Integral: int_a^b f(x) dx using Adaptive Gauss-Kronrod (G7-K15).
 */
export function numericalIntegral(
  expr: string,
  a: number,
  b: number,
  angleUnit: AngleUnit = 'RAD',
  memory: CalculatorMemory = DEFAULT_MEMORY
): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
  if (Math.abs(b - a) < 1e-15) return 0;

  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const f = (x: number) => evalRealAtX(expr, x, angleUnit, memory);
  return sign * adaptiveGK15(f, lo, hi, 1e-10, 0);
}

/**
 * Summation: Σ(expr, start, end) iterating integer X from start to end.
 */
export function numericalSummation(
  expr: string,
  start: number,
  end: number,
  angleUnit: AngleUnit = 'DEG',
  memory: CalculatorMemory = DEFAULT_MEMORY
): number {
  const lo = Math.round(start);
  const hi = Math.round(end);
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi < lo) return NaN;
  if (hi - lo + 1 > MAX_SUMMATION_TERMS) return NaN;

  let total = 0;
  for (let k = lo; k <= hi; k++) {
    const val = evalRealAtX(expr, k, angleUnit, memory);
    if (!Number.isFinite(val)) return NaN;
    total += val;
  }
  return total;
}

/**
 * Product: Π(expr, start, end) iterating integer X from start to end.
 */
export function numericalProduct(
  expr: string,
  start: number,
  end: number,
  angleUnit: AngleUnit = 'DEG',
  memory: CalculatorMemory = DEFAULT_MEMORY
): number {
  const lo = Math.round(start);
  const hi = Math.round(end);
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi < lo) return NaN;
  if (hi - lo + 1 > MAX_SUMMATION_TERMS) return NaN;

  let total = 1;
  for (let k = lo; k <= hi; k++) {
    const val = evalRealAtX(expr, k, angleUnit, memory);
    if (!Number.isFinite(val)) return NaN;
    total *= val;
  }
  return total;
}

function splitTopLevelArgs(inner: string): string[] {
  const args: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) {
      args.push(inner.slice(start, i).trim());
      start = i + 1;
    }
  }
  args.push(inner.slice(start).trim());
  return args;
}

/**
 * Resolve inline `deriv(expr, x0)`, `int(expr, a, b)`, and `sigma/sum(expr, start, end)` calls.
 */
function resolveCalculusCalls(
  expr: string,
  angleUnit: AngleUnit,
  memory: CalculatorMemory
): string {
  let current = expr;
  const fnPattern = /\b(deriv|int|sigma|sum|prod)\(/g;

  for (let guard = 0; guard < 12; guard++) {
    fnPattern.lastIndex = 0;
    const match = fnPattern.exec(current);
    if (!match) break;

    const fnName = match[1];
    const startIdx = match.index;
    const openParenIdx = startIdx + fnName.length;

    let depth = 0;
    let closeIdx = -1;
    for (let i = openParenIdx; i < current.length; i++) {
      if (current[i] === '(') depth++;
      else if (current[i] === ')') {
        depth--;
        if (depth === 0) {
          closeIdx = i;
          break;
        }
      }
    }
    if (closeIdx === -1) break;

    const inner = current.slice(openParenIdx + 1, closeIdx);
    const args = splitTopLevelArgs(inner);

    let computed = NaN;
    if (fnName === 'deriv' && args.length === 2) {
      const x0Res = evaluateExpression(args[1], angleUnit, memory);
      if (x0Res.ok && x0Res.numericValue !== undefined) {
        computed = numericalDerivative(args[0], x0Res.numericValue, angleUnit, memory);
      }
    } else if (fnName === 'int' && args.length === 3) {
      const aRes = evaluateExpression(args[1], angleUnit, memory);
      const bRes = evaluateExpression(args[2], angleUnit, memory);
      if (aRes.ok && bRes.ok && aRes.numericValue !== undefined && bRes.numericValue !== undefined) {
        computed = numericalIntegral(args[0], aRes.numericValue, bRes.numericValue, angleUnit, memory);
      }
    } else if ((fnName === 'sigma' || fnName === 'sum') && args.length === 3) {
      const aRes = evaluateExpression(args[1], angleUnit, memory);
      const bRes = evaluateExpression(args[2], angleUnit, memory);
      if (aRes.ok && bRes.ok && aRes.numericValue !== undefined && bRes.numericValue !== undefined) {
        computed = numericalSummation(args[0], aRes.numericValue, bRes.numericValue, angleUnit, memory);
      }
    } else if (fnName === 'prod' && args.length === 3) {
      const aRes = evaluateExpression(args[1], angleUnit, memory);
      const bRes = evaluateExpression(args[2], angleUnit, memory);
      if (aRes.ok && bRes.ok && aRes.numericValue !== undefined && bRes.numericValue !== undefined) {
        computed = numericalProduct(args[0], aRes.numericValue, bRes.numericValue, angleUnit, memory);
      }
    }

    if (!Number.isFinite(computed)) {
      throw new Error('Math ERROR');
    }

    current = current.slice(0, startIdx) + `(${computed})` + current.slice(closeIdx + 1);
  }

  return current;
}

function buildScope(angleUnit: AngleUnit, memory: CalculatorMemory): Record<string, unknown> {
  const isDeg = angleUnit === 'DEG';

  const toRad = (x: unknown): unknown => (typeof x === 'number' ? (isDeg ? x * DEG_TO_RAD : x) : x);
  const fromRad = (x: unknown): unknown => (typeof x === 'number' ? (isDeg ? x * RAD_TO_DEG : x) : x);

  return {
    // Memory variables (note: lowercase `e` stays Euler's number, `i` stays imaginary unit)
    A: memory.A,
    B: memory.B,
    C: memory.C,
    D: memory.D,
    E: memory.E,
    F: memory.F,
    X: memory.X,
    Y: memory.Y,
    M: memory.M,
    x: memory.X,
    y: memory.Y,
    Ans: memory.Ans,
    PreAns: memory.PreAns ?? 0,

    // Angle-aware trigonometry
    sin: (v: unknown) => math.sin(toRad(v) as number),
    cos: (v: unknown) => math.cos(toRad(v) as number),
    tan: (v: unknown) => {
      if (typeof v === 'number' && isDeg) {
        const mod = ((v % 180) + 180) % 180;
        if (Math.abs(mod - 90) < 1e-11) throw new Error('Math ERROR');
      }
      return math.tan(toRad(v) as number);
    },
    asin: (v: unknown) => fromRad(math.asin(v as number)),
    acos: (v: unknown) => fromRad(math.acos(v as number)),
    atan: (v: unknown) => fromRad(math.atan(v as number)),
    acot: (v: number) => {
      const rad = v === 0 ? Math.PI / 2 : v > 0 ? Math.atan(1 / v) : Math.atan(1 / v) + Math.PI;
      return isDeg ? rad * RAD_TO_DEG : rad;
    },
    csc: (v: unknown) => math.csc(toRad(v) as number),
    sec: (v: unknown) => math.sec(toRad(v) as number),
    cot: (v: unknown) => math.cot(toRad(v) as number),

    // Complex helpers (CMPLX mode)
    conjg: (z: unknown) => math.conj(z as number),
    arg: (z: unknown) => {
      const rad = Number(math.arg(z as number));
      return isDeg ? rad * RAD_TO_DEG : rad;
    },

    // Casio logarithm conventions
    ln: (v: number) => {
      if (typeof v === 'number' && v <= 0) throw new Error('Math ERROR');
      return math.log(v);
    },
    log: (v: number, base?: number) => {
      if (base !== undefined) {
        if (v <= 0 || base <= 0 || base === 1) throw new Error('Math ERROR');
        return Math.log(v) / Math.log(base);
      }
      if (typeof v === 'number' && v <= 0) throw new Error('Math ERROR');
      return math.log10(v);
    },
    logBase: (base: number, val: number) => {
      if (base <= 0 || base === 1 || val <= 0) throw new Error('Math ERROR');
      return Math.log(val) / Math.log(base);
    },

    // Combinatorics & Number theory
    nCr: (n: number, r: number) => {
      if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
        throw new Error('Math ERROR');
      }
      return math.combinations(n, r);
    },
    nPr: (n: number, r: number) => {
      if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
        throw new Error('Math ERROR');
      }
      return math.permutations(n, r);
    },
    gcd: (a: number, b: number) => integerGcd(a, b),
    lcm: (a: number, b: number) => integerLcm(a, b),

    // Root, rounding, random
    root: (n: number, v: number) => math.nthRoot(v, n),
    rnd: (v: number) => Math.round(v * 1e10) / 1e10,
    ranNum: () => Number(Math.random().toFixed(3)),
    ranInt: (a: number, b: number) => {
      const lo = Math.ceil(Math.min(a, b));
      const hi = Math.floor(Math.max(a, b));
      return Math.floor(Math.random() * (hi - lo + 1)) + lo;
    },
  };
}

/**
 * Evaluate a general Casio expression (supports COMP, CMPLX, FACT, Pol, Rec, Σ, d/dx, ∫).
 */
export function evaluateExpression(
  rawExpr: string,
  angleUnit: AngleUnit = 'DEG',
  memory: CalculatorMemory = DEFAULT_MEMORY
): EvalResult {
  try {
    const trimmed = rawExpr.trim();
    if (!trimmed) {
      return { ok: true, numericValue: 0, decimalDisplay: '0', exactDisplay: null };
    }

    // Special Casio Euclidean division with remainder: "a ÷R b"
    if (trimmed.includes('÷R')) {
      const parts = trimmed.split('÷R');
      if (parts.length === 2) {
        const aR = evaluateExpression(parts[0], angleUnit, memory);
        const bR = evaluateExpression(parts[1], angleUnit, memory);
        if (
          aR.ok &&
          bR.ok &&
          aR.numericValue !== undefined &&
          bR.numericValue !== undefined &&
          bR.numericValue !== 0
        ) {
          const q = Math.trunc(aR.numericValue / bR.numericValue);
          const rem = aR.numericValue - q * bR.numericValue;
          return {
            ok: true,
            numericValue: q,
            decimalDisplay: `${formatDecimal(q)}, R=${formatDecimal(rem)}`,
            exactDisplay: null,
          };
        }
      }
      return { ok: false, decimalDisplay: 'Math ERROR', exactDisplay: null, error: 'Math ERROR' };
    }

    // Special Casio display commands: FACT(n), Pol(x, y), Rec(r, theta)
    const factMatch = /^FACT\((.+)\)$/i.exec(trimmed);
    if (factMatch) {
      const innerRes = evaluateExpression(factMatch[1], angleUnit, memory);
      if (!innerRes.ok || innerRes.numericValue === undefined || !Number.isInteger(innerRes.numericValue)) {
        return { ok: false, decimalDisplay: 'Math ERROR', exactDisplay: null, error: 'Math ERROR' };
      }
      const factorStr = primeFactorization(innerRes.numericValue);
      return {
        ok: true,
        numericValue: innerRes.numericValue,
        decimalDisplay: factorStr,
        exactDisplay: factorStr,
      };
    }

    const polMatch = /^Pol\((.+)\)$/i.exec(trimmed);
    if (polMatch) {
      const args = splitTopLevelArgs(polMatch[1]);
      if (args.length === 2) {
        const xR = evaluateExpression(args[0], angleUnit, memory);
        const yR = evaluateExpression(args[1], angleUnit, memory);
        if (xR.ok && yR.ok && xR.numericValue !== undefined && yR.numericValue !== undefined) {
          const r = Math.hypot(xR.numericValue, yR.numericValue);
          const thetaRad = Math.atan2(yR.numericValue, xR.numericValue);
          const theta = angleUnit === 'DEG' ? thetaRad * RAD_TO_DEG : thetaRad;
          const unit = angleUnit === 'DEG' ? '°' : ' rad';
          return {
            ok: true,
            numericValue: r,
            decimalDisplay: `r=${formatDecimal(r)}, θ=${formatDecimal(theta)}${unit}`,
            exactDisplay: null,
          };
        }
      }
      return { ok: false, decimalDisplay: 'Syntax ERROR', exactDisplay: null, error: 'Syntax ERROR' };
    }

    const recMatch = /^Rec\((.+)\)$/i.exec(trimmed);
    if (recMatch) {
      const args = splitTopLevelArgs(recMatch[1]);
      if (args.length === 2) {
        const rR = evaluateExpression(args[0], angleUnit, memory);
        const tR = evaluateExpression(args[1], angleUnit, memory);
        if (rR.ok && tR.ok && rR.numericValue !== undefined && tR.numericValue !== undefined) {
          const rad = angleUnit === 'DEG' ? tR.numericValue * DEG_TO_RAD : tR.numericValue;
          const x = rR.numericValue * Math.cos(rad);
          const y = rR.numericValue * Math.sin(rad);
          return {
            ok: true,
            numericValue: x,
            decimalDisplay: `X=${formatDecimal(x)}, Y=${formatDecimal(y)}`,
            exactDisplay: null,
          };
        }
      }
      return { ok: false, decimalDisplay: 'Syntax ERROR', exactDisplay: null, error: 'Syntax ERROR' };
    }

    const preprocessed = preprocessExpression(trimmed);
    const withCalculus = resolveCalculusCalls(preprocessed, angleUnit, memory);
    const scope = buildScope(angleUnit, memory);
    const rawResult = math.evaluate(withCalculus, scope);

    if (typeof rawResult === 'number') {
      if (!Number.isFinite(rawResult)) {
        return { ok: false, decimalDisplay: 'Math ERROR', exactDisplay: null, error: 'Math ERROR' };
      }
      const clean = Math.abs(rawResult) < 1e-13 ? 0 : rawResult;
      return {
        ok: true,
        numericValue: clean,
        decimalDisplay: formatDecimal(clean),
        exactDisplay: toExactForm(clean),
      };
    }

    if (rawResult && typeof rawResult === 'object' && 're' in rawResult && 'im' in rawResult) {
      const re = Number((rawResult as { re: number }).re);
      const im = Number((rawResult as { im: number }).im);
      if (!Number.isFinite(re) || !Number.isFinite(im)) {
        return { ok: false, decimalDisplay: 'Math ERROR', exactDisplay: null, error: 'Math ERROR' };
      }
      if (Math.abs(im) < 1e-12) {
        const clean = Math.abs(re) < 1e-13 ? 0 : re;
        return {
          ok: true,
          numericValue: clean,
          decimalDisplay: formatDecimal(clean),
          exactDisplay: toExactForm(clean),
        };
      }
      return {
        ok: true,
        complexValue: { re, im },
        decimalDisplay: formatComplex(re, im),
        exactDisplay: null,
      };
    }

    if (typeof rawResult === 'boolean') {
      return {
        ok: true,
        numericValue: rawResult ? 1 : 0,
        decimalDisplay: rawResult ? '1' : '0',
        exactDisplay: null,
      };
    }

    return { ok: false, decimalDisplay: 'Syntax ERROR', exactDisplay: null, error: 'Syntax ERROR' };
  } catch (err) {
    const msg = err instanceof Error && err.message === 'Math ERROR' ? 'Math ERROR' : 'Syntax ERROR';
    return { ok: false, decimalDisplay: msg, exactDisplay: null, error: msg };
  }
}

/**
 * Brent's method root-finder on a verified sign-change bracket [a, b].
 */
function brentRoot(f: (x: number) => number, aInit: number, bInit: number, tol = 1e-11): number | null {
  let a = aInit;
  let b = bInit;
  let fa = f(a);
  let fb = f(b);
  if (!Number.isFinite(fa) || !Number.isFinite(fb)) return null;
  if (Math.abs(fa) < tol) return a;
  if (Math.abs(fb) < tol) return b;
  if (fa * fb > 0) return null;

  let c = a;
  let fc = fa;
  let d = b - a;
  let e = d;

  for (let iter = 0; iter < 100; iter++) {
    if (fb * fc > 0) {
      c = a;
      fc = fa;
      d = b - a;
      e = d;
    }
    if (Math.abs(fc) < Math.abs(fb)) {
      a = b;
      b = c;
      c = a;
      fa = fb;
      fb = fc;
      fc = fa;
    }
    const tol1 = 2 * Number.EPSILON * Math.abs(b) + 0.5 * tol;
    const xm = 0.5 * (c - b);
    if (Math.abs(xm) <= tol1 || Math.abs(fb) < tol) return b;

    if (Math.abs(e) >= tol1 && Math.abs(fa) > Math.abs(fb)) {
      const s = fb / fa;
      let p: number;
      let q: number;
      if (a === c) {
        p = 2 * xm * s;
        q = 1 - s;
      } else {
        const q0 = fa / fc;
        const r = fb / fc;
        p = s * (2 * xm * q0 * (q0 - r) - (b - a) * (r - 1));
        q = (q0 - 1) * (r - 1) * (s - 1);
      }
      if (p > 0) q = -q;
      p = Math.abs(p);
      if (2 * p < Math.min(3 * xm * q - Math.abs(tol1 * q), Math.abs(e * q))) {
        e = d;
        d = p / q;
      } else {
        d = xm;
        e = d;
      }
    } else {
      d = xm;
      e = d;
    }

    a = b;
    fa = fb;
    b += Math.abs(d) > tol1 ? d : xm > 0 ? tol1 : -tol1;
    fb = f(b);
    if (!Number.isFinite(fb)) return null;
  }

  return b;
}

/**
 * SOLVE (SHIFT + CALC): solve f(x) = g(x) or f(x) = 0 around initial guess x0.
 */
export function solveEquation(
  rawEquation: string,
  x0: number = 0,
  angleUnit: AngleUnit = 'DEG',
  memory: CalculatorMemory = DEFAULT_MEMORY
): SolveResult {
  const trimmed = rawEquation.trim();
  if (!trimmed) {
    return { ok: false, decimalDisplay: 'Syntax ERROR', exactDisplay: null, error: 'Empty equation' };
  }

  const parts = trimmed.split('=');
  if (parts.length > 2) {
    return { ok: false, decimalDisplay: 'Syntax ERROR', exactDisplay: null, error: 'Multiple = signs' };
  }
  const targetExpr = parts.length === 2 ? `(${parts[0]})-(${parts[1]})` : trimmed;
  const f = (x: number) => evalRealAtX(targetExpr, x, angleUnit, memory);

  // 1. Damped Newton-Raphson
  let x = x0;
  let fx = f(x);
  if (Number.isFinite(fx)) {
    for (let iter = 1; iter <= 80; iter++) {
      if (Math.abs(fx) < 1e-10) {
        const cleanRoot = Math.abs(x) < 1e-12 ? 0 : x;
        return {
          ok: true,
          root: cleanRoot,
          residual: Math.abs(fx),
          iterations: iter,
          decimalDisplay: formatDecimal(cleanRoot),
          exactDisplay: toExactForm(cleanRoot),
        };
      }

      const h = Math.max(1e-6, Math.abs(x) * 1e-6);
      const fp = f(x + h);
      const fm = f(x - h);
      const df =
        Number.isFinite(fp) && Number.isFinite(fm)
          ? (fp - fm) / (2 * h)
          : Number.isFinite(fp)
            ? (fp - fx) / h
            : NaN;

      if (!Number.isFinite(df) || Math.abs(df) < 1e-13) break;

      const step = fx / df;
      let alpha = 1;
      let nextX = x - step;
      let nextFx = f(nextX);
      for (let bt = 0; bt < 10; bt++) {
        if (Number.isFinite(nextFx) && Math.abs(nextFx) < Math.abs(fx) * 1.05) break;
        alpha *= 0.5;
        nextX = x - alpha * step;
        nextFx = f(nextX);
      }

      if (!Number.isFinite(nextFx)) break;
      const moved = Math.abs(nextX - x);
      x = nextX;
      fx = nextFx;

      if (moved < 1e-11 && Math.abs(fx) < 1e-7) {
        const cleanRoot = Math.abs(x) < 1e-12 ? 0 : x;
        return {
          ok: true,
          root: cleanRoot,
          residual: Math.abs(fx),
          iterations: iter,
          decimalDisplay: formatDecimal(cleanRoot),
          exactDisplay: toExactForm(cleanRoot),
        };
      }
    }
  }

  // 2. Expanding bracket search + Brent's method fallback
  const offsets = [0.05, 0.1, 0.25, 0.5, 1, 2, 4, 8, 15, 30, 60, 120, 250];
  for (const r of offsets) {
    const samples = 16;
    const lo = x0 - r;
    const hi = x0 + r;
    const dx = (hi - lo) / samples;
    let prevX = lo;
    let prevF = f(prevX);

    for (let i = 1; i <= samples; i++) {
      const curX = lo + i * dx;
      const curF = f(curX);
      if (Number.isFinite(prevF) && Number.isFinite(curF)) {
        if (Math.abs(curF) < 1e-10) {
          const cleanRoot = Math.abs(curX) < 1e-12 ? 0 : curX;
          return {
            ok: true,
            root: cleanRoot,
            residual: Math.abs(curF),
            iterations: i,
            decimalDisplay: formatDecimal(cleanRoot),
            exactDisplay: toExactForm(cleanRoot),
          };
        }
        if (prevF * curF < 0) {
          const root = brentRoot(f, prevX, curX);
          if (root !== null) {
            const resid = Math.abs(f(root));
            if (resid < 1e-6) {
              const cleanRoot = Math.abs(root) < 1e-12 ? 0 : root;
              return {
                ok: true,
                root: cleanRoot,
                residual: resid,
                iterations: 50,
                decimalDisplay: formatDecimal(cleanRoot),
                exactDisplay: toExactForm(cleanRoot),
              };
            }
          }
        }
      }
      prevX = curX;
      prevF = curF;
    }
  }

  return {
    ok: false,
    decimalDisplay: "Can't Solve",
    exactDisplay: null,
    error: "Can't Solve (thử giá trị đầu X₀ khác)",
  };
}

/**
 * TABLE mode (MENU 8): evaluate f(x) and optional g(x) from Start to End with Step.
 */
export function generateTable(
  fxExpr: string,
  gxExpr: string,
  start: number,
  end: number,
  step: number,
  angleUnit: AngleUnit = 'DEG',
  memory: CalculatorMemory = DEFAULT_MEMORY
): TableResult {
  if (!fxExpr.trim()) {
    return { ok: false, rows: [], truncated: false, error: 'f(x) không được để trống' };
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(step) || step === 0) {
    return { ok: false, rows: [], truncated: false, error: 'Start / End / Step không hợp lệ' };
  }
  if ((end > start && step < 0) || (end < start && step > 0)) {
    return { ok: false, rows: [], truncated: false, error: 'Dấu của Step không khớp khoảng' };
  }

  const rows: TableRow[] = [];
  const hasGx = gxExpr.trim().length > 0;
  const totalSteps = Math.floor(Math.abs((end - start) / step)) + 1;
  const count = Math.min(totalSteps, MAX_TABLE_ROWS);
  const truncated = totalSteps > MAX_TABLE_ROWS;

  for (let i = 0; i < count; i++) {
    const rawX = start + i * step;
    const x = Math.abs(rawX) < 1e-12 ? 0 : Number(rawX.toPrecision(10));
    const memWithX = { ...memory, X: x };

    const fRes = evaluateExpression(fxExpr, angleUnit, memWithX);
    const gRes = hasGx ? evaluateExpression(gxExpr, angleUnit, memWithX) : null;

    rows.push({
      x,
      fx: fRes.ok && fRes.numericValue !== undefined ? fRes.numericValue : null,
      gx: gRes && gRes.ok && gRes.numericValue !== undefined ? gRes.numericValue : null,
      fxError: fRes.ok ? undefined : fRes.error,
      gxError: gRes && !gRes.ok ? gRes.error : undefined,
    });
  }

  return { ok: true, rows, truncated };
}

/**
 * VECTOR mode (MENU 5) operations
 */
export function vectorMagnitude(v: VectorData): number {
  return Math.sqrt(v.reduce((sum, c) => sum + c * c, 0));
}

export function vectorDot(a: VectorData, b: VectorData): number {
  const len = Math.max(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < len; i++) sum += (a[i] ?? 0) * (b[i] ?? 0);
  return sum;
}

export function vectorCross(a: VectorData, b: VectorData): VectorData {
  const a0 = a[0] ?? 0;
  const a1 = a[1] ?? 0;
  const a2 = a[2] ?? 0;
  const b0 = b[0] ?? 0;
  const b1 = b[1] ?? 0;
  const b2 = b[2] ?? 0;
  return [a1 * b2 - a2 * b1, a2 * b0 - a0 * b2, a0 * b1 - a1 * b0];
}

export function vectorAdd(a: VectorData, b: VectorData): VectorData {
  const len = Math.max(a.length, b.length);
  return Array.from({ length: len }, (_, i) => (a[i] ?? 0) + (b[i] ?? 0));
}

export function vectorSub(a: VectorData, b: VectorData): VectorData {
  const len = Math.max(a.length, b.length);
  return Array.from({ length: len }, (_, i) => (a[i] ?? 0) - (b[i] ?? 0));
}

export function vectorAngle(a: VectorData, b: VectorData, angleUnit: AngleUnit): number | null {
  const magA = vectorMagnitude(a);
  const magB = vectorMagnitude(b);
  if (magA < 1e-13 || magB < 1e-13) return null;
  const cosTheta = Math.max(-1, Math.min(1, vectorDot(a, b) / (magA * magB)));
  const rad = Math.acos(cosTheta);
  return angleUnit === 'DEG' ? rad * RAD_TO_DEG : rad;
}

/**
 * STATISTICS mode (MENU 6): 1-Variable statistics with optional frequency column.
 */
export function computeOneVarStats(points: StatDataPoint[]): OneVarStatsResult {
  const valid = points.filter(
    (p) => Number.isFinite(p.x) && Number.isFinite(p.freq) && p.freq > 0
  );
  if (valid.length === 0) {
    return {
      ok: false,
      n: 0,
      mean: 0,
      sumX: 0,
      sumX2: 0,
      popVar: 0,
      popStd: 0,
      sampleVar: null,
      sampleStd: null,
      minX: 0,
      maxX: 0,
      error: 'Cần ít nhất 1 dòng dữ liệu hợp lệ (Freq > 0)',
    };
  }

  let n = 0;
  let sumX = 0;
  let sumX2 = 0;
  let minX = Infinity;
  let maxX = -Infinity;

  for (const { x, freq } of valid) {
    n += freq;
    sumX += freq * x;
    sumX2 += freq * x * x;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
  }

  const mean = sumX / n;
  let sqDiffSum = 0;
  for (const { x, freq } of valid) {
    const diff = x - mean;
    sqDiffSum += freq * diff * diff;
  }

  const popVar = sqDiffSum / n;
  const popStd = Math.sqrt(Math.max(0, popVar));
  const sampleVar = n > 1 ? sqDiffSum / (n - 1) : null;
  const sampleStd = sampleVar !== null ? Math.sqrt(Math.max(0, sampleVar)) : null;

  return {
    ok: true,
    n,
    mean,
    sumX,
    sumX2,
    popVar,
    popStd,
    sampleVar,
    sampleStd,
    minX,
    maxX,
  };
}

/**
 * EQUATION / FUNC mode (MENU 9): Polynomial Solver (degree 2 & 3, including complex roots)
 */
export function solvePolynomialEquation(degree: 2 | 3, coeffs: number[]): PolyEqnResult {
  const a = coeffs[0] ?? 0;
  if (Math.abs(a) < 1e-13) {
    return { ok: false, degree, roots: [], error: 'Hệ số a phải khác 0' };
  }

  const makeRoot = (re: number, im: number): PolyRoot => {
    const cleanRe = Math.abs(re) < 1e-11 ? 0 : re;
    const cleanIm = Math.abs(im) < 1e-11 ? 0 : im;
    return {
      re: cleanRe,
      im: cleanIm,
      decimalText: formatComplex(cleanRe, cleanIm),
      exactText: cleanIm === 0 ? toExactForm(cleanRe) : null,
    };
  };

  if (degree === 2) {
    const b = coeffs[1] ?? 0;
    const c = coeffs[2] ?? 0;
    const delta = b * b - 4 * a * c;
    if (delta > 1e-12) {
      const sq = Math.sqrt(delta);
      return {
        ok: true,
        degree,
        roots: [makeRoot((-b + sq) / (2 * a), 0), makeRoot((-b - sq) / (2 * a), 0)],
      };
    }
    if (Math.abs(delta) <= 1e-12) {
      return { ok: true, degree, roots: [makeRoot(-b / (2 * a), 0)] };
    }
    const sq = Math.sqrt(-delta);
    const re = -b / (2 * a);
    const im = sq / (2 * Math.abs(a));
    return {
      ok: true,
      degree,
      roots: [makeRoot(re, im), makeRoot(re, -im)],
    };
  }

  // Degree 3: ax^3 + bx^2 + cx + d = 0 -> depressed cubic t^3 + p t + q = 0
  const b = coeffs[1] ?? 0;
  const c = coeffs[2] ?? 0;
  const d = coeffs[3] ?? 0;
  const A = b / a;
  const B = c / a;
  const C = d / a;

  const p = B - (A * A) / 3;
  const q = (2 * A * A * A) / 27 - (A * B) / 3 + C;
  const disc = (q * q) / 4 + (p * p * p) / 27;

  if (disc > 1e-12) {
    // 1 real root + 2 complex conjugate roots
    const sqrtDisc = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sqrtDisc);
    const v = Math.cbrt(-q / 2 - sqrtDisc);
    const x1 = u + v - A / 3;
    const reComp = -(u + v) / 2 - A / 3;
    const imComp = (Math.sqrt(3) / 2) * Math.abs(u - v);
    return {
      ok: true,
      degree,
      roots: [makeRoot(x1, 0), makeRoot(reComp, imComp), makeRoot(reComp, -imComp)],
    };
  }

  if (Math.abs(disc) <= 1e-12) {
    if (Math.abs(q) < 1e-12) {
      return { ok: true, degree, roots: [makeRoot(-A / 3, 0)] };
    }
    const u = Math.cbrt(-q / 2);
    return {
      ok: true,
      degree,
      roots: [makeRoot(2 * u - A / 3, 0), makeRoot(-u - A / 3, 0)],
    };
  }

  // 3 distinct real roots
  const r = Math.sqrt((-p * p * p) / 27);
  const phi = Math.acos(Math.max(-1, Math.min(1, -q / (2 * r))));
  const m = 2 * Math.cbrt(r);
  const r1 = m * Math.cos(phi / 3) - A / 3;
  const r2 = m * Math.cos((phi + 2 * Math.PI) / 3) - A / 3;
  const r3 = m * Math.cos((phi + 4 * Math.PI) / 3) - A / 3;
  const sorted = [r1, r2, r3].sort((u, v) => v - u);
  return {
    ok: true,
    degree,
    roots: sorted.map((val) => makeRoot(val, 0)),
  };
}

/**
 * EQUATION / FUNC mode (MENU 9): Simultaneous Linear Equations (2x2 or 3x3)
 * Input: augmented matrix of size N x (N+1): [[a1, b1, c1], ...]
 */
export function solveLinearSystem(size: 2 | 3, augmented: number[][]): LinearSystemResult {
  const vars = size === 2 ? ['x', 'y'] : ['x', 'y', 'z'];
  // Deep clone matrix
  const M = augmented.slice(0, size).map((row) =>
    Array.from({ length: size + 1 }, (_, j) => (Number.isFinite(row[j]) ? row[j] : 0))
  );

  const EPS = 1e-12;
  let pivotRow = 0;

  for (let col = 0; col < size && pivotRow < size; col++) {
    // Partial pivoting
    let maxRow = pivotRow;
    for (let r = pivotRow + 1; r < size; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) {
        maxRow = r;
      }
    }
    if (Math.abs(M[maxRow][col]) < EPS) continue;

    // Swap rows
    [M[pivotRow], M[maxRow]] = [M[maxRow], M[pivotRow]];

    // Normalize pivot row
    const pivotVal = M[pivotRow][col];
    for (let j = col; j <= size; j++) M[pivotRow][j] /= pivotVal;

    // Eliminate column in all other rows (Gauss-Jordan)
    for (let r = 0; r < size; r++) {
      if (r === pivotRow) continue;
      const factor = M[r][col];
      if (Math.abs(factor) > EPS) {
        for (let j = col; j <= size; j++) {
          M[r][j] -= factor * M[pivotRow][j];
        }
      }
    }
    pivotRow++;
  }

  // Check for inconsistent rows: [0, 0, ..., 0 | nonzero]
  for (let r = 0; r < size; r++) {
    let allZero = true;
    for (let c = 0; c < size; c++) {
      if (Math.abs(M[r][c]) > EPS) {
        allZero = false;
        break;
      }
    }
    if (allZero && Math.abs(M[r][size]) > EPS) {
      return {
        ok: true,
        status: 'none',
        solutions: [],
        message: 'No Solution (Vô nghiệm)',
      };
    }
  }

  if (pivotRow < size) {
    return {
      ok: true,
      status: 'infinite',
      solutions: [],
      message: 'Infinite Solutions (Vô số nghiệm)',
    };
  }

  const solutions = vars.map((variable, idx) => {
    const raw = M[idx][size];
    const clean = Math.abs(raw) < 1e-12 ? 0 : raw;
    return {
      variable,
      value: clean,
      decimalText: formatDecimal(clean),
      exactText: toExactForm(clean),
    };
  });

  return {
    ok: true,
    status: 'unique',
    solutions,
    message: 'Unique Solution',
  };
}
