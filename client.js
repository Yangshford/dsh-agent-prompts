// Generated from src/client.jsx and src/style.css by node build.cjs
"use strict";
window.__ModuleLoader__.load({
    id: '@yangyuchen/dsh-agent-prompts',
    factory(require) {
        const React = require('react');
        const { useEffect, useState, useRef } = React;
        const css = ".dap {\n  --ink: var(--dsw-alias-label-primary, light-dark(#222a30, #eee));\n  --muted: var(--dsw-alias-label-secondary, light-dark(#646970, #b7bec5));\n  --sub: color-mix(in srgb, var(--ink) 62%, transparent);\n  --line: color-mix(in srgb, var(--ink) 12%, transparent);\n  --soft: color-mix(in srgb, var(--ink) 5%, transparent);\n  --accent: light-dark(#0c7163, #7cdeca);\n  --wash: color-mix(in srgb, var(--accent) 11%, transparent);\n  color: var(--ink);\n  font: 13px/1.55 Inter, \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif;\n  container-type: inline-size;\n  max-width: 760px;\n  margin: 0 auto;\n  padding-bottom: 8px;\n  -webkit-app-region: no-drag;\n}\n.dap *, .dap { box-sizing: border-box; }\n.dap h2 { font: inherit; font-size: 20px; font-weight: 650; margin: 0 0 5px; }\n.dap p { color: var(--muted); margin: 0; font-size: 12px; }\n.dap :is(button, input, textarea) {\n  font: inherit; color: inherit; background: transparent; border: 0; padding: 0; min-width: 0;\n}\n.dap svg { flex: none; }\n.dap button, .dap strong, .dap-tabs, .dap-actions, .dap-bar, .dap-meta,\n.dap-search, .dap-list [role=option], .dap-title, .dap [role=status] {\n  display: flex; align-items: center; gap: 7px;\n}\n.dap button { cursor: pointer; padding: 6px 10px; border-radius: 8px; justify-content: center; white-space: nowrap; transition: background .14s; }\n.dap button:disabled { cursor: default; opacity: .55; }\n.dap button:enabled:hover { background: var(--soft); }\n.dap button:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }\n\n.dap-tabs { margin: 20px 0 16px; border-radius: 11px; padding: 4px; background: var(--soft); gap: 4px; }\n.dap-tabs button { flex: 1; color: var(--muted); height: 33px; gap: 8px; }\n.dap-tabs button[aria-pressed=true] {\n  color: var(--ink); font-weight: 600; background: light-dark(white, #49494c);\n  box-shadow: 0 1px 4px #00000014, 0 0 0 1px #00000006;\n}\n.dap-tabs button[aria-pressed=true] svg { color: var(--accent); }\n.dap-tabs i { width: 5px; height: 5px; border-radius: 50%; background: #dc8d26; }\n\n.dap-pick { position: relative; margin: 0 0 16px; }\n.dap .dap-trigger, .dap-list [role=option] {\n  width: 100%; text-align: left; gap: 12px; padding: 10px 14px; border: 1px solid var(--line); border-radius: 12px;\n}\n.dap .dap-trigger > svg { color: var(--muted); }\n.dap-symbol { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--soft); color: var(--muted); }\n.dap-symbol.dap-group { color: var(--accent); background: var(--wash); }\n.dap-location { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; min-width: 0; flex: 1; }\n.dap-title { gap: 9px; }\n.dap-title b, .dap-dir, .dap-path { white-space: nowrap; text-overflow: ellipsis; overflow: hidden; text-align: left; }\n.dap-title b { font-size: 14px; font-weight: 580; }\n.dap-title small { flex: none; font-size: 11px; border-radius: 5px; color: var(--accent); background: var(--wash); padding: 0 6px; }\n.dap-dir { font-size: 12px; color: var(--sub); }\n.dap-pop {\n  position: absolute; inset: 0 0 auto; z-index: 5; overflow: hidden;\n  border-radius: 13px; border: 1px solid var(--line); background: light-dark(white, #353538);\n  box-shadow: 0 14px 36px #0002, 0 2px 7px #0001;\n}\n.dap-search { color: var(--sub); padding: 9px 10px 9px 16px; gap: 10px; border-bottom: 1px solid var(--line); }\n.dap-search > svg { color: var(--accent); }\n.dap-search input { color: var(--ink); flex: 1; outline: none; font-size: 14px; }\n.dap-search input::placeholder { color: var(--sub); }\n.dap-search span { font-size: 12px; }\n.dap-search button { padding: 6px; }\n.dap-list { position: relative; max-height: clamp(126px, calc(100dvh - 375px), 340px); overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 6px; }\n.dap-list:empty { display: none; }\n.dap-list [role=option] { cursor: pointer; border: 0; padding: 8px 10px; border-radius: 8px; }\n.dap-list .dap-title b { font-size: 13px; font-weight: 520; }\n.dap-list .dap-symbol { width: 30px; height: 30px; border-radius: 8px; }\n.dap-list .dap-active { background: var(--soft); }\n.dap-list [aria-selected=true] .dap-title b, .dap-list [aria-selected=true] > svg { color: var(--accent); }\n.dap-list .dap-active[aria-selected=true] { background: var(--wash); }\n\n.dap-paper, .dap-preview { border: 1px solid var(--line); border-radius: 13px; overflow: hidden; }\n.dap-paper { background: light-dark(#fff, #262628); }\n.dap-paper:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }\n.dap-bar { padding: 7px 10px 7px 16px; border-bottom: 1px solid var(--line); background: var(--soft); gap: 3px; }\n.dap strong { font-size: 13px; font-weight: 600; margin-right: auto; }\n.dap strong svg { color: var(--accent); }\n.dap-bar button { font-size: 12px; padding: 5px 7px; color: var(--accent); gap: 5px; height: 28px; }\n.dap-bar button:last-child { color: var(--muted); }\n.dap textarea {\n  display: block; font: 14px/1.85 \"SFMono-Regular\", Consolas, \"Microsoft YaHei\", monospace;\n  padding: 16px 18px; overflow-wrap: anywhere; white-space: pre-wrap; margin: 0; user-select: text;\n  width: 100%; cursor: text; outline: none; resize: vertical; height: clamp(170px, calc(100dvh - 514px), 360px); min-height: 120px; }\n.dap textarea::placeholder { color: var(--sub); }\n.dap-meta { gap: 20px; justify-content: space-between; padding: 6px 16px 12px; font-size: 11px; color: var(--sub); white-space: nowrap; }\n.dap-path { font-family: Consolas, monospace; user-select: text; }\n.dap-actions { margin: 16px 0 0; }\n.dap-actions span { margin-right: auto; font-size: 12px; color: var(--muted); }\n.dap [role=status] svg { color: var(--accent); }\n.dap button.dap-primary { background: light-dark(#12786b,#8ce1cd); color: light-dark(white,#123c36); font-weight: 600; padding: 7px 22px; }\n.dap button.dap-primary:enabled:hover { background: light-dark(#0d655b,#a1efdc); }\n.dap .dap-note { margin-top: 8px; color: var(--sub); }\n.dap-error { color: light-dark(#b63831, #ffa39b); overflow-wrap: anywhere; }\n.dap-preview { margin-bottom: 10px; }\n.dap-body { white-space: pre-wrap; overflow-wrap: anywhere; padding: 15px 18px; line-height: 1.8; user-select: text; }\n.dap-body h4 { font-size: 14px; font-weight: 600; margin: 0 0 5px; }\n.dap-body br { display: block; content: \"\"; margin-top: 12px; }\n.dap-bullet { padding-left: 16px; position: relative; }\n.dap-bullet::before { content: ''; position: absolute; left: 2px; top: .75em; width: 4px; height: 4px; border-radius: 50%; background: var(--sub); }\n.dap-preview strong { padding: 10px 16px; background: var(--soft); }\n.dap-preview article + article { border-top: 1px solid var(--line); }\n.dap-preview em { font: inherit; font-size: 11px; color: var(--accent); margin-left: auto; }\n.dap-empty { padding: 36px 12px; display: grid; justify-items: center; gap: 10px; color: var(--muted); overflow-wrap: anywhere; }\n@container (max-width: 420px) {\n  .dap-tabs { gap: 2px; margin: 15px 0 12px; }\n  .dap-tabs button { font-size: 12px; gap: 4px; padding-inline: 1px; }\n  .dap-tabs svg, .dap-bar button:first-of-type:not(:last-child) svg { display: none; }\n  .dap-actions { flex-wrap: wrap; gap: 4px; }\n  .dap-actions button { padding-inline: 9px; }\n  .dap .dap-trigger, .dap-list [role=option] { padding-inline: 9px; gap: 8px; }\n  .dap-search { gap: 6px; }\n  .dap-meta { gap: 10px; }\n}\n";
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
        };
        function Icon({ name, size = 16 }) {
            return React.createElement("svg", { "aria-hidden": "true", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round" },
                React.createElement("path", { d: shapes[name] }));
        }
        const templates = {
            global: '# 沟通偏好\n\n- 默认用中文回答，先给结论，再说明原因。\n- 需求有歧义时，先确认会影响结果的关键点。\n\n# 工作习惯\n\n- 开始修改前先阅读相关代码。\n- 完成后说明改动范围和验证结果。',
            project: '# 项目约定\n\n## 技术栈\n- 在这里补充语言、框架和版本。\n\n## 开发流程\n- 沿用现有目录结构和命名规范。\n- 提交前运行相关测试，并说明尚未验证的部分。',
        };
        const tabs = [['global', '全局'], ['project', '项目与工作区'], ['preview', '合并预览']];
        const changed = doc => doc && doc.draft !== doc.text;
        // Keep prompt text inert. Only style headings and list markers outside fences.
        function PreviewText({ text }) {
            const blocks = [];
            let fence = '';
            for (const line of text.split('\n')) {
                const marker = line.match(/^ {0,3}([\x60~]{3,})/)?.[1];
                if (marker && !fence)
                    fence = marker;
                else if (fence && marker?.startsWith(fence))
                    fence = '';
                const heading = !fence && line.match(/^#{1,6}\s+(.+)$/);
                const bullet = !fence && line.match(/^[-*+]\s+(.+)$/);
                const key = blocks.length;
                if (heading)
                    blocks.push(React.createElement("h4", { key: key }, heading[1]));
                else if (bullet)
                    blocks.push(React.createElement("div", { className: "dap-bullet", key: key }, bullet[1]));
                else if (line.trim() || fence)
                    blocks.push(React.createElement("div", { key: key }, line || '\u00a0'));
                else if (key && blocks.at(-1).type === 'div')
                    blocks.push(React.createElement("br", { key: key }));
            }
            return React.createElement("div", { className: "dap-body" }, blocks);
        }
        function workspaceRows(items, projects, id) {
            const byId = new Map(items.map(w => [w.workspaceId, w]));
            const grouped = new Set();
            const rows = [];
            for (const project of projects) {
                const members = project.folders.map(key => byId.get(key)).filter(Boolean);
                if (!members.length)
                    continue;
                for (const member of members)
                    grouped.add(member.workspaceId);
                rows.push({
                    id: members[0].workspaceId, title: project.name, count: project.folders.length,
                    path: project.root || '主目录不可用', selected: project.folders.includes(id),
                    members,
                });
            }
            for (const w of items) {
                if (grouped.has(w.workspaceId))
                    continue;
                rows.push({ id: w.workspaceId, title: w.title, path: w.path, selected: w.workspaceId === id, members: [w] });
            }
            return rows.sort((a, b) => Number(b.selected) - Number(a.selected) || Number(!!b.count) - Number(!!a.count));
        }
        function Location({ row, detail = row.path }) {
            return React.createElement(React.Fragment, null,
                React.createElement("span", { className: 'dap-symbol' + (row.count ? ' dap-group' : '') },
                    React.createElement(Icon, { name: row.count ? 'stack' : 'project', size: 18 })),
                React.createElement("span", { className: "dap-location" },
                    React.createElement("span", { className: "dap-title" },
                        React.createElement("b", null, row.title),
                        row.count && React.createElement("small", null,
                            row.count,
                            " \u4E2A\u5DE5\u4F5C\u533A")),
                    React.createElement("span", { className: "dap-dir", dir: "rtl" },
                        React.createElement("bdi", { dir: "ltr" }, detail))));
        }
        function WorkspacePicker({ rows, disabled, onSelect }) {
            const [open, setOpen] = useState(false);
            const [query, setQuery] = useState('');
            const [cursor, move] = useState(0);
            const root = useRef(null);
            const trigger = useRef(null);
            const input = useRef(null);
            const list = useRef(null);
            const uid = React.useId();
            const key = query.trim().toLowerCase();
            const matches = [];
            if (open)
                for (const row of rows) {
                    const member = row.members.find(w => (w.title + '\n' + w.path).toLowerCase().includes(key));
                    if (member || row.title.toLowerCase().includes(key)) {
                        const detail = key && member && member.path !== row.path ? member.title + ' · ' + member.path : row.path;
                        matches.push({ row, member, detail });
                    }
                }
            const index = Math.min(cursor, matches.length - 1);
            function close() {
                setOpen(false);
                trigger.current?.focus({ preventScroll: true });
            }
            function choose(match) {
                if (!match)
                    return;
                onSelect(match.member?.workspaceId || match.row.id);
                close();
            }
            useEffect(() => {
                if (!open)
                    return;
                const doc = root.current.ownerDocument;
                const outside = e => { if (!root.current?.contains(e.target))
                    setOpen(false); };
                const escape = e => {
                    if (e.key === 'Escape' && !e.isComposing) {
                        e.preventDefault();
                        e.stopPropagation();
                        close();
                    }
                };
                doc.addEventListener('pointerdown', outside, true);
                doc.defaultView.addEventListener('keydown', escape, true);
                input.current?.focus({ preventScroll: true });
                return () => {
                    doc.removeEventListener('pointerdown', outside, true);
                    doc.defaultView.removeEventListener('keydown', escape, true);
                };
            }, [open]);
            React.useLayoutEffect(() => {
                const box = list.current;
                const option = box?.children[index];
                if (!option)
                    return;
                const top = option.offsetTop;
                if (top < box.scrollTop)
                    box.scrollTop = top;
                else if (top + option.offsetHeight > box.scrollTop + box.clientHeight) {
                    box.scrollTop = top + option.offsetHeight - box.clientHeight;
                }
            }, [open, index, query]);
            const current = rows.find(row => row.selected) || rows[0];
            if (!current)
                return null;
            return React.createElement("div", { className: "dap-pick", ref: root, onBlur: e => {
                    if (e.relatedTarget && !root.current.contains(e.relatedTarget))
                        setOpen(false);
                } },
                React.createElement("button", { className: "dap-trigger", ref: trigger, "aria-label": "\u5207\u6362\u9879\u76EE\u6216\u5DE5\u4F5C\u533A", disabled: disabled, "aria-haspopup": "listbox", "aria-expanded": open, title: current.title + '\n' + current.path, onClick: () => { setQuery(''); move(0); setOpen(true); } },
                    React.createElement(Location, { row: current }),
                    React.createElement(Icon, { name: "chevrons", size: 17 })),
                open && React.createElement("div", { className: "dap-pop" },
                    React.createElement("div", { className: "dap-search" },
                        React.createElement(Icon, { name: "search", size: 18 }),
                        React.createElement("input", { ref: input, role: "combobox", "aria-label": "\u641C\u7D22\u9879\u76EE\u6216\u5DE5\u4F5C\u533A", placeholder: "\u641C\u7D22\u9879\u76EE\u3001\u5DE5\u4F5C\u533A\u6216\u8DEF\u5F84", value: query, autoComplete: "off", "aria-autocomplete": "list", "aria-expanded": "true", "aria-controls": uid, "aria-activedescendant": index >= 0 ? uid + '-' + index : undefined, onChange: e => { setQuery(e.target.value); move(0); list.current.scrollTop = 0; }, onKeyDown: e => {
                                if (e.nativeEvent.isComposing)
                                    return;
                                if (e.key === 'Tab') {
                                    setOpen(false);
                                    return;
                                }
                                if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key))
                                    return;
                                e.preventDefault();
                                e.stopPropagation();
                                if (e.key === 'Enter')
                                    choose(matches[index]);
                                else if (matches.length)
                                    move((index + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
                            } }),
                        React.createElement("span", null,
                            matches.length,
                            " \u9879"),
                        React.createElement("button", { "aria-label": "\u5173\u95ED\u9009\u62E9\u5668", tabIndex: -1, onClick: close },
                            React.createElement(Icon, { name: "close" }))),
                    React.createElement("div", { className: "dap-list", role: "listbox", "aria-label": "\u9879\u76EE\u4E0E\u5DE5\u4F5C\u533A", id: uid, ref: list }, matches.map((match, i) => React.createElement("div", { role: "option", id: uid + '-' + i, key: match.row.id, "aria-selected": match.row.selected, title: match.row.title + '\n' + match.detail, className: index === i ? 'dap-active' : '', onMouseMove: () => move(i), onMouseDown: e => e.preventDefault(), onClick: () => choose(match) },
                        React.createElement(Location, { row: match.row, detail: match.detail }),
                        match.row.selected && React.createElement(Icon, { name: "check", size: 17 })))),
                    !matches.length && React.createElement("div", { className: "dap-empty", role: "status" }, "\u672A\u627E\u5230\u5339\u914D\u9879\uFF0C\u8BF7\u6362\u4E2A\u5173\u952E\u8BCD\u3002")));
        }
        return {
            inject: ['slots', 'connection'],
            apply(ctx) {
                const rpc = ctx.get('connection').rpc;
                // Keep unsaved edits in this client only, including across settings navigation.
                const drafts = new Map();
                async function call(method, payload) {
                    const result = await rpc.call('/agent-prompts', method, payload, AbortSignal.timeout(15000));
                    if (!result.ok)
                        throw Error(result.error.message);
                    return result.value;
                }
                function Settings({ useWorkspaces, useSessions }) {
                    const items = useWorkspaces(s => s.items);
                    const cwd = useSessions(s => Object.values(s.byId).find(row => row.retainedBy?.mainView)?.cwd);
                    const [projects, setProjects] = useState([]);
                    const workspacesKey = JSON.stringify(items.map(w => w.workspaceId));
                    useEffect(() => {
                        let live = true;
                        call('projects', {}).then(value => { if (live)
                            setProjects(value); }, () => { if (live)
                            setProjects([]); });
                        return () => { live = false; };
                    }, [workspacesKey]);
                    const [choice, select] = useState('');
                    const id = (items.find(w => w.workspaceId === choice) || items.find(w => w.path === cwd) || items[0])?.workspaceId;
                    const rows = React.useMemo(() => workspaceRows(items, projects, id), [items, projects, id]);
                    const [tab, switchTab] = useState('global');
                    const [docs, setDocs] = useState({});
                    const [busy, setBusy] = useState(false);
                    const [status, setStatus] = useState('');
                    const [error, setError] = useState('');
                    const [confirm, setConfirm] = useState(false);
                    const editor = useRef(null);
                    const preview = tab === 'preview';
                    const doc = docs[tab];
                    const dirty = changed(doc);
                    const bytes = new TextEncoder().encode(doc?.draft ?? '').length;
                    const local = tab !== 'global';
                    function reset() { setStatus(''); setError(''); setConfirm(false); }
                    async function read(workspace, discard = false) {
                        try {
                            const data = await call('read', { id: workspace });
                            if (discard) {
                                drafts.delete(doc.path);
                                drafts.delete(data.path);
                            }
                            return { ...data, id: workspace, draft: data.text, ...drafts.get(data.path) };
                        }
                        catch (e) {
                            return { loadError: e.message, id: workspace };
                        }
                    }
                    useEffect(() => {
                        let active = true;
                        setDocs({});
                        Promise.all([read(null), id && read(id)]).then(([global, project]) => {
                            if (active)
                                setDocs({ global, project });
                        });
                        return () => { active = false; };
                    }, [id]);
                    function edit(draft) {
                        reset();
                        const data = { ...doc, draft };
                        if (changed(data))
                            drafts.set(doc.path, { draft, text: doc.text, revision: doc.revision });
                        else
                            drafts.delete(doc.path);
                        setDocs(prev => ({ ...prev, [tab]: data }));
                    }
                    async function reload() {
                        if (dirty && !confirm)
                            return setConfirm(true);
                        reset();
                        setBusy(true);
                        const data = await read(doc.id, true);
                        setDocs(prev => ({ ...prev, [tab]: data.loadError && dirty ? doc : data }));
                        if (data.loadError)
                            setError(data.loadError);
                        else
                            setStatus('已重新读取');
                        setBusy(false);
                    }
                    async function save() {
                        if (!dirty || busy || bytes > 65536)
                            return;
                        reset();
                        setBusy(true);
                        try {
                            const data = await call('save', { id: doc.id, text: doc.draft, revision: doc.revision });
                            drafts.delete(doc.path);
                            setDocs(prev => ({ ...prev, [tab]: { ...data, id: doc.id, draft: data.text } }));
                            setStatus('已保存');
                        }
                        catch (e) {
                            setError(e.message);
                        }
                        finally {
                            setBusy(false);
                        }
                    }
                    return React.createElement("section", { className: "dap" },
                        React.createElement("style", null, css),
                        React.createElement("h2", null, "\u667A\u80FD\u4F53\u63D0\u793A\u8BCD"),
                        React.createElement("p", null, "\u5168\u5C40\u89C4\u5219\u9002\u7528\u4E8E\u6240\u6709\u4F1A\u8BDD\uFF0C\u51B2\u7A81\u65F6\u4F18\u5148\u4F7F\u7528\u9879\u76EE\u89C4\u5219\u3002"),
                        React.createElement("div", { className: "dap-tabs" }, tabs.map(([key, label]) => React.createElement("button", { key: key, disabled: busy, "aria-pressed": tab === key, onClick: () => { reset(); switchTab(key); } },
                            React.createElement(Icon, { name: key }),
                            label,
                            changed(docs[key]) && React.createElement("i", { title: "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539" })))),
                        local && id && React.createElement(WorkspacePicker, { rows: rows, disabled: busy, onSelect: value => { reset(); select(value); } }),
                        preview ? React.createElement(React.Fragment, null,
                            React.createElement("div", { className: "dap-preview" }, ['global', 'project'].map((key, index) => {
                                const layer = docs[key];
                                return React.createElement("article", { key: key },
                                    React.createElement("strong", null,
                                        React.createElement(Icon, { name: key }),
                                        index ? '项目' : '全局',
                                        " \u00B7 ",
                                        index ? 'project.md' : 'AGENTS.md',
                                        changed(layer) && React.createElement("em", null, "\u8349\u7A3F")),
                                    React.createElement(PreviewText, { text: layer?.loadError || layer?.draft?.trim() || (index && !id ? '未选择工作区' : layer ? '未设置规则' : '读取中…') }));
                            })),
                            React.createElement("p", null, "\u9884\u89C8\u5305\u542B\u672C\u9875\u8349\u7A3F\u3002\u4FDD\u5B58\u540E\u751F\u6548\uFF0CDSH \u53E6\u884C\u52A0\u8F7D\u7684\u5176\u4ED6\u6307\u4EE4\u6587\u4EF6\u672A\u5217\u51FA\u3002")) : local && !id ? React.createElement("div", { className: "dap-empty" },
                            React.createElement(Icon, { name: "project", size: 26 }),
                            "\u8BF7\u5148\u5728 DSH \u4E2D\u6DFB\u52A0\u672C\u5730\u5DE5\u4F5C\u533A\u3002")
                            : !doc || (local && doc.id !== id) ? React.createElement("p", null, "\u8BFB\u53D6\u4E2D\u2026")
                                : doc.loadError ? React.createElement("div", { className: "dap-empty", role: "alert" },
                                    doc.loadError,
                                    React.createElement("button", { onClick: reload }, "\u91CD\u65B0\u8BFB\u53D6"))
                                    : React.createElement(React.Fragment, null,
                                        React.createElement("div", { className: "dap-paper" },
                                            React.createElement("div", { className: "dap-bar" },
                                                React.createElement("strong", { title: doc.path },
                                                    React.createElement(Icon, { name: "file" }),
                                                    doc.path.split(/[\\/]/).pop()),
                                                !doc.draft && React.createElement("button", { onClick: () => { edit(templates[tab]); editor.current.focus(); } },
                                                    React.createElement(Icon, { name: "template", size: 14 }),
                                                    "\u4F7F\u7528\u6A21\u677F"),
                                                React.createElement("button", { "aria-label": "\u91CD\u65B0\u8BFB\u53D6", title: "\u4ECE\u78C1\u76D8\u91CD\u65B0\u8BFB\u53D6", disabled: busy, onClick: reload },
                                                    React.createElement(Icon, { name: "refresh", size: 15 }))),
                                            React.createElement("textarea", { key: doc.path, ref: editor, "aria-label": local ? '项目提示词' : '全局提示词', spellCheck: false, readOnly: busy, value: doc.draft, placeholder: local ? '写下这个项目的技术栈、目录约定和测试命令…' : '写下你的语言偏好、沟通风格和通用工作习惯…', onChange: e => edit(e.target.value), onKeyDown: e => {
                                                    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        save();
                                                    }
                                                } }),
                                            React.createElement("div", { className: "dap-meta" },
                                                React.createElement("span", { className: "dap-path", title: doc.path, dir: "rtl" },
                                                    React.createElement("bdi", { dir: "ltr" }, doc.path)),
                                                React.createElement("span", { className: bytes > 65536 ? 'dap-error' : '' }, bytes > 65536 ? '超出 64 KiB 限制' : Array.from(doc.draft).length + ' 字符'))),
                                        error && React.createElement("div", { role: "alert", className: "dap-error" }, error),
                                        React.createElement("div", { className: "dap-actions" }, confirm ? React.createElement(React.Fragment, null,
                                            React.createElement("span", null, "\u653E\u5F03\u5F53\u524D\u8349\u7A3F\uFF1F"),
                                            React.createElement("button", { onClick: reset }, "\u53D6\u6D88"),
                                            React.createElement("button", { className: "dap-primary", onClick: reload }, "\u653E\u5F03\u5E76\u91CD\u8BFB")) :
                                            React.createElement(React.Fragment, null,
                                                React.createElement("span", { role: "status" },
                                                    !dirty && doc.exists && !busy && React.createElement(Icon, { name: "check", size: 15 }),
                                                    busy ? '处理中…' : dirty ? '未保存' : status || (doc.exists ? '已保存' : '首次保存时创建文件')),
                                                dirty && React.createElement("button", { disabled: busy, onClick: () => edit(doc.text) }, "\u64A4\u9500\u4FEE\u6539"),
                                                React.createElement("button", { className: "dap-primary", disabled: !dirty || busy || bytes > 65536, onClick: save, title: "Ctrl / \u2318 + S" }, "\u4FDD\u5B58"))),
                                        React.createElement("p", { className: "dap-note" }, local ? '下次请求时生效，清空并保存可停用项目规则。' : '保存后新建会话，即可使用最新的全局规则。')));
                }
                for (const [slot, component] of [
                    ['settings.section', Settings], ['settings.section.icon', ({ size }) => React.createElement(Icon, { name: "stack", size: size })],
                ])
                    ctx.slots.inject(slot, () => ctx.slots.register({
                        name: slot, id: 'agent-prompts', label: () => '智能体提示词', order: 56,
                    }, component));
            },
        };
    },
});
