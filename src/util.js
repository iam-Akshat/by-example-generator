const showdown = require("showdown");
const converter = new showdown.Converter();

const isLineComment = (line) => {
  return line.trim().startsWith("//");
};
const isLineCode = (line) => {
  return !isLineComment(line);
};
const isLineEmpty = (line) => {
  return line.trim().length === 0;
};

const genCodeMarkup = (code, lang) => {
  return `<pre><code class="language-${lang}">${code}</code></pre>`;
};
const genCommentMarkup = (comment) => {
  return converter.makeHtml(comment);
};

const genRowMarkup = (rawComment, rawCode, lang) => {
  const comment = genCommentMarkup(rawComment);
  const commentMarkup = `<td class="docs">${comment}</td>`;

  const code = genCodeMarkup(rawCode, lang);
  const codeMarkup = `<td class="code ${!rawCode.length ? "empty" : ""}">${code}</td>`;

  return `<tr>${commentMarkup}${codeMarkup}</tr>\n`;
};

// Detect programming language from file extension
const detectLanguage = (filePath) => {
  const extMap = {
    '.js': 'javascript',
    '.ts': 'typescript',
    '.py': 'python',
    '.go': 'go',
    '.rs': 'rust',
    '.java': 'java',
    '.cpp': 'cpp',
    '.c': 'c',
    '.rb': 'ruby',
    '.php': 'php',
    '.sh': 'bash',
    '.html': 'html',
    '.css': 'css',
    '.json': 'json',
    '.yml': 'yaml',
    '.yaml': 'yaml',
    '.xml': 'xml',
    '.sql': 'sql',
    '.kt': 'kotlin',
    '.swift': 'swift',
    '.cs': 'csharp',
  };

  const ext = filePath.substring(filePath.lastIndexOf('.'));
  return extMap[ext] || 'plaintext';
};

module.exports = {
  isLineCode,
  isLineComment,
  isLineEmpty,
  genCodeMarkup,
  genCommentMarkup,
  genRowMarkup,
  detectLanguage,
};
