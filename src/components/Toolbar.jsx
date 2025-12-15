import React from "react";

const Toolbar = ({
  onInsertCodeBlock,
  onCopy,
  onClear,
  onLoadExample,
  isRendering,
}) => {
  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "html", label: "HTML" },
    { value: "css", label: "CSS" },
    { value: "json", label: "JSON" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
    { value: "php", label: "PHP" },
    { value: "ruby", label: "Ruby" },
    { value: "sql", label: "SQL" },
    { value: "bash", label: "Bash" },
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <select
          onChange={(e) => onInsertCodeBlock(e.target.value)}
          defaultValue=""
          className="language-select"
        >
          <option value="" disabled>
            Insert Code Block
          </option>
          {languages.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>
        <button
          onClick={onCopy}
          className="btn btn-secondary"
          title="Copy to clipboard"
        >
          📋 Copy
        </button>
      </div>

      <div className="toolbar-right">
        <button onClick={onLoadExample} className="btn btn-primary">
          📚 Example
        </button>
        <button onClick={onClear} className="btn btn-danger">
          🗑️ Clear
        </button>
        {isRendering && <span className="loading-indicator">Rendering...</span>}
      </div>
    </div>
  );
};

export default Toolbar;
