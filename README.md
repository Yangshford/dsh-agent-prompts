# DSH 智能体提示词

在 **设置 → 智能体提示词** 管理两层 Markdown 规则。全局写语言偏好和工作习惯，项目里写技术栈、目录约定和测试命令。切换工作区时，插件按会话的当前目录选择项目规则。

包名为 `@yangyuchen/dsh-agent-prompts`。可单独使用，也能配合 [项目与会话](https://github.com/Yangshford/dsh-project-workspace) 共享多目录项目规则。

<img src="docs/editor.png" alt="在多目录项目中编辑共享的 project.md" width="620">

## 安装

1. [下载 ZIP](https://github.com/Yangshford/dsh-agent-prompts/archive/refs/heads/main.zip) 并解压，或克隆本仓库。
2. 在 DSH「插件 → 添加插件」选择本地目录，指定包含 package.json 的文件夹。仓库已包含构建好的 client.js，无需安装开发依赖。
3. 启用插件，按宿主提示重载。打开「设置 → 智能体提示词」，选择「全局」或「项目与工作区」。

## 规则放在哪里

| 范围 | 路径 | 生效方式 |
| --- | --- | --- |
| 全局 | $DSH_HOME/AGENTS.md，默认 ~/.dsh/AGENTS.md | 由 DSH 自带的 agent-instructions 加载。修改后建议新建会话。 |
| 独立工作区 | 工作区根目录/project.md | 本机注册工作区的下一次请求开始使用。 |
| 多目录项目 | 项目主目录/project.md | 启用「项目与会话」时，所有成员目录使用同一份项目规则。 |

- 新文件在首次保存时创建。若已有大写 PROJECT.md，会沿用该文件。在区分大小写的文件系统中两者并存时优先读取小写文件。
- 项目规则作为用户级指令补充全局偏好，冲突时提示模型优先遵循项目约定。DSH 自己的其他指令来源保持原样。自定义智能体预设需启用原生 agent-instructions 才能加载全局文件。
- 插件只匹配当前执行目录与已注册的本地工作区根目录。切到远程执行主机、未注册目录、空文件或无可用项目规则时，会通知模型先前的 project.md 失效。已有历史记录仍保留。
- 归档或停用多目录项目后，各工作区重新读取自己的文件。项目主目录失效时请先修复项目设置。插件不会把规则复制到其他目录。

## 选择项目或工作区

在「项目与工作区」或「合并预览」中点击目录名称，可以搜索项目名称、工作区名称或路径。用 ↑ ↓ 选择，按 Enter 确认，按 Esc 收起。长路径保留末尾，鼠标悬停可查看完整路径。

启用「项目与会话」后，共用一份规则的工作区合并为一个项目条目。搜索成员目录也能找到该项目。当前选项排在最前面，未分组的工作区仍可单独选择。

<img src="docs/picker.png" alt="搜索项目、工作区和路径" width="620">

## 编辑与预览

空文件可以从模板起步。用 **Ctrl / ⌘ + S** 保存，也可点击「保存」。切换标签和工作区时，未保存的草稿暂存在当前客户端内存中，刷新页面会清除。合并预览按全局、项目的顺序展示两份文件和草稿，不包含宿主的其他上下文。

如果其他窗口或编辑器改过文件，插件会拒绝旧版本的保存。复制需要保留的草稿，点编辑器右上角的重新读取按钮，再合并修改。要停用项目规则，可清空内容并保存。

<img src="docs/preview.png" alt="深色模式下的两层提示词合并预览" width="620">

## 文件和权限

仅宿主所有者可通过本插件管理文件。编辑器支持不超过 64 KiB 的 UTF-8 文本，拒绝符号链接和多重硬链接。超出限制的项目规则不会注入，全局文件仍由 DSH 按原生预算处理。

项目文件会随模型请求进入会话上下文，并可能被 Git 跟踪。打开他人的仓库时请检查 project.md，不要写入密钥或其他敏感信息。停用插件不会删除文件。

## 开发

使用 Node.js 24，在仓库根目录执行以下命令。

~~~sh
npm ci
npm run build
npm test
npm pack --dry-run
~~~

修改 src/client.jsx 或 src/style.css 后，请同时提交生成的 client.js。

已在 Linux 上验证 DSH Web 0.3.0-rc.1 和 rc.2。集成测试使用独立的临时 DSH_HOME，自动操作设置界面，在默认智能体预设下检查请求前的消息，不调用模型。测试需要 Playwright Core，以及 Chromium 可执行文件或 @sparticuz/chromium。

~~~sh
npm install --no-save --package-lock=false playwright-core
CHROMIUM_PATH=/path/to/chromium node test/smoke.cjs /path/to/dsh
PROJECT_WORKSPACE=../dsh-project-workspace THEME=dark CHROMIUM_PATH=/path/to/chromium node test/smoke.cjs /path/to/dsh
~~~
