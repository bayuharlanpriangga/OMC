import React, { useMemo } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';

interface OriasAiMarkdownProps {
  content: string;
}

const REMARK_PLUGINS = [remarkGfm, remarkBreaks];

function isSafeHref(href?: string): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  );
}

/**
 * Normalizes common LLM Markdown quirks (outside fenced code blocks) so headings,
 * bullet characters, and GFM tables always parse cleanly without raw symbols leaking.
 */
function normalizeAiMarkdown(raw: string): string {
  if (!raw) return '';

  const lines = raw.replace(/\r\n?/g, '\n').split('\n');
  const output: string[] = [];
  let inCodeFence = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      output.push(line);
      continue;
    }

    if (inCodeFence) {
      output.push(line);
      continue;
    }

    let normalized = line;

    // Convert unicode bullet symbols (•, ▪, ▸, ‣) at start of lines into standard Markdown list items
    normalized = normalized.replace(/^(\s*)[•▪▸‣]\s+/, '$1- ');

    // Fix missing space after ATX heading hashes (e.g., "###2. Judul" -> "### 2. Judul")
    normalized = normalized.replace(/^(\s*#{2,6})([^\s#])/, '$1 $2');

    // Ensure a blank line before a GFM table when immediately following prose
    const nextLine = lines[i + 1];
    const isTableHeaderStart =
      normalized.includes('|') &&
      typeof nextLine === 'string' &&
      /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(nextLine);

    if (
      isTableHeaderStart &&
      output.length > 0 &&
      output[output.length - 1].trim() !== '' &&
      !output[output.length - 1].includes('|')
    ) {
      output.push('');
    }

    output.push(normalized);
  }

  return output.join('\n').trim();
}

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ children }) => (
    <h1 className="font-display text-[15px] font-extrabold tracking-tight leading-snug mt-3.5 mb-1.5 pb-1 border-b border-current/15 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-display text-[14px] font-extrabold tracking-tight leading-snug mt-3 mb-1.5 pb-1 border-b border-current/12 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-display text-[13.5px] font-bold tracking-tight leading-snug mt-3 mb-1 first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="font-display text-[13px] font-bold leading-snug mt-2.5 mb-1 first:mt-0">
      {children}
    </h4>
  ),
  h5: ({ children }) => (
    <h5 className="font-display text-[12.5px] font-bold leading-snug mt-2 mb-0.5 opacity-95 first:mt-0">
      {children}
    </h5>
  ),
  h6: ({ children }) => (
    <h6 className="font-display text-[12px] font-bold uppercase tracking-wide leading-snug mt-2 mb-0.5 opacity-85 first:mt-0">
      {children}
    </h6>
  ),
  p: ({ children }) => (
    <p className="font-normal my-1.5 leading-[1.62] break-words first:mt-0 last:mb-0">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-bold">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic">{children}</em>
  ),
  del: ({ children }) => (
    <del className="line-through opacity-70">{children}</del>
  ),
  ul: ({ children }) => (
    <ul className="my-1.5 pl-4 space-y-1 list-disc marker:opacity-65 first:mt-0 last:mb-0 [&_ul]:my-1 [&_ul]:list-[circle] [&_ol]:my-1">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-1.5 pl-5 space-y-1 list-decimal marker:font-semibold marker:opacity-75 first:mt-0 last:mb-0 [&_ol]:my-1 [&_ul]:my-1">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="font-normal leading-[1.58] pl-0.5 [&>p]:my-0.5">
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-2 pl-3 pr-2 py-1.5 border-l-[3px] border-[#7C5AF0]/75 bg-current/[0.04] rounded-r-lg italic opacity-95 first:mt-0 last:mb-0 [&>p]:my-0.5">
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr className="my-2.5 border-0 border-t border-current/15" />
  ),
  pre: ({ children }) => (
    <pre className="my-2 overflow-x-auto rounded-xl bg-[#16102E] text-[#E6ECFF] p-3 text-[11.5px] leading-relaxed border border-white/10 shadow-inner first:mt-0 last:mb-0 [&_code]:!bg-transparent [&_code]:!p-0 [&_code]:!border-0 [&_code]:!rounded-none [&_code]:!text-[#E6ECFF] [&_code]:whitespace-pre">
      {children}
    </pre>
  ),
  code: ({ children, className }) => (
    <code
      className={`font-mono text-[11.5px] px-1.5 py-0.5 rounded-md bg-current/[0.08] border border-current/12 break-words ${className ?? ''}`}
    >
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="my-2 w-full overflow-x-auto rounded-xl border border-current/15 first:mt-0 last:mb-0">
      <table className="w-full border-collapse text-left text-[12px]">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-current/[0.06] border-b border-current/15">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-current/10">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="transition-colors hover:bg-current/[0.03]">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="px-2.5 py-1.5 font-display font-bold text-[11.5px] whitespace-nowrap align-bottom">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-2.5 py-1.5 font-normal align-top leading-snug">
      {children}
    </td>
  ),
  a: ({ href, children }) => {
    if (!isSafeHref(href)) {
      return <span className="font-medium underline underline-offset-2">{children}</span>;
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline underline-offset-2 decoration-current/45 hover:decoration-current transition-colors break-words"
      >
        {children}
      </a>
    );
  },
  input: ({ type, checked }) => {
    if (type === 'checkbox') {
      return (
        <input
          type="checkbox"
          checked={Boolean(checked)}
          readOnly
          tabIndex={-1}
          aria-hidden="true"
          className="mr-1.5 align-middle accent-[#5227CC] pointer-events-none"
        />
      );
    }
    return null;
  },
};

export const OriasAiMarkdown: React.FC<OriasAiMarkdownProps> = React.memo(({ content }) => {
  const normalized = useMemo(() => normalizeAiMarkdown(content), [content]);

  return (
    <div className="orias-ai-markdown text-[13px] leading-[1.6] break-words max-w-full min-w-0">
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        components={MARKDOWN_COMPONENTS}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
});

OriasAiMarkdown.displayName = 'OriasAiMarkdown';
