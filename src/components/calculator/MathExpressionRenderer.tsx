import React from 'react';
import {
  pathsEqual,
  type MathCursor,
  type MathNode,
  type MathSlot,
  type SlotPathSegment,
} from './mathAst';

interface MathExpressionRendererProps {
  root: MathSlot;
  cursor?: MathCursor | null;
  onSelectCursor?: (cursor: MathCursor) => void;
  readOnly?: boolean;
  className?: string;
}

const BlinkingCursor: React.FC = () => (
  <span
    className="inline-block w-[1.8px] h-[1.05em] bg-[#142018] align-middle animate-pulse mx-[0.5px] rounded-full"
    aria-hidden="true"
  />
);

function formatTokenDisplay(val: string): string {
  switch (val) {
    case '*':
      return '×';
    case '/':
      return '÷';
    case '-':
      return '−';
    case 'pi':
      return 'π';
    case ' nCr ':
      return 'C';
    case ' nPr ':
      return 'P';
    default:
      return val;
  }
}

interface SlotViewProps {
  slot: MathSlot;
  slotPath: SlotPathSegment[];
  cursor?: MathCursor | null;
  onSelectCursor?: (cursor: MathCursor) => void;
  depth: number;
  readOnly?: boolean;
  isRoot?: boolean;
}

const SlotView: React.FC<SlotViewProps> = ({
  slot,
  slotPath,
  cursor,
  onSelectCursor,
  depth,
  readOnly = false,
  isRoot = false,
}) => {
  const isActiveSlot = !readOnly && !!cursor && pathsEqual(cursor.slotPath, slotPath);

  const handleSlotClick = (e: React.MouseEvent, targetIndex: number) => {
    if (readOnly || !onSelectCursor) return;
    e.stopPropagation();
    onSelectCursor({ slotPath, index: targetIndex });
  };

  if (slot.length === 0) {
    if (isRoot) {
      return (
        <span
          onClick={(e) => handleSlotClick(e, 0)}
          className="inline-flex items-center min-h-[18px] cursor-text"
        >
          {isActiveSlot && <BlinkingCursor />}
          {!readOnly && <span className="text-[#566950] text-[12px] ml-0.5">0</span>}
        </span>
      );
    }

    return (
      <span
        onClick={(e) => handleSlotClick(e, 0)}
        className={`inline-flex items-center justify-center min-w-[11px] min-h-[13px] px-[2px] rounded-[2px] border border-dashed cursor-text transition-colors ${
          isActiveSlot
            ? 'border-[#18241D] bg-[#18241D]/10'
            : 'border-[#5A6D54] bg-[#B8C8A4]/40 hover:border-[#18241D]'
        }`}
      >
        {isActiveSlot ? <BlinkingCursor /> : <span className="opacity-0 text-[9px]">0</span>}
      </span>
    );
  }

  return (
    <span
      onClick={(e) => handleSlotClick(e, slot.length)}
      className={`inline-flex items-center flex-wrap cursor-text ${
        isActiveSlot && !isRoot ? 'bg-[#18241D]/[0.06] rounded-[2px]' : ''
      }`}
    >
      {isActiveSlot && cursor?.index === 0 && <BlinkingCursor />}
      {slot.map((node, idx) => (
        <React.Fragment key={node.id}>
          <NodeView
            node={node}
            nodeIndex={idx}
            parentPath={slotPath}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth}
            readOnly={readOnly}
          />
          {isActiveSlot && cursor?.index === idx + 1 && <BlinkingCursor />}
        </React.Fragment>
      ))}
    </span>
  );
};

interface NodeViewProps {
  node: MathNode;
  nodeIndex: number;
  parentPath: SlotPathSegment[];
  cursor?: MathCursor | null;
  onSelectCursor?: (cursor: MathCursor) => void;
  depth: number;
  readOnly?: boolean;
}

const NodeView: React.FC<NodeViewProps> = ({
  node,
  nodeIndex,
  parentPath,
  cursor,
  onSelectCursor,
  depth,
  readOnly = false,
}) => {
  const childPath = (slotKey: SlotPathSegment['slotKey']): SlotPathSegment[] => [
    ...parentPath,
    { nodeIndex, slotKey },
  ];

  const subScaleCls = depth === 0 ? 'text-[11px]' : 'text-[9.5px]';
  const tinyScaleCls = depth === 0 ? 'text-[9.5px]' : 'text-[8.5px]';

  switch (node.type) {
    case 'text': {
      const display = formatTokenDisplay(node.value);
      const isOp = ['+', '−', '×', '÷', '='].includes(display);
      return (
        <span
          onClick={(e) => {
            if (readOnly || !onSelectCursor) return;
            e.stopPropagation();
            onSelectCursor({ slotPath: parentPath, index: nodeIndex + 1 });
          }}
          className={`inline-block leading-none ${isOp ? 'mx-[1.5px]' : ''}`}
        >
          {display}
        </span>
      );
    }

    case 'fraction':
      return (
        <span
          data-math-node="fraction"
          className={`inline-flex flex-col items-center justify-center align-middle mx-[2px] leading-tight ${subScaleCls}`}
        >
          <span className="px-[3px] pb-[1px] flex items-center justify-center">
            <SlotView
              slot={node.num}
              slotPath={childPath('num')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
          <span className="w-full min-w-[14px] h-[1.5px] bg-[#18241D] rounded-full" />
          <span className="px-[3px] pt-[1px] flex items-center justify-center">
            <SlotView
              slot={node.den}
              slotPath={childPath('den')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
        </span>
      );

    case 'sqrt':
      return (
        <span
          data-math-node="sqrt"
          className="inline-flex items-stretch align-middle mx-[1.5px]"
        >
          {/* Crisp SVG radical hook */}
          <svg
            viewBox="0 0 10 18"
            className="w-[8px] h-auto self-stretch text-[#18241D] shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 1 10 L 3.5 16.5 L 9.5 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="border-t-[1.5px] border-[#18241D] pt-[1px] pl-[1px] pr-[2px] inline-flex items-center">
            <SlotView
              slot={node.content}
              slotPath={childPath('content')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
        </span>
      );

    case 'nthRoot':
      return (
        <span
          data-math-node="nthRoot"
          className="inline-flex items-stretch align-middle mx-[1.5px]"
        >
          <span className={`${tinyScaleCls} self-start -mr-[2px] -mt-[2px] leading-none`}>
            <SlotView
              slot={node.degree}
              slotPath={childPath('degree')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
          <svg
            viewBox="0 0 10 18"
            className="w-[8px] h-auto self-stretch text-[#18241D] shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 1 10 L 3.5 16.5 L 9.5 1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="border-t-[1.5px] border-[#18241D] pt-[1px] pl-[1px] pr-[2px] inline-flex items-center">
            <SlotView
              slot={node.content}
              slotPath={childPath('content')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
        </span>
      );

    case 'power':
      return (
        <span
          data-math-node="power"
          className="inline-flex items-baseline align-baseline mx-[0.5px]"
        >
          <SlotView
            slot={node.base}
            slotPath={childPath('base')}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth}
            readOnly={readOnly}
          />
          <span className={`inline-flex items-center -translate-y-[0.42em] ml-[1px] leading-none ${tinyScaleCls}`}>
            <SlotView
              slot={node.exp}
              slotPath={childPath('exp')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
        </span>
      );

    case 'integral':
      return (
        <span
          data-math-node="integral"
          className="inline-flex items-center align-middle mx-[2px]"
        >
          <span className="text-[19px] font-serif leading-none -mr-[1px]">∫</span>
          <span className={`inline-flex flex-col justify-between leading-none mr-[2px] gap-[2px] ${tinyScaleCls}`}>
            <SlotView
              slot={node.upper}
              slotPath={childPath('upper')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
            <SlotView
              slot={node.lower}
              slotPath={childPath('lower')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
          <span className="inline-flex items-center">
            <span>(</span>
            <SlotView
              slot={node.expr}
              slotPath={childPath('expr')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
            <span>)dx</span>
          </span>
        </span>
      );

    case 'deriv':
      return (
        <span
          data-math-node="deriv"
          className="inline-flex items-center align-middle mx-[2px]"
        >
          <span className={`inline-flex flex-col items-center leading-none mr-[2px] ${tinyScaleCls}`}>
            <span>d</span>
            <span className="w-full h-[1px] bg-[#18241D]" />
            <span>dx</span>
          </span>
          <span>(</span>
          <SlotView
            slot={node.expr}
            slotPath={childPath('expr')}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth + 1}
            readOnly={readOnly}
          />
          <span>)</span>
          <span className="inline-flex items-end border-l-[1.5px] border-[#18241D] pl-[2px] ml-[2px] min-h-[16px]">
            <span className={`inline-flex items-center leading-none ${tinyScaleCls}`}>
              <span>x=</span>
              <SlotView
                slot={node.at}
                slotPath={childPath('at')}
                cursor={cursor}
                onSelectCursor={onSelectCursor}
                depth={depth + 1}
                readOnly={readOnly}
              />
            </span>
          </span>
        </span>
      );

    case 'sum':
      return (
        <span
          data-math-node="sum"
          className="inline-flex items-center align-middle mx-[2px]"
        >
          <span className="inline-flex flex-col items-center leading-none mr-[2px]">
            <span className={tinyScaleCls}>
              <SlotView
                slot={node.upper}
                slotPath={childPath('upper')}
                cursor={cursor}
                onSelectCursor={onSelectCursor}
                depth={depth + 1}
                readOnly={readOnly}
              />
            </span>
            <span className="text-[16px] font-serif leading-none">Σ</span>
            <span className={`inline-flex items-center ${tinyScaleCls}`}>
              <span>x=</span>
              <SlotView
                slot={node.lower}
                slotPath={childPath('lower')}
                cursor={cursor}
                onSelectCursor={onSelectCursor}
                depth={depth + 1}
                readOnly={readOnly}
              />
            </span>
          </span>
          <span>(</span>
          <SlotView
            slot={node.expr}
            slotPath={childPath('expr')}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth + 1}
            readOnly={readOnly}
          />
          <span>)</span>
        </span>
      );

    case 'logBase':
      return (
        <span
          data-math-node="logBase"
          className="inline-flex items-baseline align-baseline mx-[1.5px]"
        >
          <span>log</span>
          <span className={`inline-flex items-center translate-y-[0.25em] mr-[1px] leading-none ${tinyScaleCls}`}>
            <SlotView
              slot={node.base}
              slotPath={childPath('base')}
              cursor={cursor}
              onSelectCursor={onSelectCursor}
              depth={depth + 1}
              readOnly={readOnly}
            />
          </span>
          <span>(</span>
          <SlotView
            slot={node.arg}
            slotPath={childPath('arg')}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth + 1}
            readOnly={readOnly}
          />
          <span>)</span>
        </span>
      );

    case 'abs':
      return (
        <span
          data-math-node="abs"
          className="inline-flex items-center align-middle mx-[1.5px] border-x-[1.5px] border-[#18241D] px-[2px] leading-tight"
        >
          <SlotView
            slot={node.content}
            slotPath={childPath('content')}
            cursor={cursor}
            onSelectCursor={onSelectCursor}
            depth={depth + 1}
            readOnly={readOnly}
          />
        </span>
      );
  }
};

export const MathExpressionRenderer: React.FC<MathExpressionRendererProps> = ({
  root,
  cursor,
  onSelectCursor,
  readOnly = false,
  className = '',
}) => {
  return (
    <div
      className={`font-mono text-[14px] text-[#18241D] leading-snug inline-flex items-center flex-wrap ${className}`}
    >
      <SlotView
        slot={root}
        slotPath={[]}
        cursor={cursor}
        onSelectCursor={onSelectCursor}
        depth={0}
        readOnly={readOnly}
        isRoot
      />
    </div>
  );
};
