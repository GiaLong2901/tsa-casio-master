import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

function renderKatexSafe(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

type Segment =
  | { type: 'display-math'; content: string }
  | { type: 'inline-math'; content: string }
  | { type: 'text'; content: string };

/**
 * Splits a string into display math ($$...$$), inline math ($...$), and plain text segments.
 */
function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', content: textBuf });
      textBuf = '';
    }
  };

  while (i < input.length) {
    // Escaped dollar sign \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const endIdx = input.indexOf('$$', i + 2);
      if (endIdx !== -1) {
        flushText();
        segments.push({
          type: 'display-math',
          content: input.slice(i + 2, endIdx),
        });
        i = endIdx + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let endIdx = i + 1;
      while (endIdx < input.length) {
        if (input[endIdx] === '\\' && input[endIdx + 1] === '$') {
          endIdx += 2;
          continue;
        }
        if (input[endIdx] === '$') {
          break;
        }
        endIdx++;
      }

      if (endIdx < input.length && input[endIdx] === '$' && endIdx > i + 1) {
        flushText();
        segments.push({
          type: 'inline-math',
          content: input.slice(i + 1, endIdx),
        });
        i = endIdx + 1;
        continue;
      }
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  return segments;
}

/**
 * Renders plain text with **bold**, `code`, and newline support.
 */
function renderFormattedPlainText(text: string, keyPrefix: string): React.ReactNode[] {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];

  lines.forEach((line, lineIdx) => {
    if (lineIdx > 0) {
      nodes.push(<br key={`${keyPrefix}-br-${lineIdx}`} />);
    }

    // Match **bold** or `code`
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(
          <React.Fragment key={`${keyPrefix}-t-${lineIdx}-${partIdx++}`}>
            {line.slice(lastIndex, match.index)}
          </React.Fragment>
        );
      }

      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        nodes.push(
          <strong
            key={`${keyPrefix}-b-${lineIdx}-${partIdx++}`}
            className="font-extrabold text-[#2B2B2B]"
          >
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        nodes.push(
          <code
            key={`${keyPrefix}-c-${lineIdx}-${partIdx++}`}
            className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800 border border-slate-200"
          >
            {token.slice(1, -1)}
          </code>
        );
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < line.length) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-e-${lineIdx}-${partIdx++}`}>
          {line.slice(lastIndex)}
        </React.Fragment>
      );
    }
  });

  return nodes;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => parseMathSegments(text ?? ''), [text]);

  return (
    <span className={`leading-relaxed break-words ${className}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'display-math') {
          const html = renderKatexSafe(seg.content, true);
          return (
            <span
              key={`dm-${idx}`}
              className="my-2 block overflow-x-auto py-1 text-center"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        if (seg.type === 'inline-math') {
          const html = renderKatexSafe(seg.content, false);
          return (
            <span
              key={`im-${idx}`}
              className="inline-block align-baseline mx-0.5"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        return (
          <React.Fragment key={`tx-${idx}`}>
            {renderFormattedPlainText(seg.content, `tx-${idx}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export const MathBlock: React.FC<MathBlockProps> = ({
  latex,
  displayMode = true,
  className = '',
}) => {
  const html = useMemo(() => renderKatexSafe(latex ?? '', displayMode), [latex, displayMode]);

  return (
    <div
      className={`overflow-x-auto ${displayMode ? 'text-center py-1' : 'inline-block'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
