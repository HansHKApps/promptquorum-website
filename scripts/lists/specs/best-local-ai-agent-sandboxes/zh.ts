import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/zh'

export const copy: ListCopy = {
  title: '本地AI智能体沙盒推荐：在自己的电脑上划清操作边界',
  seoTitle: '本地AI智能体沙盒推荐：在自己电脑上清晰划定边界',
  metaDescription: '给AI智能体划清边界：按支持系统、许可证、隔离方式和最近更新时间比较 nono、Agent Safehouse、sandboxd 与 ToolHive，并说明各自的注意事项。',
  twitterDescription: '四款在自己电脑上限制AI智能体及其工具服务器的工具，列出支持系统、许可证和开发方说明的限制。',
  intro: '在自己的电脑上限制AI智能体，主要有几种办法，这四款工具分别覆盖：{app:nono}、{app:agent-safehouse}、{app:sandboxd} 和 {app:toolhive}。前两款包住你正在用的智能体，第三款在容器里执行智能体任务，第四款把智能体调用的工具服务器放进容器。文末表格列出本清单的全部 {N} 个条目。',
  audience: '让AI智能体在自己的电脑或服务器上执行命令、调用工具的人',
  readTime: '阅读约6分钟',
  primaryTerm: 'AI智能体沙盒',
  targetKeywords: ['ai智能体沙盒', 'ai agent 沙箱', '本地ai沙盒', 'claude code mac 沙盒', '编程智能体隔离运行', 'mcp服务器容器隔离', '开源智能体沙盒'],
  leadAnswerBlock: '**想限制正在使用的编程智能体，Mac 或 Linux 先看 nono，Mac 也可以用 Agent Safehouse。**要在容器里运行智能体任务选 sandboxd，隔离 MCP 工具服务器选 ToolHive。',
  quickAnswer: {
    question: 'AI智能体最好的本地沙盒是哪个？',
    answer: '取决于你要限制什么。nono 和 Agent Safehouse 包住现有智能体，sandboxd 在容器里执行任务和构建应用，ToolHive 在容器里启动 MCP 服务器。',
    bullets: [
      'Mac 或 Linux 上需要网络规则和密钥代理：nono。',
      'Mac 上一个从“全部拒绝”起步的脚本：Agent Safehouse。',
      '任务和应用构建分别放进容器：sandboxd。',
      'MCP 工具服务器放进容器：ToolHive。',
    ],
  },
  tldr: {
    title: '核心要点',
    one: '按方式、系统和许可证挑选四款限制AI智能体及其工具服务器访问范围的工具。',
    plain: '沙盒就是围住程序的栅栏。你决定它能用哪些文件夹、网站和密钥，由操作系统或容器来执行。它能缩小损失范围，但不会让有风险的智能体变安全，所以要看清每款工具哪些地方是开放的。',
    items: [
      '包住现有智能体：{app:nono} 和 {app:agent-safehouse}。',
      '智能体任务用容器：{app:sandboxd}。工具服务器用容器：{app:toolhive}。',
      '依赖任何沙盒之前，先检查它的网络默认设置。',
      'PromptQuorum 没有运行或审计过这些工具。',
    ],
  },
  which: {
    title: '哪种沙盒适合你的环境',
    text: '先想清楚要限制的对象。',
    items: [
      'Linux 终端里的编程智能体：{app:nono}。',
      'Mac 上的编程智能体或桌面客户端：{app:agent-safehouse} 或 {app:nono}。',
      '服务器上的定时智能体和小型应用构建：{app:sandboxd}。',
      'AI客户端使用的第三方 MCP 服务器：{app:toolhive}。',
    ],
  },
  picks: [
    { slug: 'nono', role: '在内核层管控文件、网络和密钥', bestFor: 'Mac/Linux 上的智能体',
      why: '**nono 是 Apache 2.0 许可的沙盒，包住一条命令，由操作系统内核执行文件和网络规则。**其[文档](https://github.com/nolabs-ai/nono)说明支持 macOS、Linux 以及通过 WSL2 使用的 Windows，并提供把 API 密钥留在沙盒外的代理、会话记录和文件改动回滚。',
      skip: '注意：不加 `--block-net` 或域名清单时网络是放开的；[安全模型](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)说明 nono 不是虚拟机。' },
    { slug: 'agent-safehouse', role: '从全部拒绝起步的 Mac 单脚本', bestFor: 'Mac 上的轻量配置',
      why: '**Agent Safehouse 是免费的 Apache 2.0 脚本，据其[官网](https://agent-safehouse.dev)介绍，它让编程智能体运行在从“全部拒绝”起步的 macOS 沙盒里。**内置 Claude Code、Codex、OpenCode、Aider、Goose 和 Gemini CLI 的配置，可用 Homebrew 安装。',
      skip: '注意：仅支持 macOS，网络默认放开；[README](https://github.com/eugene1g/agent-safehouse)称它是一层加固措施，并非完美的安全边界。' },
    { slug: 'sandboxd', role: '用容器隔开智能体任务与应用', bestFor: '自托管智能体服务器',
      why: '**sandboxd 是 MIT 许可的引擎，据其[代码仓库](https://github.com/tastyeffectco/sandboxd)介绍，每个任务和应用都在你自己机器上的独立容器里运行。**它还提供网页控制台、定时智能体，以及在沙盒外补充模型密钥的代理。',
      skip: '注意：它会挂载 Docker 套接字；项目说明 API 认证默认关闭、隔离依靠容器、对外网络访问是放开的。' },
    { slug: 'toolhive', role: '为智能体调用的 MCP 服务器加容器', bestFor: '隔离工具服务器',
      why: '**ToolHive 是 Stacklok 的 Apache 2.0 工具，把每个 MCP 服务器放进容器运行，并连接到你的AI客户端。**其[文档](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)称本地服务器默认启用网络隔离，覆盖 HTTP 和 HTTPS 流量。',
      skip: '注意：它限制的是工具服务器而非智能体本身；需要 Docker、Podman 等运行环境，另据[桌面版 README](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry)，错误遥测在关闭前处于开启状态。' },
  ],
  table: { title: '推荐工具对比', text: '支持系统、价格、许可证和最近更新时间取自各工具的目录记录。' },
  how: {
    title: '如何选择',
    items: [
      '**限制对象。**智能体本身、整个任务，还是只限制工具服务器。',
      '**网络默认值。**依赖它之前，先弄清对外流量是拦截还是放行。',
      '**密钥。**确认智能体能读到 API 密钥，还是只能通过代理使用。',
      '**边界强度。**进程规则和容器比虚拟机轻量，隔离也更弱。',
    ],
  },
  all: { title: '本清单全部 {N} 款沙盒工具', text: '目录中标为 sandboxing 的条目，另加面向工具服务器的 ToolHive。近期没有更新的条目会带有警告。' },
  method: {
    title: '我们如何挑选',
    content: [
      '入选工具需要有 PromptQuorum 的单独评测、有文档说明如何在自己机器上限制智能体或其工具的访问范围，并在最近三个月内有更新。这是按不同用途做的编辑推荐，不是实测排名。',
      '信息来自各工具的评测及其链接的开发方页面，阅读时间为2026年12月25日至2027年1月2日。PromptQuorum 没有运行、攻击测试或审计这些工具，因此不对任何沙盒的强度作出判断。',
    ],
  },
  mistakes: {
    title: '常见错误',
    items: [
      '**以为网络已经封住。**有些工具在你限制之前允许对外访问。',
      '**把整个用户目录开放出去。**只开放任务需要的项目文件夹。',
      '**把沙盒当成保证。**它只是缩小出错范围，备份和检查改动仍然重要。',
      '**不设访问控制就把智能体服务器暴露到网络。**请先开启认证。本页为一般信息，不构成安全建议。',
    ],
  },
  faq: {
    title: '常见问题',
    faqs: [
      { q: '使用本地模型还需要沙盒吗？', a: '沙盒管的是智能体能做什么，与模型在哪里运行无关。用本地模型的智能体同样可能删除文件或访问网站。' },
      { q: '容器和虚拟机一样安全吗？', a: '不一样。容器共用宿主机内核，带独立内核的虚拟机边界更强。' },
      { q: '哪些能在 Windows 上用？', a: 'ToolHive 有 Windows 桌面版，sandboxd 提供 Windows 预览版，nono 通过 WSL2 运行。Agent Safehouse 用于 macOS。' },
      { q: '它们免费吗？', a: 'nono 和 Agent Safehouse 标为免费。sandboxd 和 ToolHive 为免费增值模式，开源核心之外另有付费服务。' },
      { q: '这些工具自带AI模型吗？', a: 'nono 和 Agent Safehouse 包住你已有的智能体；sandboxd 和 ToolHive 连接你自己配置或选择的模型或客户端。' },
      { q: 'PromptQuorum 能从这些链接赚钱吗？', a: '截至撰写时，PromptQuorum 与本页工具没有联盟推广关系，链接不产生任何佣金。' },
    ],
  },
  sources: {
    title: '资料来源',
    items: [
      '各工具的评测以及推荐条目中链接的开发方页面，阅读于2026年12月25日至2027年1月2日。',
      '[PromptQuorum 本地AI应用目录](/directory)：本页读取的记录。',
    ],
  },
  related: {
    title: '相关阅读',
    items: [
      '[本地AI智能体对比](/power-local-llm/local-ai-agents-compared)：你可能想加以限制的智能体。',
      '[本地终端编程智能体推荐](/power-local-llm/best-local-terminal-coding-agents)：在终端里工作的编程智能体。',
      '[本地 MCP 服务器推荐](/power-local-llm/best-local-mcp-servers)：供AI客户端使用的工具服务器。',
    ],
  },
  breadcrumbHome: '首页',
  aboutTerms: ['AI智能体', '沙盒', '本地AI'],
  labels: base.labels,
}
