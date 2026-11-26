import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { AngleUnit, CalculatorMode, Casio580VNXProps } from '../../types/curriculum';
import {
  DEFAULT_MEMORY,
  evaluateExpression,
  extractVariables,
  formatDMS,
  generateTable,
  primeFactorization,
  solveEquation,
  solveLinearSystem,
  solvePolynomialEquation,
  type CalculatorMemory,
  type MemoryVarName,
} from '../../utils/mathEngine';
import {
  CasioDisplay,
  type ActiveOverlay,
  type CalcOverlayState,
  type EqnOverlayState,
  type SolveOverlayState,
  type StatOverlayState,
  type TableOverlayState,
  type VectorOverlayState,
} from './CasioDisplay';
import {
  astToMathString,
  createEmptyAstState,
  createTextNode,
  deleteBackward,
  insertFraction,
  insertPower,
  insertPresetBasePower,
  insertTemplate,
  insertTextToken,
  isAstEmpty,
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
  type AstEditorState,
  type MathCursor,
} from './mathAst';

interface KeyButtonProps {
  primary: React.ReactNode;
  shiftLabel?: string;
  alphaLabel?: string;
  variant?: 'func' | 'num' | 'op' | 'blue' | 'shift' | 'alpha' | 'meta';
  active?: boolean;
  compact?: boolean;
  onClick: () => void;
  title?: string;
}

const KeyButton: React.FC<KeyButtonProps> = ({
  primary,
  shiftLabel,
  alphaLabel,
  variant = 'func',
  active = false,
  compact = false,
  onClick,
  title,
}) => {
  const baseStyle =
    variant === 'num'
      ? 'bg-[#E5E7EB] hover:bg-[#F3F4F6] text-[#111827] border-b-[3px] border-[#9CA3AF] font-bold text-[12px]'
      : variant === 'op'
        ? 'bg-[#374151] hover:bg-[#4B5563] text-white border-b-[3px] border-[#1F2937] font-bold text-[13px]'
        : variant === 'blue'
          ? 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white border-b-[3px] border-[#1E3A8A] font-bold text-[11px]'
          : variant === 'shift'
            ? active
              ? 'bg-[#F59E0B] text-[#111827] border-b-[2px] border-[#B45309] font-extrabold text-[9px] ring-2 ring-[#FDE047]'
              : 'bg-[#2A2F38] hover:bg-[#373E49] text-[#FBBF24] border-b-[3px] border-[#111317] font-bold text-[9px]'
            : variant === 'alpha'
              ? active
                ? 'bg-[#EF4444] text-white border-b-[2px] border-[#991B1B] font-extrabold text-[9px] ring-2 ring-[#FCA5A5]'
                : 'bg-[#2A2F38] hover:bg-[#373E49] text-[#F87171] border-b-[3px] border-[#111317] font-bold text-[9px]'
              : variant === 'meta'
                ? 'bg-[#2A2F38] hover:bg-[#373E49] text-[#E5E7EB] border-b-[3px] border-[#111317] font-bold text-[9px]'
                : 'bg-[#222730] hover:bg-[#2E3542] text-[#F9FAFB] border-b-[3px] border-[#0F1115] font-semibold text-[10px]';

  const heightCls =
    variant === 'num' || variant === 'op' || variant === 'blue'
      ? compact
        ? 'h-[27px]'
        : 'h-[30px]'
      : compact
        ? 'h-[22px]'
        : 'h-[25px]';

  return (
    <div className="flex flex-col items-center">
      {/* Visible Yellow SHIFT (top-left) & Red ALPHA (top-right) secondary labels */}
      <div className="flex items-center justify-between w-full px-0.5 h-[10px] leading-none text-[7.5px] font-mono select-none">
        <span className="text-[#FBBF24] font-bold truncate">{shiftLabel ?? ''}</span>
        <span className="text-[#F87171] font-bold truncate">{alphaLabel ?? ''}</span>
      </div>
      <button
        type="button"
        title={title}
        onClick={onClick}
        className={`w-full ${heightCls} rounded-md flex items-center justify-center shadow-xs active:translate-y-[1px] active:border-b-[1px] transition-all cursor-pointer select-none ${baseStyle}`}
      >
        {primary}
      </button>
    </div>
  );
};

export const Casio580VNX: React.FC<Casio580VNXProps> = ({
  mode = 'embedded',
  initialCalculatorMode = 'COMP',
  initialAngleUnit = 'DEG',
  onModeChange,
  className = '',
}) => {
  const compact = mode === 'floating';
  const containerRef = useRef<HTMLDivElement>(null);

  const [calcMode, setCalcMode] = useState<CalculatorMode>(initialCalculatorMode);
  const [angleUnit, setAngleUnit] = useState<AngleUnit>(initialAngleUnit);
  const [shiftActive, setShiftActive] = useState(false);
  const [alphaActive, setAlphaActive] = useState(false);
  const [stoActive, setStoActive] = useState(false);

  // TRUE 2D Natural Display (MathIO) AST state
  const [astState, setAstState] = useState<AstEditorState>(() => createEmptyAstState());
  const [prevAstSnapshot, setPrevAstSnapshot] = useState<AstEditorState | null>(null);
  const [lastExpression, setLastExpression] = useState('');
  const [decimalResult, setDecimalResult] = useState('0');
  const [exactResult, setExactResult] = useState<string | null>(null);
  const [showExact, setShowExact] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<AstEditorState[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [memory, setMemory] = useState<CalculatorMemory>(DEFAULT_MEMORY);
  const [justEvaluated, setJustEvaluated] = useState(false);

  const [overlay, setOverlay] = useState<ActiveOverlay>('NONE');

  const [calcState, setCalcState] = useState<CalcOverlayState>({
    vars: ['X'],
    values: { X: '0' },
    resultText: null,
    exactText: null,
    error: null,
  });

  const [solveState, setSolveState] = useState<SolveOverlayState>({
    equation: 'X^2 - 5X + 6 = 0',
    x0: '0',
    result: null,
  });

  const [tableState, setTableState] = useState<TableOverlayState>({
    fx: 'X^2 - 2X',
    gx: '',
    start: '-2',
    end: '4',
    step: '1',
    view: 'setup',
    result: null,
  });

  const [vectorState, setVectorState] = useState<VectorOverlayState>({
    dim: 3,
    vctA: ['1', '2', '3'],
    vctB: ['4', '-1', '2'],
    selectedOp: 'DOT',
  });

  const [statState, setStatState] = useState<StatOverlayState>({
    rows: [
      { x: '5', freq: '2' },
      { x: '7', freq: '5' },
      { x: '9', freq: '3' },
    ],
    view: 'data',
  });

  const [eqnState, setEqnState] = useState<EqnOverlayState>({
    subMode: 'POLY',
    polyDegree: 2,
    polyCoeffs: ['1', '-5', '6', '0'],
    polyResult: null,
    simulSize: 2,
    simulMatrix: [
      ['1', '1', '5', '0'],
      ['2', '-1', '1', '0'],
      ['0', '0', '1', '0'],
    ],
    simulResult: null,
  });

  useEffect(() => {
    setCalcMode(initialCalculatorMode);
    setOverlay('NONE');
  }, [initialCalculatorMode]);

  const clearModifiers = useCallback(() => {
    setShiftActive(false);
    setAlphaActive(false);
    setStoActive(false);
  }, []);

  const handleSelectMode = useCallback(
    (nextMode: CalculatorMode) => {
      setCalcMode(nextMode);
      setOverlay('NONE');
      clearModifiers();
      onModeChange?.(nextMode);
    },
    [clearModifiers, onModeChange]
  );

  const prepareCompMode = useCallback(() => {
    if (overlay === 'MENU' || overlay === 'SETUP' || overlay === 'MEMORY' || overlay === 'CMPLX_OPTN') {
      setOverlay('NONE');
    }
    if (calcMode !== 'COMP' && calcMode !== 'CMPLX') {
      handleSelectMode('COMP');
    }
    setErrorMsg(null);
    clearModifiers();
  }, [calcMode, clearModifiers, handleSelectMode, overlay]);

  const applyAstEdit = useCallback(
    (transform: (s: AstEditorState) => AstEditorState, continueFromAns = false) => {
      prepareCompMode();
      setAstState((prev) => {
        setPrevAstSnapshot(prev);
        if (justEvaluated) {
          setJustEvaluated(false);
          if (continueFromAns) {
            const ansSeed: AstEditorState = {
              root: [createTextNode('Ans')],
              cursor: { slotPath: [], index: 1 },
            };
            return transform(ansSeed);
          }
          return transform(createEmptyAstState());
        }
        return transform(prev);
      });
    },
    [justEvaluated, prepareCompMode]
  );

  const insertToken = useCallback(
    (token: string) => {
      const isBinaryOp = ['+', '-', '*', '/', ' nCr ', ' nPr ', ' mod ', ' ÷R '].includes(token);
      applyAstEdit((s) => insertTextToken(s, token), isBinaryOp);
    },
    [applyAstEdit]
  );

  const handleSelectCursor = useCallback((cursor: MathCursor) => {
    setAstState((prev) => ({ ...prev, cursor }));
    setJustEvaluated(false);
  }, []);

  const currentExprText = astToMathString(astState.root);

  const handleStoreToVar = useCallback(
    (varName: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'X' | 'Y' | 'M') => {
      let valToStore = memory.Ans;
      if (!isAstEmpty(astState.root)) {
        const expr = astToMathString(astState.root);
        const res = evaluateExpression(expr, angleUnit, memory);
        if (res.ok && res.numericValue !== undefined) {
          valToStore = res.numericValue;
          setDecimalResult(res.decimalDisplay);
          setExactResult(res.exactDisplay);
          setLastExpression(`${expr} → ${varName}`);
        } else {
          setErrorMsg(res.error ?? 'Syntax ERROR');
          clearModifiers();
          return;
        }
      }
      setMemory((prev) => ({ ...prev, [varName]: valToStore, PreAns: prev.Ans, Ans: valToStore }));
      setLastExpression(`Ans → ${varName}`);
      setJustEvaluated(true);
      clearModifiers();
    },
    [angleUnit, astState.root, clearModifiers, memory]
  );

  const handleMPlusMinus = useCallback(
    (sign: 1 | -1) => {
      let delta = memory.Ans;
      if (!isAstEmpty(astState.root)) {
        const expr = astToMathString(astState.root);
        const res = evaluateExpression(expr, angleUnit, memory);
        if (res.ok && res.numericValue !== undefined) {
          delta = res.numericValue;
          setDecimalResult(res.decimalDisplay);
          setExactResult(res.exactDisplay);
        } else {
          setErrorMsg(res.error ?? 'Syntax ERROR');
          clearModifiers();
          return;
        }
      }
      setMemory((prev) => ({ ...prev, M: prev.M + sign * delta, PreAns: prev.Ans, Ans: delta }));
      setLastExpression(sign > 0 ? 'M + Ans → M' : 'M − Ans → M');
      setJustEvaluated(true);
      clearModifiers();
    },
    [angleUnit, astState.root, clearModifiers, memory]
  );

  const handleEvaluate = useCallback(
    (forceDecimal = false) => {
      clearModifiers();

      if (overlay === 'CALC') {
        const updatedMem = { ...memory };
        for (const v of calcState.vars) {
          const parsed = evaluateExpression(calcState.values[v] ?? '0', angleUnit, memory);
          if (!parsed.ok || parsed.numericValue === undefined) {
            setCalcState((s) => ({ ...s, error: `Invalid ${v}` }));
            return;
          }
          updatedMem[v] = parsed.numericValue;
        }
        const expr = astToMathString(astState.root) || '0';
        const res = evaluateExpression(expr, angleUnit, updatedMem);
        if (res.ok) {
          if (res.numericValue !== undefined) {
            setMemory({ ...updatedMem, PreAns: updatedMem.Ans, Ans: res.numericValue });
          }
          setCalcState((s) => ({
            ...s,
            resultText: res.decimalDisplay,
            exactText: res.exactDisplay,
            error: null,
          }));
        } else {
          setCalcState((s) => ({ ...s, error: res.error ?? 'Math ERROR' }));
        }
        return;
      }

      if (overlay === 'SOLVE') {
        const x0Eval = evaluateExpression(solveState.x0 || '0', angleUnit, memory);
        const x0Num = x0Eval.ok && x0Eval.numericValue !== undefined ? x0Eval.numericValue : 0;
        const res = solveEquation(solveState.equation, x0Num, angleUnit, memory);
        setSolveState((s) => ({ ...s, result: res }));
        if (res.ok && res.root !== undefined) {
          setMemory((m) => ({ ...m, X: res.root!, PreAns: m.Ans, Ans: res.root! }));
        }
        return;
      }

      if (calcMode === 'TABLE') {
        const st = evaluateExpression(tableState.start, angleUnit, memory).numericValue ?? -2;
        const en = evaluateExpression(tableState.end, angleUnit, memory).numericValue ?? 4;
        const sp = evaluateExpression(tableState.step, angleUnit, memory).numericValue ?? 1;
        const res = generateTable(tableState.fx, tableState.gx, st, en, sp, angleUnit, memory);
        setTableState((s) => ({ ...s, result: res, view: res.ok ? 'table' : 'setup' }));
        return;
      }

      if (calcMode === 'STAT') {
        setStatState((s) => ({ ...s, view: 'summary' }));
        return;
      }

      if (calcMode === 'EQN') {
        if (eqnState.subMode === 'POLY') {
          const parsed = eqnState.polyCoeffs.map((c) => {
            const r = evaluateExpression(c || '0', angleUnit, memory);
            return r.ok && r.numericValue !== undefined ? r.numericValue : 0;
          });
          const res = solvePolynomialEquation(eqnState.polyDegree, parsed);
          setEqnState((s) => ({ ...s, polyResult: res }));
        } else {
          const mat = eqnState.simulMatrix.map((row) =>
            row.map((cell) => {
              const r = evaluateExpression(cell || '0', angleUnit, memory);
              return r.ok && r.numericValue !== undefined ? r.numericValue : 0;
            })
          );
          const res = solveLinearSystem(eqnState.simulSize, mat);
          setEqnState((s) => ({ ...s, simulResult: res }));
        }
        return;
      }

      if (isAstEmpty(astState.root)) return;

      const expr = astToMathString(astState.root);
      const res = evaluateExpression(expr, angleUnit, memory);
      setLastExpression(expr);
      if (res.ok) {
        setErrorMsg(null);
        setDecimalResult(res.decimalDisplay);
        setExactResult(res.exactDisplay);
        setShowExact(!forceDecimal);
        if (res.numericValue !== undefined) {
          setMemory((m) => ({ ...m, PreAns: m.Ans, Ans: res.numericValue! }));
        }
        setHistory((prev) => [astState, ...prev].slice(0, 20));
        setHistoryIdx(-1);
        setJustEvaluated(true);
      } else {
        setErrorMsg(res.error ?? 'Syntax ERROR');
        setExactResult(null);
        setJustEvaluated(false);
      }
    },
    [
      angleUnit,
      astState,
      calcMode,
      calcState.values,
      calcState.vars,
      clearModifiers,
      eqnState.polyCoeffs,
      eqnState.polyDegree,
      eqnState.simulMatrix,
      eqnState.simulSize,
      eqnState.subMode,
      memory,
      overlay,
      solveState.equation,
      solveState.x0,
      tableState.end,
      tableState.fx,
      tableState.gx,
      tableState.start,
      tableState.step,
    ]
  );

  const handleOpenCalc = useCallback(() => {
    clearModifiers();
    if (calcMode !== 'COMP' && calcMode !== 'CMPLX') handleSelectMode('COMP');
    const expr = astToMathString(astState.root);
    const vars = extractVariables(expr);
    const activeVars: Array<'X' | 'Y' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'M'> =
      vars.length > 0 ? vars : ['X'];
    const initialValues: Record<string, string> = {};
    for (const v of activeVars) initialValues[v] = String(memory[v]);
    setCalcState({
      vars: activeVars,
      values: initialValues,
      resultText: null,
      exactText: null,
      error: null,
    });
    setOverlay('CALC');
  }, [astState.root, calcMode, clearModifiers, handleSelectMode, memory]);

  const handleOpenSolve = useCallback(() => {
    clearModifiers();
    if (calcMode !== 'COMP' && calcMode !== 'CMPLX') handleSelectMode('COMP');
    const expr = astToMathString(astState.root).trim();
    setSolveState((prev) => ({
      equation: expr ? expr : prev.equation,
      x0: String(memory.X),
      result: null,
    }));
    setOverlay('SOLVE');
  }, [astState.root, calcMode, clearModifiers, handleSelectMode, memory.X]);

  const handleDel = useCallback(() => {
    if (alphaActive && prevAstSnapshot) {
      setAstState(prevAstSnapshot);
      setPrevAstSnapshot(null);
      clearModifiers();
      return;
    }
    clearModifiers();
    if (overlay !== 'NONE') {
      setOverlay('NONE');
      return;
    }
    setAstState((prev) => {
      setPrevAstSnapshot(prev);
      return deleteBackward(prev);
    });
    setJustEvaluated(false);
    setErrorMsg(null);
  }, [alphaActive, clearModifiers, overlay, prevAstSnapshot]);

  const handleAC = useCallback(() => {
    clearModifiers();
    setOverlay('NONE');
    setAstState(createEmptyAstState());
    setErrorMsg(null);
    setJustEvaluated(false);
    setDecimalResult('0');
    setExactResult(null);
  }, [clearModifiers]);

  const handleNav = useCallback(
    (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
      if (dir === 'LEFT') {
        setAstState((prev) => moveLeft(prev));
        setJustEvaluated(false);
      } else if (dir === 'RIGHT') {
        setAstState((prev) => moveRight(prev));
        setJustEvaluated(false);
      } else if (dir === 'UP') {
        const res = moveUp(astState);
        if (res.handled) {
          setAstState(res.state);
          setJustEvaluated(false);
        } else if (history.length > 0) {
          const nextIdx = Math.min(history.length - 1, historyIdx + 1);
          setHistoryIdx(nextIdx);
          setAstState(history[nextIdx]);
          setJustEvaluated(false);
        }
      } else if (dir === 'DOWN') {
        const res = moveDown(astState);
        if (res.handled) {
          setAstState(res.state);
          setJustEvaluated(false);
        } else if (historyIdx > 0) {
          const nextIdx = historyIdx - 1;
          setHistoryIdx(nextIdx);
          setAstState(history[nextIdx]);
          setJustEvaluated(false);
        } else if (historyIdx === 0) {
          setHistoryIdx(-1);
          setAstState(createEmptyAstState());
          setJustEvaluated(false);
        }
      }
    },
    [astState, history, historyIdx]
  );

  // Safe physical keyboard support (never hijacks external <input>/<textarea>/<select>)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const container = containerRef.current;
      if (!container) return;
      const isFocusedInside = container.contains(document.activeElement);
      const isBodyFocused = document.activeElement === document.body || document.activeElement === null;
      if (!isFocusedInside && !isBodyFocused) return;

      if (overlay === 'MENU') {
        const map: Record<string, CalculatorMode> = {
          '1': 'COMP',
          '2': 'CMPLX',
          '5': 'VECTOR',
          '6': 'STAT',
          '8': 'TABLE',
          '9': 'EQN',
        };
        if (map[e.key]) {
          e.preventDefault();
          handleSelectMode(map[e.key]);
          return;
        }
      }

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        insertToken(e.key);
      } else if (e.key === '.') {
        e.preventDefault();
        insertToken('.');
      } else if (e.key === '+' || e.key === '-' || e.key === '*') {
        e.preventDefault();
        insertToken(e.key);
      } else if (e.key === '/') {
        e.preventDefault();
        applyAstEdit((s) => insertFraction(s), true);
      } else if (e.key === '^') {
        e.preventDefault();
        applyAstEdit((s) => insertPower(s), true);
      } else if (e.key === '(' || e.key === ')' || e.key === ',' || e.key === '!' || e.key === '%') {
        e.preventDefault();
        insertToken(e.key);
      } else if (e.key === 'x' || e.key === 'X') {
        e.preventDefault();
        insertToken('X');
      } else if (e.key === 'i') {
        e.preventDefault();
        insertToken('i');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEvaluate(false);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleDel();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleAC();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleNav('LEFT');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNav('RIGHT');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleNav('UP');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleNav('DOWN');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyAstEdit, handleAC, handleDel, handleEvaluate, handleNav, handleSelectMode, insertToken, overlay]);

  const handleVarCapableKey = (
    varLetter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'X' | 'Y' | 'M',
    normalAction: () => void,
    shiftAction?: () => void
  ) => {
    if (stoActive) {
      handleStoreToVar(varLetter);
      return;
    }
    if (alphaActive) {
      insertToken(varLetter);
      return;
    }
    if (shiftActive && shiftAction) {
      shiftAction();
      return;
    }
    normalAction();
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label="Casio fx-580VN X ClassWiz Calculator"
      className={`w-full max-w-[368px] mx-auto rounded-2xl bg-gradient-to-b from-[#252A32] via-[#1C2026] to-[#14171C] border border-[#3B424D] shadow-[0_14px_35px_rgba(0,0,0,0.45)] focus:outline-none focus:ring-2 focus:ring-sky-400/50 select-none ${
        compact ? 'p-2' : 'p-3'
      } ${className}`}
    >
      {/* Top Metallic Bezel + Branding + Solar Cell */}
      <div className="flex items-center justify-between mb-1.5 px-1">
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-black tracking-widest text-[#F3F4F6]">CASIO</span>
            <span className="text-[10px] font-semibold italic text-[#CBD5E1]">fx-580VN X</span>
          </div>
          <span className="text-[7.5px] font-bold tracking-[0.22em] text-[#94A3B8] uppercase -mt-0.5">
            CLASSWIZ · MathIO
          </span>
        </div>

        {/* Realistic Solar Cell */}
        <div
          className="w-[74px] h-[18px] rounded-xs bg-gradient-to-b from-[#3B2A22] to-[#261B16] border border-[#4B5563] shadow-inner grid grid-cols-4 divide-x divide-[#1C1410]"
          aria-hidden="true"
        >
          <div />
          <div />
          <div />
          <div />
        </div>
      </div>

      {/* High-Contrast 2D MathIO LCD Screen */}
      <div className="mb-2">
        <CasioDisplay
          calcMode={calcMode}
          angleUnit={angleUnit}
          shiftActive={shiftActive}
          alphaActive={alphaActive}
          stoActive={stoActive}
          astRoot={astState.root}
          astCursor={astState.cursor}
          expressionText={currentExprText}
          lastExpression={lastExpression}
          decimalResult={decimalResult}
          exactResult={exactResult}
          showExact={showExact}
          errorMsg={errorMsg}
          memory={memory}
          overlay={overlay}
          calcState={calcState}
          solveState={solveState}
          tableState={tableState}
          vectorState={vectorState}
          statState={statState}
          eqnState={eqnState}
          compact={compact}
          onSelectCursor={handleSelectCursor}
          onSetAngleUnit={(u) => setAngleUnit(u)}
          onToggleAngleUnit={() => setAngleUnit((u) => (u === 'DEG' ? 'RAD' : 'DEG'))}
          onToggleOverlay={(ov) => setOverlay(ov)}
          onSelectMode={handleSelectMode}
          onCalcValueChange={(varName, val) =>
            setCalcState((s) => ({ ...s, values: { ...s.values, [varName]: val } }))
          }
          onRunCalc={() => handleEvaluate(false)}
          onSolveChange={(patch) => setSolveState((s) => ({ ...s, ...patch }))}
          onRunSolve={() => handleEvaluate(false)}
          onTableChange={(patch) => setTableState((s) => ({ ...s, ...patch }))}
          onRunTable={() => handleEvaluate(false)}
          onVectorChange={(patch) => setVectorState((s) => ({ ...s, ...patch }))}
          onStatChange={(patch) => setStatState((s) => ({ ...s, ...patch }))}
          onEqnChange={(patch) => setEqnState((s) => ({ ...s, ...patch }))}
          onRunEqn={() => handleEvaluate(false)}
          onInsertToken={(tok) => insertToken(tok)}
          onInsertMemoryVar={(v: MemoryVarName) => {
            setOverlay('NONE');
            insertToken(v);
          }}
          onClearMemory={() => setMemory(DEFAULT_MEMORY)}
          onToggleExact={() => setShowExact((s) => !s)}
        />
      </div>

      {/* 1. TOP CONTROL CLUSTER: Left 2×2 | Circular 4-Way D-Pad | Right 2×2 */}
      <div className="grid grid-cols-5 items-center gap-1 mb-1.5">
        {/* Left (2×2): SHIFT, ALPHA / OPTN, CALC */}
        <div className="col-span-2 grid grid-cols-2 gap-1">
          <KeyButton
            primary="SHIFT"
            variant="shift"
            active={shiftActive}
            compact={compact}
            onClick={() => {
              setShiftActive((s) => !s);
              setAlphaActive(false);
              setStoActive(false);
            }}
          />
          <KeyButton
            primary="ALPHA"
            variant="alpha"
            active={alphaActive}
            compact={compact}
            onClick={() => {
              setAlphaActive((a) => !a);
              setShiftActive(false);
              setStoActive(false);
            }}
          />
          <KeyButton
            primary="OPTN"
            shiftLabel="QR"
            variant="meta"
            compact={compact}
            onClick={() => {
              if (calcMode === 'CMPLX' && !shiftActive) {
                setOverlay((ov) => (ov === 'CMPLX_OPTN' ? 'NONE' : 'CMPLX_OPTN'));
              } else {
                setOverlay((ov) => (ov === 'MEMORY' ? 'NONE' : 'MEMORY'));
              }
              clearModifiers();
            }}
          />
          <KeyButton
            primary="CALC"
            shiftLabel="SOLVE"
            alphaLabel="="
            compact={compact}
            onClick={() => {
              if (shiftActive) handleOpenSolve();
              else if (alphaActive) insertToken('=');
              else handleOpenCalc();
            }}
          />
        </div>

        {/* Center: Circular 4-Way D-Pad */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="relative w-[56px] h-[56px] rounded-full bg-gradient-to-b from-[#4B5563] to-[#272C35] border border-[#6B7280] shadow-inner flex items-center justify-center">
            <button
              type="button"
              aria-label="Up"
              onClick={() => handleNav('UP')}
              className="absolute top-0.5 left-1/2 -translate-x-1/2 text-[9px] text-[#E5E7EB] hover:text-white px-2 cursor-pointer"
            >
              ▲
            </button>
            <button
              type="button"
              aria-label="Down"
              onClick={() => handleNav('DOWN')}
              className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[9px] text-[#E5E7EB] hover:text-white px-2 cursor-pointer"
            >
              ▼
            </button>
            <button
              type="button"
              aria-label="Left"
              onClick={() => handleNav('LEFT')}
              className="absolute left-0.5 top-1/2 -translate-y-1/2 text-[9px] text-[#E5E7EB] hover:text-white py-1 px-1 cursor-pointer"
            >
              ◀
            </button>
            <button
              type="button"
              aria-label="Right"
              onClick={() => handleNav('RIGHT')}
              className="absolute right-0.5 top-1/2 -translate-y-1/2 text-[9px] text-[#E5E7EB] hover:text-white py-1 px-1 cursor-pointer"
            >
              ▶
            </button>
            <div className="w-4 h-4 rounded-full bg-[#1F242C] border border-[#4B5563]" />
          </div>
        </div>

        {/* Right (2×2): MENU, ON / ∫□, x */}
        <div className="col-span-2 grid grid-cols-2 gap-1">
          <KeyButton
            primary="MENU"
            shiftLabel="SETUP"
            variant="meta"
            compact={compact}
            onClick={() => {
              if (shiftActive) {
                setOverlay((ov) => (ov === 'SETUP' ? 'NONE' : 'SETUP'));
              } else {
                setOverlay((ov) => (ov === 'MENU' ? 'NONE' : 'MENU'));
              }
              clearModifiers();
            }}
          />
          <KeyButton
            primary="ON"
            variant="meta"
            compact={compact}
            onClick={handleAC}
          />
          <KeyButton
            primary="∫□"
            shiftLabel="d/dx"
            alphaLabel=":"
            compact={compact}
            title="Tích phân 2D ∫ | SHIFT: Đạo hàm 2D d/dx"
            onClick={() => {
              if (shiftActive) applyAstEdit((s) => insertTemplate(s, 'deriv'));
              else if (alphaActive) insertToken(',');
              else applyAstEdit((s) => insertTemplate(s, 'integral'));
            }}
          />
          <KeyButton
            primary={<span className="italic font-serif text-[12px]">x</span>}
            shiftLabel="Σ"
            alphaLabel="Π"
            compact={compact}
            title="Biến x | SHIFT: Tổng Σ | ALPHA: Tích Π"
            onClick={() => {
              if (stoActive) handleStoreToVar('X');
              else if (shiftActive) applyAstEdit((s) => insertTemplate(s, 'sum'));
              else if (alphaActive) insertToken('Π(');
              else insertToken('X');
            }}
          />
        </div>
      </div>

      {/* 2. SCIENTIFIC KEYS CLUSTER — EXACT 3 rows × 6 columns */}
      <div className="grid grid-cols-6 gap-1 mb-1.5">
        {/* Row 1: a/b | √□ | x² | x^□ | log_□(□) | ln */}
        <KeyButton
          primary="a/b"
          shiftLabel="a b/c"
          alphaLabel="÷R"
          compact={compact}
          title="Phân số 2 tầng MathIO | ALPHA: Chia lấy dư ÷R"
          onClick={() => {
            if (alphaActive) insertToken(' ÷R ');
            else if (shiftActive) {
              setShowExact((s) => !s);
              clearModifiers();
            } else {
              applyAstEdit((s) => insertFraction(s), true);
            }
          }}
        />
        <KeyButton
          primary="√□"
          shiftLabel="³√□"
          compact={compact}
          onClick={() => {
            if (shiftActive) applyAstEdit((s) => insertTemplate(s, 'cbrt'));
            else applyAstEdit((s) => insertTemplate(s, 'sqrt'));
          }}
        />
        <KeyButton
          primary="x²"
          shiftLabel="x³"
          alphaLabel="mod"
          compact={compact}
          onClick={() => {
            if (alphaActive) insertToken(' mod ');
            else if (shiftActive) applyAstEdit((s) => insertPower(s, ['3']), true);
            else applyAstEdit((s) => insertPower(s, ['2']), true);
          }}
        />
        <KeyButton
          primary="x^□"
          shiftLabel="ˣ√□"
          alphaLabel="cot"
          compact={compact}
          onClick={() => {
            if (alphaActive) insertToken('cot(');
            else if (shiftActive) applyAstEdit((s) => insertTemplate(s, 'nthRoot'));
            else applyAstEdit((s) => insertPower(s), true);
          }}
        />
        <KeyButton
          primary="log□"
          shiftLabel="10^□"
          alphaLabel="cot⁻¹"
          compact={compact}
          onClick={() => {
            if (alphaActive) insertToken('acot(');
            else if (shiftActive) applyAstEdit((s) => insertPresetBasePower(s, ['1', '0']));
            else applyAstEdit((s) => insertTemplate(s, 'logBase'));
          }}
        />
        <KeyButton
          primary="ln"
          shiftLabel="e^□"
          compact={compact}
          onClick={() => {
            if (shiftActive) applyAstEdit((s) => insertPresetBasePower(s, ['e']));
            else insertToken('ln(');
          }}
        />

        {/* Row 2: (−) | ° ' " | x⁻¹ | sin | cos | tan */}
        <KeyButton
          primary="(−)"
          shiftLabel="log"
          alphaLabel="A"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'A',
              () => insertToken('-'),
              () => insertToken('log(')
            )
          }
        />
        <KeyButton
          primary={`° ' "`}
          shiftLabel="FACT"
          alphaLabel="B"
          compact={compact}
          title={`Độ-Phút-Giây (° ' ") | SHIFT: Phân tích thừa số nguyên tố FACT | ALPHA: Biến B`}
          onClick={() =>
            handleVarCapableKey(
              'B',
              () => {
                if (justEvaluated && Number.isFinite(memory.Ans)) {
                  const dms = formatDMS(memory.Ans);
                  setDecimalResult(dms);
                  setExactResult(null);
                  clearModifiers();
                } else {
                  insertToken('°');
                }
              },
              () => {
                if (justEvaluated && Number.isInteger(memory.Ans)) {
                  const fac = primeFactorization(memory.Ans);
                  setLastExpression(`FACT(${memory.Ans})`);
                  setDecimalResult(fac);
                  setExactResult(fac);
                  setShowExact(true);
                  clearModifiers();
                } else {
                  insertToken('FACT(');
                }
              }
            )
          }
        />
        <KeyButton
          primary="x⁻¹"
          shiftLabel="x!"
          alphaLabel="C"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'C',
              () => applyAstEdit((s) => insertPower(s, ['-', '1']), true),
              () => insertToken('!')
            )
          }
        />
        <KeyButton
          primary="sin"
          shiftLabel="sin⁻¹"
          alphaLabel="D"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'D',
              () => insertToken('sin('),
              () => insertToken('asin(')
            )
          }
        />
        <KeyButton
          primary="cos"
          shiftLabel="cos⁻¹"
          alphaLabel="E"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'E',
              () => insertToken('cos('),
              () => insertToken('acos(')
            )
          }
        />
        <KeyButton
          primary="tan"
          shiftLabel="tan⁻¹"
          alphaLabel="F"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'F',
              () => insertToken('tan('),
              () => insertToken('atan(')
            )
          }
        />

        {/* Row 3: STO | ENG | ( | ) | S<=>D | M+ */}
        <KeyButton
          primary="STO"
          shiftLabel="RCL"
          compact={compact}
          active={stoActive}
          onClick={() => {
            if (shiftActive) {
              setOverlay('MEMORY');
              clearModifiers();
            } else {
              setStoActive((s) => !s);
              setShiftActive(false);
              setAlphaActive(false);
            }
          }}
        />
        <KeyButton
          primary="ENG"
          shiftLabel="∠"
          alphaLabel="i"
          compact={compact}
          title="ENG / Đơn vị ảo i (ALPHA hoặc trong CMPLX) | SHIFT: Arg(∠)"
          onClick={() => {
            if (alphaActive || calcMode === 'CMPLX') insertToken('i');
            else if (shiftActive) insertToken('Arg(');
            else applyAstEdit((s) => insertTextToken(s, '*10^3'), true);
          }}
        />
        <KeyButton
          primary="("
          shiftLabel="Abs"
          alphaLabel="x"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'X',
              () => insertToken('('),
              () => applyAstEdit((s) => insertTemplate(s, 'abs'))
            )
          }
        />
        <KeyButton
          primary=")"
          shiftLabel=","
          alphaLabel="y"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'Y',
              () => insertToken(')'),
              () => insertToken(',')
            )
          }
        />
        <KeyButton
          primary="S⇔D"
          shiftLabel="a b/c"
          alphaLabel="z"
          compact={compact}
          onClick={() => {
            if (alphaActive) {
              insertToken('Z');
            } else {
              setShowExact((s) => !s);
              clearModifiers();
            }
          }}
        />
        <KeyButton
          primary="M+"
          shiftLabel="M−"
          alphaLabel="M"
          compact={compact}
          onClick={() =>
            handleVarCapableKey(
              'M',
              () => handleMPlusMinus(1),
              () => handleMPlusMinus(-1)
            )
          }
        />
      </div>

      {/* 3. NUMBER & OPERATOR CLUSTER — EXACT 4 rows × 5 columns (DEL, AC, = royal blue #1D4ED8) */}
      <div className="grid grid-cols-5 gap-1">
        {/* Row 1 */}
        <KeyButton
          primary="7"
          shiftLabel="CONST"
          variant="num"
          compact={compact}
          onClick={() => (shiftActive ? insertToken('pi') : insertToken('7'))}
        />
        <KeyButton
          primary="8"
          shiftLabel="CONV"
          variant="num"
          compact={compact}
          onClick={() => insertToken('8')}
        />
        <KeyButton
          primary="9"
          shiftLabel="Limit"
          alphaLabel="∞"
          variant="num"
          compact={compact}
          onClick={() => {
            if (alphaActive) insertToken('10^9');
            else insertToken('9');
          }}
        />
        <KeyButton
          primary="DEL"
          shiftLabel="INS"
          alphaLabel="UNDO"
          variant="blue"
          compact={compact}
          onClick={handleDel}
        />
        <KeyButton
          primary="AC"
          shiftLabel="OFF"
          variant="blue"
          compact={compact}
          onClick={handleAC}
        />

        {/* Row 2 */}
        <KeyButton
          primary="4"
          shiftLabel="MATRIX"
          variant="num"
          compact={compact}
          onClick={() => insertToken('4')}
        />
        <KeyButton primary="5" variant="num" compact={compact} onClick={() => insertToken('5')} />
        <KeyButton primary="6" variant="num" compact={compact} onClick={() => insertToken('6')} />
        <KeyButton
          primary="×"
          shiftLabel="nPr"
          alphaLabel="GCD"
          variant="op"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken(' nPr ');
            else if (alphaActive) insertToken('GCD(');
            else insertToken('*');
          }}
        />
        <KeyButton
          primary="÷"
          shiftLabel="nCr"
          alphaLabel="LCM"
          variant="op"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken(' nCr ');
            else if (alphaActive) insertToken('LCM(');
            else insertToken('/');
          }}
        />

        {/* Row 3 */}
        <KeyButton primary="1" variant="num" compact={compact} onClick={() => insertToken('1')} />
        <KeyButton
          primary="2"
          shiftLabel="CMPLX"
          variant="num"
          compact={compact}
          onClick={() => {
            if (shiftActive) handleSelectMode('CMPLX');
            else insertToken('2');
          }}
        />
        <KeyButton primary="3" variant="num" compact={compact} onClick={() => insertToken('3')} />
        <KeyButton
          primary="+"
          shiftLabel="Pol"
          alphaLabel="Ceil"
          variant="op"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken('Pol(');
            else if (alphaActive) insertToken('Ceil(');
            else insertToken('+');
          }}
        />
        <KeyButton
          primary="−"
          shiftLabel="Rec"
          alphaLabel="Intg"
          variant="op"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken('Rec(');
            else if (alphaActive) insertToken('Intg(');
            else insertToken('-');
          }}
        />

        {/* Row 4 */}
        <KeyButton primary="0" variant="num" compact={compact} onClick={() => insertToken('0')} />
        <KeyButton
          primary="."
          shiftLabel="Ran#"
          alphaLabel="RanInt"
          variant="num"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken('Ran#');
            else if (alphaActive) insertToken('RanInt(');
            else insertToken('.');
          }}
        />
        <KeyButton
          primary="×10ˣ"
          shiftLabel="π"
          alphaLabel="e"
          variant="num"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken('pi');
            else if (alphaActive) insertToken('e');
            else applyAstEdit((s) => insertPresetBasePower(insertTextToken(s, '*'), ['1', '0']), true);
          }}
        />
        <KeyButton
          primary="Ans"
          shiftLabel="%"
          alphaLabel="PreAns"
          variant="num"
          compact={compact}
          onClick={() => {
            if (shiftActive) insertToken('%');
            else if (alphaActive) insertToken('PreAns');
            else insertToken('Ans');
          }}
        />
        <KeyButton
          primary="="
          shiftLabel="≈"
          variant="blue"
          compact={compact}
          onClick={() => handleEvaluate(shiftActive)}
        />
      </div>
    </div>
  );
};

export default Casio580VNX;
