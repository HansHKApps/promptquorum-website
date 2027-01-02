import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/zh'

export const copy: ListCopy = {
  title: '本地数据标注工具推荐：在自己的机器上构建数据集',
  seoTitle: '本地数据标注工具推荐与对比：在自己电脑上做数据集',
  metaDescription: '在自己的机器上标注数据：按数据类型、团队协作、支持系统、价格和许可证，对比 Labelme、X-AnyLabeling、Label Studio、CVAT 等工具。',
  twitterDescription: '可在自己电脑或服务器上运行的标注工具，支持图像、视频、文本、音频、细胞和动物姿态，附价格与许可证。',
  intro: '这些工具让你在自己掌控的硬件上标注数据，这是训练或检验模型的第一步。推荐涵盖单人桌面标注（{app:labelme}、{app:x-anylabeling}）、团队服务器（{app:cvat}、{app:label-studio}、{app:geti}）、数据集检查（{app:fiftyone}）和科研图像（{app:sleap}、{app:cellpose}）。文末表格列出本清单的全部 {N} 个条目。',
  audience: '需要构建或清理数据集、并希望数据留在自己设备上的人',
  readTime: '阅读约6分钟',
  primaryTerm: '本地数据标注工具',
  targetKeywords: [
    '本地数据标注工具',
    '自托管标注工具',
    '离线图像标注',
    '开源图像标注',
    'label studio 自托管替代',
    '为本地ai制作数据集',
    '自托管视频标注',
  ],
  leadAnswerBlock: '**一个人标注图像，先用 Labelme 或 X-AnyLabeling。**团队协作用 CVAT；文本、音频和图像想放在一起处理，用 Label Studio。',
  quickAnswer: {
    question: '最好的本地数据标注工具是哪个？',
    answer: '取决于数据和团队。单人处理图像适合 Labelme 或 X-AnyLabeling，图像与视频团队适合 CVAT，Label Studio 能在一台服务器上处理文本、音频和图像。',
    bullets: [
      '单人桌面图像标注：Labelme 或 X-AnyLabeling。',
      '带审核流程的图像与视频团队：CVAT。',
      '文本、音频、图像和时间序列：Label Studio。',
      '细胞或动物姿态：Cellpose 或 SLEAP。',
    ],
  },
  tldr: {
    title: '核心要点',
    one: '本地标注工具按数据类型、团队规模和所需的模型辅助程度来挑选。',
    plain: '要让模型学习，得有人标出数据里有什么：给物体画框、给句子分类。这些工具让你在自己的电脑或服务器上完成这项工作。',
    items: [
      '单人、图像：{app:labelme} 或 {app:x-anylabeling}。',
      '团队：{app:cvat}、{app:label-studio} 或 {app:geti}。',
      '查找数据集中的问题：{app:fiftyone}。',
      '科研图像：细胞用 {app:cellpose}，动物姿态用 {app:sleap}。',
    ],
  },
  which: {
    title: '哪款工具适合你的任务',
    text: '先看数据类型和人数。',
    items: [
      '想要简单的桌面程序：{app:labelme}。',
      '希望模型先给出标注建议：{app:x-anylabeling}。',
      '多人共用一台服务器：{app:cvat} 或 {app:label-studio}。',
      '标注、训练、运行一处完成：{app:geti}。',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: '带模型预标注的桌面工具',
      bestFor: '单人处理大量图像',
      why: '**X-AnyLabeling 是免费的 GPL-3.0 桌面工具，用 YOLO、SAM、OCR 等模型生成预标注。**支持图像、视频和点云。',
      skip: '注意：[发布页面](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5)上的 macOS 下载标注为未签名；聊天机器人和文档解析功能可能把数据发送到你配置的外部服务。',
    },
    {
      slug: 'labelme',
      role: '简洁的桌面标注，输出 JSON',
      bestFor: '轻松上手',
      why: '**Labelme 为每张图像保存一个 JSON 文件，支持多边形、矩形等形状，并提供离线AI辅助。**据其[隐私政策](https://labelme.io/privacy-policy)，图像不会上传。如果在付费应用中连接AI智能体，该智能体可能收到当前打开的图像及其标注。',
      skip: '注意：有两种方式，开源的 GPL-3.0 Python 包，或付费的[独立应用](https://labelme.io/docs/install-labelme-app)（需登录下载，有短期试用）。',
    },
    {
      slug: 'label-studio',
      role: '一台服务器处理多种数据',
      bestFor: '文本、音频、图像混合任务',
      why: '**Label Studio 社区版是 Apache-2.0 许可的网页应用，支持文本、音频、图像、视频、HTML 和时间序列，并提供 REST API。**可用 pip 或 Docker 安装，文档要求至少 8 GB 内存。',
      skip: '注意：使用统计和错误报告默认开启，免费版没有用户角色；鉴于已发布的[安全公告](https://github.com/HumanSignal/label-studio/security/advisories)，请使用 1.23.2 或更高版本。',
    },
    {
      slug: 'cvat',
      role: '面向团队的图像与视频标注',
      bestFor: '审核流程与角色',
      why: '**CVAT Community 是 MIT 许可的自托管工具，支持图像、视频、音频和3D数据，带组织、角色和审核流程。**通过 Docker Compose 安装。',
      skip: '注意：最新的分割模型不在免费版中；鉴于已发布的[安全公告](https://github.com/cvat-ai/cvat/security/advisories)，请使用 2.87.0 或更高版本。',
    },
    {
      slug: 'geti',
      role: '视觉模型从标注到运行',
      bestFor: '从照片到模型',
      why: '**Geti 是开源平台，可标注图像、训练视觉模型并在自己的硬件上运行。**文档要求 8 个CPU线程、16 GB 内存和 40 GB 磁盘。',
      skip: '注意：[安装指南](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)中没有内置登录，且默认监听所有网络接口；部分模型有自己的许可证，包括 AGPL。',
    },
    {
      slug: 'fiftyone',
      role: '整理和检查现有数据集',
      bestFor: '查找标注错误',
      why: '**FiftyOne 用于浏览数据集、对比模型预测、查找标注错误。**其[标注指南](https://docs.voxel51.com/user_guide/annotation.html)称内置编辑功能适合临时修正。',
      skip: '注意：使用追踪默认开启，可用 FIFTYONE_DO_NOT_TRACK 关闭；CVAT 连接若不修改会指向托管服务器。',
    },
    {
      slug: 'sleap',
      role: '动物姿态追踪',
      bestFor: '行为研究视频',
      why: '**SLEAP 追踪动物姿态：标注少量帧，训练、预测，再修正。**它以 BSD-3-Clause-Clear 许可证免费提供，该许可不授予专利权。',
      skip: '注意：需在终端安装；从[偏好设置文件](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)可见，使用情况上报默认开启。',
    },
    {
      slug: 'cellpose',
      role: '细胞与细胞核掩膜',
      bestFor: '显微图像',
      why: '**Cellpose 自动绘制细胞和细胞核掩膜，可在窗口中修正，并用你的修正继续训练。**需用 Python 安装，至少 8 GB 内存。',
      skip: '注意：[项目页面](https://github.com/MouseLand/cellpose)称模型使用非商业许可的数据训练，商用前请先核实。',
    },
  ],
  table: {
    title: '推荐工具对比',
    text: '支持系统、价格、许可证和最近更新时间取自各应用的目录记录。',
  },
  how: {
    title: '如何选择',
    items: [
      '**数据类型。**图像、视频、文本、音频、3D 或科研图像能很快缩小范围。',
      '**人数。**单人用桌面程序即可；团队需要账户和审核流程。',
      '**模型辅助。**预标注能省点击，但必须由人检查。',
      '**导出。**确认格式能被你的训练工具读取。',
    ],
  },
  all: {
    title: '本清单全部 {N} 款标注工具',
    text: '目录中数据标注类别的条目。近期没有更新的条目会带有警告。',
  },
  method: {
    title: '我们如何挑选',
    content: [
      '入选工具需要有 PromptQuorum 的单独评测、能在自己的电脑或服务器上运行，并在最近三个月内有更新。这是针对不同任务的编辑推荐，不是实测排名。',
      '信息来自各应用的评测及其链接的开发方页面，核对截至2027年1月2日。PromptQuorum 没有运行或跑分过这些工具，因此不对标注质量或速度作出判断。',
    ],
  },
  mistakes: {
    title: '常见错误',
    items: [
      '**不检查就接受预标注。**模型草稿中的错误可能在整个数据集里反复出现。',
      '**没有标注规范就开工。**第一批之前先写清每个类别的含义。',
      '**无依据地标注人物。**涉及个人的图像、声音和文字，请核对隐私与同意方面的规定。本页为一般信息，不构成法律建议。',
      '**把标注服务器开放到公网。**请置于登录保护之后并保持更新。本页不构成安全建议。',
    ],
  },
  faq: {
    title: '常见问题',
    faqs: [
      {
        q: '数据会留在我的机器上吗？',
        a: '本地安装时文件在你手里，但有些工具会发送使用统计或连接你配置的服务。请看各推荐项下的说明。',
      },
      {
        q: '文本标注用哪款？',
        a: '本页推荐 Label Studio，它同时支持音频和图像。',
      },
      {
        q: '这些工具免费吗？',
        a: '其中多款开源。Labelme 另售独立应用，部分项目有付费版。价格与许可证见表格。',
      },
      {
        q: '需要显卡吗？',
        a: '手工标注通常不需要。预标注和训练有显卡会更快。',
      },
      {
        q: '这些标注能用于微调模型吗？',
        a: '可以，前提是导出格式适配训练工具，且你拥有数据的相应权利。',
      },
      {
        q: 'PromptQuorum 能从这些链接赚钱吗？',
        a: '截至撰写时，PromptQuorum 与本页工具没有联盟推广关系，链接不产生任何佣金。',
      },
    ],
  },
  sources: {
    title: '资料来源',
    items: [
      '各应用的评测以及推荐条目中链接的开发方页面，核对截至2027年1月2日。',
      '[PromptQuorum 本地AI应用目录](/directory)：本页读取的记录。',
    ],
  },
  related: {
    title: '相关阅读',
    items: [
      '[本地LLM训练与运维工具对比](/power-local-llm/local-llm-train-operate-compared)：数据集做好之后怎么用。',
      '[用 LoRA 微调本地LLM](/local-llms/fine-tuning-local-llms-lora)：训练如何使用你的样本。',
      '[本地AI应用目录](/directory)：更多本地AI工具。',
    ],
  },
  breadcrumbHome: '首页',
  aboutTerms: [
    '数据标注',
    '图像标注',
    '数据集',
  ],
  labels: base.labels,
}
