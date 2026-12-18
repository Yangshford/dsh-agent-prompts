import { createHash, randomUUID } from 'node:crypto'
import { constants } from 'node:fs'
import { lstat, open, realpath, rename, unlink } from 'node:fs/promises'
import { homedir } from 'node:os'
import { isAbsolute, join, resolve } from 'node:path'

export const limit = 65536
export const digest = text => createHash('sha256').update(text).digest('hex')

function dshHome() {
  const env = process.env.DSH_HOME
  const path = env?.trim() ? env : '~/.dsh'
  return resolve(path.replace(/^~(?=$|[\\/])/, () => homedir()))
}

// The client can choose a registry ID, never a directory or a filename.
export function target(ctx, id) {
  if (id === null) return { root: dshHome(), file: 'AGENTS.md', title: '全局', count: 0 }
  const workspace = typeof id === 'string' && ctx.workspaceRegistry.get(id)
  if (!workspace) throw Error('工作区已移除，请重新选择。')
  const project = ctx.get('projectWorkspace')?.resolve(id)
  if (!project) return { root: workspace.path, file: 'project.md', title: workspace.title, count: 1 }
  const primary = ctx.workspaceRegistry.get(project.primary)
  if (!primary || !project.root || primary.path !== project.root || !project.folders.includes(id)) {
    throw Error('项目主目录不可用，请先检查「项目与会话」设置。')
  }
  return { root: primary.path, file: 'project.md', title: project.name, count: project.folders.length, project: true }
}

async function info(path) {
  try { return await lstat(path) }
  catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

async function verifyRoot({ root, file }) {
  if (!isAbsolute(root) || (file !== 'AGENTS.md' && await realpath(root) !== root)) {
    throw Error('工作区路径已改变，请重新添加工作区。')
  }
}

export async function readDocument(scope) {
  await verifyRoot(scope)
  let path = join(scope.root, scope.file)
  let stat = await info(path)
  if (!stat && scope.file === 'project.md') {
    const alt = join(scope.root, 'PROJECT.md')
    stat = await info(alt)
    if (stat) path = alt
  }
  const result = { ...scope, path, exists: !!stat, text: '', revision: digest(path + '\0missing') }
  if (!stat) return result
  if (!stat.isFile() || stat.nlink !== 1) throw Error('仅支持普通文件，请移除文件链接。')
  const handle = await open(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0))
  try {
    const current = await handle.stat()
    if (!current.isFile() || current.ino !== stat.ino || current.dev !== stat.dev || current.nlink !== 1) {
      throw Error('文件已改变，请重新读取。')
    }
    if (current.size > limit) throw Error('文件超过 64 KiB，请在外部编辑器中精简。')
    const bytes = Buffer.alloc(limit + 1)
    let n = 0
    while (n < bytes.length) {
      const { bytesRead } = await handle.read(bytes, n, bytes.length - n, n)
      if (!bytesRead) break
      n += bytesRead
    }
    if (n > limit) throw Error('文件超过 64 KiB，请在外部编辑器中精简。')
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes.subarray(0, n))
    if (text.includes('\0')) throw Error('请选择 UTF-8 文本文件。')
    return { ...result, text, revision: digest(path + '\0file\0' + text), mode: current.mode & 0o777 }
  } finally {
    await handle.close()
  }
}

export async function saveDocument(ctx, { id, text, revision }) {
  if (typeof text !== 'string' || text.includes('\0') || Buffer.byteLength(text) > limit) {
    throw Error('请使用 64 KiB 以内的 Markdown 文本。')
  }
  const scope = target(ctx, id)
  async function checked() {
    const doc = await readDocument(target(ctx, id))
    if (doc.root !== scope.root || doc.revision !== revision) {
      throw Error('文件或主目录已更改。请复制草稿，再重新读取。')
    }
    return doc
  }
  const original = await checked()
  const temp = join(scope.root, '.dsh-prompts-' + randomUUID() + '.tmp')
  const handle = await open(temp, 'wx', original.mode ?? 0o600)
  try {
    try {
      await handle.writeFile(text, 'utf8')
      await handle.sync()
    } finally {
      await handle.close()
    }
    await checked()
    await rename(temp, original.path)
  } catch (error) {
    await unlink(temp).catch(() => {})
    throw error
  }
  return readDocument(scope)
}
