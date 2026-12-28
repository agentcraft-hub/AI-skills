import {execFileSync} from "node:child_process"
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from "node:fs"
import {tmpdir} from "node:os"
import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
const json = path => JSON.parse(read(path))
const root = './plugins/qa'
const skill = resolve(root, 'skills/qa')
const files = readdirSync('plugins', {recursive:true}).map(p => resolve('plugins', p))
assert.deepEqual(files.filter(p => p.endsWith(sep+'SKILL.md')), [resolve(skill,'SKILL.md')])
const manifests = ['.claude-plugin', '.codex-plugin'].map(dir => resolve(root,dir,'plugin.json'))
assert.deepEqual(files.filter(p => p.endsWith(sep+'plugin.json')).sort(), manifests.sort())
const [claude,codex] = manifests.map(json)
assert.equal(claude.version, codex.version)
assert.match(claude.version,/^\d+\.\d+\.\d+$/)
assert.equal(codex.skills,'./skills/')
for (const manifest of [claude,codex]) assert.equal(manifest.name,'qa')
for (const path of ['.claude-plugin/marketplace.json','.agents/plugins/marketplace.json']) {
  const catalog = json(path)
  assert.equal(catalog.name,'agentcraft-skills')
  assert.equal(catalog.plugins.length,1)
  const [entry] = catalog.plugins
  assert.equal(entry.name,'qa')
  assert.equal(entry.source.path ?? entry.source,root)
}
const seen = new Set()
function visit(path) {
  assert.ok(path.startsWith(skill+sep), path)
  if (seen.has(path)) return
  seen.add(path)
  const md = read(path)
  assert.ok(md.trim().length > 80,path)
  for (const [,link] of md.matchAll(/\]\(([^)]+\.md)\)/g)) visit(resolve(path,'..',link))
}
const main = resolve(skill,'SKILL.md')
assert.match(read(main),/^---\nname: qa\ndescription: [^\n]+\n---/)
for (const name of ['full','design','manual','automation','defects','release','browser'])
  assert.ok(read(main).includes('(workflows/'+name+'.md)'),name)
visit(main)
for (const file of files.filter(p => p.endsWith('.md'))) assert.ok(seen.has(file),file)
console.log('OK: two catalogs, one plugin, one skill, seven routes, '+seen.size+' reachable documents')

for (const name of ['full','manual','automation','defects','release']) {
  assert.ok(read(resolve(skill,'workflows',name+'.md')).includes('(browser.md)'),name)
}
const sandbox = mkdtempSync(resolve(tmpdir(),'qa-'))
try {
  const probe = (path='') => JSON.parse(execFileSync(process.execPath,
    [resolve(skill,'scripts/browser-check.mjs')],
    {cwd:sandbox,env:{...process.env,PATH:path},encoding:'utf8'}))
  assert.equal(probe().next,'check-host-tools-and-project-runner')
  const bin = resolve(sandbox,'node_modules','.bin')
  mkdirSync(bin,{recursive:true})
  const cli = resolve(bin,process.platform==='win32'?'playwright-cli.cmd':'playwright-cli')
  writeFileSync(cli,'not a real executable',{mode:0o755})
  const found = probe(bin)
  assert.equal(found.projectCli,cli)
  assert.equal(found.pathCli,cli)
  assert.equal(found.launchVerified,false)
  console.log('OK: browser handoffs and read-only CLI inventory')
} finally {
  rmSync(sandbox,{recursive:true,force:true})
}

const cycle = read(resolve(skill,'workflows/full.md'))
const sections = [...cycle.matchAll(/^## \d+\. (.+)$/gm)].map(m => m[1])
assert.deepEqual(sections.slice(1), ['WAIT_REQUIREMENTS','WAIT_CASES','APPROVED'])
assert.equal(cycle.match(/End the turn here/g)?.length,2)
for (const name of ['manual','browser','automation','defects','release'])
  assert.ok(read(resolve(skill,'workflows',name+'.md')).includes('[user review](full.md)'),name)
for (const state of sections.slice(1))
  assert.ok(read(resolve(skill,'templates/run.md')).includes(state), state)
console.log('OK: review order, stops, workflow references and run record')
