import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { Play, Copy, Check, BookOpen, Lightbulb, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button.jsx';

function CodeBlockWithActions({ codeText, language, onTryCode }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Failed to copy code', err);
    }
  };

  return (
    <div className="my-6 rounded-[6px] bg-[#23251d] text-white border border-[#33342d] overflow-hidden not-prose">
      <div className="px-4 py-2.5 bg-[#33342d] border-b border-[#4d4f46]/50 flex items-center justify-between">
        <span className="text-[12px] font-mono font-medium text-[#b6b7af] uppercase tracking-wider">
          {language || 'code'}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 text-[12px] font-medium text-[#e5e7e0] hover:text-white bg-white/5 hover:bg-white/10 rounded-[6px] border border-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c84e0] active:scale-95 cursor-pointer"
            aria-label={copied ? "Code copied to clipboard" : "Copy code to clipboard"}
            title="Copy Code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2c8c66]" />
                <span className="text-[#d9eddf]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          {onTryCode && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onTryCode(codeText, language)}
              className="py-1 px-3 text-[12px] h-auto font-bold"
              aria-label="Run code in interactive sandbox"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Run Code</span>
            </Button>
          )}
        </div>
      </div>
      <pre className="p-4 overflow-x-auto text-[13.5px] leading-relaxed font-mono selection:bg-[#f7a501]/30">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

export function MarkdownRendererComponent({ content = '', onTryCode }) {
  return (
    <div className="prose-bytelab text-[#4d4f46]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSanitize]}
        components={{
          a({ node, ...props }) {
            return (
              <a
                className="text-[#1078a3] hover:underline font-medium"
                {...props}
              />
            );
          },

          // Code blocks with "Try It Yourself" interactive button + Copy button
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            const codeText = String(children).replace(/\n$/, '');

            if (!inline && match) {
              return (
                <CodeBlockWithActions
                  codeText={codeText}
                  language={match[1]}
                  onTryCode={onTryCode}
                />
              );
            }

            return (
              <code className="bg-[#e5e7e0] text-[#23251d] rounded-[2px] px-1.5 py-0.5 font-mono text-[13.5px]" {...props}>
                {children}
              </code>
            );
          },

          // Blockquote / Alerts
          blockquote({ node, children, ...props }) {
            const childrenArray = React.Children.toArray(children);
            const rawText = childrenArray.map(c => c?.props?.children || '').flat().join(' ');

            let alertType = 'note';
            if (rawText.includes('[!CAUTION]')) alertType = 'caution';
            else if (rawText.includes('[!WARNING]')) alertType = 'warning';
            else if (rawText.includes('[!TIP]')) alertType = 'tip';
            else if (rawText.includes('[!IMPORTANT]')) alertType = 'important';

            const cleanChildren = React.Children.map(children, child => {
              if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                  children: React.Children.map(child.props.children, textNode => {
                    if (typeof textNode === 'string') {
                      return textNode.replace(/\[!(NOTE|TIP|WARNING|CAUTION|IMPORTANT)\]/g, '').trim();
                    }
                    return textNode;
                  })
                });
              }
              return child;
            });

            const alertStyles = {
              note: 'bg-[#dceaf6] border-[#2c84e0] text-[#23251d]',
              tip: 'bg-[#d9eddf] border-[#2c8c66] text-[#23251d]',
              warning: 'bg-[#f7d6d3] border-[#cd4239] text-[#23251d]',
              caution: 'bg-[#f7d6d3] border-[#cd4239] text-[#23251d]',
              important: 'bg-[#e7d8ee] border-[#7c44a6] text-[#23251d]'
            };

            const alertIcon = {
              note: <BookOpen className="w-4 h-4 text-[#2c84e0]" />,
              tip: <Lightbulb className="w-4 h-4 text-[#2c8c66]" />,
              warning: <AlertTriangle className="w-4 h-4 text-[#cd4239]" />,
              caution: <AlertTriangle className="w-4 h-4 text-[#cd4239]" />,
              important: <CheckCircle2 className="w-4 h-4 text-[#7c44a6]" />
            };

            return (
              <aside
                aria-label={`${alertType} callout`}
                className={`my-5 p-4 rounded-[6px] border-l-4 flex items-start gap-3 text-[14.5px] leading-relaxed ${alertStyles[alertType]}`}
              >
                <span className="shrink-0 mt-0.5" aria-hidden="true">
                  {alertIcon[alertType]}
                </span>
                <div className="flex-1 font-normal">{cleanChildren}</div>
              </aside>
            );
          },

          // Accessible Tables
          table({ node, ...props }) {
            return (
              <div className="my-6 overflow-x-auto rounded-[6px] border border-[#bfc1b7] bg-white">
                <table className="w-full text-[14px] text-left border-collapse" {...props} />
              </div>
            );
          },
          th({ node, ...props }) {
            return (
              <th className="bg-[#e5e7e0] px-4 py-2.5 font-semibold text-[#23251d] border-b border-[#bfc1b7] text-[13px]" {...props} />
            );
          },
          td({ node, ...props }) {
            return (
              <td className="px-4 py-2.5 border-b border-[#dcdfd2] text-[#4d4f46] text-[13.5px]" {...props} />
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export const MarkdownRenderer = React.memo(MarkdownRendererComponent);
