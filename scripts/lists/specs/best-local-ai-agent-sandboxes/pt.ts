import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/pt'

export const copy: ListCopy = {
  title: 'Melhores sandboxes locais para agentes de IA: limites claros no seu PC',
  seoTitle: 'Sandboxes locais para agentes de IA no seu computador',
  metaDescription: 'Dê limites claros a agentes de IA: nono, Agent Safehouse, sandboxd e ToolHive comparados por sistema, licença, isolamento e última atualização.',
  twitterDescription: 'Quatro ferramentas que impõem limites a agentes de IA e a seus servidores de ferramentas no seu computador, com sistemas, licenças e limites declarados.',
  intro: 'Quatro ferramentas cobrem as principais formas de limitar um agente de IA no seu computador: {app:nono}, {app:agent-safehouse}, {app:sandboxd} e {app:toolhive}. Duas envolvem o agente que você já usa, uma executa tarefas de agentes em contêineres e uma isola os servidores de ferramentas chamados pelo agente. A tabela final reúne as {N} entradas desta lista.',
  audience: 'Quem deixa agentes de IA executarem comandos ou chamarem ferramentas no próprio computador ou servidor',
  readTime: '6 min de leitura',
  primaryTerm: 'sandbox para agentes de IA',
  targetKeywords: ['sandbox agente de ia', 'sandbox para agentes de ia', 'sandbox de ia local', 'sandbox claude code mac', 'agente de código em sandbox', 'isolar servidor mcp', 'sandbox open source agentes'],
  leadAnswerBlock: '**Para cercar um agente de código que você já usa, comece com o nono no Mac ou Linux, ou com o Agent Safehouse no Mac.** Para tarefas de agentes em contêineres, escolha o sandboxd; para servidores MCP, o ToolHive.',
  quickAnswer: {
    question: 'Qual é o melhor sandbox local para um agente de IA?',
    answer: 'Depende do que você quer cercar. nono e Agent Safehouse envolvem um agente existente, sandboxd executa tarefas e criação de apps em contêineres e ToolHive inicia servidores MCP em contêineres.',
    bullets: [
      'Um agente no Mac ou Linux com regras de rede e proxy de chaves: nono.',
      'Um único script para Mac que parte de negar tudo: Agent Safehouse.',
      'Tarefas de agentes e criação de apps em contêineres separados: sandboxd.',
      'Servidores de ferramentas MCP em contêineres: ToolHive.',
    ],
  },
  tldr: {
    title: 'Pontos principais',
    one: 'Quatro ferramentas que limitam o alcance de agentes de IA e seus servidores de ferramentas, escolhidas por método, sistema e licença.',
    plain: 'Um sandbox é uma cerca em volta de um programa. Você decide quais pastas, sites e chaves ele pode usar, e o sistema operacional ou um contêiner garante isso. Ele limita os danos, mas não torna seguro um agente arriscado; leia o que cada um deixa aberto.',
    items: [
      'Invólucros para o agente que você já usa: {app:nono} e {app:agent-safehouse}.',
      'Contêineres para tarefas de agentes: {app:sandboxd}. Contêineres para servidores de ferramentas: {app:toolhive}.',
      'Confira a configuração de rede padrão de qualquer sandbox antes de confiar nele.',
      'A PromptQuorum não executou nem auditou essas ferramentas.',
    ],
  },
  which: {
    title: 'Qual sandbox combina com seu ambiente',
    text: 'Comece pelo que você quer cercar.',
    items: [
      'Um agente de código no terminal do Linux: {app:nono}.',
      'Um agente de código ou cliente desktop no Mac: {app:agent-safehouse} ou {app:nono}.',
      'Agentes agendados e pequenos apps em um servidor: {app:sandboxd}.',
      'Servidores MCP de terceiros para seu cliente de IA: {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: 'Regras no kernel para arquivos, rede e chaves', bestFor: 'Agentes no Mac ou Linux',
      why: '**nono é um sandbox com licença Apache 2.0 que envolve um comando e impõe regras de arquivos e rede no kernel.** A [documentação](https://github.com/nolabs-ai/nono) cobre macOS, Linux e Windows via WSL2, um proxy que mantém as chaves de API do lado de fora, registros de sessão e reversão de alterações em arquivos.',
      skip: 'Atenção: a rede fica aberta até você adicionar `--block-net` ou uma lista de domínios, e o [modelo de segurança](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) diz que o nono não é uma máquina virtual.' },
    { slug: 'agent-safehouse', role: 'Um script para Mac que começa negando tudo', bestFor: 'Configuração leve no Mac',
      why: '**Agent Safehouse é um script gratuito com licença Apache 2.0 que roda agentes de código em um sandbox do macOS que, segundo [o site](https://agent-safehouse.dev), parte de negar tudo.** Tem perfis para Claude Code, Codex, OpenCode, Aider, Goose e Gemini CLI e é instalado com Homebrew.',
      skip: 'Atenção: é só para macOS, a rede fica aberta por padrão e o [README](https://github.com/eugene1g/agent-safehouse) o descreve como uma camada de reforço, não uma barreira de segurança perfeita.' },
    { slug: 'sandboxd', role: 'Contêineres para tarefas de agentes e apps', bestFor: 'Servidor de agentes próprio',
      why: '**sandboxd é um motor com licença MIT que, segundo o [repositório](https://github.com/tastyeffectco/sandboxd), roda cada tarefa e cada app em seu próprio contêiner na sua máquina.** Ele traz um console web, agentes agendados e um proxy que acrescenta as chaves do modelo fora do sandbox.',
      skip: 'Atenção: ele monta o socket do Docker, e o projeto informa que a autenticação da API vem desligada, que o isolamento é por contêineres e que o tráfego de saída é liberado.' },
    { slug: 'toolhive', role: 'Contêineres para os servidores MCP do agente', bestFor: 'Isolar servidores de ferramentas',
      why: '**ToolHive é uma ferramenta Apache 2.0 da Stacklok que executa cada servidor MCP em um contêiner e o conecta ao seu cliente de IA.** A [documentação](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) diz que o isolamento de rede vem ligado para servidores locais e cobre tráfego HTTP e HTTPS.',
      skip: 'Atenção: ele cerca os servidores de ferramentas, não o agente; exige Docker, Podman ou similar, e, segundo o [README do app desktop](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry), a telemetria de erros fica ligada até você desativar.' },
  ],
  table: { title: 'As escolhas lado a lado', text: 'Sistemas, preço, licença e última atualização, lidos da ficha de cada ferramenta.' },
  how: {
    title: 'Como escolher',
    items: [
      '**O que é cercado.** O próprio agente, uma tarefa inteira ou só os servidores de ferramentas.',
      '**Rede por padrão.** Descubra se o tráfego de saída está bloqueado ou liberado antes de confiar nisso.',
      '**Chaves.** Veja se o agente consegue ler suas chaves de API ou só usá-las por um proxy.',
      '**Barreira.** Regras de processo e contêineres são mais leves que uma máquina virtual e isolam menos.',
    ],
  },
  all: { title: 'As {N} ferramentas de sandbox desta lista', text: 'Entradas do diretório marcadas como sandboxing, mais o ToolHive para servidores de ferramentas. Entradas sem atualização recente trazem um aviso.' },
  method: {
    title: 'Como escolhemos',
    content: [
      'Uma escolha precisa de análise própria da PromptQuorum, de uma forma documentada de limitar o que um agente ou suas ferramentas alcançam na sua máquina e de uma atualização nos últimos três meses. São escolhas editoriais para tarefas diferentes, não um ranking medido.',
      'Os dados vêm da análise de cada ferramenta e das páginas do desenvolvedor que ela cita, lidas entre 25 de dezembro de 2026 e 2 de janeiro de 2027. A PromptQuorum não executou, atacou nem auditou essas ferramentas e não afirma nada sobre a força de nenhum sandbox.',
    ],
  },
  mistakes: {
    title: 'Erros comuns',
    items: [
      '**Supor que a rede está bloqueada.** Várias ferramentas permitem tráfego de saída até você restringir.',
      '**Liberar a pasta pessoal inteira.** Abra apenas a pasta do projeto que a tarefa exige.',
      '**Tratar o sandbox como garantia.** Ele reduz o que pode dar errado; backups e revisão das mudanças continuam importantes.',
      '**Expor um servidor de agentes sem controle de acesso.** Ative a autenticação antes. Esta página é informação geral, não consultoria de segurança.',
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    faqs: [
      { q: 'Preciso de sandbox com um modelo local?', a: 'O sandbox trata do que o agente pode fazer, não de onde o modelo roda. Com modelo local, um agente ainda pode apagar arquivos ou acessar sites.' },
      { q: 'Um contêiner é tão forte quanto uma máquina virtual?', a: 'Não. O contêiner compartilha o kernel do computador. Uma máquina virtual com kernel próprio isola mais.' },
      { q: 'Quais funcionam no Windows?', a: 'O ToolHive tem app desktop para Windows, o sandboxd uma versão prévia e o nono roda via WSL2. O Agent Safehouse é para macOS.' },
      { q: 'São gratuitos?', a: 'nono e Agent Safehouse constam como gratuitos. sandboxd e ToolHive são freemium, com ofertas pagas ao lado do núcleo de código aberto.' },
      { q: 'Essas ferramentas incluem um modelo de IA?', a: 'nono e Agent Safehouse envolvem um agente que você já tem. sandboxd e ToolHive se conectam a modelos ou clientes que você configura ou escolhe.' },
      { q: 'A PromptQuorum ganha dinheiro com estes links?', a: 'No momento da redação, a PromptQuorum não tem relação de afiliado com as ferramentas desta página, e nenhum link gera comissão.' },
    ],
  },
  sources: {
    title: 'Fontes',
    items: [
      'A análise de cada ferramenta e as páginas do desenvolvedor indicadas em cada escolha, lidas entre 25 de dezembro de 2026 e 2 de janeiro de 2027.',
      '[Diretório de apps de IA local da PromptQuorum](/directory): as fichas que esta página lê.',
    ],
  },
  related: {
    title: 'Leia também',
    items: [
      '[Agentes de IA locais comparados](/power-local-llm/local-ai-agents-compared): os agentes que você pode querer cercar.',
      '[Melhores agentes de código locais no terminal](/power-local-llm/best-local-terminal-coding-agents): agentes de código para o seu terminal.',
      '[Melhores servidores MCP locais](/power-local-llm/best-local-mcp-servers): servidores de ferramentas para seu cliente de IA.',
    ],
  },
  breadcrumbHome: 'Início',
  aboutTerms: ['Agentes de IA', 'Sandboxing', 'IA local'],
  labels: base.labels,
}
