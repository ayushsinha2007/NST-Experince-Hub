import type { ReactNode } from 'react';

const PYTHON_KEYWORDS = new Set([
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'break',
  'continue',
  'and',
  'or',
  'not',
  'True',
  'False',
  'None',
  'def',
  'return',
]);

const PYTHON_BUILTINS = new Set(['print', 'range', 'len']);

function highlightLine(line: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const regex = /("[^"]*"|'[^']*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|#.*$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const word = match[0];
    if (word.startsWith('#')) {
      tokens.push(
        <span key={keyIdx++} className="text-slate-400 italic">
          {word}
        </span>
      );
    } else if (word.startsWith('"') || word.startsWith("'")) {
      tokens.push(
        <span key={keyIdx++} className="text-[#F6B28B]">
          {word}
        </span>
      );
    } else if (/^\d+$/.test(word)) {
      tokens.push(
        <span key={keyIdx++} className="text-[#9FD3C7]">
          {word}
        </span>
      );
    } else if (PYTHON_KEYWORDS.has(word)) {
      tokens.push(
        <span key={keyIdx++} className="font-semibold text-[#C4B7F5]">
          {word}
        </span>
      );
    } else if (PYTHON_BUILTINS.has(word)) {
      tokens.push(
        <span key={keyIdx++} className="text-[#8CC4F2]">
          {word}
        </span>
      );
    } else {
      tokens.push(
        <span key={keyIdx++} className="text-ivory">
          {word}
        </span>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : [' '];
}

export function PythonCodeBlock({ code }: { code: string }) {
  const lines = code.split('\n');

  return (
    <div className="overflow-hidden rounded-2xl border border-navy/20 bg-navy shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-peach" />
          <span className="h-2.5 w-2.5 rounded-full bg-sage" />
          <span className="h-2.5 w-2.5 rounded-full bg-powder" />
        </div>
        <span className="font-mono text-[11px] font-medium text-ivory/70">snippet.py</span>
      </div>
      <div className="overflow-x-auto p-4 sm:p-5">
        <pre className="font-mono text-sm leading-relaxed text-ivory sm:text-[15px]">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex">
                <span
                  className="mr-4 w-5 shrink-0 select-none text-right text-xs text-ivory/40"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
