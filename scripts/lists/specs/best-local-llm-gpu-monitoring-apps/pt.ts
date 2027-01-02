import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/pt'

export const copy: ListCopy = {
  title: 'Melhores monitores de GPU para LLMs locais: veja o hardware em ação',
  seoTitle: 'Monitores de GPU e sistema para LLMs locais: qual usar',
  metaDescription: 'Veja GPU e memória enquanto um modelo local roda: SiliconScope, LLM Radar e 1Panel por sistema, preço, licença, leituras e última atualização.',
  twitterDescription: 'Três apps que mostram GPU, memória e carga do sistema em LLMs locais, em Macs com Apple Silicon e servidores Linux, com sistema, preço e licença.',
  intro: 'Três apps do diretório mostram o que seu hardware faz enquanto modelos locais rodam: {app:siliconscope}, {app:llm-radar} e {app:1panel}. Duas são para Macs com Apple Silicon e uma é um painel web para servidores Linux. Os apps para Mac não executam modelos; o painel de servidor instala os programas que executam. A tabela final reúne as {N} entradas desta lista.',
  audience: 'Quem roda LLMs locais e quer ver GPU, memória e carga do sistema',
  readTime: '5 min de leitura',
  primaryTerm: 'monitor de GPU para LLM local',
  targetKeywords: [
    'monitor de gpu llm local',
    'monitor de vram llm',
    'monitor gpu mac ollama',
    'monitor llm apple silicon',
    'monitorar gpu nvidia servidor linux ollama',
    'memória usada por modelo no mac',
    'monitor de sistema ia local',
  ],
  leadAnswerBlock: '**Em um Mac com Apple Silicon, comece pelo SiliconScope para ver chip e memória, ou pelo LLM Radar para saber quais apps seguram modelos.** Em um servidor Linux com placa NVIDIA, o 1Panel mostra o uso da GPU no navegador.',
  quickAnswer: {
    question: 'Qual é o melhor app para monitorar a GPU ao rodar LLMs locais?',
    answer: 'Depende do seu computador. O SiliconScope lê o chip de um Mac com Apple Silicon, o LLM Radar lista quais apps do Mac mantêm um modelo na memória e o 1Panel mostra a GPU NVIDIA de um servidor Linux.',
    bullets: [
      'Largura de banda de memória, processamento, calor e energia no Mac: SiliconScope.',
      'Qual app do Mac segura qual modelo: LLM Radar.',
      'Um painel web para servidor Linux com Ollama: 1Panel.',
      'Várias máquinas em uma janela: SiliconScope com seu agente.',
    ],
  },
  tldr: {
    title: 'Pontos principais',
    one: 'Três apps que mostram a carga do hardware em IA local, escolhidos por sistema e pelo que medem.',
    plain: 'Um modelo local precisa caber na memória e ser calculado por um chip. Um monitor mostra quanto da memória está ocupado, quanto a GPU trabalha e quanto a máquina esquenta, para você escolher um tamanho de modelo adequado.',
    items: [
      'Leituras no Apple Silicon: {app:siliconscope}.',
      'Modelos carregados por app no Mac: {app:llm-radar}.',
      'Painel de servidor Linux com página de GPU: {app:1panel}.',
      'A PromptQuorum não executou nem mediu esses apps.',
    ],
  },
  which: {
    title: 'Qual monitor combina com sua máquina',
    text: 'Comece pelo computador que roda o modelo.',
    items: [
      'Um Mac com Apple Silicon em que um modelo parece lento: {app:siliconscope}.',
      'Um Mac em que vários apps carregam modelos: {app:llm-radar}.',
      'Um servidor Linux gerenciado pelo navegador: {app:1panel}.',
      'Uma máquina Linux com GPU acompanhada pelo Mac: {app:siliconscope} com o agente.',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Chip, memória e calor no Apple Silicon',
      bestFor: 'Ver o que limita um modelo',
      why: '**SiliconScope é um monitor para Mac gratuito, com licença MIT, cujo [README](https://github.com/kennss/SiliconScope) cita CPU, GPU, Neural Engine, largura de banda de memória, energia e temperatura.** Ele traz cartões para IA local que indicam o componente ocupado e o modelo carregado, e um pequeno agente envia dados de uma máquina Linux com NVIDIA ou de outro Mac.',
      skip: 'Atenção: o app completo exige macOS 14 ou superior em Apple Silicon e lê interfaces privadas da Apple, então uma atualização do macOS pode mudar as leituras.',
    },
    {
      slug: 'llm-radar',
      role: 'Quais apps do Mac seguram um modelo na memória',
      bestFor: 'Achar modelos esquecidos',
      why: '**LLM Radar é um app da barra de menus do Mac que, segundo [o desenvolvedor](https://llm-radar-eta.vercel.app), lista quais apps de IA local seguram um modelo, quanta memória cada um usa e há quanto tempo está parado.** O monitoramento é gratuito e uma licença Pro paga uma única vez permite apagar arquivos de modelos.',
      skip: 'Atenção: o código é fechado, e a [política de privacidade](https://llm-radar-eta.vercel.app/#privacy) informa que estatísticas de uso e relatórios de falhas ficam ligados até você desativar.',
    },
    {
      slug: '1panel',
      role: 'Página de GPU em um painel de servidor Linux',
      bestFor: 'Servidores NVIDIA no navegador',
      why: '**1Panel é um painel de servidor Linux com licença GPL-3.0 cuja [página de GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/) mostra placas NVIDIA lidas pelo nvidia-smi.** O mesmo painel instala o Ollama e gerencia modelos e contêineres.',
      skip: 'Atenção: é um painel de servidor completo, e o login dá acesso ao servidor: mantenha-o atualizado e fora da internet aberta. Alguns recursos de IA exigem edição paga.',
    },
  ],
  table: {
    title: 'As escolhas lado a lado',
    text: 'Sistemas, preço, licença e última atualização, lidos da ficha de cada app.',
  },
  how: {
    title: 'Como escolher',
    items: [
      '**Sistema.** Duas escolhas são para Macs com Apple Silicon e uma roda em servidores Linux.',
      '**Pergunta.** Decida se quer leituras do chip, a lista de modelos carregados ou uma visão do servidor.',
      '**Onde olhar.** Barra de menus, janela no computador ou navegador em outra máquina.',
      '**Dados.** Veja o que o app envia e o que dá para desligar.',
    ],
  },
  all: {
    title: 'Os {N} apps de monitoramento desta lista',
    text: 'Entradas do diretório marcadas como monitoramento de GPU. Entradas sem atualização recente trazem um aviso.',
  },
  method: {
    title: 'Como escolhemos',
    content: [
      'Uma escolha precisa de análise própria da PromptQuorum, de uma forma documentada de mostrar a GPU ou a memória dos modelos e de uma atualização nos últimos três meses. São escolhas editoriais para máquinas diferentes, não um ranking medido.',
      'Os dados vêm da análise de cada app e das páginas do desenvolvedor que ela cita, lidas entre 17 de dezembro de 2026 e 2 de janeiro de 2027. A PromptQuorum não executou esses apps e não afirma nada sobre a precisão das leituras.',
    ],
  },
  mistakes: {
    title: 'Erros comuns',
    items: [
      '**Olhar só a porcentagem da GPU.** A memória e sua largura de banda podem segurar um modelo enquanto a GPU parece ociosa.',
      '**Esquecer modelos carregados.** Um modelo pode continuar na memória depois que a conversa acaba.',
      '**Carregar um modelo que mal cabe.** Deixe espaço para o contexto e o sistema.',
      '**Expor um painel de servidor na internet.** Restrinja o acesso antes. Esta página é informação geral, não consultoria de segurança.',
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Preciso de um monitor para rodar um modelo local?',
        a: 'Não. Ele ajuda a entender por que um modelo está lento ou não cabe e qual programa ocupa a memória.',
      },
      {
        q: 'E no Windows?',
        a: 'As escolhas aqui são para Macs e servidores Linux. Segundo a documentação, o agente do SiliconScope também envia dados de um PC com Windows, com menos leituras.',
      },
      {
        q: 'Esses apps são gratuitos?',
        a: 'O SiliconScope consta como gratuito. LLM Radar e 1Panel são freemium, com recursos pagos ao lado do monitoramento gratuito.',
      },
      {
        q: 'Um monitor inclui um modelo de IA?',
        a: 'SiliconScope e LLM Radar observam modelos executados por outros apps. O 1Panel instala e gerencia programas como o Ollama, que os executam.',
      },
      {
        q: 'De quanta memória um modelo precisa?',
        a: 'Depende do tamanho e da quantização. Um monitor mostra o que um modelo carregado ocupa no seu computador.',
      },
      {
        q: 'A PromptQuorum ganha dinheiro com estes links?',
        a: 'No momento da redação, a PromptQuorum não tem relação de afiliado com os apps desta página, e nenhum link gera comissão.',
      },
    ],
  },
  sources: {
    title: 'Fontes',
    items: [
      'A análise de cada app e as páginas do desenvolvedor indicadas em cada escolha, lidas entre 17 de dezembro de 2026 e 2 de janeiro de 2027.',
      '[Diretório de apps de IA local da PromptQuorum](/directory): as fichas que esta página lê.',
    ],
  },
  related: {
    title: 'Leia também',
    items: [
      '[Ferramentas para rodar e servir LLMs locais, comparadas](/power-local-llm/local-llm-run-serve-compared): os programas cuja carga você acompanha.',
      '[Melhores motores de inferência locais](/power-local-llm/best-local-inference-engines): o que executa o modelo.',
      '[Diretório de apps de IA local](/directory): mais ferramentas de IA local.',
    ],
  },
  breadcrumbHome: 'Início',
  aboutTerms: [
    'Monitoramento de GPU',
    'LLM local',
    'VRAM',
  ],
  labels: base.labels,
}
