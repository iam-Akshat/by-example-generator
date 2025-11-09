# Implementation Flow

## Architecture Overview

CLI tool that generates a static website from annotated code examples (inspired by Go By Example).

## File Structure

```
src/
├── index.js      - Entry point & main orchestration
├── readData.js   - Content folder scanning & file discovery
├── genHtml.js    - HTML template generation
├── util.js       - Parsing utilities (comment/code detection, markup generation)
├── prism.js/css  - Syntax highlighting
└── static/       - CSS styles
```

## Data Flow

1. **Content Discovery** (`readData.js`)
   - Scans `content/` folder for chapter directories
   - Finds files ending with `.content.*` and `.test.*` in each chapter
   - Locates `index.md` and `footer.md` in content root
   - Returns content tree: `{ chapterName: { content: path, test: path }, index: path, footer: path }`

2. **Main Processing** (`index.js:main`)
   - Creates `dist/` and `dist/static/` output directories
   - Iterates through chapters in content tree
   - For each valid chapter (has content file):
     - Reads content file
     - Parses into HTML table (see parsing flow)
     - Wraps in HTML template with Prism
     - Writes `{chapterName}.html` to dist
   - Copies CSS to static folder
   - Generates `index.html` with chapter links

3. **Code Parsing** (`index.js:parseCodeFile`)
   - Splits file by lines
   - Groups into comment-code pairs:
     - Comments: lines starting with `//`
     - Code: everything else
     - Empty lines: trigger pair completion
   - Converts to table rows via `genRowMarkup`

4. **Markup Generation** (`util.js`)
   - Comments → Markdown → HTML (via Showdown)
   - Code → Prism-formatted `<pre><code class="language-go">`
   - Pairs → `<tr><td class="docs">...</td><td class="code">...</td></tr>`

5. **HTML Template** (`genHtml.js`)
   - Wraps table in HTML5 boilerplate
   - Links Prism CSS/JS for syntax highlighting
   - Links `static/main.css` for layout styles

## Output Structure

```
dist/
├── index.html           - Landing page with chapter links
├── {chapter}.html       - Each chapter's annotated code
├── prism.js/css         - (copied from node_modules)
└── static/
    └── main.css         - Layout styles
```

## Key Assumptions

- Code files use `//` for comments (Go-style)
- Empty lines separate comment-code blocks
- Chapters stored as `content/{chapter-name}/{chapter-name}.content.ext`
- Hardcoded to Go syntax highlighting (`language-go`)
- Single page per chapter (no pagination)
