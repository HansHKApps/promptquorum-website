import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/zh'

export const copy: ListCopy = {
  title: '本地LLM显卡监控工具推荐：看清硬件正在做什么',
  seoTitle: '本地LLM显卡与系统负载监控工具推荐与选择对比指南',
  metaDescription: '运行本地模型时查看显卡和内存占用：按支持系统、价格、许可证、显示内容和最近更新对比 SiliconScope、LLM Radar 与 1Panel，并说明选择要点。',
  twitterDescription: '三款查看本地LLM显卡、内存和系统负载的应用，适用于 Apple Silicon Mac 和 Linux 服务器。',
  intro: '目录中有三款应用能显示本地模型运行时硬件在做什么：{app:siliconscope}、{app:llm-radar} 和 {app:1panel}。前两款面向 Apple Silicon Mac，第三款是 Linux 服务器的网页面板。两款 Mac 应用本身不运行模型，服务器面板则安装运行模型的程序。文末表格列出本清单的全部 {N} 个条目。',
  audience: '运行本地LLM并想查看显卡、内存和系统负载的人',
  readTime: '阅读约5分钟',
  primaryTerm: '本地LLM显卡监控',
  targetKeywords: [
    '本地llm显卡监控',
    'llm 显存监控',
    'mac gpu 监控 ollama',
    'apple silicon llm 监控',
    'linux 服务器 nvidia 显卡监控 ollama',
    'mac 模型内存占用',
    '本地ai系统监控',
  ],
  leadAnswerBlock: '**Apple Silicon Mac 上查看芯片和内存读数先用 SiliconScope，想知道哪些应用占着模型用 LLM Radar。**带 NVIDIA 显卡的 Linux 服务器，可用 1Panel 在浏览器里看显卡占用。',
  quickAnswer: {
    question: '运行本地LLM时，用哪款应用监控显卡最好？',
    answer: '取决于你的机器。SiliconScope 读取 Apple Silicon Mac 的芯片数据，LLM Radar 列出哪些 Mac 应用把模型留在内存中，1Panel 显示 Linux 服务器上的 NVIDIA 显卡。',
    bullets: [
      'Mac 上的内存带宽、算力、温度和功耗：SiliconScope。',
      'Mac 上哪个应用占着哪个模型：LLM Radar。',
      '装有 Ollama 的 Linux 服务器网页面板：1Panel。',
      '一个窗口看多台机器：SiliconScope 配合其代理程序。',
    ],
  },
  tldr: {
    title: '核心要点',
    one: '按支持系统和监测内容挑选三款显示本地AI硬件负载的应用。',
    plain: '本地模型要装得进内存，并由芯片来计算。监控工具显示内存用了多少、显卡有多忙、机器有多热，帮你挑选适合硬件的模型大小。',
    items: [
      'Apple Silicon 读数：{app:siliconscope}。',
      'Mac 上各应用已加载的模型：{app:llm-radar}。',
      '带显卡页面的 Linux 服务器面板：{app:1panel}。',
      'PromptQuorum 没有运行或实测过这些应用。',
    ],
  },
  which: {
    title: '哪款监控适合你的机器',
    text: '先看运行模型的是哪台电脑。',
    items: [
      '模型跑起来偏慢的 Apple Silicon Mac：{app:siliconscope}。',
      '多个应用各自加载模型的 Mac：{app:llm-radar}。',
      '用浏览器管理的 Linux 服务器：{app:1panel}。',
      '从 Mac 查看 Linux 显卡主机：{app:siliconscope} 配合代理程序。',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Apple Silicon 的芯片、内存与温度读数',
      bestFor: '看清模型受什么限制',
      why: '**SiliconScope 是免费的 MIT 许可 Mac 监控工具，其 [README](https://github.com/kennss/SiliconScope) 列出 CPU、GPU、神经网络引擎、内存带宽、功耗和温度读数。**面向本地AI的卡片会指出正在工作的单元和已加载的模型，小型代理程序还能上报 Linux NVIDIA 主机或另一台 Mac 的数据。',
      skip: '注意：完整版需要 Apple Silicon 上的 macOS 14 或更高版本，并读取苹果的非公开接口，macOS 更新可能改变读数。',
    },
    {
      slug: 'llm-radar',
      role: '查看哪些 Mac 应用占着模型',
      bestFor: '找出被遗忘的模型',
      why: '**LLM Radar 是 Mac 菜单栏应用，据其[开发方](https://llm-radar-eta.vercel.app)介绍，它列出哪些本地AI应用占着模型、各占多少内存、闲置了多久。**监控免费，一次性购买的 Pro 授权可删除模型文件。',
      skip: '注意：它不开源；[隐私政策](https://llm-radar-eta.vercel.app/#privacy)称使用统计和崩溃报告在关闭前处于开启状态。',
    },
    {
      slug: '1panel',
      role: 'Linux 服务器面板里的显卡页面',
      bestFor: '用浏览器看 NVIDIA 服务器',
      why: '**1Panel 是 GPL-3.0 许可的 Linux 服务器面板，其[显卡页面](https://1panel.pro/docs/v2/user_manual/ai/gpu/)通过 nvidia-smi 读取并显示 NVIDIA 显卡。**同一面板还能安装 Ollama、管理模型和容器。',
      skip: '注意：它是完整的服务器面板，登录即可访问服务器，请保持更新，不要直接暴露在公网。部分AI功能需要付费版。',
    },
  ],
  table: {
    title: '推荐工具对比',
    text: '支持系统、价格、许可证和最近更新时间取自各应用的目录记录。',
  },
  how: {
    title: '如何选择',
    items: [
      '**系统。**两款面向 Apple Silicon Mac，一款运行在 Linux 服务器上。',
      '**想知道什么。**芯片读数、已加载模型清单，还是服务器概况。',
      '**在哪里看。**菜单栏、桌面窗口，或另一台电脑的浏览器。',
      '**数据。**确认应用发送什么、哪些可以关闭。',
    ],
  },
  all: {
    title: '本清单全部 {N} 款监控应用',
    text: '目录中归入显卡监控的条目。近期没有更新的条目会带有警告。',
  },
  method: {
    title: '我们如何挑选',
    content: [
      '入选应用需要有 PromptQuorum 的单独评测、有文档说明可显示显卡或模型内存占用，并在最近三个月内有更新。这是针对不同机器的编辑推荐，不是实测排名。',
      '信息来自各应用的评测及其链接的开发方页面，阅读时间为2026年12月17日至2027年1月2日。PromptQuorum 没有运行这些应用，因此不对读数是否精确作出判断。',
    ],
  },
  mistakes: {
    title: '常见错误',
    items: [
      '**只看显卡占用率。**显卡看似空闲时，内存容量和带宽也可能拖慢模型。',
      '**忘了已加载的模型。**聊天结束后模型可能仍留在内存里。',
      '**加载勉强装得下的模型。**要给上下文和操作系统留出余量。',
      '**把服务器面板暴露到公网。**请先限制访问。本页为一般信息，不构成安全建议。',
    ],
  },
  faq: {
    title: '常见问题',
    faqs: [
      {
        q: '运行本地模型一定要装监控吗？',
        a: '不一定。它帮助你看清模型为何慢或装不下，以及哪个程序占着内存。',
      },
      {
        q: 'Windows 怎么办？',
        a: '本页推荐面向 Mac 和 Linux 服务器。据其文档，SiliconScope 的代理程序也能上报 Windows 电脑的数据，但读数较少。',
      },
      {
        q: '这些应用免费吗？',
        a: 'SiliconScope 标为免费。LLM Radar 和 1Panel 为免费增值模式，免费监控之外另有付费功能。',
      },
      {
        q: '监控工具自带AI模型吗？',
        a: 'SiliconScope 和 LLM Radar 监视其他应用运行的模型；1Panel 安装并管理 Ollama 等运行模型的程序。',
      },
      {
        q: '一个模型需要多少内存？',
        a: '取决于模型大小和量化方式。监控工具能显示已加载模型在你机器上实际占用多少。',
      },
      {
        q: 'PromptQuorum 能从这些链接赚钱吗？',
        a: '截至撰写时，PromptQuorum 与本页应用没有联盟推广关系，链接不产生任何佣金。',
      },
    ],
  },
  sources: {
    title: '资料来源',
    items: [
      '各应用的评测以及推荐条目中链接的开发方页面，阅读于2026年12月17日至2027年1月2日。',
      '[PromptQuorum 本地AI应用目录](/directory)：本页读取的记录。',
    ],
  },
  related: {
    title: '相关阅读',
    items: [
      '[本地LLM运行与服务工具对比](/power-local-llm/local-llm-run-serve-compared)：你监控负载的那些程序。',
      '[本地推理引擎推荐](/power-local-llm/best-local-inference-engines)：负责运行模型的部分。',
      '[本地AI应用目录](/directory)：更多本地AI工具。',
    ],
  },
  breadcrumbHome: '首页',
  aboutTerms: [
    '显卡监控',
    '本地LLM',
    '显存',
  ],
  labels: base.labels,
}
