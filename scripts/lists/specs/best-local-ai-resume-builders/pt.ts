import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/pt'

export const copy: ListCopy = {
  title: 'Melhores criadores de currículo com IA local: 3 opções para escrever e adaptar',
  seoTitle: 'Currículo com IA local: 3 opções com Ollama',
  metaDescription: 'Crie e adapte seu currículo com um modelo local: Reactive Resume, Resume Matcher e Dossier comparados por uso, plataformas, licença e dados.',
  twitterDescription: 'Três criadores de currículo gratuitos que funcionam com um modelo local pelo Ollama, e qual escolher.',
  intro: 'Escolha {app:reactive-resume} para desenhar e escrever um currículo, {app:resume-matcher} para adaptá-lo a cada vaga e {app:dossier} para conduzir toda a busca de emprego em um só lugar. Os três são gratuitos, de código aberto e podem usar um modelo no seu computador pelo Ollama. Preço, plataformas, licença e última atualização vêm do registro de cada app; a tabela no fim reúne os {N} criadores de currículo do nosso diretório.',
  audience: 'Quem procura emprego, quer ajuda de IA no currículo ou na carta e prefere manter o texto no próprio computador',
  readTime: '6 min de leitura',
  primaryTerm: 'criador de currículo com IA local',
  targetKeywords: ['criar curriculo com ia local', 'criador de curriculo ollama', 'criador de curriculo auto-hospedado', 'curriculo open source com ia', 'curriculo ia gratis sem nuvem', 'carta de apresentacao ia local', 'fazer curriculo offline'],
  leadAnswerBlock: '**O melhor criador de currículo com IA local para a maioria é o Reactive Resume, para escrever e desenhar. Escolha o Resume Matcher para adaptar um currículo base a cada vaga, e o Dossier para reunir adaptação, cartas e acompanhamento das candidaturas.**',
  quickAnswer: {
    question: 'Qual é o melhor criador de currículo com IA local?',
    answer: 'O Reactive Resume é nossa escolha para o currículo em si, com modelos de layout e exportação em PDF ou Word. O Resume Matcher para adaptá-lo a uma vaga e o Dossier para gerenciar toda a busca. Cada um pode usar um modelo local pelo Ollama.',
    bullets: [
      'Escrever e desenhar: Reactive Resume (grátis, MIT; online, iOS, Android ou auto-hospedado).',
      'Adaptar a cada vaga: Resume Matcher (grátis, Apache-2.0; você mesmo executa).',
      'Conduzir a busca: Dossier (grátis, AGPL-3.0; Windows, Linux ou auto-hospedado).',
      'Para o texto ficar com você, hospede por conta própria e conecte um modelo local.',
    ],
  },
  tldr: {
    title: 'Pontos principais',
    one: 'O Reactive Resume cria o currículo, o Resume Matcher adapta a uma vaga e o Dossier gerencia toda a busca; os três podem usar um modelo local.',
    plain: 'Um criador de currículo com IA local ajuda a escrever ou adaptar com um modelo de linguagem que roda no seu computador, então o texto não precisa ir para um serviço de IA na nuvem. Isso só vale se você executar o app e conectar um modelo local.',
    items: [
      'Escrita, modelos e exportação: {app:reactive-resume}.',
      'Um currículo base e uma cópia adaptada por vaga: {app:resume-matcher}.',
      'Documentos adaptados e acompanhamento das candidaturas: {app:dossier}.',
      'Com um provedor na nuvem, o texto do currículo é enviado a ele.',
    ],
  },
  which: {
    title: 'Qual ferramenta para cada tarefa',
    text: '**Escolha pela tarefa que mais toma o seu tempo.** Cada linha indica o app para testar primeiro.',
    items: [
      '**Criar do zero um currículo bem desenhado:** {app:reactive-resume}.',
      '**Adaptar um currículo pronto a muitas vagas:** {app:resume-matcher}.',
      '**Manter vagas, documentos e status das candidaturas juntos:** {app:dossier}.',
      '**Usar no navegador ou no celular sem servidor:** o {app:reactive-resume} tem um serviço hospedado, que guarda seus documentos em servidores do operador.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'Criador de currículo e cartas com modelos de layout',
      bestFor: 'Escrever e desenhar o currículo',
      why: '**O Reactive Resume é um criador gratuito de currículos e cartas de apresentação sob licença MIT.** O [README](https://github.com/reactive-resume/reactive-resume) cita pré-visualização em PDF ao vivo, 18 modelos de layout, exportação em PDF, Word, Markdown e JSON, verificação de palavras-chave da vaga e acompanhamento de candidaturas. O assistente de IA é opcional e pode usar o Ollama ou outro provedor que você conectar.',
      skip: 'Não é para você se quiser IA embutida: o modelo é você quem conecta. Para uso local, hospede por conta própria, pois a [política de privacidade](https://docs.rxresu.me/legal/privacy-policy) (lida em 23 de dezembro de 2026) descreve um serviço hospedado que armazena conta e documentos.',
    },
    {
      slug: 'resume-matcher',
      role: 'Adaptar um currículo a cada vaga',
      bestFor: 'Adaptar a muitas vagas',
      why: '**O Resume Matcher reescreve uma cópia do seu currículo base para cada candidatura.** Segundo o [repositório](https://github.com/srbhr/Resume-Matcher), ele também escreve cartas e exporta PDF. As [notas da versão 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) descrevem uma checagem de fatos que descarta uma reescrita que acrescente ou perca um número, nome, ferramenta ou habilidade.',
      skip: 'Não é para você se não quiser usar Docker nem executar a partir do código. Segundo o [artigo do desenvolvedor](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) (lido em 2 de janeiro de 2027), o conteúdo é armazenado sem criptografia no seu computador, e um provedor na nuvem recebe o currículo inteiro, com seus contatos.',
    },
    {
      slug: 'dossier',
      role: 'Central da busca de emprego com documentos adaptados',
      bestFor: 'Conduzir toda a busca de emprego',
      why: '**O Dossier redige currículos e cartas sob medida e acompanha suas candidaturas.** Segundo o [projeto](https://github.com/AienTech/dossier), ele mostra quais requisitos de uma vaga o seu perfil cobre e escreve apenas com dados desse perfil. Funciona com Ollama ou LM Studio.',
      skip: 'Não é para você se precisar de app de desktop para Mac ou interface em português: o app de desktop é para Windows e Linux e a interface é em inglês. Com um modelo hospedado, [a importação do currículo envia todo o texto do arquivo](https://github.com/AienTech/dossier/blob/main/PRIVACY.md).',
    },
  ],
  table: { title: 'Comparação das 3 opções', text: ref.table.text },
  how: {
    title: 'Como escolher',
    items: [
      '**Decida para onde o texto pode ir.** Para um uso totalmente local, execute o app e conecte o Ollama ou outro servidor local.',
      '**Confira seu computador.** O [guia de provedores do Dossier](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) sugere um modelo 7B com cerca de 6 GB de memória e avisa que as sugestões ainda não foram medidas.',
      '**Confira o formato de exportação necessário.** Alguns formulários pedem Word, não PDF.',
      '**Leia cada alteração da IA.** Datas, empregadores, números e habilidades, antes de enviar.',
    ],
  },
  all: { title: 'Todos os criadores de currículo do diretório', text: 'A tabela reúne os {N} criadores de currículo com análise do PromptQuorum, em ordem alfabética.' },
  method: {
    title: ref.method.title,
    content: [
      'Preço, licença, plataformas, onde o app roda e a data da última atualização ficam guardados uma única vez, no registro de cada app. Esta página os lê de lá.',
      'As opções seguem o site, o README ou a documentação de cada desenvolvedor, conforme a tarefa para a qual cada app foi feito. O PromptQuorum não instalou nem testou esses apps, por isso não afirma nada sobre a qualidade do texto, resultados em sistemas de recrutamento ou velocidade.',
      'Um app só aparece se tiver uma análise própria do PromptQuorum. As opções não são classificadas entre si.',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**Achar que app grátis significa modelo local.** O modelo conectado decide para onde vai o seu texto.',
      '**Enviar texto da IA sem ler.** Um modelo pode acrescentar habilidades ou números que não são verdade.',
      '**Expor na internet uma ferramenta auto-hospedada.** Segundo as [notas da 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), o Resume Matcher não tem login; mantenha-o no seu computador.',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: 'Qual é o melhor criador de currículo com IA local?', a: 'Reactive Resume para criar e desenhar o currículo, Resume Matcher para adaptá-lo a vagas e Dossier para gerenciar a busca de emprego. Depende de qual tarefa você mais precisa.' },
      { q: 'Posso escrever um currículo com IA sem enviá-lo para a nuvem?', a: 'Sim. Execute um desses apps no seu computador ou servidor e conecte um modelo local, por exemplo via Ollama. Com um provedor na nuvem ou serviço hospedado, o texto sai do seu computador.' },
      { q: 'Esses criadores de currículo são gratuitos?', a: 'Os três constam como gratuitos e de código aberto. Manter um servidor ou usar um provedor de IA pago pode custar dinheiro.' },
      { q: 'De qual modelo local eu preciso?', a: 'O desenvolvedor do Resume Matcher lista o Llama 3.2 como uma das opções no Ollama, e o guia do Dossier sugere qwen2.5:7b com cerca de 6 GB de memória. Nenhum é um mínimo testado pelo PromptQuorum.' },
      { q: 'Um currículo feito com IA passa nos sistemas de recrutamento?', a: 'Nenhuma ferramenta pode prometer isso. A verificação de palavras-chave mostra lacunas entre o currículo e a vaga; a decisão é da empresa.' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[README do Reactive Resume](https://github.com/reactive-resume/reactive-resume): recursos, licença e provedores de IA.',
      '[Repositório do Resume Matcher](https://github.com/srbhr/Resume-Matcher): recursos, instalação e licença.',
      '[Repositório do Dossier](https://github.com/AienTech/dossier): recursos, plataformas e privacidade.',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[Ferramentas de IA local para escrita, e-mail e documentos, comparadas](/power-local-llm/local-ai-writing-document-apps-compared): tabela de recursos.',
      '[Análise do Reactive Resume](/power-local-llm/reactive-resume-review): instalação, privacidade e limites.',
      '[Análise do Resume Matcher](/power-local-llm/resume-matcher-review): fluxo de dados e instalação.',
      '[Análise do Dossier](/power-local-llm/dossier-review): o que conferir antes de instalar.',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['Currículo', 'IA local', 'Ollama'],
  labels: ref.labels,
}
