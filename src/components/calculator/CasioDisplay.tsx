import React from 'react';
import type { AngleUnit, CalculatorMode } from '../../types/curriculum';
import {
  computeOneVarStats,
  formatDecimal,
  toExactForm,
  vectorAdd,
  vectorAngle,
  vectorCross,
  vectorDot,
  vectorMagnitude,
  vectorSub,
  type CalculatorMemory,
  type LinearSystemResult,
  type MemoryVarName,
  type PolyEqnResult,
  type SolveResult,
  type TableResult,
  type VectorData,
} from '../../utils/mathEngine';
import type { MathCursor, MathSlot } from './mathAst';
import { MathExpressionRenderer } from './MathExpressionRenderer';

export type ActiveOverlay =
  | 'NONE'
  | 'MENU'
  | 'SETUP'
  | 'CALC'
  | 'SOLVE'
  | 'MEMORY'
  | 'CMPLX_OPTN';

export interface CalcOverlayState {
  vars: Array<'X' | 'Y' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'M'>;
  values: Record<string, string>;
  resultText: string | null;
  exactText: string | null;
  error: string | null;
}

export interface SolveOverlayState {
  equation: string;
  x0: string;
  result: SolveResult | null;
}

export interface TableOverlayState {
  fx: string;
  gx: string;
  start: string;
  end: string;
  step: string;
  view: 'setup' | 'table';
  result: TableResult | null;
}

export interface VectorOverlayState {
  dim: 2 | 3;
  vctA: [string, string, string];
  vctB: [string, string, string];
  selectedOp: 'DOT' | 'CROSS' | 'ANGLE' | 'MAG_A' | 'MAG_B' | 'ADD' | 'SUB';
}

export interface StatRowInput {
  x: string;
  freq: string;
}

export interface StatOverlayState {
  rows: StatRowInput[];
  view: 'data' | 'summary';
}

export interface EqnOverlayState {
  subMode: 'SIMUL' | 'POLY';
  polyDegree: 2 | 3;
  polyCoeffs: [string, string, string, string];
  polyResult: PolyEqnResult | null;
  simulSize: 2 | 3;
  simulMatrix: [
    [string, string, string, string],
    [string, string, string, string],
    [string, string, string, string]
  ];
  simulResult: LinearSystemResult | null;
}

interface CasioDisplayProps {
  calcMode: CalculatorMode;
  angleUnit: AngleUnit;
  shiftActive: boolean;
  alphaActive: boolean;
  stoActive: boolean;
  astRoot: MathSlot;
  astCursor: MathCursor;
  expressionText: string;
  lastExpression: string;
  decimalResult: string;
  exactResult: string | null;
  showExact: boolean;
  errorMsg: string | null;
  memory: CalculatorMemory;
  overlay: ActiveOverlay;
  calcState: CalcOverlayState;
  solveState: SolveOverlayState;
  tableState: TableOverlayState;
  vectorState: VectorOverlayState;
  statState: StatOverlayState;
  eqnState: EqnOverlayState;
  compact?: boolean;
  onSelectCursor: (cursor: MathCursor) => void;
  onSetAngleUnit: (unit: AngleUnit) => void;
  onToggleAngleUnit: () => void;
  onToggleOverlay: (ov: ActiveOverlay) => void;
  onSelectMode: (mode: CalculatorMode) => void;
  onCalcValueChange: (varName: string, val: string) => void;
  onRunCalc: () => void;
  onSolveChange: (patch: Partial<SolveOverlayState>) => void;
  onRunSolve: () => void;
  onTableChange: (patch: Partial<TableOverlayState>) => void;
  onRunTable: () => void;
  onVectorChange: (patch: Partial<VectorOverlayState>) => void;
  onStatChange: (patch: Partial<StatOverlayState>) => void;
  onEqnChange: (patch: Partial<EqnOverlayState>) => void;
  onRunEqn: () => void;
  onInsertToken: (token: string, offset?: number) => void;
  onInsertMemoryVar: (v: MemoryVarName) => void;
  onClearMemory: () => void;
  onToggleExact: () => void;
}

function formatDisplayExpr(raw: string): string {
  return raw
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/\bpi\b/g, 'π')
    .replace(/\bsqrt\(/g, '√(')
    .replace(/\bcbrt\(/g, '³√(')
    .replace(/\bderiv\(/g, 'd/dx(')
    .replace(/\bint\(/g, '∫(')
    .replace(/\bsigma\(/g, 'Σ(')
    .replace(/\blogBase\(/g, 'log□(');
}

export const CasioDisplay: React.FC<CasioDisplayProps> = ({
  calcMode,
  angleUnit,
  shiftActive,
  alphaActive,
  stoActive,
  astRoot,
  astCursor,
  expressionText,
  lastExpression,
  decimalResult,
  exactResult,
  showExact,
  errorMsg,
  memory,
  overlay,
  calcState,
  solveState,
  tableState,
  vectorState,
  statState,
  eqnState,
  compact = false,
  onSelectCursor,
  onSetAngleUnit,
  onToggleAngleUnit,
  onToggleOverlay,
  onSelectMode,
  onCalcValueChange,
  onRunCalc,
  onSolveChange,
  onRunSolve,
  onTableChange,
  onRunTable,
  onVectorChange,
  onStatChange,
  onEqnChange,
  onRunEqn,
  onInsertToken,
  onInsertMemoryVar,
  onClearMemory,
  onToggleExact,
}) => {
  const computeVectorOutput = (): { label: string; value: string } => {
    const parseVec = (arr: [string, string, string]): VectorData =>
      arr.slice(0, vectorState.dim).map((s) => {
        const n = Number(s);
        return Number.isFinite(n) ? n : 0;
      });
    const a = parseVec(vectorState.vctA);
    const b = parseVec(vectorState.vctB);
    const fmtVec = (v: VectorData) => `(${v.map((x) => formatDecimal(x)).join(', ')})`;

    switch (vectorState.selectedOp) {
      case 'DOT': {
        const d = vectorDot(a, b);
        return { label: 'VctA · VctB', value: toExactForm(d) ?? formatDecimal(d) };
      }
      case 'CROSS':
        return { label: 'VctA × VctB', value: fmtVec(vectorCross(a, b)) };
      case 'ANGLE': {
        const ang = vectorAngle(a, b, angleUnit);
        if (ang === null) return { label: '∠(A, B)', value: 'Math ERROR' };
        return { label: '∠(A, B)', value: `${formatDecimal(ang)}${angleUnit === 'DEG' ? '°' : ' rad'}` };
      }
      case 'MAG_A': {
        const m = vectorMagnitude(a);
        return { label: '|VctA|', value: showExact && toExactForm(m) ? toExactForm(m)! : formatDecimal(m) };
      }
      case 'MAG_B': {
        const m = vectorMagnitude(b);
        return { label: '|VctB|', value: showExact && toExactForm(m) ? toExactForm(m)! : formatDecimal(m) };
      }
      case 'ADD':
        return { label: 'VctA + VctB', value: fmtVec(vectorAdd(a, b)) };
      case 'SUB':
        return { label: 'VctA − VctB', value: fmtVec(vectorSub(a, b)) };
    }
  };

  const renderMainContent = () => {
    // 1. MENU overlay (all 6 modes)
    if (overlay === 'MENU') {
      const items: Array<{ key: string; mode: CalculatorMode; name: string }> = [
        { key: '1', mode: 'COMP', name: 'Calculate' },
        { key: '2', mode: 'CMPLX', name: 'Complex' },
        { key: '5', mode: 'VECTOR', name: 'Vector' },
        { key: '6', mode: 'STAT', name: 'Statistics' },
        { key: '8', mode: 'TABLE', name: 'Table' },
        { key: '9', mode: 'EQN', name: 'Equation' },
      ];
      return (
        <div className="flex flex-col h-full justify-between">
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-[#2C3A28] border-b border-[#8FA17F] pb-0.5 mb-1">
            <span>MENU — Chọn chế độ (1,2,5,6,8,9)</span>
            <button
              type="button"
              onClick={() => onToggleOverlay('NONE')}
              className="px-1 rounded bg-[#96A885] text-[#1A2417] cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1 flex-1">
            {items.map((item) => {
              const active = calcMode === item.mode;
              return (
                <button
                  key={item.mode}
                  type="button"
                  onClick={() => onSelectMode(item.mode)}
                  className={`flex flex-col items-start justify-center px-1.5 py-0.5 rounded text-left border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#22301E] text-[#DCE8C8] border-[#1A2417]'
                      : 'bg-[#BDCCA8] text-[#1A2417] border-[#96A885] hover:bg-[#AEBE99]'
                  }`}
                >
                  <div className="flex items-center gap-1 text-[10px] font-bold leading-tight">
                    <span className="px-1 rounded bg-black/15 text-[9px]">{item.key}</span>
                    <span className="truncate">{item.name}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 2. SHIFT + MENU (SETUP) overlay
    if (overlay === 'SETUP') {
      return (
        <div className="flex flex-col h-full justify-between text-[10px] font-mono text-[#1A2417]">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5">
            <span className="font-bold uppercase">SETUP — Cài đặt máy</span>
            <button
              type="button"
              onClick={() => onToggleOverlay('NONE')}
              className="text-[9px] px-1 rounded bg-[#96A885] font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="flex items-center justify-between gap-1.5">
            <span className="font-bold">2: Angle Unit</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onSetAngleUnit('DEG')}
                className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                  angleUnit === 'DEG'
                    ? 'bg-[#22301E] text-[#DCE8C8]'
                    : 'bg-[#BDCCA8] border border-[#8FA17F]'
                }`}
              >
                1: Deg (D)
              </button>
              <button
                type="button"
                onClick={() => onSetAngleUnit('RAD')}
                className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                  angleUnit === 'RAD'
                    ? 'bg-[#22301E] text-[#DCE8C8]'
                    : 'bg-[#BDCCA8] border border-[#8FA17F]'
                }`}
              >
                2: Rad (R)
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-1.5 border-t border-[#8FA17F] pt-1">
            <span className="font-bold">Memory (A..F,X,Y,M)</span>
            <button
              type="button"
              onClick={() => {
                onClearMemory();
                onToggleOverlay('NONE');
              }}
              className="px-2 py-0.5 rounded bg-[#22301E] text-[#DCE8C8] font-bold hover:opacity-90 cursor-pointer"
            >
              Reset Memory
            </button>
          </div>
        </div>
      );
    }

    // 3. CMPLX OPTN overlay
    if (overlay === 'CMPLX_OPTN') {
      const items = [
        { label: '1: Arg(z)', token: 'Arg(' },
        { label: '2: Conjg(z)', token: 'Conjg(' },
        { label: '3: Abs(z)', token: 'Abs(' },
        { label: '4: i (đơn vị ảo)', token: 'i' },
      ];
      return (
        <div className="flex flex-col h-full justify-between">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5 mb-1">
            <span className="text-[10px] font-bold text-[#1A2417]">OPTN — Số phức (CMPLX)</span>
            <button
              type="button"
              onClick={() => onToggleOverlay('NONE')}
              className="text-[9px] px-1 rounded bg-[#96A885] text-[#1A2417] font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1 flex-1">
            {items.map((it) => (
              <button
                key={it.label}
                type="button"
                onClick={() => {
                  onToggleOverlay('NONE');
                  onInsertToken(it.token);
                }}
                className="px-1.5 py-1 rounded bg-[#BDCCA8] hover:bg-[#AEBE99] border border-[#96A885] text-left text-[10px] font-mono font-bold text-[#1A2417] cursor-pointer"
              >
                {it.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 4. Memory Inspector overlay
    if (overlay === 'MEMORY') {
      const vars: MemoryVarName[] = ['A', 'B', 'C', 'D', 'E', 'F', 'X', 'Y', 'M', 'Ans'];
      return (
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5 mb-1">
            <span className="text-[9px] font-bold uppercase text-[#1A2417]">RCL / Memory (Click để chèn)</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onClearMemory}
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#22301E] text-[#DCE8C8] cursor-pointer"
              >
                CLR
              </button>
              <button
                type="button"
                onClick={() => onToggleOverlay('NONE')}
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#96A885] text-[#1A2417] font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-0.5 overflow-y-auto flex-1 pr-0.5">
            {vars.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onInsertMemoryVar(v)}
                className="flex items-center justify-between px-1.5 py-0.5 rounded bg-[#BDCCA8] hover:bg-[#AEBE99] border border-[#96A885] text-[10px] font-mono text-[#1A2417] cursor-pointer"
              >
                <span className="font-bold">{v}=</span>
                <span className="truncate ml-1">{formatDecimal(memory[v])}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 5. CALC overlay
    if (overlay === 'CALC') {
      return (
        <div className="flex flex-col h-full justify-between gap-1">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5">
            <span className="text-[10px] font-bold text-[#1A2417] truncate">
              CALC: {formatDisplayExpr(expressionText || '0')}
            </span>
            <button
              type="button"
              onClick={() => onToggleOverlay('NONE')}
              className="text-[9px] px-1 rounded bg-[#96A885] text-[#1A2417] font-bold cursor-pointer"
            >
              ESC
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1 overflow-y-auto max-h-[58px]">
            {calcState.vars.map((v) => (
              <label key={v} className="flex items-center gap-1 text-[10px] font-mono text-[#1A2417]">
                <span className="font-bold w-4">{v}=</span>
                <input
                  type="text"
                  value={calcState.values[v] ?? '0'}
                  onChange={(e) => onCalcValueChange(v, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onRunCalc();
                    }
                  }}
                  className="w-full px-1 py-0.5 text-[10px] bg-[#E3ECD5] border border-[#7E916F] rounded text-[#1A2417] focus:outline-none"
                />
              </label>
            ))}
          </div>
          <div className="flex items-center justify-between gap-1 pt-0.5 border-t border-[#8FA17F]">
            <button
              type="button"
              onClick={onRunCalc}
              className="px-2 py-0.5 rounded bg-[#22301E] text-[#DCE8C8] text-[10px] font-bold hover:opacity-90 cursor-pointer"
            >
              Tính (=)
            </button>
            <div className="text-right font-mono font-bold text-[13px] text-[#111A10] truncate">
              {calcState.error
                ? calcState.error
                : calcState.resultText !== null
                  ? showExact && calcState.exactText
                    ? calcState.exactText
                    : calcState.resultText
                  : '—'}
            </div>
          </div>
        </div>
      );
    }

    // 6. SOLVE overlay (SHIFT + CALC)
    if (overlay === 'SOLVE') {
      return (
        <div className="flex flex-col h-full justify-between gap-1">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5">
            <span className="text-[10px] font-bold text-[#1A2417]">SHIFT+CALC (SOLVE)</span>
            <button
              type="button"
              onClick={() => onToggleOverlay('NONE')}
              className="text-[9px] px-1 rounded bg-[#96A885] text-[#1A2417] font-bold cursor-pointer"
            >
              ESC
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <input
              type="text"
              value={solveState.equation}
              onChange={(e) => onSolveChange({ equation: e.target.value })}
              placeholder="X^2 - 5X + 6 = 0"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onRunSolve();
                }
              }}
              className="w-full px-1.5 py-0.5 text-[10px] font-mono bg-[#E3ECD5] border border-[#7E916F] rounded text-[#1A2417] focus:outline-none"
            />
            <div className="flex items-center gap-1.5">
              <label className="flex items-center gap-1 text-[10px] font-mono text-[#1A2417]">
                <span className="font-bold">X₀=</span>
                <input
                  type="text"
                  value={solveState.x0}
                  onChange={(e) => onSolveChange({ x0: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onRunSolve();
                    }
                  }}
                  className="w-14 px-1 py-0.5 text-[10px] font-mono bg-[#E3ECD5] border border-[#7E916F] rounded text-[#1A2417] focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={onRunSolve}
                className="px-2 py-0.5 rounded bg-[#22301E] text-[#DCE8C8] text-[10px] font-bold hover:opacity-90 cursor-pointer"
              >
                SOLVE (=)
              </button>
              {solveState.result?.ok && (
                <span className="text-[9px] font-mono text-[#2C3A28] ml-auto">
                  L-R={solveState.result.residual !== undefined ? solveState.result.residual.toExponential(1) : '0'}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#8FA17F] pt-0.5 font-mono">
            <span className="text-[10px] font-bold text-[#2C3A28]">X =</span>
            <span className="text-[12px] font-bold text-[#111A10] truncate">
              {solveState.result
                ? solveState.result.ok
                  ? showExact && solveState.result.exactDisplay
                    ? solveState.result.exactDisplay
                    : solveState.result.decimalDisplay
                  : solveState.result.decimalDisplay
                : 'Nhập PT & nhấn SOLVE'}
            </span>
          </div>
        </div>
      );
    }

    // 7. TABLE mode (MENU 8)
    if (calcMode === 'TABLE') {
      if (tableState.view === 'table' && tableState.result) {
        return (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5 mb-0.5">
              <span className="text-[9px] font-bold text-[#1A2417]">
                TABLE ({tableState.result.rows.length} dòng{tableState.result.truncated ? ', max 60' : ''})
              </span>
              <button
                type="button"
                onClick={() => onTableChange({ view: 'setup' })}
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#22301E] text-[#DCE8C8] font-bold cursor-pointer"
              >
                Sửa f(x)
              </button>
            </div>
            <div className="overflow-y-auto flex-1 text-[10px] font-mono">
              <table className="w-full border-collapse text-right">
                <thead className="sticky top-0 bg-[#B6C7A2] text-[#1A2417]">
                  <tr>
                    <th className="px-1 py-0.5 text-left border-b border-[#8FA17F]">x</th>
                    <th className="px-1 py-0.5 border-b border-[#8FA17F]">f(x)</th>
                    {tableState.gx.trim() && <th className="px-1 py-0.5 border-b border-[#8FA17F]">g(x)</th>}
                  </tr>
                </thead>
                <tbody>
                  {tableState.result.rows.map((row, idx) => (
                    <tr key={`${row.x}-${idx}`} className={idx % 2 === 0 ? '' : 'bg-black/[0.04]'}>
                      <td className="px-1 py-0.5 text-left font-bold text-[#1A2417]">{formatDecimal(row.x)}</td>
                      <td className="px-1 py-0.5 text-[#111A10]">{row.fx !== null ? formatDecimal(row.fx) : 'ERR'}</td>
                      {tableState.gx.trim() && (
                        <td className="px-1 py-0.5 text-[#111A10]">{row.gx !== null ? formatDecimal(row.gx) : 'ERR'}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      }

      return (
        <div className="flex flex-col h-full justify-between gap-1 text-[10px] font-mono text-[#1A2417]">
          <div className="grid grid-cols-1 gap-0.5">
            <label className="flex items-center gap-1">
              <span className="font-bold w-8">f(x)=</span>
              <input
                type="text"
                value={tableState.fx}
                onChange={(e) => onTableChange({ fx: e.target.value })}
                placeholder="X^2 - 2X"
                className="flex-1 px-1 py-0.5 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-1">
              <span className="font-bold w-8">g(x)=</span>
              <input
                type="text"
                value={tableState.gx}
                onChange={(e) => onTableChange({ gx: e.target.value })}
                placeholder="(tuỳ chọn)"
                className="flex-1 px-1 py-0.5 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
              />
            </label>
          </div>
          <div className="flex items-center gap-1">
            <label className="flex items-center gap-0.5 flex-1">
              <span className="font-bold">St:</span>
              <input
                type="text"
                value={tableState.start}
                onChange={(e) => onTableChange({ start: e.target.value })}
                className="w-full px-1 py-0.5 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-0.5 flex-1">
              <span className="font-bold">En:</span>
              <input
                type="text"
                value={tableState.end}
                onChange={(e) => onTableChange({ end: e.target.value })}
                className="w-full px-1 py-0.5 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-0.5 flex-1">
              <span className="font-bold">Sp:</span>
              <input
                type="text"
                value={tableState.step}
                onChange={(e) => onTableChange({ step: e.target.value })}
                className="w-full px-1 py-0.5 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={onRunTable}
              className="px-2 py-0.5 rounded bg-[#22301E] text-[#DCE8C8] font-bold hover:opacity-90 cursor-pointer shrink-0"
            >
              Xem
            </button>
          </div>
          {tableState.result?.error && (
            <div className="text-[9px] text-red-900 font-bold">{tableState.result.error}</div>
          )}
        </div>
      );
    }

    // 8. VECTOR mode (MENU 5)
    if (calcMode === 'VECTOR') {
      const vecOut = computeVectorOutput();
      const ops: Array<{ id: VectorOverlayState['selectedOp']; label: string }> = [
        { id: 'DOT', label: 'A·B' },
        { id: 'CROSS', label: 'A×B' },
        { id: 'ANGLE', label: '∠' },
        { id: 'MAG_A', label: '|A|' },
        { id: 'MAG_B', label: '|B|' },
        { id: 'ADD', label: 'A+B' },
        { id: 'SUB', label: 'A-B' },
      ];
      const updateComp = (which: 'vctA' | 'vctB', idx: number, val: string) => {
        const next = [...vectorState[which]] as [string, string, string];
        next[idx] = val;
        onVectorChange({ [which]: next });
      };
      return (
        <div className="flex flex-col h-full justify-between gap-0.5 text-[10px] font-mono text-[#1A2417]">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1">
              <span className="font-bold">A(</span>
              {Array.from({ length: vectorState.dim }).map((_, i) => (
                <input
                  key={`a-${i}`}
                  type="text"
                  value={vectorState.vctA[i]}
                  onChange={(e) => updateComp('vctA', i, e.target.value)}
                  className="w-9 px-1 py-0.2 bg-[#E3ECD5] border border-[#7E916F] rounded text-center text-[10px] focus:outline-none"
                />
              ))}
              <span className="font-bold">)</span>
            </div>
            <button
              type="button"
              onClick={() => onVectorChange({ dim: vectorState.dim === 3 ? 2 : 3 })}
              className="px-1.5 py-0.5 rounded bg-[#96A885] text-[#1A2417] font-bold text-[9px] cursor-pointer"
            >
              {vectorState.dim}D
            </button>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-bold">B(</span>
            {Array.from({ length: vectorState.dim }).map((_, i) => (
              <input
                key={`b-${i}`}
                type="text"
                value={vectorState.vctB[i]}
                onChange={(e) => updateComp('vctB', i, e.target.value)}
                className="w-9 px-1 py-0.2 bg-[#E3ECD5] border border-[#7E916F] rounded text-center text-[10px] focus:outline-none"
              />
            ))}
            <span className="font-bold">)</span>
          </div>
          <div className="flex items-center gap-0.5 flex-wrap">
            {ops.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => onVectorChange({ selectedOp: o.id })}
                className={`px-1 py-0.2 rounded text-[9px] font-bold cursor-pointer ${
                  vectorState.selectedOp === o.id
                    ? 'bg-[#22301E] text-[#DCE8C8]'
                    : 'bg-[#BDCCA8] text-[#1A2417] border border-[#96A885]'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[#8FA17F] pt-0.5">
            <span className="text-[10px] font-bold text-[#2C3A28]">{vecOut.label} =</span>
            <span className="text-[11px] font-bold text-[#111A10] truncate">{vecOut.value}</span>
          </div>
        </div>
      );
    }

    // 9. STATISTICS mode (MENU 6: 1-Variable + Frequency)
    if (calcMode === 'STAT') {
      const parsedPoints = statState.rows.map((r) => ({
        x: Number(r.x),
        freq: r.freq.trim() === '' ? 1 : Number(r.freq),
      }));
      const stats = computeOneVarStats(parsedPoints);

      if (statState.view === 'summary') {
        return (
          <div className="flex flex-col h-full text-[10px] font-mono text-[#1A2417]">
            <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5 mb-0.5">
              <span className="font-bold text-[9px]">1-Variable Calc (MENU 6)</span>
              <button
                type="button"
                onClick={() => onStatChange({ view: 'data' })}
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#22301E] text-[#DCE8C8] font-bold cursor-pointer"
              >
                Sửa bảng
              </button>
            </div>
            {stats.ok ? (
              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 overflow-y-auto flex-1 text-[10px]">
                <div>n = <b>{formatDecimal(stats.n)}</b></div>
                <div>x̄ = <b>{formatDecimal(stats.mean)}</b></div>
                <div>Σx = <b>{formatDecimal(stats.sumX)}</b></div>
                <div>Σx² = <b>{formatDecimal(stats.sumX2)}</b></div>
                <div>σ²x = <b>{formatDecimal(stats.popVar)}</b></div>
                <div>σx = <b>{formatDecimal(stats.popStd)}</b></div>
                <div>sx = <b>{stats.sampleStd !== null ? formatDecimal(stats.sampleStd) : '—'}</b></div>
                <div>min/max: <b>{formatDecimal(stats.minX)}/{formatDecimal(stats.maxX)}</b></div>
              </div>
            ) : (
              <div className="text-red-900 font-bold text-[10px]">{stats.error}</div>
            )}
          </div>
        );
      }

      const updateStatRow = (idx: number, field: 'x' | 'freq', val: string) => {
        const next = statState.rows.map((r, i) => (i === idx ? { ...r, [field]: val } : r));
        onStatChange({ rows: next });
      };

      return (
        <div className="flex flex-col h-full text-[10px] font-mono text-[#1A2417]">
          <div className="flex items-center justify-between border-b border-[#8FA17F] pb-0.5 mb-0.5">
            <span className="font-bold text-[9px]">STAT 1-Var (x | Freq)</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  onStatChange({ rows: [...statState.rows, { x: '', freq: '1' }] })
                }
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#96A885] text-[#1A2417] font-bold cursor-pointer"
              >
                +Dòng
              </button>
              <button
                type="button"
                onClick={() => onStatChange({ view: 'summary' })}
                className="text-[9px] px-1.5 py-0.2 rounded bg-[#22301E] text-[#DCE8C8] font-bold cursor-pointer"
              >
                Kết quả (=)
              </button>
            </div>
          </div>
          <div className="overflow-y-auto flex-1 space-y-0.5 pr-0.5">
            {statState.rows.map((row, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <span className="w-4 text-[9px] opacity-70">{idx + 1}:</span>
                <input
                  type="text"
                  value={row.x}
                  placeholder="x"
                  onChange={(e) => updateStatRow(idx, 'x', e.target.value)}
                  className="flex-1 px-1 py-0.2 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] focus:outline-none"
                />
                <input
                  type="text"
                  value={row.freq}
                  placeholder="f"
                  onChange={(e) => updateStatRow(idx, 'freq', e.target.value)}
                  className="w-12 px-1 py-0.2 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] text-center focus:outline-none"
                />
                {statState.rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onStatChange({ rows: statState.rows.filter((_, i) => i !== idx) })
                    }
                    className="text-[9px] px-1 text-[#7A1C1C] font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 10. EQUATION / FUNC mode (MENU 9: Simul 2x2/3x3 & Poly deg 2/3)
    if (calcMode === 'EQN') {
      const updatePolyCoeff = (idx: number, val: string) => {
        const next = [...eqnState.polyCoeffs] as [string, string, string, string];
        next[idx] = val;
        onEqnChange({ polyCoeffs: next });
      };
      const updateSimulCell = (r: number, c: number, val: string) => {
        const next = eqnState.simulMatrix.map((row, ri) =>
          ri === r
            ? (row.map((cell, ci) => (ci === c ? val : cell)) as [string, string, string, string])
            : row
        ) as EqnOverlayState['simulMatrix'];
        onEqnChange({ simulMatrix: next });
      };

      return (
        <div className="flex flex-col h-full justify-between gap-0.5 text-[10px] font-mono text-[#1A2417]">
          {/* Sub-mode switcher */}
          <div className="flex items-center justify-between gap-1 border-b border-[#8FA17F] pb-0.5">
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => onEqnChange({ subMode: 'POLY' })}
                className={`px-1.5 py-0.2 rounded text-[9px] font-bold cursor-pointer ${
                  eqnState.subMode === 'POLY' ? 'bg-[#22301E] text-[#DCE8C8]' : 'bg-[#BDCCA8] border border-[#96A885]'
                }`}
              >
                2:Poly
              </button>
              <button
                type="button"
                onClick={() => onEqnChange({ subMode: 'SIMUL' })}
                className={`px-1.5 py-0.2 rounded text-[9px] font-bold cursor-pointer ${
                  eqnState.subMode === 'SIMUL' ? 'bg-[#22301E] text-[#DCE8C8]' : 'bg-[#BDCCA8] border border-[#96A885]'
                }`}
              >
                1:Hệ PT
              </button>
              <button
                type="button"
                onClick={() =>
                  eqnState.subMode === 'POLY'
                    ? onEqnChange({ polyDegree: eqnState.polyDegree === 2 ? 3 : 2, polyResult: null })
                    : onEqnChange({ simulSize: eqnState.simulSize === 2 ? 3 : 2, simulResult: null })
                }
                className="px-1.5 py-0.2 rounded bg-[#96A885] text-[9px] font-bold cursor-pointer"
              >
                {eqnState.subMode === 'POLY' ? `Bậc ${eqnState.polyDegree}` : `${eqnState.simulSize} ẩn`}
              </button>
            </div>
            <button
              type="button"
              onClick={onRunEqn}
              className="px-2 py-0.2 rounded bg-[#22301E] text-[#DCE8C8] text-[9px] font-bold cursor-pointer"
            >
              Giải (=)
            </button>
          </div>

          {eqnState.subMode === 'POLY' ? (
            <>
              <div className="flex items-center gap-1">
                {(eqnState.polyDegree === 2 ? ['a', 'b', 'c'] : ['a', 'b', 'c', 'd']).map((lbl, idx) => (
                  <label key={lbl} className="flex items-center gap-0.5 flex-1">
                    <span className="font-bold">{lbl}:</span>
                    <input
                      type="text"
                      value={eqnState.polyCoeffs[idx]}
                      onChange={(e) => updatePolyCoeff(idx, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          onRunEqn();
                        }
                      }}
                      className="w-full px-1 py-0.2 bg-[#E3ECD5] border border-[#7E916F] rounded text-[10px] text-center focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <div className="border-t border-[#8FA17F] pt-0.5 overflow-x-auto whitespace-nowrap">
                {eqnState.polyResult ? (
                  eqnState.polyResult.ok ? (
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[#111A10]">
                      {eqnState.polyResult.roots.map((r, idx) => (
                        <span key={idx}>
                          x{idx + 1}={showExact && r.exactText ? r.exactText : r.decimalText}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-red-900 font-bold">{eqnState.polyResult.error}</span>
                  )
                ) : (
                  <span className="text-[9px] opacity-80">
                    {eqnState.polyDegree === 2 ? 'ax² + bx + c = 0' : 'ax³ + bx² + cx + d = 0'}
                  </span>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="space-y-0.5 overflow-y-auto max-h-[48px]">
                {Array.from({ length: eqnState.simulSize }).map((_, r) => (
                  <div key={r} className="flex items-center gap-0.5">
                    {Array.from({ length: eqnState.simulSize + 1 }).map((__, c) => (
                      <React.Fragment key={c}>
                        {c === eqnState.simulSize && <span className="font-bold text-[9px]">=</span>}
                        <input
                          type="text"
                          value={eqnState.simulMatrix[r][c]}
                          onChange={(e) => updateSimulCell(r, c, e.target.value)}
                          className="w-full px-0.5 py-0.1 bg-[#E3ECD5] border border-[#7E916F] rounded text-[9px] text-center focus:outline-none"
                        />
                      </React.Fragment>
                    ))}
                  </div>
                ))}
              </div>
              <div className="border-t border-[#8FA17F] pt-0.5 truncate text-[10px] font-bold text-[#111A10]">
                {eqnState.simulResult
                  ? eqnState.simulResult.status === 'unique'
                    ? eqnState.simulResult.solutions
                        .map((s) => `${s.variable}=${showExact && s.exactText ? s.exactText : s.decimalText}`)
                        .join(' ; ')
                    : eqnState.simulResult.message
                  : `Hệ ${eqnState.simulSize} PT bậc nhất — nhấn Giải`}
              </div>
            </>
          )}
        </div>
      );
    }

    // 11. Standard COMP & CMPLX TRUE 2D Natural Display (MathIO)
    const displayResult = errorMsg
      ? errorMsg
      : showExact && exactResult
        ? exactResult
        : decimalResult;

    return (
      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col flex-1 min-h-0">
          {lastExpression && (
            <div className="text-[9.5px] font-mono text-[#3F513A] truncate leading-tight opacity-75 mb-0.5">
              {formatDisplayExpr(lastExpression)}
            </div>
          )}
          <div className="flex-1 min-h-0 overflow-auto py-0.5 flex items-center">
            <MathExpressionRenderer
              root={astRoot}
              cursor={astCursor}
              onSelectCursor={onSelectCursor}
            />
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 pt-0.5 border-t border-[#A6B796]/60 shrink-0">
          <div className="flex items-center gap-1">
            {exactResult && !errorMsg && (
              <button
                type="button"
                onClick={onToggleExact}
                title="Chuyển đổi Phân số/Căn ⇔ Thập phân (S⇔D)"
                className="text-[9px] font-mono font-bold px-1 py-0.2 rounded bg-[#22301E]/15 text-[#1A2417] hover:bg-[#22301E]/25 cursor-pointer"
              >
                {showExact ? 'EXACT' : 'DEC'} ⇔
              </button>
            )}
            {calcMode === 'CMPLX' && (
              <span className="text-[9px] font-mono font-bold px-1 rounded bg-[#22301E]/10 text-[#1A2417]">
                i
              </span>
            )}
          </div>
          <div
            className={`font-mono font-bold text-right truncate ${
              errorMsg ? 'text-[13px] text-[#7A1C1C]' : 'text-[19px] leading-none text-[#0F170E]'
            }`}
          >
            {displayResult}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`rounded-lg border-2 border-[#343A42] bg-[#C8D6B5] shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)] px-2.5 py-1.5 flex flex-col select-none ${
        compact ? 'h-[124px]' : 'h-[140px]'
      }`}
    >
      {/* Status Bar */}
      <div className="flex items-center justify-between text-[9px] font-mono font-bold tracking-tight text-[#1E2B1B] pb-1 mb-1 border-b border-[#9FB08E]">
        <div className="flex items-center gap-1">
          <span
            className={`px-1 rounded-xs transition-opacity ${
              shiftActive ? 'bg-[#1A2417] text-[#FACC15]' : 'opacity-20'
            }`}
          >
            S
          </span>
          <span
            className={`px-1 rounded-xs transition-opacity ${
              alphaActive ? 'bg-[#1A2417] text-[#F87171]' : 'opacity-20'
            }`}
          >
            A
          </span>
          <span
            className={`px-1 rounded-xs transition-opacity ${
              stoActive ? 'bg-[#1A2417] text-[#93C5FD]' : 'opacity-20'
            }`}
          >
            STO
          </span>
          <button
            type="button"
            onClick={onToggleAngleUnit}
            title="Chuyển đổi Độ (D) / Radian (R) — hoặc SHIFT + MENU"
            className="px-1 rounded-xs bg-[#1A2417] text-[#D8E5C4] hover:opacity-85 cursor-pointer"
          >
            {angleUnit === 'DEG' ? 'D' : 'R'}
          </button>
          <span className="px-1 rounded-xs border border-[#4E6148] text-[8px]">Math</span>
          {calcMode === 'CMPLX' && (
            <span className="px-1 rounded-xs bg-[#1A2417] text-[#93C5FD] text-[8px]">i</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleOverlay(overlay === 'MEMORY' ? 'NONE' : 'MEMORY')}
            title="Xem bộ nhớ biến A–F, X, Y, M, Ans"
            className={`px-1 rounded-xs cursor-pointer ${
              overlay === 'MEMORY'
                ? 'bg-[#1A2417] text-[#D8E5C4]'
                : 'bg-[#A6B895] text-[#1A2417] hover:bg-[#96A885]'
            }`}
          >
            M
          </button>
          <button
            type="button"
            onClick={() => onToggleOverlay(overlay === 'MENU' ? 'NONE' : 'MENU')}
            title="Mở MENU chế độ"
            className="px-1.5 rounded-xs bg-[#22301E] text-[#D8E5C4] uppercase cursor-pointer hover:opacity-90"
          >
            {calcMode}
          </button>
        </div>
      </div>

      {/* Main LCD Area */}
      <div className="flex-1 min-h-0">{renderMainContent()}</div>
    </div>
  );
};
