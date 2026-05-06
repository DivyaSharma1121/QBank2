import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const skipDirs = new Set(['node_modules', 'dist', '.git']);
const sourceFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      sourceFiles.push(fullPath);
    }
  }
}

walk(root);

const options = {
  target: ts.ScriptTarget.ES2020,
  module: ts.ModuleKind.ESNext,
  jsx: ts.JsxEmit.ReactJSX,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  esModuleInterop: true,
  allowSyntheticDefaultImports: true,
  resolveJsonModule: true,
  skipLibCheck: true,
  noEmitOnError: false,
  importsNotUsedAsValues: ts.ImportsNotUsedAsValues.Remove,
  preserveValueImports: false,
  verbatimModuleSyntax: false,
  rootDir: root,
};

const host = ts.createCompilerHost(options);
const writtenFiles = [];
host.writeFile = (fileName, data) => {
  fs.mkdirSync(path.dirname(fileName), { recursive: true });
  fs.writeFileSync(fileName, data, 'utf8');
  writtenFiles.push(fileName);
};

const program = ts.createProgram(sourceFiles, options, host);
const emitResult = program.emit();

if (emitResult.emitSkipped) {
  const diagnostics = ts
    .getPreEmitDiagnostics(program)
    .concat(emitResult.diagnostics || []);
  for (const diagnostic of diagnostics) {
    const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
    if (diagnostic.file && typeof diagnostic.start === 'number') {
      const { line, character } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
      console.error(`${diagnostic.file.fileName}:${line + 1}:${character + 1} ${message}`);
    } else {
      console.error(message);
    }
  }
  process.exit(1);
}

for (const sourceFile of sourceFiles) {
  const outputFile = sourceFile.replace(/\.tsx?$/, '.js');
  if (fs.existsSync(outputFile)) {
    fs.unlinkSync(sourceFile);
  }
}

console.log(`Converted ${sourceFiles.length} TypeScript files to JavaScript.`);