/**
 * Simple Markdown to HTML converter
 * Supports basic Markdown syntax:
 * - Headers (# ## ###)
 * - Bold (**text**)
 * - Italic (*text*)
 * - Code blocks (```language\ncode\n```)
 * - Inline code (`code`)
 * - Links ([text](url))
 * - Lists (- item and 1. item)
 * - Blockquotes (> text)
 * - Horizontal rules (---)
 */

export function markdownToHTML(markdown: string): string {
  let html = markdown
  
  // Escape HTML special characters first
  html = escapeHTML(html)
  
  // Code blocks (must be processed first to avoid interference with other parsing)
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, language, code) => {
    const lang = language ? ` class="language-${language}"` : ''
    return `<pre><code${lang}>${code.trim()}</code></pre>`
  })
  
  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')
  
  // Headers
  html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>')
  html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>')
  html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>')
  
  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  
  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>')
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
  
  // Unordered lists
  html = html.replace(/^- (.*$)/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
  
  // Ordered lists
  html = html.replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
  html = html.replace(/(<li>.*<\/li>)/s, '<ol>$1</ol>')
  
  // Blockquotes
  html = html.replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>')
  
  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr>')
  
  // Paragraphs - split by double line breaks and wrap in <p> tags
  html = html.split('\n\n').map(paragraph => {
    paragraph = paragraph.trim()
    if (paragraph && !paragraph.match(/^<[h|u|o|b|p|pre]/)) {
      return `<p>${paragraph}</p>`
    }
    return paragraph
  }).join('\n')
  
  // Clean up any empty paragraphs
  html = html.replace(/<p><\/p>/g, '')
  html = html.replace(/<p>\s*<\/p>/g, '')
  
  return html
}

function escapeHTML(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

/**
 * Enhanced documentation formatter with syntax highlighting
 */
export function formatDocumentation(content: string, title: string = 'GOSRT Documentation'): string {
  const htmlContent = markdownToHTML(content)
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(title)}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #ffffff;
            padding: 0;
            margin: 0;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 2rem;
            min-height: 100vh;
        }
        
        .header {
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 1rem;
            margin-bottom: 2rem;
        }
        
        .header h1 {
            font-size: 2rem;
            font-weight: 700;
            color: #1a202c;
            margin-bottom: 0.5rem;
        }
        
        .header .subtitle {
            color: #64748b;
            font-size: 1.1rem;
        }
        
        h1 {
            font-size: 2rem;
            font-weight: 700;
            color: #1a202c;
            margin: 2rem 0 1rem 0;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 0.5rem;
        }
        
        h2 {
            font-size: 1.5rem;
            font-weight: 600;
            color: #2d3748;
            margin: 1.5rem 0 0.75rem 0;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 0.25rem;
        }
        
        h3 {
            font-size: 1.25rem;
            font-weight: 600;
            color: #4a5568;
            margin: 1.25rem 0 0.5rem 0;
        }
        
        p {
            margin-bottom: 1rem;
            color: #2d3748;
        }
        
        pre {
            background: #1a202c;
            color: #e2e8f0;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
            margin: 1rem 0;
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            font-size: 0.875rem;
            line-height: 1.4;
        }
        
        code {
            background: #f1f5f9;
            color: #e11d48;
            padding: 0.125rem 0.25rem;
            border-radius: 0.25rem;
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            font-size: 0.875em;
        }
        
        pre code {
            background: none;
            color: inherit;
            padding: 0;
            border-radius: 0;
        }
        
        blockquote {
            border-left: 4px solid #3b82f6;
            padding-left: 1rem;
            margin: 1rem 0;
            color: #64748b;
            font-style: italic;
        }
        
        ul, ol {
            margin: 1rem 0;
            padding-left: 2rem;
        }
        
        li {
            margin-bottom: 0.5rem;
            color: #2d3748;
        }
        
        ul li {
            list-style-type: disc;
        }
        
        ol li {
            list-style-type: decimal;
        }
        
        hr {
            border: none;
            border-top: 1px solid #e2e8f0;
            margin: 2rem 0;
        }
        
        a {
            color: #3b82f6;
            text-decoration: none;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s;
        }
        
        a:hover {
            border-bottom-color: #3b82f6;
            color: #2563eb;
        }
        
        .code-block-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
            font-size: 0.75rem;
            color: #64748b;
        }
        
        .copy-button {
            background: #3b82f6;
            color: white;
            border: none;
            padding: 0.25rem 0.5rem;
            border-radius: 0.25rem;
            cursor: pointer;
            font-size: 0.75rem;
            transition: background-color 0.2s;
        }
        
        .copy-button:hover {
            background: #2563eb;
        }
        
        .language-badge {
            background: #475569;
            color: white;
            padding: 0.125rem 0.375rem;
            border-radius: 0.25rem;
            font-size: 0.75rem;
            text-transform: uppercase;
        }
        
        .note {
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 0.375rem;
            padding: 0.75rem;
            margin: 1rem 0;
        }
        
        .note-title {
            font-weight: 600;
            color: #92400e;
            margin-bottom: 0.25rem;
        }
        
        .warning {
            background: #fee2e2;
            border: 1px solid #ef4444;
            border-radius: 0.375rem;
            padding: 0.75rem;
            margin: 1rem 0;
        }
        
        .warning-title {
            font-weight: 600;
            color: #991b1b;
            margin-bottom: 0.25rem;
        }
        
        .success {
            background: #d1fae5;
            border: 1px solid #10b981;
            border-radius: 0.375rem;
            padding: 0.75rem;
            margin: 1rem 0;
        }
        
        .success-title {
            font-weight: 600;
            color: #065f46;
            margin-bottom: 0.25rem;
        }
        
        @media (max-width: 768px) {
            .container {
                padding: 1rem;
            }
            
            h1 {
                font-size: 1.75rem;
            }
            
            h2 {
                font-size: 1.25rem;
            }
            
            h3 {
                font-size: 1.125rem;
            }
            
            pre {
                font-size: 0.8rem;
                padding: 0.75rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>${escapeHTML(title)}</h1>
            <div class="subtitle">Global Open Standard for Regulatory Technology</div>
        </div>
        <div class="content">
            ${htmlContent}
        </div>
    </div>
    
    <script>
        // Add copy functionality to code blocks
        document.addEventListener('DOMContentLoaded', function() {
            const codeBlocks = document.querySelectorAll('pre');
            
            codeBlocks.forEach(function(block) {
                const code = block.querySelector('code');
                if (!code) return;
                
                // Create header with language and copy button
                const header = document.createElement('div');
                header.className = 'code-block-header';
                
                // Add language badge if there's a language class
                const languageMatch = code.className.match(/language-(\\w+)/);
                if (languageMatch) {
                    const langBadge = document.createElement('span');
                    langBadge.className = 'language-badge';
                    langBadge.textContent = languageMatch[1];
                    header.appendChild(langBadge);
                }
                
                // Add copy button
                const copyButton = document.createElement('button');
                copyButton.className = 'copy-button';
                copyButton.textContent = 'Copy';
                copyButton.onclick = function() {
                    navigator.clipboard.writeText(code.textContent).then(function() {
                        copyButton.textContent = 'Copied!';
                        setTimeout(function() {
                            copyButton.textContent = 'Copy';
                        }, 2000);
                    });
                };
                header.appendChild(copyButton);
                
                // Insert header before the code block
                block.parentNode.insertBefore(header, block);
            });
        });
    </script>
</body>
</html>`
}