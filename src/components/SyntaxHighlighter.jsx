import React, { useEffect, useRef } from "react";
import { highlightCode } from "../utils/syntaxHighlighter";

const SyntaxHighlighter = ({ code, language = "javascript" }) => {
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      const highlighted = highlightCode(code, language);
      codeRef.current.innerHTML = highlighted;
    }
  }, [code, language]);

  const getLanguageName = (lang) => {
    const names = {
      javascript: "JavaScript",
      python: "Python",
      html: "HTML",
      css: "CSS",
      json: "JSON",
      java: "Java",
      cpp: "C++",
      php: "PHP",
      ruby: "Ruby",
      sql: "SQL",
      bash: "Bash",
    };
    return names[lang] || lang;
  };

  return (
    <div className="code-block-container" style={{ position: "relative" }}>
      <span className="language-badge">{getLanguageName(language)}</span>
      <pre className={`language-${language}`}>
        <code ref={codeRef} className={`language-${language}`}>
          {code}
        </code>
      </pre>
    </div>
  );
};

export default SyntaxHighlighter;
