/**
 * Casio fx-580VN X 2D Natural Display (MathIO) Expression Tree (AST)
 * Pure immutable tree operations, cursor navigation, auto-wrapping, and mathjs serialization.
 */

export type MathSlot = MathNode[];

export type MathNode =
  | { id: string; type: 'text'; value: string }
  | { id: string; type: 'fraction'; num: MathSlot; den: MathSlot }
  | { id: string; type: 'sqrt'; content: MathSlot }
  | { id: string; type: 'nthRoot'; degree: MathSlot; content: MathSlot }
  | { id: string; type: 'power'; base: MathSlot; exp: MathSlot }
  | { id: string; type: 'integral'; expr: MathSlot; lower: MathSlot; upper: MathSlot }
  | { id: string; type: 'deriv'; expr: MathSlot; at: MathSlot }
  | { id: string; type: 'sum'; expr: MathSlot; lower: MathSlot; upper: MathSlot }
  | { id: string; type: 'logBase'; base: MathSlot; arg: MathSlot }
  | { id: string; type: 'abs'; content: MathSlot };

export type SlotKey =
  | 'num'
  | 'den'
  | 'content'
  | 'degree'
  | 'base'
  | 'exp'
  | 'expr'
  | 'lower'
  | 'upper'
  | 'at'
  | 'arg';

export interface SlotPathSegment {
  nodeIndex: number;
  slotKey: SlotKey;
}

export interface MathCursor {
  slotPath: SlotPathSegment[];
  index: number;
}

export interface AstEditorState {
  root: MathSlot;
  cursor: MathCursor;
}

let nodeSeq = 1;
export function nextNodeId(): string {
  return `n${nodeSeq++}`;
}

export function createTextNode(value: string): MathNode {
  return { id: nextNodeId(), type: 'text', value };
}

export function createEmptyAstState(): AstEditorState {
  return {
    root: [],
    cursor: { slotPath: [], index: 0 },
  };
}

export function isAstEmpty(root: MathSlot): boolean {
  return root.length === 0;
}

export function pathsEqual(a: SlotPathSegment[], b: SlotPathSegment[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i].nodeIndex !== b[i].nodeIndex || a[i].slotKey !== b[i].slotKey) return false;
  }
  return true;
}

export function getOrderedSlots(node: MathNode): SlotKey[] {
  switch (node.type) {
    case 'text':
      return [];
    case 'fraction':
      return ['num', 'den'];
    case 'sqrt':
      return ['content'];
    case 'nthRoot':
      return ['degree', 'content'];
    case 'power':
      return ['base', 'exp'];
    case 'integral':
      return ['expr', 'lower', 'upper'];
    case 'deriv':
      return ['expr', 'at'];
    case 'sum':
      return ['expr', 'lower', 'upper'];
    case 'logBase':
      return ['base', 'arg'];
    case 'abs':
      return ['content'];
  }
}

export function getChildSlot(node: MathNode, key: SlotKey): MathSlot | null {
  switch (node.type) {
    case 'fraction':
      return key === 'num' ? node.num : key === 'den' ? node.den : null;
    case 'sqrt':
      return key === 'content' ? node.content : null;
    case 'nthRoot':
      return key === 'degree' ? node.degree : key === 'content' ? node.content : null;
    case 'power':
      return key === 'base' ? node.base : key === 'exp' ? node.exp : null;
    case 'integral':
      return key === 'expr' ? node.expr : key === 'lower' ? node.lower : key === 'upper' ? node.upper : null;
    case 'deriv':
      return key === 'expr' ? node.expr : key === 'at' ? node.at : null;
    case 'sum':
      return key === 'expr' ? node.expr : key === 'lower' ? node.lower : key === 'upper' ? node.upper : null;
    case 'logBase':
      return key === 'base' ? node.base : key === 'arg' ? node.arg : null;
    case 'abs':
      return key === 'content' ? node.content : null;
    default:
      return null;
  }
}

export function setChildSlot(node: MathNode, key: SlotKey, newSlot: MathSlot): MathNode {
  switch (node.type) {
    case 'fraction':
      if (key === 'num') return { ...node, num: newSlot };
      if (key === 'den') return { ...node, den: newSlot };
      return node;
    case 'sqrt':
      if (key === 'content') return { ...node, content: newSlot };
      return node;
    case 'nthRoot':
      if (key === 'degree') return { ...node, degree: newSlot };
      if (key === 'content') return { ...node, content: newSlot };
      return node;
    case 'power':
      if (key === 'base') return { ...node, base: newSlot };
      if (key === 'exp') return { ...node, exp: newSlot };
      return node;
    case 'integral':
      if (key === 'expr') return { ...node, expr: newSlot };
      if (key === 'lower') return { ...node, lower: newSlot };
      if (key === 'upper') return { ...node, upper: newSlot };
      return node;
    case 'deriv':
      if (key === 'expr') return { ...node, expr: newSlot };
      if (key === 'at') return { ...node, at: newSlot };
      return node;
    case 'sum':
      if (key === 'expr') return { ...node, expr: newSlot };
      if (key === 'lower') return { ...node, lower: newSlot };
      if (key === 'upper') return { ...node, upper: newSlot };
      return node;
    case 'logBase':
      if (key === 'base') return { ...node, base: newSlot };
      if (key === 'arg') return { ...node, arg: newSlot };
      return node;
    case 'abs':
      if (key === 'content') return { ...node, content: newSlot };
      return node;
    default:
      return node;
  }
}

export function getSlotAtPath(root: MathSlot, slotPath: SlotPathSegment[]): MathSlot | null {
  let current: MathSlot = root;
  for (const seg of slotPath) {
    const node = current[seg.nodeIndex];
    if (!node) return null;
    const child = getChildSlot(node, seg.slotKey);
    if (!child) return null;
    current = child;
  }
  return current;
}

export function updateSlotAtPath(
  root: MathSlot,
  slotPath: SlotPathSegment[],
  updater: (slot: MathSlot) => MathSlot
): MathSlot {
  if (slotPath.length === 0) {
    return updater(root);
  }
  const [head, ...rest] = slotPath;
  return root.map((node, idx) => {
    if (idx !== head.nodeIndex) return node;
    const child = getChildSlot(node, head.slotKey);
    if (!child) return node;
    const updatedChild = updateSlotAtPath(child, rest, updater);
    return setChildSlot(node, head.slotKey, updatedChild);
  });
}

function isBinarySeparator(node: MathNode): boolean {
  if (node.type !== 'text') return false;
  const v = node.value.trim();
  return (
    v === '+' ||
    v === '-' ||
    v === '−' ||
    v === '*' ||
    v === '×' ||
    v === '/' ||
    v === '÷' ||
    v === '=' ||
    v === ',' ||
    v === 'nCr' ||
    v === 'nPr'
  );
}

/**
 * Scan backwards from `endIdx` in `slot` to find the start index of the preceding
 * operand/term that should be auto-wrapped into a fraction numerator or power base.
 */
function findPrecedingOperandStart(slot: MathSlot, endIdx: number): number {
  if (endIdx <= 0) return endIdx;
  let i = endIdx - 1;
  let parenDepth = 0;

  while (i >= 0) {
    const node = slot[i];
    if (node.type === 'text') {
      const v = node.value;
      if (v === ')') {
        parenDepth++;
        i--;
        continue;
      }
      if (v === '(' || v.endsWith('(')) {
        if (parenDepth > 0) {
          parenDepth--;
          i--;
          continue;
        }
        // Unmatched opening paren stops the scan
        break;
      }
      if (parenDepth === 0 && isBinarySeparator(node)) {
        break;
      }
    }
    i--;
  }

  return i + 1;
}

/**
 * Insert a text token at the current cursor position.
 */
export function insertTextToken(state: AstEditorState, value: string): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  const safeIdx = Math.max(0, Math.min(cursor.index, slot.length));
  const newNode = createTextNode(value);
  const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
    ...s.slice(0, safeIdx),
    newNode,
    ...s.slice(safeIdx),
  ]);

  return {
    root: nextRoot,
    cursor: { slotPath: cursor.slotPath, index: safeIdx + 1 },
  };
}

/**
 * Insert a 2D stacked fraction (`a/b` button).
 * - Case 1: empty position or right after operator/`(` -> empty fraction, cursor inside `num`.
 * - Case 2: right after a number/variable/term -> wraps preceding term into `num`, cursor inside `den`.
 */
export function insertFraction(state: AstEditorState): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  const safeIdx = Math.max(0, Math.min(cursor.index, slot.length));
  const startIdx = findPrecedingOperandStart(slot, safeIdx);
  const wrappedNodes = slot.slice(startIdx, safeIdx);

  const fracNode: MathNode = {
    id: nextNodeId(),
    type: 'fraction',
    num: wrappedNodes,
    den: [],
  };

  const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
    ...s.slice(0, startIdx),
    fracNode,
    ...s.slice(safeIdx),
  ]);

  const targetSlot: SlotKey = wrappedNodes.length > 0 ? 'den' : 'num';
  return {
    root: nextRoot,
    cursor: {
      slotPath: [...cursor.slotPath, { nodeIndex: startIdx, slotKey: targetSlot }],
      index: 0,
    },
  };
}

/**
 * Insert a 2D power node (`x²`, `x^□`, `x⁻¹`).
 * Wraps the immediately preceding operand into `base`.
 */
export function insertPower(state: AstEditorState, presetExpTokens?: string[]): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  const safeIdx = Math.max(0, Math.min(cursor.index, slot.length));
  const startIdx = findPrecedingOperandStart(slot, safeIdx);
  const wrappedBase = slot.slice(startIdx, safeIdx);
  const expNodes: MathSlot = (presetExpTokens ?? []).map((t) => createTextNode(t));

  const powerNode: MathNode = {
    id: nextNodeId(),
    type: 'power',
    base: wrappedBase,
    exp: expNodes,
  };

  const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
    ...s.slice(0, startIdx),
    powerNode,
    ...s.slice(safeIdx),
  ]);

  if (wrappedBase.length === 0) {
    // No preceding base -> let user fill base first
    return {
      root: nextRoot,
      cursor: {
        slotPath: [...cursor.slotPath, { nodeIndex: startIdx, slotKey: 'base' }],
        index: 0,
      },
    };
  }

  if (expNodes.length > 0) {
    // Preset exponent (e.g. x² or x⁻¹) -> place cursor right AFTER power so typing continues smoothly
    return {
      root: nextRoot,
      cursor: {
        slotPath: cursor.slotPath,
        index: startIdx + 1,
      },
    };
  }

  // Open exponent (x^□) -> place cursor inside `exp`
  return {
    root: nextRoot,
    cursor: {
      slotPath: [...cursor.slotPath, { nodeIndex: startIdx, slotKey: 'exp' }],
      index: 0,
    },
  };
}

/**
 * Insert `e^□` or `10^□` with base prefilled and cursor inside `exp`.
 */
export function insertPresetBasePower(state: AstEditorState, baseTokens: string[]): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  const safeIdx = Math.max(0, Math.min(cursor.index, slot.length));
  const powerNode: MathNode = {
    id: nextNodeId(),
    type: 'power',
    base: baseTokens.map((t) => createTextNode(t)),
    exp: [],
  };

  const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
    ...s.slice(0, safeIdx),
    powerNode,
    ...s.slice(safeIdx),
  ]);

  return {
    root: nextRoot,
    cursor: {
      slotPath: [...cursor.slotPath, { nodeIndex: safeIdx, slotKey: 'exp' }],
      index: 0,
    },
  };
}

/**
 * Generic template inserter for sqrt, nthRoot, integral, deriv, sum, logBase, abs.
 */
export function insertTemplate(
  state: AstEditorState,
  template:
    | 'sqrt'
    | 'cbrt'
    | 'nthRoot'
    | 'integral'
    | 'deriv'
    | 'sum'
    | 'logBase'
    | 'abs'
): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  const safeIdx = Math.max(0, Math.min(cursor.index, slot.length));
  let node: MathNode;
  let initialSlot: SlotKey;

  switch (template) {
    case 'sqrt':
      node = { id: nextNodeId(), type: 'sqrt', content: [] };
      initialSlot = 'content';
      break;
    case 'cbrt':
      node = { id: nextNodeId(), type: 'nthRoot', degree: [createTextNode('3')], content: [] };
      initialSlot = 'content';
      break;
    case 'nthRoot':
      node = { id: nextNodeId(), type: 'nthRoot', degree: [], content: [] };
      initialSlot = 'degree';
      break;
    case 'integral':
      node = { id: nextNodeId(), type: 'integral', expr: [], lower: [], upper: [] };
      initialSlot = 'expr';
      break;
    case 'deriv':
      node = { id: nextNodeId(), type: 'deriv', expr: [], at: [] };
      initialSlot = 'expr';
      break;
    case 'sum':
      node = { id: nextNodeId(), type: 'sum', expr: [], lower: [], upper: [] };
      initialSlot = 'expr';
      break;
    case 'logBase':
      node = { id: nextNodeId(), type: 'logBase', base: [], arg: [] };
      initialSlot = 'base';
      break;
    case 'abs':
      node = { id: nextNodeId(), type: 'abs', content: [] };
      initialSlot = 'content';
      break;
  }

  const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
    ...s.slice(0, safeIdx),
    node,
    ...s.slice(safeIdx),
  ]);

  return {
    root: nextRoot,
    cursor: {
      slotPath: [...cursor.slotPath, { nodeIndex: safeIdx, slotKey: initialSlot }],
      index: 0,
    },
  };
}

/**
 * 4-Way Navigation: Move Left (`◀`)
 */
export function moveLeft(state: AstEditorState): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  if (cursor.index > 0) {
    const prevNode = slot[cursor.index - 1];
    const childSlots = getOrderedSlots(prevNode);
    if (childSlots.length > 0) {
      const lastKey = childSlots[childSlots.length - 1];
      const childSlot = getChildSlot(prevNode, lastKey) ?? [];
      return {
        root,
        cursor: {
          slotPath: [...cursor.slotPath, { nodeIndex: cursor.index - 1, slotKey: lastKey }],
          index: childSlot.length,
        },
      };
    }
    return {
      root,
      cursor: { slotPath: cursor.slotPath, index: cursor.index - 1 },
    };
  }

  // At index 0 of a nested slot -> move to previous sibling slot or exit before parent
  if (cursor.slotPath.length > 0) {
    const parentPath = cursor.slotPath.slice(0, -1);
    const currentSeg = cursor.slotPath[cursor.slotPath.length - 1];
    const parentSlot = getSlotAtPath(root, parentPath);
    const parentNode = parentSlot?.[currentSeg.nodeIndex];
    if (parentNode) {
      const ordered = getOrderedSlots(parentNode);
      const pos = ordered.indexOf(currentSeg.slotKey);
      if (pos > 0) {
        const prevKey = ordered[pos - 1];
        const prevSlot = getChildSlot(parentNode, prevKey) ?? [];
        return {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: currentSeg.nodeIndex, slotKey: prevKey }],
            index: prevSlot.length,
          },
        };
      }
    }
    return {
      root,
      cursor: { slotPath: parentPath, index: currentSeg.nodeIndex },
    };
  }

  return state;
}

/**
 * 4-Way Navigation: Move Right (`▶`)
 */
export function moveRight(state: AstEditorState): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  if (cursor.index < slot.length) {
    const nextNode = slot[cursor.index];
    const childSlots = getOrderedSlots(nextNode);
    if (childSlots.length > 0) {
      const firstKey = childSlots[0];
      return {
        root,
        cursor: {
          slotPath: [...cursor.slotPath, { nodeIndex: cursor.index, slotKey: firstKey }],
          index: 0,
        },
      };
    }
    return {
      root,
      cursor: { slotPath: cursor.slotPath, index: cursor.index + 1 },
    };
  }

  // At end of a nested slot -> move to next sibling slot or exit after parent
  if (cursor.slotPath.length > 0) {
    const parentPath = cursor.slotPath.slice(0, -1);
    const currentSeg = cursor.slotPath[cursor.slotPath.length - 1];
    const parentSlot = getSlotAtPath(root, parentPath);
    const parentNode = parentSlot?.[currentSeg.nodeIndex];
    if (parentNode) {
      const ordered = getOrderedSlots(parentNode);
      const pos = ordered.indexOf(currentSeg.slotKey);
      if (pos >= 0 && pos < ordered.length - 1) {
        const nextKey = ordered[pos + 1];
        return {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: currentSeg.nodeIndex, slotKey: nextKey }],
            index: 0,
          },
        };
      }
    }
    return {
      root,
      cursor: { slotPath: parentPath, index: currentSeg.nodeIndex + 1 },
    };
  }

  return state;
}

/**
 * 4-Way Navigation: Move Down (`▼`)
 * Moves numerator -> denominator, upper -> lower, exponent -> after/base, or enters adjacent fraction's den.
 */
export function moveDown(state: AstEditorState): { state: AstEditorState; handled: boolean } {
  const { root, cursor } = state;

  // Walk up from innermost slot looking for a downward transition
  for (let depth = cursor.slotPath.length - 1; depth >= 0; depth--) {
    const seg = cursor.slotPath[depth];
    const parentPath = cursor.slotPath.slice(0, depth);
    const parentSlot = getSlotAtPath(root, parentPath);
    const parentNode = parentSlot?.[seg.nodeIndex];
    if (!parentNode) continue;

    if (parentNode.type === 'fraction' && seg.slotKey === 'num') {
      const denLen = parentNode.den.length;
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'den' }],
            index: Math.min(cursor.index, denLen),
          },
        },
      };
    }

    if ((parentNode.type === 'integral' || parentNode.type === 'sum') && (seg.slotKey === 'upper' || seg.slotKey === 'expr')) {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'lower' }],
            index: parentNode.lower.length,
          },
        },
      };
    }

    if (parentNode.type === 'power' && seg.slotKey === 'exp') {
      // Drop from exponent back down to baseline (after power if base exists, else into base)
      if (parentNode.base.length > 0) {
        return {
          handled: true,
          state: {
            root,
            cursor: { slotPath: parentPath, index: seg.nodeIndex + 1 },
          },
        };
      }
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'base' }],
            index: 0,
          },
        },
      };
    }
  }

  // Check if adjacent to a fraction in current slot -> enter its denominator
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (slot) {
    const rightNode = slot[cursor.index];
    if (rightNode?.type === 'fraction') {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...cursor.slotPath, { nodeIndex: cursor.index, slotKey: 'den' }],
            index: 0,
          },
        },
      };
    }
    const leftNode = cursor.index > 0 ? slot[cursor.index - 1] : undefined;
    if (leftNode?.type === 'fraction') {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...cursor.slotPath, { nodeIndex: cursor.index - 1, slotKey: 'den' }],
            index: leftNode.den.length,
          },
        },
      };
    }
  }

  return { state, handled: false };
}

/**
 * 4-Way Navigation: Move Up (`▲`)
 * Moves denominator -> numerator, lower -> upper, base -> exponent, or enters adjacent fraction's num.
 */
export function moveUp(state: AstEditorState): { state: AstEditorState; handled: boolean } {
  const { root, cursor } = state;

  for (let depth = cursor.slotPath.length - 1; depth >= 0; depth--) {
    const seg = cursor.slotPath[depth];
    const parentPath = cursor.slotPath.slice(0, depth);
    const parentSlot = getSlotAtPath(root, parentPath);
    const parentNode = parentSlot?.[seg.nodeIndex];
    if (!parentNode) continue;

    if (parentNode.type === 'fraction' && seg.slotKey === 'den') {
      const numLen = parentNode.num.length;
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'num' }],
            index: Math.min(cursor.index, numLen),
          },
        },
      };
    }

    if ((parentNode.type === 'integral' || parentNode.type === 'sum') && (seg.slotKey === 'lower' || seg.slotKey === 'expr')) {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'upper' }],
            index: parentNode.upper.length,
          },
        },
      };
    }

    if (parentNode.type === 'power' && seg.slotKey === 'base') {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: 'exp' }],
            index: parentNode.exp.length,
          },
        },
      };
    }
  }

  // Check if adjacent to a fraction in current slot -> enter its numerator
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (slot) {
    const rightNode = slot[cursor.index];
    if (rightNode?.type === 'fraction') {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...cursor.slotPath, { nodeIndex: cursor.index, slotKey: 'num' }],
            index: 0,
          },
        },
      };
    }
    const leftNode = cursor.index > 0 ? slot[cursor.index - 1] : undefined;
    if (leftNode?.type === 'fraction') {
      return {
        handled: true,
        state: {
          root,
          cursor: {
            slotPath: [...cursor.slotPath, { nodeIndex: cursor.index - 1, slotKey: 'num' }],
            index: leftNode.num.length,
          },
        },
      };
    }
  }

  return { state, handled: false };
}

function areAllSlotsEmpty(node: MathNode): boolean {
  const keys = getOrderedSlots(node);
  return keys.every((k) => (getChildSlot(node, k)?.length ?? 0) === 0);
}

/**
 * Smart DEL: deletes node before cursor, steps into non-empty templates,
 * or cleanly unwraps a template when pressing DEL at the start of its slot.
 */
export function deleteBackward(state: AstEditorState): AstEditorState {
  const { root, cursor } = state;
  const slot = getSlotAtPath(root, cursor.slotPath);
  if (!slot) return state;

  if (cursor.index > 0) {
    const targetNode = slot[cursor.index - 1];
    if (targetNode.type === 'text' || areAllSlotsEmpty(targetNode)) {
      const nextRoot = updateSlotAtPath(root, cursor.slotPath, (s) => [
        ...s.slice(0, cursor.index - 1),
        ...s.slice(cursor.index),
      ]);
      return {
        root: nextRoot,
        cursor: { slotPath: cursor.slotPath, index: cursor.index - 1 },
      };
    }

    // Non-empty compound node right before cursor -> step into its last slot so user can edit/delete inside
    const ordered = getOrderedSlots(targetNode);
    const lastKey = ordered[ordered.length - 1];
    const lastSlot = getChildSlot(targetNode, lastKey) ?? [];
    return {
      root,
      cursor: {
        slotPath: [...cursor.slotPath, { nodeIndex: cursor.index - 1, slotKey: lastKey }],
        index: lastSlot.length,
      },
    };
  }

  // At index 0 of a nested slot -> unwrap the parent node cleanly!
  if (cursor.slotPath.length > 0) {
    const parentPath = cursor.slotPath.slice(0, -1);
    const seg = cursor.slotPath[cursor.slotPath.length - 1];
    const parentSlot = getSlotAtPath(root, parentPath);
    const parentNode = parentSlot?.[seg.nodeIndex];
    if (!parentNode) return state;

    const ordered = getOrderedSlots(parentNode);
    const firstKey = ordered[0];
    const keepNodes = getChildSlot(parentNode, firstKey) ?? [];

    // If we're at index 0 of a secondary slot that still has content, just move to end of previous slot
    const slotPos = ordered.indexOf(seg.slotKey);
    if (slotPos > 0 && slot.length > 0) {
      const prevKey = ordered[slotPos - 1];
      const prevSlot = getChildSlot(parentNode, prevKey) ?? [];
      return {
        root,
        cursor: {
          slotPath: [...parentPath, { nodeIndex: seg.nodeIndex, slotKey: prevKey }],
          index: prevSlot.length,
        },
      };
    }

    // Unwrap parent node, preserving its primary slot nodes in-place
    const nextRoot = updateSlotAtPath(root, parentPath, (s) => [
      ...s.slice(0, seg.nodeIndex),
      ...keepNodes,
      ...s.slice(seg.nodeIndex + 1),
    ]);
    return {
      root: nextRoot,
      cursor: {
        slotPath: parentPath,
        index: seg.nodeIndex + keepNodes.length,
      },
    };
  }

  return state;
}

/**
 * Serialize a MathSlot (AST) into a rock-solid mathjs / mathEngine expression string.
 */
export function astToMathString(slot: MathSlot): string {
  const parts: string[] = [];

  for (let i = 0; i < slot.length; i++) {
    const node = slot[i];
    let serialized = '';

    switch (node.type) {
      case 'text':
        serialized = node.value;
        break;
      case 'fraction': {
        const numStr = astToMathString(node.num);
        const denStr = astToMathString(node.den);
        serialized = `((${numStr})/(${denStr}))`;
        break;
      }
      case 'sqrt': {
        const inner = astToMathString(node.content);
        serialized = `sqrt(${inner})`;
        break;
      }
      case 'nthRoot': {
        const deg = astToMathString(node.degree);
        const inner = astToMathString(node.content);
        serialized = `nthRoot(${inner},${deg})`;
        break;
      }
      case 'power': {
        const base = astToMathString(node.base);
        const exp = astToMathString(node.exp);
        serialized = `((${base})^(${exp}))`;
        break;
      }
      case 'integral': {
        const expr = astToMathString(node.expr);
        const lo = astToMathString(node.lower);
        const hi = astToMathString(node.upper);
        serialized = `int(${expr},${lo},${hi})`;
        break;
      }
      case 'deriv': {
        const expr = astToMathString(node.expr);
        const at = astToMathString(node.at);
        serialized = `deriv(${expr},${at})`;
        break;
      }
      case 'sum': {
        const expr = astToMathString(node.expr);
        const lo = astToMathString(node.lower);
        const hi = astToMathString(node.upper);
        serialized = `sum(${expr},${lo},${hi})`;
        break;
      }
      case 'logBase': {
        const base = astToMathString(node.base);
        const arg = astToMathString(node.arg);
        serialized = `logBase(${base},${arg})`;
        break;
      }
      case 'abs': {
        const inner = astToMathString(node.content);
        serialized = `abs(${inner})`;
        break;
      }
    }

    // Insert explicit `*` when two adjacent AST nodes need implicit multiplication
    // e.g., [fraction, sqrt], [power, X], [2, fraction], [X, sqrt]
    if (i > 0) {
      const prevNode = slot[i - 1];
      const prevIsCompound = prevNode.type !== 'text';
      const curIsCompound = node.type !== 'text';

      if (prevIsCompound && curIsCompound) {
        parts.push('*');
      } else if (prevIsCompound && node.type === 'text') {
        if (!isBinarySeparator(node) && node.value !== ')' && node.value !== '!' && node.value !== '%') {
          parts.push('*');
        }
      } else if (curIsCompound && prevNode.type === 'text') {
        const pv = prevNode.value;
        if (!isBinarySeparator(prevNode) && pv !== '(' && !pv.endsWith('(')) {
          parts.push('*');
        }
      }
    }

    parts.push(serialized);
  }

  return parts.join('');
}
