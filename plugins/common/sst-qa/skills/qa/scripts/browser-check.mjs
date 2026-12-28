// Read-only inventory. No shell, package installation, secrets or network probes.
import {accessSync, constants, statSync} from 'node:fs'
import {delimiter, isAbsolute, join} from 'node:path'

const windows = process.platform === 'win32'
function executable(file) {
  try {
    accessSync(file, constants.X_OK)
    return statSync(file).isFile()
  } catch { return false }
}

const names = windows ? ['playwright-cli.cmd', 'playwright-cli.exe'] : ['playwright-cli']
const find = dir => names.map(name => join(dir, name)).find(executable)
const project = find(join(process.cwd(), 'node_modules', '.bin'))
const globalCli = (process.env.PATH || '').split(delimiter).filter(isAbsolute).map(find).find(Boolean)
const runners = ['@playwright/test', 'playwright', 'cypress', 'webdriverio', 'puppeteer']
  .filter(pkg => {
    try { return statSync(join('node_modules', pkg, 'package.json')).isFile() }
    catch { return false }
  })

console.log(JSON.stringify({
  projectCli: project ?? null,
  pathCli: globalCli ?? null,
  projectBrowserPackages: runners,
  next: project || globalCli ? 'verify-cli-and-launch' : 'check-host-tools-and-project-runner',
  launchVerified: false
}, null, 2))
