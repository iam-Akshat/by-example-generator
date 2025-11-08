# By Example Generator

[![npm version](https://badge.fury.io/js/by-example.svg)](https://www.npmjs.com/package/by-example)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A static site generator for creating programming language tutorial websites inspired by [Go By Example](https://gobyexample.com/). Write annotated code examples with inline comments, and by-example will generate a beautiful, side-by-side documentation website.

## Features

- **Annotated Code Examples**: Write code with inline comments that become documentation
- **Multi-Language Support**: Automatic syntax highlighting for 15+ programming languages
- **Simple Format**: Use any programming language with `//` style comments
- **Beautiful Output**: Clean, responsive HTML with Prism.js syntax highlighting
- **Easy to Use**: Simple CLI with sensible defaults
- **Customizable**: Configure content and output directories

## Installation

### Global Installation (Recommended)

```bash
npm install -g by-example
```

### Local Installation

```bash
npm install by-example
```

Then use via npx:
```bash
npx by-example
```

## Quick Start

1. **Create your content directory structure:**

```
my-tutorial/
├── content/
│   ├── index.md
│   ├── footer.md
│   ├── hello-world/
│   │   └── content.go
│   └── variables/
│       └── content.go
```

2. **Create `content/index.md`** (your homepage header):

```markdown
# Go by Example

Learn Go programming through practical, annotated code examples.
```

3. **Create `content/footer.md`**:

```markdown
Created with [by-example](https://github.com/iam-Akshat/by-example-generator) | [Source Code](https://github.com/yourusername/your-repo)
```

4. **Create your first example** `content/hello-world/content.go`:

```go
// This is a simple Hello World program in Go.
// It demonstrates the basic structure of a Go program.

package main

// The `fmt` package provides formatted I/O functions.
import "fmt"

func main() {

    // The `Println` function prints a line to stdout.
    // It automatically adds a newline at the end.
    fmt.Println("Hello, World!")

}
```

5. **Generate your site:**

```bash
by-example
```

6. **View your site:**

Open `dist/index.html` in your browser!

## Usage

### Basic Usage

Run in your project directory (expects a `content/` folder):

```bash
by-example
```

### CLI Options

```bash
by-example [options]

Options:
  --help, -h              Show help message
  --version, -v           Show version number
  --content <dir>         Content directory (default: content)
  --output <dir>          Output directory (default: dist)
```

### Examples

Use a custom content directory:
```bash
by-example --content examples --output public
```

Generate from a different location:
```bash
cd my-tutorial && by-example
```

## Content Structure

### Directory Layout

```
content/
├── index.md           # Homepage header (required)
├── footer.md          # Footer content (required)
├── hello-world/       # Example chapter
│   └── content.go     # Code example file
├── variables/         # Another chapter
│   └── content.py     # Python example
└── functions/
    └── content.js     # JavaScript example
```

### Writing Examples

Each example file should follow this pattern:

1. **Comments** become the documentation (left column)
2. **Code** appears in the right column with syntax highlighting
3. **Blank lines** separate comment/code blocks

Example format:

```go
// This comment explains the concept.
// It can span multiple lines.

package main

// Another explanation block.
// Use markdown-style `backticks` for inline code.
import "fmt"

func main() {
    // This explains what the code does.
    fmt.Println("Hello!")
}
```

### Supported Languages

File extensions are automatically detected:

- `.go` - Go
- `.js` - JavaScript
- `.ts` - TypeScript
- `.py` - Python
- `.rs` - Rust
- `.java` - Java
- `.cpp`, `.c` - C/C++
- `.rb` - Ruby
- `.php` - PHP
- `.sh` - Bash
- `.kt` - Kotlin
- `.swift` - Swift
- `.cs` - C#
- And more...

## Output

The generator creates:

```
dist/
├── index.html              # Homepage with chapter links
├── hello-world.html        # Each example page
├── variables.html
├── prism.js               # Syntax highlighting
├── prism.css              # Syntax highlighting styles
└── static/
    └── main.css           # Main stylesheet
```

## Roadmap

- [x] Create a basic generator
- [x] Add support for Markdown
- [x] Multi-language support with auto-detection
- [x] CLI with options
- [ ] Custom themes support
- [ ] Configuration file support
- [ ] Watch mode for development
- [ ] Custom HTML, CSS, and JS injection

## Example Projects

See the `examples/` directory for a complete sample project you can use as a template.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Inspiration

This project was inspired by [Go by Example](https://gobyexample.com/), an excellent resource for learning Go through annotated code examples.

## Links

- [GitHub Repository](https://github.com/iam-Akshat/by-example-generator)
- [npm Package](https://www.npmjs.com/package/by-example)
- [Report Issues](https://github.com/iam-Akshat/by-example-generator/issues)
