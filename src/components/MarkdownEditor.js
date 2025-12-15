import React, { useState, useEffect, useCallback } from "react";
import { parseMarkdown } from "../utils/markdownParser";
import Toolbar from "./Toolbar";
import MarkdownPreview from "./MarkdownPreview";
import SyntaxHighlighter from "./SyntaxHighlighter";

const defaultMarkdown = `# 🚀 React Markdown Parser

## Built from Scratch with React

This is a **complete Markdown parser** with *syntax highlighting* for multiple languages!

### ✨ Features
- 🎯 Headers (h1-h6)
- **Bold** and *italic* text
- 📝 Lists (ordered and unordered)
- 🔗 [Links](https://reactjs.org) and images
- 💻 Code blocks with syntax highlighting
- 💬 Blockquotes
- 📊 Tables with gradient headers
- 🎨 Multiple language support
- ⚡ Real-time rendering

### 💡 Quick Start
1. Type markdown on the left
2. See real-time preview on the right
3. Use the dropdown to insert code blocks

### 📋 Sample Table
| Feature | Status | Notes |
|---------|--------|-------|
| Headers | ✅ | h1-h6 supported |
| Code Highlighting | ✅ | Multiple languages |
| Tables | ✅ | Gradient headers |
| Real-time Preview | ✅ | Auto-updates |

### 📄 Code Examples

\`\`\`javascript
// JavaScript example with React
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  
  return (
    <div className="counter">
      <h2>Count: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default Counter;
\`\`\`

\`\`\`python
# Python example
def fibonacci(n):
    """Generate Fibonacci sequence up to n."""
    a, b = 0, 1
    sequence = []
    while a <= n:
        sequence.append(a)
        a, b = b, a + b
    return sequence

# List comprehension
squares = [x**2 for x in range(10) if x % 2 == 0]
print(fibonacci(100))
print(squares)
\`\`\`

\`\`\`css
/* CSS example with variables */
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --text-color: #333;
  --spacing: 1rem;
}

.container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing);
  padding: calc(var(--spacing) * 2);
  background: linear-gradient(135deg, 
    var(--primary-color) 0%, 
    var(--secondary-color) 100%);
}

.button {
  background: white;
  color: var(--primary-color);
  padding: var(--spacing);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.2s;
}

.button:hover {
  transform: translateY(-2px);
}
\`\`\`

\`\`\`json
{
  "project": "React Markdown Parser",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "features": [
    "Syntax Highlighting",
    "Real-time Preview",
    "No External Libraries"
  ],
  "author": "Your Name",
  "license": "MIT"
}
\`\`\`

> 💡 **Tip**: This parser is built entirely from scratch using React hooks and custom parsing logic.
> 
> All syntax highlighting is done without external libraries!

---

**🎉 Enjoy creating beautiful markdown with React!**`;

const MarkdownEditor = () => {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [html, setHtml] = useState("");
  const [isRendering, setIsRendering] = useState(false);
  const [status, setStatus] = useState("Ready");

  const parseAndRender = useCallback((text) => {
    setIsRendering(true);
    setStatus("Rendering...");

    setTimeout(() => {
      try {
        const parsedHtml = parseMarkdown(text);
        setHtml(parsedHtml);
        setStatus("✓ Rendered successfully");
      } catch (error) {
        setStatus(`✗ Error: ${error.message}`);
        console.error("Parsing error:", error);
      } finally {
        setIsRendering(false);
      }
    }, 50);
  }, []);

  useEffect(() => {
    parseAndRender(markdown);
  }, [markdown, parseAndRender]);

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  };

  const handleInsertCodeBlock = (language) => {
    const template = `\`\`\`${language}\n// Your ${language} code here\n\`\`\``;
    setMarkdown((prev) => prev + "\n\n" + template);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setStatus("✓ Copied to clipboard");
      setTimeout(() => setStatus("Ready"), 2000);
    } catch (err) {
      setStatus("✗ Failed to copy");
    }
  };

  const handleClear = () => {
    setMarkdown("");
    setStatus("Editor cleared");
  };

  const handleLoadExample = () => {
    setMarkdown(defaultMarkdown);
    setStatus("Example loaded");
  };

  return (
    <div className="container">
      <div className="editor-section">
        <div className="section-header">
          <span>Markdown Editor</span>
          <span style={{ fontSize: "0.9em", opacity: 0.9 }}>
            {markdown.length} characters
          </span>
        </div>

        <Toolbar
          onInsertCodeBlock={handleInsertCodeBlock}
          onCopy={handleCopy}
          onClear={handleClear}
          onLoadExample={handleLoadExample}
          isRendering={isRendering}
        />

        <textarea
          value={markdown}
          onChange={handleChange}
          placeholder="Type your markdown here..."
          className="markdown-editor"
          spellCheck="false"
        />

        <div className="status-bar">
          <span>{status}</span>
          {isRendering && (
            <span className="loading" style={{ marginLeft: "10px" }}></span>
          )}
        </div>
      </div>

      <div className="preview-section">
        <div className="section-header">
          <span>Preview</span>
          <span style={{ fontSize: "0.9em", opacity: 0.9 }}>Real-time</span>
        </div>

        <MarkdownPreview html={html} />
      </div>
    </div>
  );
};

export default MarkdownEditor;
