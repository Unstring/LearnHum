import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useMemo } from 'react';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors } from '../../theme/colors';

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  return (
    <div
      style={{
        fontSize: 16,
        lineHeight: 1.8,
        color: themeColors.foreground,
      }}
      className="markdown-content"
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 style={{ 
              fontSize: 32, 
              fontWeight: 800, 
              marginTop: 40, 
              marginBottom: 16, 
              color: themeColors.foreground,
              lineHeight: 1.3,
            }}>
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 style={{ 
              fontSize: 28, 
              fontWeight: 700, 
              marginTop: 32, 
              marginBottom: 14, 
              color: themeColors.foreground,
              lineHeight: 1.3,
            }}>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 style={{ 
              fontSize: 24, 
              fontWeight: 700, 
              marginTop: 28, 
              marginBottom: 12, 
              color: themeColors.foreground,
              lineHeight: 1.4,
            }}>
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 style={{ 
              fontSize: 20, 
              fontWeight: 600, 
              marginTop: 24, 
              marginBottom: 10, 
              color: themeColors.foreground,
              lineHeight: 1.4,
            }}>
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p style={{ 
              marginBottom: 16, 
              lineHeight: 1.8,
              color: themeColors.foreground,
            }}>
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul style={{ 
              marginBottom: 16, 
              paddingLeft: 24,
              color: themeColors.foreground,
            }}>
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol style={{ 
              marginBottom: 16, 
              paddingLeft: 24,
              color: themeColors.foreground,
            }}>
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li style={{ 
              marginBottom: 8,
              lineHeight: 1.7,
              color: themeColors.foreground,
            }}>
              {children}
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote style={{ 
              borderLeft: `4px solid ${themeColors.primary}`,
              paddingLeft: 20,
              marginLeft: 0,
              marginBottom: 16,
              fontStyle: 'italic',
              color: themeColors.mutedForeground,
            }}>
              {children}
            </blockquote>
          ),
          code: ({ children, className }) => {
            const isInline = !className;
            return isInline ? (
              <code style={{ 
                background: themeColors.muted,
                padding: '2px 6px',
                borderRadius: 4,
                fontSize: 14,
                fontFamily: 'monospace',
                color: themeColors.foreground,
              }}>
                {children}
              </code>
            ) : (
              <code style={{ 
                display: 'block',
                background: themeColors.muted,
                padding: 16,
                borderRadius: 8,
                fontSize: 14,
                fontFamily: 'monospace',
                overflowX: 'auto',
                marginBottom: 16,
                color: themeColors.foreground,
              }}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre style={{ 
              background: themeColors.muted,
              padding: 16,
              borderRadius: 8,
              overflowX: 'auto',
              marginBottom: 16,
            }}>
              {children}
            </pre>
          ),
          a: ({ children, href }) => (
            <a 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ 
                color: themeColors.primary,
                textDecoration: 'none',
                borderBottom: `1px solid ${themeColors.primary}`,
              }}
            >
              {children}
            </a>
          ),
          hr: () => (
            <hr style={{ 
              border: 'none',
              borderTop: `1px solid ${themeColors.border}`,
              marginTop: 32,
              marginBottom: 32,
            }} />
          ),
          table: ({ children }) => (
            <div style={{ overflowX: 'auto', marginBottom: 16 }}>
              <table style={{ 
                width: '100%',
                borderCollapse: 'collapse',
                border: `1px solid ${themeColors.border}`,
              }}>
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th style={{ 
              padding: 12,
              textAlign: 'left',
              background: themeColors.muted,
              border: `1px solid ${themeColors.border}`,
              fontWeight: 600,
              color: themeColors.foreground,
            }}>
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td style={{ 
              padding: 12,
              border: `1px solid ${themeColors.border}`,
              color: themeColors.foreground,
            }}>
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
