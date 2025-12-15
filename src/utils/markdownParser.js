export class MarkdownParser {
  constructor() {
    this.rules = {
      heading: /^(#{1,6})\s+(.+)$/gm,
      bold: /\*\*(.*?)\*\*|__(.*?)__/g,
      italic: /\*(.*?)\*|_(.*?)_/g,
      code: /`([^`]+)`/g,
      codeBlock: /```([\w]*)\n([\s\S]*?)```/g,
      blockquote: /^>\s+(.+)$/gm,
      horizontalRule: /^(?:-{3,}|\*{3,})$/gm,
      link: /\[([^\]]+)\]\(([^)]+)\)/g,
      image: /!\[([^\]]+)\]\(([^)]+)\)/g,
      unorderedList: /^[\s]*[-*+]\s+(.+)$/gm,
      orderedList: /^[\s]*\d+\.\s+(.+)$/gm,
      table: /^\|(.+)\|\n\|[-:| ]+\|(?:\n\|(.+)\|)+/gm,
      tableRow: /\|(.+)\|/g,
      tableDivider: /^\|[-:| ]+\|$/gm,
      lineBreak: /\n{2,}/g,
    };
  }

  parse(text) {
    let html = this.escapeHtml(text);

    // Process code blocks first
    html = this.parseCodeBlocks(html);

    // Process other elements
    html = this.parseHeadings(html);
    html = this.parseLists(html);
    html = this.parseBlockquotes(html);
    html = this.parseTables(html);
    html = this.parseHorizontalRules(html);
    html = this.parseInlineElements(html);
    html = this.parseParagraphs(html);

    return html;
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

  parseCodeBlocks(text) {
    return text.replace(this.rules.codeBlock, (match, language, code) => {
      const lang = language.toLowerCase() || "plaintext";
      return `<pre class="language-${lang}"><code class="language-${lang}">${this.escapeHtml(
        code.trim()
      )}</code></pre>`;
    });
  }

  parseHeadings(text) {
    return text.replace(this.rules.heading, (match, hashes, content) => {
      const level = hashes.length;
      return `<h${level}>${content.trim()}</h${level}>`;
    });
  }

  parseInlineElements(text) {
    text = text.replace(this.rules.bold, "<strong>$1$2</strong>");
    text = text.replace(this.rules.italic, "<em>$1$2</em>");
    text = text.replace(this.rules.code, "<code>$1</code>");
    text = text.replace(
      this.rules.link,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
    text = text.replace(
      this.rules.image,
      '<img src="$2" alt="$1" style="max-width:100%">'
    );
    return text;
  }

  parseBlockquotes(text) {
    const lines = text.split("\n");
    let inBlockquote = false;
    let blockquoteContent = "";
    let result = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isBlockquote = this.rules.blockquote.test(line);

      if (isBlockquote && !inBlockquote) {
        inBlockquote = true;
        blockquoteContent = line.replace(this.rules.blockquote, "$1");
      } else if (isBlockquote && inBlockquote) {
        blockquoteContent += "\n" + line.replace(this.rules.blockquote, "$1");
      } else if (!isBlockquote && inBlockquote) {
        result.push(`<blockquote>${blockquoteContent}</blockquote>`);
        inBlockquote = false;
        result.push(line);
      } else {
        result.push(line);
      }

      this.rules.blockquote.lastIndex = 0;
    }

    if (inBlockquote) {
      result.push(`<blockquote>${blockquoteContent}</blockquote>`);
    }

    return result.join("\n");
  }

  parseLists(text) {
    const lines = text.split("\n");
    let inList = false;
    let listType = "";
    let listItems = [];
    let result = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isUnordered = /^[\s]*[-*+]\s+(.+)$/.test(line);
      const isOrdered = /^[\s]*\d+\.\s+(.+)$/.test(line);
      const isEmpty = line.trim() === "";

      if ((isUnordered || isOrdered) && !inList) {
        inList = true;
        listType = isUnordered ? "ul" : "ol";
        listItems = [line.replace(/^[\s]*[-*+]\s+|^[\s]*\d+\.\s+/, "")];
      } else if ((isUnordered || isOrdered) && inList) {
        listItems.push(line.replace(/^[\s]*[-*+]\s+|^[\s]*\d+\.\s+/, ""));
      } else if (!isUnordered && !isOrdered && inList) {
        if (isEmpty && i + 1 < lines.length) {
          const nextLine = lines[i + 1];
          const nextIsList =
            /^[\s]*[-*+]\s+(.+)$/.test(nextLine) ||
            /^[\s]*\d+\.\s+(.+)$/.test(nextLine);

          if (!nextIsList) {
            result.push(
              `<${listType}>${listItems
                .map((item) => `<li>${item}</li>`)
                .join("")}</${listType}>`
            );
            inList = false;
            result.push(line);
          } else {
            listItems.push("");
          }
        } else if (!isEmpty) {
          result.push(
            `<${listType}>${listItems
              .map((item) => `<li>${item}</li>`)
              .join("")}</${listType}>`
          );
          inList = false;
          result.push(line);
        }
      } else {
        result.push(line);
      }
    }

    if (inList) {
      result.push(
        `<${listType}>${listItems
          .map((item) => `<li>${item}</li>`)
          .join("")}</${listType}>`
      );
    }

    return result.join("\n");
  }

  parseTables(text) {
    const tableMatches = [...text.matchAll(this.rules.table)];

    for (const match of tableMatches) {
      const fullMatch = match[0];
      const rows = fullMatch.split("\n").filter((row) => row.trim());

      if (rows.length < 2) continue;

      const headers = rows[0]
        .split("|")
        .slice(1, -1)
        .map((h) => h.trim());
      const alignments = rows[1]
        .split("|")
        .slice(1, -1)
        .map((a) => {
          const align = a.trim();
          if (align.startsWith(":") && align.endsWith(":")) return "center";
          if (align.endsWith(":")) return "right";
          return "left";
        });

      let tableHtml = "<table>\n<thead>\n<tr>";

      headers.forEach((header, i) => {
        tableHtml += `<th style="text-align: ${alignments[i]}">${header}</th>`;
      });

      tableHtml += "</tr>\n</thead>\n<tbody>";

      for (let i = 2; i < rows.length; i++) {
        const cells = rows[i]
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
        tableHtml += "<tr>";
        cells.forEach((cell, j) => {
          tableHtml += `<td style="text-align: ${
            alignments[j] || "left"
          }">${cell}</td>`;
        });
        tableHtml += "</tr>";
      }

      tableHtml += "</tbody>\n</table>";

      text = text.replace(fullMatch, tableHtml);
    }

    return text;
  }

  parseHorizontalRules(text) {
    return text.replace(this.rules.horizontalRule, "<hr>");
  }

  parseParagraphs(text) {
    const lines = text.split("\n");
    let result = [];
    let paragraph = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const isEmpty = line.trim() === "";
      const isBlockElement =
        /^<(h[1-6]|ul|ol|li|blockquote|pre|table|hr)/.test(line.trim()) ||
        line.trim().startsWith("<");

      if (isEmpty && paragraph.length > 0) {
        result.push(`<p>${paragraph.join(" ")}</p>`);
        paragraph = [];
      } else if (isEmpty) {
        // Skip empty lines
      } else if (isBlockElement) {
        if (paragraph.length > 0) {
          result.push(`<p>${paragraph.join(" ")}</p>`);
          paragraph = [];
        }
        result.push(line);
      } else {
        paragraph.push(line.trim());
      }
    }

    if (paragraph.length > 0) {
      result.push(`<p>${paragraph.join(" ")}</p>`);
    }

    return result.join("\n");
  }
}

export const parseMarkdown = (text) => {
  const parser = new MarkdownParser();
  return parser.parse(text);
};
