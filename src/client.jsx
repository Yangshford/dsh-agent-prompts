window.__ModuleLoader__.load({
  id: '@yangyuchen/dsh-agent-prompts',
  factory(require) {
    const React = require('react')
    const { useEffect, useState, useRef } = React
    const css = /* CSS */
    const shapes = {
      search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
      chevrons: 'm8 8 4-4 4 4m-8 8 4 4 4-4',
      close: 'M6 6l12 12M6 18 18 6',
      stack: 'm2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
      global: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
      project: 'M3 7V5a1 1 0 0 1 1-1h6l2 3h9v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
      preview: 'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
      file: 'M5 3h9l5 5v13H5ZM13 3v6h6M8 13h8M8 17h5',
      template: 'M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3Z M20 2v4m-2-2h4',
      refresh: 'M20 4v6h-6M4 20v-6h6M4 10a8 8 0 0 1 15-2M20 14a8 8 0 0 1-15 2',
      check: 'm4 12 5 5L20 6',
    }
    function Icon({ name, size = 16 }) {
      return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]}/></svg>
    }
    const templates = {
      global: '# 沟通偏好\n\n- 默认用中文回答，先给结论，再说明原因。\n- 需求有歧义时，先确认会影响结果的关键点。\n\n# 工作习惯\n\n- 开始修改前先阅读相关代码。\n- 完成后说明改动范围和验证结果。',
      project: '# 项目约定\n\n## 技术栈\n- 在这里补充语言、框架和版本。\n\n## 开发流程\n- 沿用现有目录结构和命名规范。\n- 提交前运行相关测试，并说明尚未验证的部分。',
    }
    const tabs = [['global', '全局'], ['project', '项目与工作区'], ['preview', '合并预览']]
    const changed = doc => doc && doc.draft !== doc.text

    // Keep prompt text inert. Only style headings and list markers outside fences.
    function PreviewText({ text }) {
      const blocks = []
      let fence = ''
      for (const line of text.split('\n')) {
        const marker = line.match(/^ {0,3}([\x60~]{3,})/)?.[1]
        if (marker && !fence) fence = marker
        else if (fence && marker?.startsWith(fence)) fence = ''
        const heading = !fence && line.match(/^#{1,6}\s+(.+)$/)
        const bullet = !fence && line.match(/^[-*+]\s+(.+)$/)
        const key = blocks.length
        if (heading) blocks.push(<h4 key={key}>{heading[1]}</h4>)
        else if (bullet) blocks.push(<div className="dap-bullet" key={key}>{bullet[1]}</div>)
        else if (line.trim() || fence) blocks.push(<div key={key}>{line || '\u00a0'}</div>)
        else if (key && blocks.at(-1).type === 'div') blocks.push(<br key={key}/>)
      }
      return <div className="dap-body">{blocks}</div>
    }

    function workspaceRows(items, projects, id) {
      const byId = new Map(items.map(w => [w.workspaceId, w]))
      const grouped = new Set()
      const rows = []
      for (const project of projects) {
        const members = project.folders.map(key => byId.get(key)).filter(Boolean)
        if (!members.length) continue
        for (const member of members) grouped.add(member.workspaceId)
        rows.push({
          id: members[0].workspaceId, title: project.name, count: project.folders.length,
          path: project.root || '主目录不可用', selected: project.folders.includes(id),
          members,
        })
      }
      for (const w of items) {
        if (grouped.has(w.workspaceId)) continue
        rows.push({ id: w.workspaceId, title: w.title, path: w.path, selected: w.workspaceId === id, members: [w] })
      }
      return rows.sort((a, b) => Number(b.selected) - Number(a.selected) || Number(!!b.count) - Number(!!a.count))
    }

    function Location({ row, detail = row.path }) {
      return <>
        <span className={'dap-symbol' + (row.count ? ' dap-group' : '')}>
          <Icon name={row.count ? 'stack' : 'project'} size={18}/>
        </span>
        <span className="dap-location">
          <span className="dap-title"><b>{row.title}</b>{row.count && <small>{row.count} 个工作区</small>}</span>
          <span className="dap-dir" dir="rtl"><bdi dir="ltr">{detail}</bdi></span>
        </span>
      </>
    }

    function WorkspacePicker({ rows, disabled, onSelect }) {
      const [open, setOpen] = useState(false)
      const [query, setQuery] = useState('')
      const [cursor, move] = useState(0)
      const root = useRef(null)
      const trigger = useRef(null)
      const input = useRef(null)
      const list = useRef(null)
      const uid = React.useId()
      const key = query.trim().toLowerCase()
      const matches = []
      if (open) for (const row of rows) {
        const member = row.members.find(w => (w.title + '\n' + w.path).toLowerCase().includes(key))
        if (member || row.title.toLowerCase().includes(key)) {
          const detail = key && member && member.path !== row.path ? member.title + ' · ' + member.path : row.path
          matches.push({ row, member, detail })
        }
      }
      const index = Math.min(cursor, matches.length - 1)
      function close() {
        setOpen(false)
        trigger.current?.focus({ preventScroll: true })
      }
      function choose(match) {
        if (!match) return
        onSelect(match.member?.workspaceId || match.row.id)
        close()
      }
      useEffect(() => {
        if (!open) return
        const doc = root.current.ownerDocument
        const outside = e => { if (!root.current?.contains(e.target)) setOpen(false) }
        const escape = e => {
          if (e.key === 'Escape' && !e.isComposing) {
            e.preventDefault()
            e.stopPropagation()
            close()
          }
        }
        doc.addEventListener('pointerdown', outside, true)
        doc.defaultView.addEventListener('keydown', escape, true)
        input.current?.focus({ preventScroll: true })
        return () => {
          doc.removeEventListener('pointerdown', outside, true)
          doc.defaultView.removeEventListener('keydown', escape, true)
        }
      }, [open])
      React.useLayoutEffect(() => {
        const box = list.current
        const option = box?.children[index]
        if (!option) return
        const top = option.offsetTop
        if (top < box.scrollTop) box.scrollTop = top
        else if (top + option.offsetHeight > box.scrollTop + box.clientHeight) {
          box.scrollTop = top + option.offsetHeight - box.clientHeight
        }
      }, [open, index, query])
      const current = rows.find(row => row.selected) || rows[0]
      if (!current) return null
      return <div className="dap-pick" ref={root} onBlur={e => {
        if (e.relatedTarget && !root.current.contains(e.relatedTarget)) setOpen(false)
      }}>
        <button className="dap-trigger" ref={trigger} aria-label="切换项目或工作区" disabled={disabled}
          aria-haspopup="listbox" aria-expanded={open} title={current.title + '\n' + current.path}
          onClick={() => { setQuery(''); move(0); setOpen(true) }}>
          <Location row={current}/><Icon name="chevrons" size={17}/>
        </button>
        {open && <div className="dap-pop">
          <div className="dap-search">
            <Icon name="search" size={18}/>
            <input ref={input} role="combobox" aria-label="搜索项目或工作区" placeholder="搜索项目、工作区或路径"
              value={query} autoComplete="off" aria-autocomplete="list" aria-expanded="true" aria-controls={uid}
              aria-activedescendant={index >= 0 ? uid + '-' + index : undefined}
              onChange={e => { setQuery(e.target.value); move(0); list.current.scrollTop = 0 }}
              onKeyDown={e => {
                if (e.nativeEvent.isComposing) return
                if (e.key === 'Tab') { setOpen(false); return }
                if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return
                e.preventDefault()
                e.stopPropagation()
                if (e.key === 'Enter') choose(matches[index])
                else if (matches.length) move((index + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length)
              }}/>
            <span>{matches.length} 项</span>
            <button aria-label="关闭选择器" tabIndex={-1} onClick={close}><Icon name="close"/></button>
          </div>
          <div className="dap-list" role="listbox" aria-label="项目与工作区" id={uid} ref={list}>
            {matches.map((match, i) => <div role="option" id={uid + '-' + i} key={match.row.id}
              aria-selected={match.row.selected} title={match.row.title + '\n' + match.detail}
              className={index === i ? 'dap-active' : ''} onMouseMove={() => move(i)}
              onMouseDown={e => e.preventDefault()} onClick={() => choose(match)}>
              <Location row={match.row} detail={match.detail}/>
              {match.row.selected && <Icon name="check" size={17}/>}
            </div>)}
          </div>
          {!matches.length && <div className="dap-empty" role="status">未找到匹配项，请换个关键词。</div>}
        </div>}
      </div>
    }

    return {
      inject: ['slots', 'connection'],
      apply(ctx) {
        const rpc = ctx.get('connection').rpc
        // Keep unsaved edits in this client only, including across settings navigation.
        const drafts = new Map()
        async function call(method, payload) {
          const result = await rpc.call('/agent-prompts', method, payload, AbortSignal.timeout(15000))
          if (!result.ok) throw Error(result.error.message)
          return result.value
        }
        function Settings({ useWorkspaces, useSessions }) {
          const items = useWorkspaces(s => s.items)
          const cwd = useSessions(s => Object.values(s.byId).find(row => row.retainedBy?.mainView)?.cwd)
          const [projects, setProjects] = useState([])
          const workspacesKey = JSON.stringify(items.map(w => w.workspaceId))
          useEffect(() => {
            let live = true
            call('projects', {}).then(value => { if (live) setProjects(value) }, () => { if (live) setProjects([]) })
            return () => { live = false }
          }, [workspacesKey])
          const [choice, select] = useState('')
          const id = (items.find(w => w.workspaceId === choice) || items.find(w => w.path === cwd) || items[0])?.workspaceId
          const rows = React.useMemo(() => workspaceRows(items, projects, id), [items, projects, id])
          const [tab, switchTab] = useState('global')
          const [docs, setDocs] = useState({})
          const [busy, setBusy] = useState(false)
          const [status, setStatus] = useState('')
          const [error, setError] = useState('')
          const [confirm, setConfirm] = useState(false)
          const editor = useRef(null)
          const preview = tab === 'preview'
          const doc = docs[tab]
          const dirty = changed(doc)
          const bytes = new TextEncoder().encode(doc?.draft ?? '').length
          const local = tab !== 'global'
          function reset() { setStatus(''); setError(''); setConfirm(false) }

          async function read(workspace, discard = false) {
            try {
              const data = await call('read', { id: workspace })
              if (discard) {
                drafts.delete(doc.path)
                drafts.delete(data.path)
              }
              return { ...data, id: workspace, draft: data.text, ...drafts.get(data.path) }
            } catch (e) { return { loadError: e.message, id: workspace } }
          }
          useEffect(() => {
            let active = true
            setDocs({})
            Promise.all([read(null), id && read(id)]).then(([global, project]) => {
              if (active) setDocs({ global, project })
            })
            return () => { active = false }
          }, [id])

          function edit(draft) {
            reset()
            const data = { ...doc, draft }
            if (changed(data)) drafts.set(doc.path, { draft, text: doc.text, revision: doc.revision })
            else drafts.delete(doc.path)
            setDocs(prev => ({ ...prev, [tab]: data }))
          }
          async function reload() {
            if (dirty && !confirm) return setConfirm(true)
            reset()
            setBusy(true)
            const data = await read(doc.id, true)
            setDocs(prev => ({ ...prev, [tab]: data.loadError && dirty ? doc : data }))
            if (data.loadError) setError(data.loadError)
            else setStatus('已重新读取')
            setBusy(false)
          }
          async function save() {
            if (!dirty || busy || bytes > 65536) return
            reset()
            setBusy(true)
            try {
              const data = await call('save', { id: doc.id, text: doc.draft, revision: doc.revision })
              drafts.delete(doc.path)
              setDocs(prev => ({ ...prev, [tab]: { ...data, id: doc.id, draft: data.text } }))
              setStatus('已保存')
            } catch (e) { setError(e.message) }
            finally { setBusy(false) }
          }

          return <section className="dap">
            <style>{css}</style>
            <h2>智能体提示词</h2>
            <p>全局规则适用于所有会话，冲突时优先使用项目规则。</p>
            <div className="dap-tabs">
              {tabs.map(([key, label]) => <button key={key} disabled={busy} aria-pressed={tab === key}
                onClick={() => { reset(); switchTab(key) }}>
                <Icon name={key}/>{label}{changed(docs[key]) && <i title="有未保存的修改"/>}
              </button>)}
            </div>
            {local && id && <WorkspacePicker rows={rows} disabled={busy} onSelect={value => { reset(); select(value) }}/>}
            {preview ? <>
              <div className="dap-preview">
                {['global', 'project'].map((key, index) => {
                  const layer = docs[key]
                  return <article key={key}>
                    <strong><Icon name={key}/>{index ? '项目' : '全局'} · {index ? 'project.md' : 'AGENTS.md'}
                      {changed(layer) && <em>草稿</em>}</strong>
                    <PreviewText text={layer?.loadError || layer?.draft?.trim() || (index && !id ? '未选择工作区' : layer ? '未设置规则' : '读取中…')}/>
                  </article>
                })}
              </div>
              <p>预览包含本页草稿。保存后生效，DSH 另行加载的其他指令文件未列出。</p>
            </> : local && !id ? <div className="dap-empty"><Icon name="project" size={26}/>请先在 DSH 中添加本地工作区。</div>
            : !doc || (local && doc.id !== id) ? <p>读取中…</p>
            : doc.loadError ? <div className="dap-empty" role="alert">{doc.loadError}<button onClick={reload}>重新读取</button></div>
            : <>
              <div className="dap-paper">
                <div className="dap-bar">
                  <strong title={doc.path}><Icon name="file"/>{doc.path.split(/[\\/]/).pop()}</strong>
                  {!doc.draft && <button onClick={() => { edit(templates[tab]); editor.current.focus() }}>
                    <Icon name="template" size={14}/>使用模板</button>}
                  <button aria-label="重新读取" title="从磁盘重新读取" disabled={busy} onClick={reload}><Icon name="refresh" size={15}/></button>
                </div>
                <textarea key={doc.path} ref={editor} aria-label={local ? '项目提示词' : '全局提示词'}
                  spellCheck={false} readOnly={busy} value={doc.draft}
                  placeholder={local ? '写下这个项目的技术栈、目录约定和测试命令…' : '写下你的语言偏好、沟通风格和通用工作习惯…'}
                  onChange={e => edit(e.target.value)} onKeyDown={e => {
                    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
                      e.preventDefault(); e.stopPropagation(); save()
                    }
                  }}/>
                <div className="dap-meta"><span className="dap-path" title={doc.path} dir="rtl"><bdi dir="ltr">{doc.path}</bdi></span><span className={bytes > 65536 ? 'dap-error' : ''}>
                  {bytes > 65536 ? '超出 64 KiB 限制' : Array.from(doc.draft).length + ' 字符'}</span></div>
              </div>
              {error && <div role="alert" className="dap-error">{error}</div>}
              <div className="dap-actions">
                {confirm ? <><span>放弃当前草稿？</span><button onClick={reset}>取消</button>
                  <button className="dap-primary" onClick={reload}>放弃并重读</button></> :
                <><span role="status">{!dirty && doc.exists && !busy && <Icon name="check" size={15}/>}{busy ? '处理中…' : dirty ? '未保存' : status || (doc.exists ? '已保存' : '首次保存时创建文件')}</span>
                  {dirty && <button disabled={busy} onClick={() => edit(doc.text)}>撤销修改</button>}
                  <button className="dap-primary" disabled={!dirty || busy || bytes > 65536} onClick={save}
                    title="Ctrl / ⌘ + S">保存</button></>}
              </div>
              <p className="dap-note">{local ? '下次请求时生效，清空并保存可停用项目规则。' : '保存后新建会话，即可使用最新的全局规则。'}</p>
            </>}
          </section>
        }
        for (const [slot, component] of [
          ['settings.section', Settings], ['settings.section.icon', ({ size }) => <Icon name="stack" size={size}/>],
        ]) ctx.slots.inject(slot, () => ctx.slots.register({
          name: slot, id: 'agent-prompts', label: () => '智能体提示词', order: 56,
        }, component))
      },
    }
  },
})
