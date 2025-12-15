import React, { useEffect, useRef } from "react";
import { highlightCode } from "../utils/syntaxHighlighter";

const MarkdownPreview = ({ html }) => {
  const previewRef = useRef(null);

  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.innerHTML = html;

      // Apply syntax highlighting to code blocks
      const codeBlocks = previewRef.current.querySelectorAll("pre code");
      codeBlocks.forEach((block) => {
        const pre = block.parentElement;
        const languageClass = [...pre.classList].find((cls) =>
          cls.startsWith("language-")
        );
        if (languageClass) {
          const language = languageClass.replace("language-", "");
          const code = block.textContent;
          const highlighted = highlightCode(code, language);
          block.innerHTML = highlighted;
        }
      });
    }
  }, [html]);

  return (
    <div className="markdown-preview">
      <div
        ref={previewRef}
        className="markdown-content"
        style={{
          padding: "20px",
          height: "calc(100% - 60px)",
          overflowY: "auto",
          lineHeight: "1.6",
        }}
      />
    </div>
  );
};

export default MarkdownPreview;
