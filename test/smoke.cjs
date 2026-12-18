const { chromium } = require('playwright-core')
const { spawn, execFileSync } = require('node:child_process')
const fs = require('node:fs')
const { join, resolve } = require('node:path')
const { tmpdir } = require('node:os')
const assert = require('node:assert/strict')
const { setTimeout: delay } = require('node:timers/promises')

async function main() {
  const root = fs.mkdtempSync(join(tmpdir(), 'prompts-test-'))
  const env = { ...process.env, DSH_HOME: root, DSH_AGENTS_HOME: join(root, 'shared') }
  const cli = process.argv[2]
  for (const dir of ['atlas', 'notes', 'shared']) fs.mkdirSync(join(root, dir))
  fs.writeFileSync(join(root, 'notes/project.md'), 'notes-only')
  execFileSync(cli, ['web', '--dump-config'], { env, cwd: root })
  const modules = join(root, 'profiles/web/node_modules')
  fs.mkdirSync(join(modules, '@yangyuchen'), { recursive: true })
  fs.symlinkSync(resolve(process.env.PLUGIN_DIR || '.'), join(modules, '@yangyuchen/dsh-agent-prompts'), 'dir')
  const companion = process.env.PROJECT_WORKSPACE
  const extra = []
  if (companion) {
    fs.symlinkSync(resolve(companion), join(modules, '@yangyuchen/dsh-project-workspace'), 'dir')
    extra.push('--patch', resolve(companion, 'cordis.patch.yml'))
    fs.mkdirSync(join(root, 'web'))
  }
  const probe = join(modules, 'prompts-test')
  fs.mkdirSync(probe)
  fs.copyFileSync('test/probe.cjs', join(probe, 'index.cjs'))
  fs.writeFileSync(join(probe, 'package.json'), '{"name":"prompts-test","version":"1.0.0","main":"index.cjs"}')
  const patch = join(root, 'probe.yml')
  fs.writeFileSync(patch, '- insert:\n    - id: prompts-test\n      name: prompts-test\n')
  const host = spawn(cli, ['web', '--patch', resolve(process.env.PLUGIN_DIR || '.', 'cordis.patch.yml'), '--patch', patch, ...extra, '--no-open', '--port', '0'],
    { env, cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
  let log = '', browser, page
  for (const stream of [host.stdout, host.stderr]) stream.on('data', data => { log += data })
  async function waitFor(fn) {
    for (let i = 0; i < 160; i++) {
      if (fn()) return fn()
      if (host.exitCode !== null || log.includes('PROBE_ERROR')) break
      await delay(125)
    }
    throw Error('DSH check timed out')
  }
  try {
    const url = await waitFor(() => log.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[\w-]+/)?.[0])
    const chrome = process.env.CHROMIUM_PATH ? null : require('@sparticuz/chromium').default
    browser = await chromium.launch({ args: chrome?.args, executablePath: process.env.CHROMIUM_PATH || await chrome.executablePath() })
    page = await browser.newPage({ locale: 'zh-CN', colorScheme: process.env.THEME || 'light', viewport: { width: 1200, height: 840 } })
    page.setDefaultTimeout(9000)
    page.on('pageerror', error => console.error(error.message))
    await page.goto(url)
    const click = name => page.getByRole('button', { name, exact: true }).first().click()
    await page.locator(companion ? '.pw-tree' : '[data-sidebar-workspace-header]').waitFor()
    await delay(1200)
    if (await page.getByText('预览版说明', { exact: true }).count()) await click('继续')
    await delay(500)
    await page.keyboard.press('Escape')
    if (companion) {
      await click('新建项目')
      await page.getByLabel('项目名称', {exact:true}).fill('Atlas Studio')
      for (const folder of ['atlas', 'web']) {
        await page.getByLabel('文件夹路径', {exact:true}).fill(join(root, folder))
        await click('添加')
        await page.locator('.pw-choice').getByText(join(root, folder), {exact:true}).waitFor()
      }
      await click('创建项目')
      await page.getByRole('button', {name:'编辑 Atlas Studio'}).waitFor()
    }
    await click('账号菜单')
    await page.getByText('设置', {exact:true}).last().click()
    await click('智能体提示词')
    const panel = page.locator('.dap')
    const tab = label => panel.getByRole('button', { name: label, exact: true }).click()
    await tab('使用模板')
    await panel.locator('textarea').press('Control+s')
    await panel.getByText('已保存').waitFor()
    assert.match(fs.readFileSync(join(root, 'AGENTS.md'), 'utf8'), /先给结论/)
    await tab('项目与工作区')
    const openPicker = () => tab('切换项目或工作区')
    const search = panel.getByRole('combobox')
    const options = panel.getByRole('option')
    const choose = async name => {
      await openPicker()
      await search.fill(name)
      await options.first().click()
      await panel.locator('textarea').waitFor()
    }
    await openPicker()
    await search.fill('shared')
    assert.equal(await options.count(), 2)
    await search.press('ArrowDown')
    await search.press('Enter')
    await panel.locator('.dap-trigger').getByText('Shared', { exact: true }).waitFor()
    await openPicker()
    await search.fill('no-such-workspace')
    await panel.getByText(/未找到匹配项/).waitFor()
    await search.press('Escape')
    await panel.locator('.dap-trigger').waitFor()
    await openPicker()
    await panel.locator('h2').click()
    assert.equal(await search.count(), 0)
    await choose('Atlas')
    const project = '# Atlas · 开发约定\n\n- 使用 TypeScript，组件放在 src/components 下。\n- 新增文案时同步更新中英文语言包。\n- 提交前运行 pnpm test，并说明测试结果。'
    await panel.locator('textarea').fill(project)
    await choose('Notes')
    assert.equal(await panel.locator('textarea').inputValue(), 'notes-only')
    await choose('Atlas')
    assert.equal(await panel.locator('textarea').inputValue(), project)
    if (companion) {
      await choose('/web')
      await panel.locator('.dap-trigger').getByText('Atlas Studio').waitFor()
      await panel.getByText('2 个工作区').waitFor()
      assert.equal(await panel.locator('textarea').inputValue(), project)
    }
    await tab('保存')
    await panel.getByText('已保存').waitFor()
    assert.equal(fs.readFileSync(join(root, 'atlas/project.md'), 'utf8'), project)
    fs.writeFileSync(join(root, 'check'), '')
    const shot = async name => {
      await delay(300)
      await page.locator('[data-shortcut-modal="settings"]').screenshot({ path: '.test-output/' + name + '.png' })
    }
    await shot('editor')
    const checkPicker = async name => {
      await openPicker()
      await search.waitFor()
      assert.equal(await options.count(), 18)
      assert.ok(await panel.locator('.dap-list').evaluate(el => el.scrollHeight > el.clientHeight && el.scrollWidth === el.clientWidth))
      const pop = await panel.locator('.dap-pop').boundingBox()
      const modal = await page.locator('[data-shortcut-modal="settings"]').boundingBox()
      assert.ok(pop.x >= modal.x && pop.x + pop.width <= modal.x + modal.width && pop.y + pop.height <= modal.y + modal.height)
      await shot(name)
      await search.press('Escape')
    }
    await checkPicker('picker')
    await tab('合并预览')
    assert.match(await panel.innerText(), /先给结论[\s\S]+pnpm test/)
    assert.equal(await panel.locator('.dap-body h4').count(), 3)
    assert.equal(await panel.locator('.dap-bullet').count(), 7)
    await shot('preview')
    await page.setViewportSize({ width: 390, height: 760 })
    await checkPicker('mobile-picker')
    await tab('全局')
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth))
    await shot('mobile')
    await waitFor(() => log.includes('PROMPTS_VERIFIED'))
    console.log('PASS DSH settings, disk writes, draft isolation, preview and real pre-step')
  } catch (error) {
    console.error(log.replace(/token=[\w-]+/g, 'token=...').slice(-2200))
    if (page) console.error((await page.locator('body').innerText()).slice(-800))
    throw error
  } finally {
    host.kill('SIGINT')
    await browser?.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
