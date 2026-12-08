// Gera public/curriculo-anna-beatriz-barbosa.pdf a partir de curriculo/curriculo.html
// usando o Edge (ou o Chrome) em modo headless. Uso: npm run curriculo
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
]
const browser = browsers.find((b) => existsSync(b))
if (!browser) throw new Error('Edge ou Chrome não encontrado.')

const input = pathToFileURL(resolve('curriculo/curriculo.html')).href
const output = resolve('public/curriculo-anna-beatriz-barbosa.pdf')

execFileSync(browser, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${output}`, input], { stdio: 'inherit' })
console.log(`PDF gerado: ${output}`)
