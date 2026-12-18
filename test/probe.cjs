// Temporary web profile only. Exercise DSH's real middleware without a model call.
const { join } = require('node:path')
const { randomUUID } = require('node:crypto')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const home = process.env.DSH_HOME

exports.inject = ['agents', 'workspaceRegistry', 'agentPresets']
exports.apply = async ctx => {
  const cwd = join(home, 'atlas')
  await ctx.workspaceRegistry.create(cwd, 'Atlas')
  await ctx.workspaceRegistry.create(join(home, 'notes'), 'Notes')
  const examples = ['产品设计', 'Design System', '文档中心', 'Web Console', 'API Gateway', '周报', '应用商店',
    'Task Runner', '移动端', 'Library', 'Playground', '数据看板', '新项目', '实验室', 'Shared', 'Shared']
  for (const [i, title] of examples.entries()) {
    const path = join(home, 'workspaces', i === 14 ? 'client-apps/mobile/packages/shared-components/design-system/common' : 'studio', title)
    fs.mkdirSync(path, { recursive: true })
    await ctx.workspaceRegistry.create(path, title)
  }
  ctx.effect(() => {
    const timer = setInterval(() => {
      if (!fs.existsSync(join(home, 'check'))) return
      clearInterval(timer)
      verify(ctx, process.env.PROJECT_WORKSPACE ? join(home, 'web') : cwd).catch(e => console.error('PROBE_ERROR', e))
    }, 200)
    return () => clearInterval(timer)
  })
}

async function verify(ctx, cwd) {
  const preset = (await ctx.agentPresets.resolve(undefined)).id
  const handle = await ctx.agents.create({ sessionId: randomUUID(), meta: { cwd, agentPreset: preset },
    setup: async scope => { await ctx.agentPresets.mount(scope, preset) },
  })
  try {
    const messages = [{ id: randomUUID(), role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text: 'test' }] }]
    const result = await handle.agent.dispatch.waterfall('agent/pre-step', {
      messages, turn: 1, step: 1, signal: AbortSignal.timeout(5000), modelSelection: { provider: 'test', model: 'test' },
    }, async () => ({ kind: 'enter', messages }))
    const text = result.messages.flatMap(m => m.content.map(c => c.text)).join('\n')
    console.log('ORDER', result.messages.map(m => m.source.kind))
    assert.equal(text.split('先给结论').length, 2)
    assert.equal(text.split('pnpm test').length, 2)
    assert.ok(text.indexOf('先给结论') < text.indexOf('pnpm test'))
    assert.ok(!text.includes('notes-only'))
    console.log('PROMPTS_VERIFIED')
  } finally { await handle.dispose() }
}
