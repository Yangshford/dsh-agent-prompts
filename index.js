import { randomUUID } from 'node:crypto'
import { digest, readDocument, saveDocument, target } from './files.js'

export const name = '@yangyuchen/dsh-agent-prompts'
export const inject = ['agents', 'workspaceRegistry', 'workingDirectory', 'connection']

// Only visible, committed history counts. A retried, compacted or rewound step
// may have lost the previous contribution even when the agent is still alive.
function previous(session, messages) {
  for (const message of messages.toReversed()) {
    if (message.source?.kind === name) return message.source.revision
  }
  const nodes = session.surface.nodes
  for (let i = nodes.length - 1; i >= 0; i--) {
    const event = session.eventAt(nodes[i])
    if (event?.type === 'user/message' && event.data.source.kind === name) return event.data.source.revision
  }
  return ''
}

async function projectText(ctx, session) {
  if (ctx.workingDirectory.host(session)) return ''
  const cwd = ctx.workingDirectory.get(session)
  const workspace = ctx.workspaceRegistry.list().find(w => w.path === cwd)
  if (!workspace) return ''
  const doc = await readDocument(target(ctx, workspace.id))
  return doc.text.trim()
}

export function apply(ctx) {
  let tail = Promise.resolve()
  ctx.connection.rpc.handle('/agent-prompts', async (method, payload, signal, peer) => {
    try {
      if (peer?.principal?.kind !== 'owner') throw Error('仅宿主所有者可管理提示词。')
      signal.throwIfAborted()
      if (method === 'projects') {
        const service = ctx.get('projectWorkspace')
        const projects = []
        const seen = new Set()
        if (service) for (const { id } of ctx.workspaceRegistry.list()) {
          if (seen.has(id)) continue
          const project = service.resolve(id)
          if (!project) continue
          const { name, primary, folders, root } = project
          projects.push({ name, primary, folders, root })
          for (const member of folders) seen.add(member)
        }
        return { ok: true, value: projects }
      }
      if (method === 'read') return { ok: true, value: await readDocument(target(ctx, payload.id)) }
      if (method !== 'save') throw Error('未知操作')
      const write = tail.then(() => {
        signal.throwIfAborted()
        return saveDocument(ctx, payload)
      })
      tail = write.catch(() => {})
      return { ok: true, value: await write }
    } catch (error) {
      if (signal.aborted) throw error
      return { ok: false, error: { code: 'agent-prompts/failed', message: error.message, details: {} } }
    }
  })

  // DSH owns the global baseline. Add only the local overlay, at user level.
  ctx.on('agent/pre-step', async ({ agent, step, signal }, next) => {
    const decision = await next()
    if (decision.kind === 'reject' || signal.aborted || (step === 1 && !decision.messages.length)) return decision
    let text = ''
    try {
      text = await projectText(ctx, agent.session)
    } catch (error) {
      ctx.logger.warn('无法加载 project.md', error.message)
    }
    signal.throwIfAborted()
    const revision = text ? digest(text) : ''
    if (previous(agent.session, decision.messages) === revision) return decision
    const body = text
      ? 'Project instructions from project.md (replace any previous project.md instructions). ' +
        'These supplement global preferences and take precedence over conflicting global preferences for this project.\n\n' + text
      : 'The previous project.md instructions no longer apply.'
    const message = {
      id: randomUUID(), role: 'user', source: { kind: name, form: 'instructions', revision },
      content: [{ type: 'text', text: '<system-reminder>\n' +
        body.replaceAll('</system-reminder>', '<\\/system-reminder>') + '\n</system-reminder>' }],
    }
    const messages = [...decision.messages]
    const snapshot = messages.findIndex(m => m.source?.form === 'snapshot')
    messages.splice(snapshot < 0 ? messages.length : snapshot, 0, message)
    return { ...decision, messages }
  }, { prepend: true })
}
