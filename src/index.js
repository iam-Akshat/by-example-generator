#!/usr/bin/env node

const fs = require("fs");
const fsp = require("fs").promises;
const showdown = require("showdown");
const converter = new showdown.Converter();

const genHtml = require("./genHtml");
const {
  isLineCode,
  isLineComment,
  isLineEmpty,
  genRowMarkup,
  detectLanguage,
} = require("./util");
const { makeContentTree } = require("./readData");
const path = require("path");

// Parse command line arguments
const parseArgs = () => {
  const args = process.argv.slice(2);
  const config = {
    contentDir: 'content',
    outputDir: 'dist',
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      console.log(`
by-example - A static site generator for programming tutorials

Usage: by-example [options]

Options:
  --help, -h              Show this help message
  --version, -v           Show version number
  --content <dir>         Content directory (default: content)
  --output <dir>          Output directory (default: dist)

Example:
  by-example
  by-example --content examples --output public
      `);
      process.exit(0);
    }

    if (arg === '--version' || arg === '-v') {
      const pkg = require('../package.json');
      console.log(pkg.version);
      process.exit(0);
    }

    if (arg === '--content') {
      config.contentDir = args[++i];
    }

    if (arg === '--output') {
      config.outputDir = args[++i];
    }
  }

  return config;
};

const parseCodeFile = (text, language) => {
  const lines = text.split("\n");

  let html = `<table>\n`;
  let codeIndex = 0;
  let comment = "";
  let code = "";
  while (codeIndex < lines.length) {
    if (isLineEmpty(lines[codeIndex])) {

      const rowMarkup = genRowMarkup(comment, code, language);

      html += rowMarkup;

      // resetting
      comment = "";
      code = "";
      codeIndex++;
    } else if (isLineComment(lines[codeIndex])) {

      comment += lines[codeIndex]
        .replaceAll("//", "")
        .replaceAll("/(`w*`)/g", "<code>$1</code>")
        .trim();
      comment += "\n";
      codeIndex++;

    } else if (isLineCode(lines[codeIndex])) {

      code += lines[codeIndex]
      code += "\n";
      codeIndex++;

    }
  }
  html += `</table>`;

  return html;
};

const createDir = async (dir) => {
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch (error) {
    console.error(`Error creating directory ${dir}: ${error.message}`);
    throw error;
  }
};

const generateIndexFile = (chapterNames, headerPath, footerPath) => {
  try {
    let header = converter.makeHtml(fs.readFileSync(headerPath, "utf-8"));
    header = "<header>" + header + "</header>";
    let footer = converter.makeHtml(fs.readFileSync(footerPath, "utf-8"));
    footer = "<footer>" + footer + "</footer>";
    const chapterLinks = chapterNames.map((chapterName) => {
      return `<li><a href="${chapterName}.html">${chapterName}</a></li>`;
    });
    const chapterLinksMarkup = chapterLinks.join("\n");
    const indexMarkup = `${header}` +  `<ul>${chapterLinksMarkup}</ul>` + `${footer}`;
    return indexMarkup;
  } catch (error) {
    console.error(`Error generating index file: ${error.message}`);
    throw error;
  }
}

const main = async () => {
  try {
    const config = parseArgs();

    console.log('🚀 Starting by-example generator...\n');

    const distPath = path.join(process.cwd(), config.outputDir);
    const staticPath = path.join(distPath, "static");

    console.log(`📁 Content directory: ${config.contentDir}`);
    console.log(`📁 Output directory: ${config.outputDir}\n`);

    // Create output directories
    await createDir(distPath);
    await createDir(staticPath);

    // Load content tree
    const contentTree = makeContentTree(process.cwd(), config.contentDir);
    if (!contentTree) {
      console.error('\n❌ Failed to load content tree. Please check your content directory structure.');
      process.exit(1);
    }

    // Process chapters
    const validChapterNames = []
    for (const [chapterName, chapterContent] of Object.entries(contentTree)) {
      if (!chapterContent?.content) {
        console.log(`⏭️  Skipping ${chapterName} (no content file)`);
        continue;
      }

      try {
        validChapterNames.push(chapterName);
        console.log(`📝 Processing ${chapterName}...`);

        const language = detectLanguage(chapterContent.content);
        const fileContent = await fsp.readFile(chapterContent.content, "utf-8");
        const chapterHtml = parseCodeFile(fileContent, language);
        const chapterMarkup = genHtml(chapterHtml);
        const chapterPath = path.join(distPath, `${chapterName}.html`);

        fs.writeFileSync(chapterPath, chapterMarkup);
        console.log(`   ✅ Generated ${chapterName}.html`);
      } catch (error) {
        console.error(`   ❌ Error processing ${chapterName}: ${error.message}`);
        throw error;
      }
    }

    // Copy static files
    try {
      await fsp.copyFile(path.join(__dirname, "static", "main.css"), path.join(staticPath, "main.css"));
      await fsp.copyFile(path.join(__dirname, "prism.css"), path.join(distPath, "prism.css"));
      await fsp.copyFile(path.join(__dirname, "prism.js"), path.join(distPath, "prism.js"));
      console.log(`\n📋 Copied static files`);
    } catch (error) {
      console.error(`\n❌ Error copying static files: ${error.message}`);
      throw error;
    }

    // Generate index file
    try {
      console.log(`\n📄 Generating index.html...`);
      const indexMarkup = generateIndexFile(validChapterNames, contentTree.index, contentTree.footer);
      const indexHtml = genHtml(indexMarkup);
      const indexPath = path.join(distPath, "index.html");
      fs.writeFileSync(indexPath, indexHtml);
      console.log(`   ✅ Generated index.html`);
    } catch (error) {
      console.error(`   ❌ Error generating index: ${error.message}`);
      throw error;
    }

    console.log(`\n✨ Done! Generated ${validChapterNames.length} pages in ${config.outputDir}/`);
    console.log(`\nTo view your site, open: ${distPath}/index.html`);

  } catch (error) {
    console.error(`\n❌ Fatal error: ${error.message}`);
    console.error('\nPlease ensure:');
    console.error('  - Your content directory exists and has the correct structure');
    console.error('  - index.md and footer.md files are present in the content directory');
    console.error('  - Each chapter folder contains a content file (e.g., content.go, content.js, etc.)');
    console.error('\nRun "by-example --help" for more information.');
    process.exit(1);
  }
};

main();
