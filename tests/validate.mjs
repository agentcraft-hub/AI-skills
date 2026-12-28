import assert from 'node:assert/strict'
import {readFileSync, readdirSync} from 'node:fs'
import {resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const read = path => readFileSync(path, 'utf8')
const json = path => JSON.parse(read(path))
const root = './plugins/common/sst-qa'
const skill = resolve(root, 'skills/qa')
const files = readdirSync('plugins', {recursive:true}).map(p => resolve('plugins', p))
assert.deepEqual(files.filter(p => p.endsWith(sep+'SKILL.md')), [resolve(skill,'SKILL.md')])
const manifests = ['.claude-plugin', '.codex-plugin'].map(dir => resolve(root,dir,'plugin.json'))
assert.deepEqual(files.filter(p => p.endsWith(sep+'plugin.json')).sort(), manifests.sort())
const [claude,codex] = manifests.map(json)
assert.equal(claude.version, codex.version)
assert.match(claude.version,/^\d+\.\d+\.\d+$/)
assert.equal(codex.skills,'./skills/')
for (const manifest of [claude,codex]) assert.equal(manifest.name,'sst-qa')
for (const path of ['.claude-plugin/marketplace.json','.agents/plugins/marketplace.json']) {
  const catalog = json(path)
  assert.equal(catalog.name,'sst-ai-skills')
  assert.equal(catalog.plugins.length,1)
  const [entry] = catalog.plugins
  assert.equal(entry.name,'sst-qa')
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
for (const name of ['full','design','manual','automation','defects','release'])
  assert.ok(read(main).includes('(workflows/'+name+'.md)'),name)
visit(main)
for (const file of files.filter(p => p.endsWith('.md'))) assert.ok(seen.has(file),file)
console.log('OK: two catalogs, one plugin, one skill, six routes, '+seen.size+' reachable documents')
