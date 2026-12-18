// Generated from src/client.jsx and src/style.css by node build.cjs
"use strict";
window.__ModuleLoader__.load({
    id: '@yangyuchen/dsh-agent-prompts',
    factory(require) {
        const React = require('react');
        const { useEffect, useState, useRef } = React;
        const css = ".dap {\n  --ink: var(--dsw-alias-label-primary, light-dark(#222a30, #eee));\n  --muted: var(--dsw-alias-label-secondary, light-dark(#646970, #b7bec5));\n  --line: color-mix(in srgb, var(--ink) 13%, transparent);\n  --soft: color-mix(in srgb, var(--ink) 4%, transparent);\n  --accent: light-dark(#106e63, #73dec6);\n  --wash: color-mix(in srgb, var(--accent) 11%, transparent);\n  color: var(--ink);\n  font: 13px/1.55 Inter, \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif;\n  container-type: inline-size;\n  max-width: 760px;\n  margin: 0 auto;\n  padding-bottom: 8px;\n  -webkit-app-region: no-drag;\n}\n.dap *, .dap { box-sizing: border-box; }\n.dap h2 { font: inherit; font-size: 20px; font-weight: 650; margin: 0 0 5px; }\n.dap p { color: var(--muted); margin: 0; font-size: 12px; }\n.dap button, .dap select, .dap textarea {\n  font: inherit; color: inherit; cursor: pointer; background: transparent; border: 0; padding: 0; min-width: 0;\n}\n.dap button, .dap strong, .dap-tabs, .dap-actions, .dap-bar, .dap-meta, .dap-pick {\n  display: flex; align-items: center; gap: 7px;\n}\n.dap button { padding: 6px 10px; border-radius: 8px; justify-content: center; white-space: nowrap; transition: background .16s; }\n.dap button:disabled { cursor: default; opacity: .52; }\n.dap button:enabled:hover { background: var(--soft); }\n.dap :is(button,select):focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }\n.dap-tabs { margin: 20px 0 16px; border-bottom: 1px solid var(--line); gap: 18px; }\n.dap-tabs button { position: relative; color: var(--muted); padding: 0 3px 11px; border-radius: 0; }\n.dap-tabs button:enabled:hover { color: var(--accent); background: none; }\n.dap-tabs button[aria-pressed=true] { color: var(--accent); font-weight: 600; }\n.dap-tabs button[aria-pressed=true]::after { content: ''; position: absolute; inset: auto 0 -1px; height: 2px; background: var(--accent); }\n.dap-tabs i { width: 5px; height: 5px; border-radius: 50%; background: #dc8d26; }\n.dap-pick { gap: 12px; margin: 0 0 12px; }\n.dap-pick label { color: var(--muted); font-size: 12px; }\n.dap-pick select { border-radius: 8px; border: 1px solid var(--line); padding: 7px 9px; flex: 1; text-overflow: ellipsis; }\n.dap option { background: var(--dsw-alias-bg-layer-2, Canvas); }\n.dap .dap-share { color: var(--accent); margin: -2px 0 10px; overflow-wrap: anywhere; }\n.dap-paper, .dap-preview { border: 1px solid var(--line); border-radius: 13px; overflow: hidden; }\n.dap-paper:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--wash); }\n.dap-bar { padding: 5px 9px 5px 15px; border-bottom: 1px solid var(--line); background: var(--soft); gap: 3px; }\n.dap strong { font-size: 13px; font-weight: 600; margin-right: auto; }\n.dap strong svg { color: var(--accent); }\n.dap-bar button { font-size: 12px; padding: 5px 7px; color: var(--accent); gap: 5px; height: 28px; }\n.dap-bar button:last-child { color: var(--muted); }\n.dap textarea, .dap-preview pre {\n  display: block; font: 13px/1.78 \"SFMono-Regular\", Consolas, \"Microsoft YaHei\", monospace;\n  padding: 13px 16px; overflow-wrap: anywhere; white-space: pre-wrap; margin: 0; user-select: text;\n}\n.dap textarea { width: 100%; cursor: text; outline: none; resize: vertical; height: clamp(150px, 29vh, 355px); min-height: 100px; }\n.dap textarea::placeholder { color: var(--muted); opacity: .8; }\n.dap-meta { justify-content: space-between; padding: 4px 16px 9px; font-size: 11px; color: var(--muted); }\n.dap-path { font: 11px/1.6 Consolas, monospace; overflow-wrap: anywhere; margin: 7px 2px; user-select: text; color: var(--muted); }\n.dap-actions { margin: 14px 0 0; }\n.dap-actions span { margin-right: auto; font-size: 12px; color: var(--muted); }\n.dap button.dap-primary { background: #12786b; color: white; font-weight: 550; padding: 7px 17px; }\n.dap button.dap-primary:enabled:hover { background: #0d655b; }\n.dap .dap-note { margin-top: 10px; }\n.dap-error { color: light-dark(#b63831, #ffa39b); overflow-wrap: anywhere; }\n.dap-preview { margin-bottom: 10px; }\n.dap-preview strong { padding: 10px 16px; background: var(--soft); }\n.dap-preview article + article { border-top: 1px solid var(--line); }\n.dap-preview em { font: inherit; font-size: 11px; color: var(--accent); margin-left: auto; }\n.dap-empty { padding: 36px 12px; display: grid; justify-items: center; gap: 10px; color: var(--muted); overflow-wrap: anywhere; }\n@container (max-width: 390px) {\n  .dap-tabs { gap: 10px; }\n  .dap-tabs button { font-size: 12px; gap: 4px; }\n  .dap-tabs svg, .dap-bar button:first-of-type:not(:last-child) svg { display: none; }\n  .dap-actions { flex-wrap: wrap; gap: 4px; }\n  .dap-actions button { padding-inline: 9px; }\n}\n";
        const shapes = {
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
                    const [choice, select] = useState('');
                    const id = (items.find(w => w.workspaceId === choice) || items.find(w => w.path === cwd) || items[0])?.workspaceId;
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
                        React.createElement("p", null, "\u5168\u5C40\u89C4\u5219\u9002\u7528\u4E8E\u6240\u6709\u4F1A\u8BDD\u3002\u9879\u76EE\u89C4\u5219\u5728\u6B64\u57FA\u7840\u4E0A\u8865\u5145\uFF0C\u51B2\u7A81\u65F6\u4F18\u5148\u3002"),
                        React.createElement("div", { className: "dap-tabs" }, tabs.map(([key, label]) => React.createElement("button", { key: key, disabled: busy, "aria-pressed": tab === key, onClick: () => { reset(); switchTab(key); } },
                            React.createElement(Icon, { name: key }),
                            label,
                            changed(docs[key]) && React.createElement("i", { title: "\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539" })))),
                        local && id && React.createElement("div", { className: "dap-pick" },
                            React.createElement("label", { htmlFor: "dap-workspace" }, "\u5DE5\u4F5C\u533A"),
                            React.createElement("select", { id: "dap-workspace", value: id, disabled: busy, onChange: e => { reset(); select(e.target.value); } }, items.map(w => React.createElement("option", { key: w.workspaceId, value: w.workspaceId },
                                w.title,
                                " \u00B7 ",
                                w.path)))),
                        local && docs.project?.project && React.createElement("p", { className: "dap-share" },
                            "\u300C",
                            docs.project.title,
                            "\u300D\u7684 ",
                            docs.project.count,
                            " \u4E2A\u5DE5\u4F5C\u533A\u5171\u7528\u4E3B\u76EE\u5F55\u4E0B\u7684\u89C4\u5219\u3002"),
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
                                    React.createElement("pre", null, layer?.loadError || layer?.draft?.trim() || (index && !id ? '未选择工作区' : layer ? '未设置规则' : '读取中…')));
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
                                                React.createElement("span", null, "Markdown"),
                                                React.createElement("span", { className: bytes > 65536 ? 'dap-error' : '' }, bytes > 65536 ? '超出 64 KiB 限制' : Array.from(doc.draft).length + ' 字符'))),
                                        React.createElement("div", { className: "dap-path", title: doc.path }, doc.path),
                                        error && React.createElement("div", { role: "alert", className: "dap-error" }, error),
                                        React.createElement("div", { className: "dap-actions" }, confirm ? React.createElement(React.Fragment, null,
                                            React.createElement("span", null, "\u653E\u5F03\u5F53\u524D\u8349\u7A3F\uFF1F"),
                                            React.createElement("button", { onClick: reset }, "\u53D6\u6D88"),
                                            React.createElement("button", { className: "dap-primary", onClick: reload }, "\u653E\u5F03\u5E76\u91CD\u8BFB")) :
                                            React.createElement(React.Fragment, null,
                                                React.createElement("span", { role: "status" }, busy ? '处理中…' : dirty ? '未保存' : status || (doc.exists ? '已与磁盘同步' : '首次保存时创建文件')),
                                                dirty && React.createElement("button", { disabled: busy, onClick: () => edit(doc.text) }, "\u64A4\u9500\u4FEE\u6539"),
                                                React.createElement("button", { className: "dap-primary", disabled: !dirty || busy || bytes > 65536, onClick: save, title: "Ctrl / \u2318 + S" },
                                                    React.createElement(Icon, { name: "check" }),
                                                    "\u4FDD\u5B58"))),
                                        React.createElement("p", { className: "dap-note" }, local ? '下次请求时加载。清空并保存可停用项目规则。' : '由 DSH 原生加载。修改后请新建会话，确保使用最新规则。')));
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
