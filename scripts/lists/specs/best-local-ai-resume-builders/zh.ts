import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/zh'

export const copy: ListCopy = {
  title: '最佳本地AI简历制作工具：写简历与定制简历的3个推荐',
  seoTitle: '本地AI简历工具推荐：支持Ollama的3款',
  metaDescription: '用本地模型制作和定制简历：按用途、支持平台、许可证和数据流向比较 Reactive Resume、Resume Matcher 和 Dossier。',
  twitterDescription: '三款可通过 Ollama 使用本地模型的免费简历工具，以及该选哪一款。',
  intro: '设计和撰写简历选 {app:reactive-resume}，按招聘启事定制选 {app:resume-matcher}，集中管理整个求职过程选 {app:dossier}。三款都免费、开源，并可通过 Ollama 使用你自己电脑上的模型。价格、平台、许可证和最近更新来自各应用的目录记录；文末表格列出目录中全部 {N} 款简历工具。',
  audience: '希望借助AI写简历或求职信、并把文字留在自己电脑上的求职者',
  readTime: '阅读约5分钟',
  primaryTerm: '本地AI简历制作工具',
  targetKeywords: ['本地ai写简历', 'ollama 简历工具', '自托管简历生成器', '开源ai简历工具', '免费ai简历不上云', '本地ai求职信', '离线制作简历'],
  leadAnswerBlock: '**对大多数人来说，撰写和设计简历最合适的本地AI工具是 Reactive Resume。要按每个招聘启事定制一份主简历，选 Resume Matcher；要把定制、求职信和申请跟踪放在一起，选 Dossier。**',
  quickAnswer: {
    question: '最好的本地AI简历工具是哪一款？',
    answer: '制作简历本身，我们推荐 Reactive Resume，它有模板，可导出 PDF 或 Word。按招聘启事定制选 Resume Matcher，管理整个求职过程选 Dossier。三款都能通过 Ollama 使用本地模型。',
    bullets: [
      '撰写和设计：Reactive Resume（免费，MIT；在线、iOS、Android 或自托管）。',
      '按招聘启事定制：Resume Matcher（免费，Apache-2.0；需自己运行）。',
      '管理求职过程：Dossier（免费，AGPL-3.0；Windows、Linux 或自托管）。',
      '想让文字留在本机，请自行运行并连接本地模型。',
    ],
  },
  tldr: {
    title: '核心要点',
    one: 'Reactive Resume 负责制作简历，Resume Matcher 负责按招聘启事定制，Dossier 负责管理整个求职过程；三款都能使用本地模型。',
    plain: '本地AI简历工具用运行在你自己电脑上的语言模型帮你撰写或改写简历，文字不必发送到云端AI服务。前提是你自己运行应用并连接本地模型。',
    items: [
      '撰写、模板和导出：{app:reactive-resume}。',
      '一份主简历，每个职位一份定制版：{app:resume-matcher}。',
      '定制文档加申请跟踪：{app:dossier}。',
      '如果使用云端服务商，简历文字会发送给该服务商。',
    ],
  },
  which: {
    title: '不同需求选哪一款',
    text: '**按最耗时间的那项工作来选。** 每一行给出建议先试的应用。',
    items: [
      '**从零做一份好看的简历：** {app:reactive-resume}。',
      '**把现有简历改写给多个职位：** {app:resume-matcher}。',
      '**把招聘启事、文档和申请状态放在一起：** {app:dossier}。',
      '**不搭服务器、在浏览器或手机上使用：** {app:reactive-resume} 提供托管服务，文档保存在运营方的服务器上。',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: '带模板的简历与求职信制作工具',
      bestFor: '撰写和设计简历',
      why: '**Reactive Resume 是采用 MIT 许可证的免费简历和求职信制作工具。** 其 [README](https://github.com/reactive-resume/reactive-resume) 列出实时 PDF 预览、18 个模板、PDF、Word、Markdown 和 JSON 导出、招聘启事关键词检查以及申请跟踪。AI 助手是可选的，可使用 Ollama 或你连接的其他服务商。',
      skip: '如果你想要内置AI，这款不适合：模型需要自己连接。想本地使用请自行托管，因为[隐私政策](https://docs.rxresu.me/legal/privacy-policy)（2026年12月23日查阅）描述的是保存账户和文档的托管服务。',
    },
    {
      slug: 'resume-matcher',
      role: '按招聘启事定制简历',
      bestFor: '针对多个职位定制',
      why: '**Resume Matcher 为每次申请改写一份主简历的副本。** 据其[代码仓库](https://github.com/srbhr/Resume-Matcher)，它还能写求职信并导出 PDF。[1.4.0 版本说明](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)提到一项事实核对：凡是增加或丢失数字、名称、工具或技能的改写都会被丢弃。',
      skip: '如果你不想用 Docker 或从源码运行，这款不适合。据[开发者文章](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)（2027年1月2日查阅），简历内容在本机以未加密方式保存；使用云端服务商时，包括联系方式在内的整份简历都会发送给它。',
    },
    {
      slug: 'dossier',
      role: '带定制文档的求职工作台',
      bestFor: '管理整个求职过程',
      why: '**Dossier 起草定制简历和求职信，并跟踪你的申请。** 据[项目说明](https://github.com/AienTech/dossier)，它会显示你的个人资料满足招聘启事中的哪些要求，并且只用资料中的事实起草。支持 Ollama 和 LM Studio。',
      skip: '如果你需要 Mac 桌面应用或中文界面，这款不适合：桌面版面向 Windows 和 Linux，界面为英文。使用托管模型时，[导入简历会把整个文件的文字发送给该模型](https://github.com/AienTech/dossier/blob/main/PRIVACY.md)。',
    },
  ],
  table: { title: '3个推荐对比', text: ref.table.text },
  how: {
    title: '如何选择',
    items: [
      '**先决定文字可以发到哪里。** 要完全本地运行，请自己运行应用并连接 Ollama 或其他本地服务器。',
      '**检查你的电脑。** [Dossier 的服务商指南](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)建议使用约需 6 GB 内存的 7B 模型，并说明这些建议尚未经过实测。',
      '**确认需要的导出格式。** 有些申请表要求 Word 而不是 PDF。',
      '**逐条阅读AI的修改。** 发送前核对日期、公司、数字和技能。',
    ],
  },
  all: { title: '目录中的全部简历工具', text: '表格按字母顺序列出全部 {N} 款有 PromptQuorum 评测的简历工具。' },
  method: {
    title: ref.method.title,
    content: [
      '价格、许可证、平台、运行位置和最近更新日期只在各应用的目录记录中保存一次。本页从那里读取。',
      '推荐依据各开发方的网站、README或文档，并按每款应用面向的任务来挑选。PromptQuorum没有安装或测试这些应用，因此不对文字质量、招聘系统结果或速度作任何断言。',
      '只有拥有PromptQuorum自己评测的应用才会入选。推荐之间没有排名。',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**以为免费应用就等于本地模型。** 文字发到哪里，取决于你连接的模型。',
      '**AI写的内容不看就发。** 模型可能加入并不属实的技能或数字。',
      '**把自托管工具直接暴露到公网。** 据 [1.4.0 说明](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)，Resume Matcher 没有登录功能，请只在自己的机器上使用。',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: '最好的本地AI简历工具是哪一款？', a: '制作和设计简历选 Reactive Resume，按招聘启事定制选 Resume Matcher，管理求职过程选 Dossier。取决于你最需要哪项工作。' },
      { q: '能不上传到云端就用AI写简历吗？', a: '可以。在自己的电脑或服务器上运行其中一款应用，并连接由 Ollama 等提供的本地模型。如果使用云端服务商或托管服务，文字会离开你的电脑。' },
      { q: '这些简历工具免费吗？', a: '三款在目录中均记录为免费开源。运行服务器或使用付费AI服务商可能产生费用。' },
      { q: '需要什么本地模型？', a: 'Resume Matcher 的开发者把 Llama 3.2 列为 Ollama 的可选模型之一，Dossier 的指南建议约需 6 GB 内存的 qwen2.5:7b。两者都不是 PromptQuorum 实测的最低要求。' },
      { q: '用AI做的简历能通过招聘系统筛选吗？', a: '没有工具能保证。关键词检查能显示简历与招聘启事之间的差距，决定权在用人单位。' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[Reactive Resume 的 README](https://github.com/reactive-resume/reactive-resume)：功能、许可证和AI服务商。',
      '[Resume Matcher 代码仓库](https://github.com/srbhr/Resume-Matcher)：功能、安装和许可证。',
      '[Dossier 代码仓库](https://github.com/AienTech/dossier)：功能、平台和隐私说明。',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[本地AI写作、邮件与文档工具对比](/power-local-llm/local-ai-writing-document-apps-compared)：功能对照表。',
      '[Reactive Resume 评测](/power-local-llm/reactive-resume-review)：安装、隐私和限制。',
      '[Resume Matcher 评测](/power-local-llm/resume-matcher-review)：数据流向和安装。',
      '[Dossier 评测](/power-local-llm/dossier-review)：安装前需要确认的事项。',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['简历', '本地AI', 'Ollama'],
  labels: ref.labels,
}
