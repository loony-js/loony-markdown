export class SyntaxHighlighter {
  constructor() {
    this.languagePatterns = {
      javascript: {
        keywords:
          /\b(function|const|let|var|if|else|for|while|do|switch|case|break|continue|return|try|catch|finally|throw|new|this|class|extends|super|import|export|default|async|await|typeof|instanceof|in|of|true|false|null|undefined|void|yield)\b/g,
        functions: /\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,
        strings: /(['"`])(?:(?!\1)[^\\]|\\.)*?\1/g,
        comments: /(\/\/.*$|\/\*[\s\S]*?\*\/)/g,
        numbers: /\b\d+(\.\d+)?\b/g,
        operators: /[=!<>]=?|[+\-*/%&|^]=?|\.\.\./g,
        classNames: /\b(class|interface|enum)\s+([A-Z][a-zA-Z0-9_$]*)/g,
      },
      python: {
        keywords:
          /\b(def|class|if|elif|else|for|while|try|except|finally|with|as|import|from|return|yield|pass|break|continue|lambda|and|or|not|in|is|None|True|False)\b/g,
        functions: /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g,
        strings:
          /(['"])(?:(?!\1)[^\\]|\\.)*?\1|('''[\s\S]*?'''|"""[\s\S]*?""")/g,
        comments: /#.*$/g,
        numbers: /\b\d+(\.\d+)?\b/g,
        decorators: /@[a-zA-Z_][a-zA-Z0-9_]*/g,
      },
      html: {
        tags: /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>?/g,
        attributes: /\s([a-zA-Z-]+)=/g,
        attributeValues: /=(["'])(.*?)\1/g,
        comments: /<!--[\s\S]*?-->/g,
      },
      css: {
        properties: /([a-zA-Z-]+)\s*:/g,
        values: /:\s*([^;]+);/g,
        colors: /#([a-fA-F0-9]{3,6})|\b(rgb|rgba|hsl|hsla)\([^)]+\)/g,
        comments: /\/\*[\s\S]*?\*\//g,
      },
      json: {
        keys: /"([^"]+)"\s*:/g,
        strings: /"([^"]+)"/g,
        numbers: /\b\d+(\.\d+)?\b/g,
        booleans: /\b(true|false)\b/g,
      },
    };
  }

  highlight(code, language = "javascript") {
    const patterns =
      this.languagePatterns[language] || this.languagePatterns.javascript;
    let highlighted = this.escapeHtml(code);

    if (language === "javascript") {
      highlighted = this.highlightJavaScript(highlighted, patterns);
    } else if (language === "python") {
      highlighted = this.highlightPython(highlighted, patterns);
    } else if (language === "html") {
      highlighted = this.highlightHTML(highlighted, patterns);
    } else if (language === "css") {
      highlighted = this.highlightCSS(highlighted, patterns);
    } else if (language === "json") {
      highlighted = this.highlightJSON(highlighted, patterns);
    }

    return highlighted;
  }

  escapeHtml(text) {
    const escapeMap = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return text.replace(/[&<>"']/g, (m) => escapeMap[m]);
  }

  highlightJavaScript(code, patterns) {
    code = code.replace(patterns.comments, '<span class="comment">$&</span>');
    code = code.replace(patterns.strings, '<span class="string">$&</span>');
    code = code.replace(
      patterns.classNames,
      '$1 <span class="class-name">$2</span>'
    );
    code = code.replace(patterns.keywords, '<span class="keyword">$&</span>');
    code = code.replace(
      patterns.functions,
      '<span class="function">$1</span>('
    );
    code = code.replace(patterns.numbers, '<span class="number">$&</span>');
    return code;
  }

  highlightPython(code, patterns) {
    code = code.replace(patterns.comments, '<span class="comment">$&</span>');
    code = code.replace(patterns.strings, '<span class="string">$&</span>');
    code = code.replace(
      patterns.decorators,
      '<span class="decorator">$&</span>'
    );
    code = code.replace(patterns.keywords, '<span class="keyword">$&</span>');
    code = code.replace(
      patterns.functions,
      '<span class="function">$1</span>('
    );
    code = code.replace(patterns.numbers, '<span class="number">$&</span>');
    return code;
  }

  highlightHTML(code, patterns) {
    code = code.replace(patterns.comments, '<span class="comment">$&</span>');
    code = code.replace(patterns.tags, (match, tagName) => {
      if (match.startsWith("</")) {
        return `</<span class="tag">${tagName}</span>>`;
      }
      return match.replace(tagName, `<span class="tag">${tagName}</span>`);
    });
    code = code.replace(
      patterns.attributes,
      ' <span class="attr-name">$1</span>='
    );
    code = code.replace(
      patterns.attributeValues,
      '=<span class="attr-value">$1$2$1</span>'
    );
    return code;
  }

  highlightCSS(code, patterns) {
    code = code.replace(patterns.comments, '<span class="comment">$&</span>');
    code = code.replace(
      patterns.properties,
      '<span class="property">$1</span>:'
    );
    code = code.replace(patterns.values, ': <span class="value">$1</span>;');
    code = code.replace(patterns.colors, '<span class="value">$&</span>');
    return code;
  }

  highlightJSON(code, patterns) {
    code = code.replace(patterns.keys, '"<span class="property">$1</span>":');
    code = code.replace(patterns.strings, (match) => {
      if (
        match.startsWith('"') &&
        match.endsWith('"') &&
        !match.includes(":")
      ) {
        return '<span class="string">' + match + "</span>";
      }
      return match;
    });
    code = code.replace(patterns.numbers, '<span class="number">$&</span>');
    code = code.replace(patterns.booleans, '<span class="boolean">$&</span>');
    return code;
  }
}

export const highlightCode = (code, language) => {
  const highlighter = new SyntaxHighlighter();
  return highlighter.highlight(code, language);
};
