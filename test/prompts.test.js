import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, realpath, rm, symlink, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { apply, name } from '../index.js'
import { limit } from '../files.js'

async function fixture(t) {
  const root = await realpath(await mkdtemp(join(tmpdir(), 'dsh-prompts-')))
  t.after(() => rm(root, { recursive: true, force: true }))
  const registry = new Map()
  for (const id of ['one', 'two']) {
    const path = join(root, id)
    await mkdir(path)
    registry.set(id, { id, path, title: id })
  }
  const path = (id, file = 'project.md') => join(root, id, file)
  const events = []
  const session = { cwd: path('one', ''), surface: { nodes: [] }, eventAt: n => events[n] }
  const state = { session }
  let rpc, step
  apply({
    get: key => key === 'projectWorkspace' && { resolve: () => state.project },
    workingDirectory: { get: s => s.cwd, host: s => s.host },
    workspaceRegistry: { list: () => [...registry.values()], get: id => registry.get(id) },
    connection: { rpc: { handle: (route, fn) => { assert.equal(route, '/agent-prompts'); rpc = fn } } },
    on: (event, fn) => { assert.equal(event, 'agent/pre-step'); step = fn },
    logger: { warn() {} },
  })
  const send = (method, payload, kind = 'owner') => rpc(method, payload, new AbortController().signal, { principal: { kind } })
  const read = async id => (await send('read', { id })).value
  const save = (id, revision, text) => send('save', { id, revision, text })
  const run = async (decision = { kind: 'enter', messages: [{ source: { kind: 'user' } }] }, commit = true) => {
    const result = await step({ agent: { session }, signal: new AbortController().signal, step: 1 }, async () => decision)
    const message = result.messages?.find(m => m.source.kind === name)
    if (message && commit) {
      session.surface.nodes.push(events.length)
      events.push({ type: 'user/message', data: message })
    }
    return message?.content[0].text
  }
  return { path, send, read, save, run, state }
}

test('global edit targets DSH_HOME and leaves native injection to the host', async t => {
  const { path, read, save, run } = await fixture(t)
  const prior = process.env.DSH_HOME
  process.env.DSH_HOME = path('two', '')
  t.after(() => { if (prior == null) delete process.env.DSH_HOME; else process.env.DSH_HOME = prior })
  const original = await read(null)
  assert.equal(original.exists, false)
  assert.equal((await save(null, original.revision, '全局')).ok, true)
  assert.equal(await readFile(path('two', 'AGENTS.md'), 'utf8'), '全局')
  assert.equal(await run(), undefined)
})

test('project changes, workspace switches, remote execution and history rewind', async t => {
  const { path, run, state: { session } } = await fixture(t)
  await writeFile(path('one'), 'first')
  await writeFile(path('two'), 'second')
  assert.equal(await run({ kind: 'reject' }), undefined)
  assert.equal(await run({ kind: 'enter', messages: [] }), undefined)
  assert.match(await run(undefined, false), /first/)
  assert.match(await run(), /first/)
  assert.equal(await run(), undefined)
  session.surface.nodes.length = 0
  assert.match(await run(), /first/)
  await writeFile(path('one'), 'revised')
  assert.match(await run(), /revised/)
  session.cwd = path('two', '')
  assert.match(await run(), /second/)
  session.host = { id: 'remote' }
  assert.match(await run(), /no longer apply/)
  assert.equal(await run(), undefined)
  session.host = undefined
  assert.match(await run(), /second/)
  await unlink(path('two'))
  assert.match(await run(), /no longer apply/)
  assert.equal(await run(), undefined)
})

test('shared project follows the primary folder, stale saves cannot follow a reassignment', async t => {
  const { path, state, save, read, run } = await fixture(t)
  state.session.cwd = path('two', '')
  const old = await read('two')
  state.project = { name: 'Shared', primary: 'one', root: path('one', ''), folders: ['one', 'two'] }
  assert.equal((await save('two', old.revision, 'wrong target')).ok, false)
  const doc = await read('two')
  assert.equal(doc.path, path('one'))
  assert.ok((await save('two', doc.revision, 'shared')).ok)
  assert.match(await run(), /shared/)
  state.project = undefined
  assert.match(await run(), /no longer apply/)
  assert.equal((await read('two')).exists, false)
})

test('owner check, invalid IDs, links, UTF-8 budget and uppercase filenames', async t => {
  const { path, send, save, read } = await fixture(t)
  assert.equal((await send('read', { id: 'one' }, 'guest')).ok, false)
  assert.equal((await send('save', { id: 'one' }, 'guest')).ok, false)
  assert.equal((await send('read', { id: '../one' })).ok, false)
  await writeFile(path('two', 'PROJECT.md'), 'upper')
  const doc = await read('two')
  assert.equal(doc.text, 'upper')
  assert.ok(!(await save('two', doc.revision, '文'.repeat(limit / 2))).ok)
  assert.ok((await save('two', doc.revision, 'ok')).ok)
  assert.equal(await readFile(path('two', 'PROJECT.md'), 'utf8'), 'ok')
  await symlink(path('two', 'PROJECT.md'), path('one'))
  assert.equal((await send('read', { id: 'one' })).ok, false)
  await unlink(path('one'))
  await writeFile(path('one'), Buffer.alloc(limit + 1, 65))
  assert.equal((await send('read', { id: 'one' })).ok, false)
})

test('concurrent edits and out-of-band modifications never silently overwrite a newer revision', async t => {
  const { path, save, read } = await fixture(t)
  const { revision } = await read('one')
  const results = await Promise.all(['A', 'B'].map(text => save('one', revision, text)))
  assert.deepEqual(results.map(r => r.ok), [true, false])
  await writeFile(path('one'), 'external')
  assert.equal((await save('one', results[0].value.revision, 'stale')).ok, false)
  assert.equal((await read('one')).text, 'external')
})
