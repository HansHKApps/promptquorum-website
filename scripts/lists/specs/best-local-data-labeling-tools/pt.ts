import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/pt'

export const copy: ListCopy = {
  title: 'Melhores ferramentas locais de rotulagem: crie datasets no seu computador',
  seoTitle: 'Melhores ferramentas locais para rotular seus dados',
  metaDescription: 'Rotule dados no seu computador: Labelme, X-AnyLabeling, Label Studio, CVAT e outras, comparadas por tipo de dado, equipe, plataforma, preço e licença.',
  twitterDescription: 'Ferramentas de rotulagem que rodam no seu computador ou servidor: imagens, vídeo, texto, áudio, células e poses de animais, com preço e licença.',
  intro: 'Estas ferramentas permitem anotar seus próprios dados em hardware sob seu controle, o primeiro passo para treinar ou verificar um modelo. As escolhas cobrem rotulagem de desktop para uma pessoa ({app:labelme}, {app:x-anylabeling}), servidores para equipes ({app:cvat}, {app:label-studio}, {app:geti}), revisão de datasets ({app:fiftyone}) e imagens científicas ({app:sleap}, {app:cellpose}). A tabela final reúne as {N} entradas desta lista.',
  audience: 'Quem cria ou limpa datasets e quer manter os dados nas próprias máquinas',
  readTime: '6 min de leitura',
  primaryTerm: 'ferramenta local de rotulagem de dados',
  targetKeywords: [
    'ferramenta de rotulagem local',
    'anotação auto-hospedada',
    'anotar imagens offline',
    'rotulagem de imagens open source',
    'alternativa ao label studio auto-hospedada',
    'criar dataset para ia local',
    'anotação de vídeo auto-hospedada',
  ],
  leadAnswerBlock: '**Para rotular imagens sozinho, comece com Labelme ou X-AnyLabeling.** Em equipe, use o CVAT; para texto, áudio e imagens num só lugar, o Label Studio.',
  quickAnswer: {
    question: 'Qual é a melhor ferramenta local de rotulagem de dados?',
    answer: 'Depende dos dados e da equipe. Labelme e X-AnyLabeling servem para uma pessoa com imagens, o CVAT para equipes de imagem e vídeo, e o Label Studio cobre texto, áudio e imagens num servidor.',
    bullets: [
      'Rotulagem de imagens no desktop para uma pessoa: Labelme ou X-AnyLabeling.',
      'Equipes de imagem e vídeo com revisão: CVAT.',
      'Texto, áudio, imagens e séries temporais: Label Studio.',
      'Células ou poses de animais: Cellpose ou SLEAP.',
    ],
  },
  tldr: {
    title: 'Pontos principais',
    one: 'Ferramentas locais de rotulagem se escolhem pelo tipo de dado, tamanho da equipe e ajuda de modelos desejada.',
    plain: 'Para ensinar um modelo, alguém precisa marcar o que há nos dados: uma caixa em torno de um objeto, uma categoria para uma frase. Estas ferramentas fazem isso no seu computador ou servidor.',
    items: [
      'Uma pessoa, imagens: {app:labelme} ou {app:x-anylabeling}.',
      'Equipes: {app:cvat}, {app:label-studio} ou {app:geti}.',
      'Achar problemas num dataset: {app:fiftyone}.',
      'Imagens científicas: {app:cellpose} para células, {app:sleap} para poses de animais.',
    ],
  },
  which: {
    title: 'Qual ferramenta combina com sua tarefa',
    text: 'Comece pelo tipo de dado e pelo número de pessoas.',
    items: [
      'Você quer um programa de desktop simples: {app:labelme}.',
      'Você quer que modelos sugiram rótulos: {app:x-anylabeling}.',
      'Várias pessoas dividem um servidor: {app:cvat} ou {app:label-studio}.',
      'Rotular, treinar e executar num só lugar: {app:geti}.',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: 'Rotulagem no desktop com pré-rótulos',
      bestFor: 'Uma pessoa, muitas imagens',
      why: '**X-AnyLabeling é uma ferramenta de desktop gratuita, com licença GPL-3.0, que usa modelos como YOLO, SAM e OCR para sugerir rótulos.** Trabalha com imagens, vídeo e nuvens de pontos.',
      skip: 'Atenção: os downloads para macOS na [página de versões](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5) constam como não assinados, e o chatbot e o analisador de documentos podem enviar dados a serviços externos que você configurar.',
    },
    {
      slug: 'labelme',
      role: 'Anotação simples no desktop para JSON',
      bestFor: 'Um começo simples',
      why: '**Labelme salva um arquivo JSON por imagem, com polígonos, retângulos e outras formas, e oferece ajuda de IA offline.** Segundo a [política de privacidade](https://labelme.io/privacy-policy), suas imagens não são enviadas. Se você conectar um agente de IA no aplicativo pago, esse agente pode receber a imagem aberta e seus rótulos.',
      skip: 'Atenção: há dois caminhos, o pacote Python de código aberto GPL-3.0 ou um [aplicativo independente](https://labelme.io/docs/install-labelme-app) pago, com download após login e teste curto.',
    },
    {
      slug: 'label-studio',
      role: 'Um servidor para muitos tipos de dado',
      bestFor: 'Texto, áudio e imagens juntos',
      why: '**Label Studio Community Edition é um app web com licença Apache-2.0 para texto, áudio, imagens, vídeo, HTML e séries temporais, com API REST.** Instala-se com pip ou Docker; a documentação pede pelo menos 8 GB de RAM.',
      skip: 'Atenção: estatísticas de uso e relatórios de erro vêm ligados, a edição gratuita não tem papéis de usuário e, pelos [avisos de segurança](https://github.com/HumanSignal/label-studio/security/advisories) publicados, use a versão 1.23.2 ou mais nova.',
    },
    {
      slug: 'cvat',
      role: 'Anotação de imagem e vídeo para equipes',
      bestFor: 'Revisão e papéis',
      why: '**CVAT Community é uma ferramenta auto-hospedada com licença MIT para imagem, vídeo, áudio e 3D, com organizações, papéis e revisão.** A instalação usa Docker Compose.',
      skip: 'Atenção: os modelos de segmentação mais novos não estão na edição gratuita e, pelos [avisos de segurança](https://github.com/cvat-ai/cvat/security/advisories) publicados, use a versão 2.87.0 ou mais nova.',
    },
    {
      slug: 'geti',
      role: 'Rotular, treinar e executar modelos de visão',
      bestFor: 'Da foto ao modelo',
      why: '**Geti é uma plataforma de código aberto para rotular imagens, treinar um modelo de visão e executá-lo no seu hardware.** A documentação pede 8 threads de CPU, 16 GB de RAM e 40 GB de disco.',
      skip: 'Atenção: o [guia de instalação](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) não descreve login embutido e indica escuta em todas as interfaces de rede por padrão; alguns modelos têm licenças próprias, inclusive AGPL.',
    },
    {
      slug: 'fiftyone',
      role: 'Revisar datasets existentes',
      bestFor: 'Achar erros de anotação',
      why: '**FiftyOne serve para explorar datasets, comparar previsões e achar erros de anotação.** O [guia de anotação](https://docs.voxel51.com/user_guide/annotation.html) descreve a edição embutida como voltada a correções pontuais.',
      skip: 'Atenção: o rastreamento de uso vem ligado e pode ser desligado com FIFTYONE_DO_NOT_TRACK; a conexão com o CVAT aponta para um servidor hospedado se você não mudar.',
    },
    {
      slug: 'sleap',
      role: 'Rastreamento de poses de animais',
      bestFor: 'Vídeos de pesquisa comportamental',
      why: '**SLEAP rastreia poses de animais: você rotula alguns quadros, treina, prevê e corrige.** É gratuito sob a licença BSD-3-Clause-Clear, que não concede direitos de patente.',
      skip: 'Atenção: a instalação é pelo terminal e um ping de uso vem ligado, como mostra o [arquivo de preferências](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py).',
    },
    {
      slug: 'cellpose',
      role: 'Máscaras de células e núcleos',
      bestFor: 'Imagens de microscopia',
      why: '**Cellpose desenha máscaras de células e núcleos, permite corrigi-las numa janela e refina o modelo com suas correções.** Instala-se em Python e pede pelo menos 8 GB de RAM.',
      skip: 'Atenção: segundo a [página do projeto](https://github.com/MouseLand/cellpose), os modelos foram treinados com dados de licença não comercial; verifique isso antes de uso comercial.',
    },
  ],
  table: {
    title: 'As escolhas lado a lado',
    text: 'Sistemas, preço, licença e última atualização, lidos da ficha de cada app.',
  },
  how: {
    title: 'Como escolher',
    items: [
      '**Tipo de dado.** Imagem, vídeo, texto, áudio, 3D ou imagem científica reduzem logo a lista.',
      '**Pessoas.** Uma pessoa pode usar um programa de desktop; uma equipe precisa de contas e revisão.',
      '**Ajuda de modelos.** Pré-rótulos poupam cliques, mas uma pessoa precisa conferir.',
      '**Exportação.** O formato precisa combinar com a ferramenta de treino.',
    ],
  },
  all: {
    title: 'As {N} ferramentas de rotulagem desta lista',
    text: 'Entradas do diretório na categoria de rotulagem de dados. Entradas sem atualização recente trazem um aviso.',
  },
  method: {
    title: 'Como escolhemos',
    content: [
      'Uma escolha precisa de análise própria da PromptQuorum, rodar no seu computador ou servidor e ter atualização nos últimos três meses. São escolhas editoriais para tarefas diferentes, não um ranking medido.',
      'Os dados vêm da análise de cada app e das páginas do desenvolvedor que ela cita, conferidas até 2 de janeiro de 2027. A PromptQuorum não executou nem mediu essas ferramentas e não afirma nada sobre a qualidade dos rótulos ou a velocidade.',
    ],
  },
  mistakes: {
    title: 'Erros comuns',
    items: [
      '**Aceitar pré-rótulos sem conferir.** O rascunho de um modelo pode ter falhas que se repetem no conjunto inteiro.',
      '**Começar sem um guia.** Escreva o que cada classe significa antes do primeiro lote.',
      '**Rotular pessoas sem base.** Verifique regras de privacidade e consentimento para imagens, vozes e textos sobre pessoas. Esta página é informação geral, não consultoria jurídica.',
      '**Abrir um servidor de rotulagem na internet.** Mantenha-o atrás de login e atualizado. Isto não é consultoria de segurança.',
    ],
  },
  faq: {
    title: 'Perguntas frequentes',
    faqs: [
      {
        q: 'Meus dados ficam no meu computador?',
        a: 'Uma instalação local mantém os arquivos com você, mas algumas ferramentas enviam estatísticas ou se conectam a serviços configurados. Veja a nota de cada escolha.',
      },
      {
        q: 'Qual ferramenta serve para rotular texto?',
        a: 'O Label Studio é a escolha aqui para texto, junto com áudio e imagens.',
      },
      {
        q: 'Essas ferramentas são gratuitas?',
        a: 'Várias são de código aberto. A Labelme também vende um aplicativo independente e alguns projetos têm edições pagas. A tabela mostra preço e licença.',
      },
      {
        q: 'Preciso de placa de vídeo?',
        a: 'Para rotular à mão, em geral não. Pré-rótulos e treino ficam mais rápidos com uma.',
      },
      {
        q: 'Posso fazer ajuste fino com esses rótulos?',
        a: 'Sim, se o formato de exportação servir à ferramenta de treino e você tiver os direitos sobre os dados.',
      },
      {
        q: 'A PromptQuorum ganha dinheiro com estes links?',
        a: 'No momento da redação, a PromptQuorum não tem relação de afiliado com as ferramentas desta página, e nenhum link gera comissão.',
      },
    ],
  },
  sources: {
    title: 'Fontes',
    items: [
      'A análise de cada app e as páginas do desenvolvedor indicadas em cada escolha, conferidas até 2 de janeiro de 2027.',
      '[Diretório de apps de IA local da PromptQuorum](/directory): as fichas que esta página lê.',
    ],
  },
  related: {
    title: 'Leia também',
    items: [
      '[Ferramentas de treino e operação de LLMs locais, comparadas](/power-local-llm/local-llm-train-operate-compared): o que fazer com o dataset pronto.',
      '[Ajuste fino de LLMs locais com LoRA](/local-llms/fine-tuning-local-llms-lora): como o treino usa seus exemplos.',
      '[Diretório de apps de IA local](/directory): mais ferramentas de IA local.',
    ],
  },
  breadcrumbHome: 'Início',
  aboutTerms: [
    'Rotulagem de dados',
    'Anotação de imagens',
    'Datasets',
  ],
  labels: base.labels,
}
