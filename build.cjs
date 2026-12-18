const fs = require('node:fs')
const ts = require('typescript')

const source = fs.readFileSync('src/client.jsx', 'utf8')
const css = fs.readFileSync('src/style.css', 'utf8')
const result = ts.transpileModule(source.replace('/* CSS */', () => JSON.stringify(css)), {
  fileName: 'client.jsx',
  compilerOptions: { jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  reportDiagnostics: true,
})
if (result.diagnostics.length) throw new Error(result.diagnostics[0].messageText)
fs.writeFileSync('client.js', '// Generated from src/client.jsx and src/style.css by node build.cjs\n' + result.outputText)
