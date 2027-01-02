import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ko'

export const copy: ListCopy = {
  title: '로컬 LLM용 GPU 모니터 추천: 하드웨어가 하는 일을 한눈에',
  seoTitle: '로컬 LLM용 GPU·시스템 부하 모니터 추천과 비교',
  metaDescription: '로컬 모델 실행 중 GPU와 메모리 사용량을 확인하세요. SiliconScope, LLM Radar, 1Panel을 지원 시스템, 가격, 라이선스, 최근 업데이트로 비교합니다.',
  twitterDescription: '로컬 LLM의 GPU, 메모리, 시스템 부하를 보여 주는 앱 3가지. Apple Silicon Mac과 Linux 서버용이며 가격과 라이선스를 함께 정리했습니다.',
  intro: '디렉터리의 앱 세 가지는 로컬 모델이 실행되는 동안 하드웨어가 하는 일을 보여 줍니다. {app:siliconscope}, {app:llm-radar}, {app:1panel}입니다. 두 개는 Apple Silicon Mac용이고 하나는 Linux 서버용 웹 패널입니다. Mac 앱은 모델을 직접 실행하지 않으며, 서버 패널은 모델을 실행하는 프로그램을 설치합니다. 끝의 표에는 이 목록의 항목 {N}개가 모두 있습니다.',
  audience: '로컬 LLM을 실행하며 GPU, 메모리, 시스템 부하를 확인하려는 사용자',
  readTime: '5분 읽기',
  primaryTerm: '로컬 LLM GPU 모니터',
  targetKeywords: [
    '로컬 llm gpu 모니터',
    'llm vram 확인',
    '맥 gpu 모니터 ollama',
    'apple silicon llm 모니터',
    'linux 서버 nvidia gpu 모니터링 ollama',
    '맥 모델 메모리 사용량',
    '로컬 ai 시스템 모니터',
  ],
  leadAnswerBlock: '**Apple Silicon Mac에서는 칩과 메모리 수치를 보려면 SiliconScope, 모델을 잡고 있는 앱을 보려면 LLM Radar로 시작하세요.** NVIDIA 카드가 있는 Linux 서버에서는 1Panel이 GPU 사용량을 브라우저에 보여 줍니다.',
  quickAnswer: {
    question: '로컬 LLM을 돌릴 때 GPU를 감시하기에 가장 좋은 앱은 무엇입니까?',
    answer: '컴퓨터에 따라 다릅니다. SiliconScope는 Apple Silicon Mac의 칩을 읽고, LLM Radar는 어떤 Mac 앱이 모델을 메모리에 두고 있는지 보여 주며, 1Panel은 Linux 서버의 NVIDIA GPU를 표시합니다.',
    bullets: [
      'Mac의 메모리 대역폭, 연산, 발열, 전력: SiliconScope.',
      'Mac에서 어떤 앱이 어떤 모델을 잡고 있는지: LLM Radar.',
      'Ollama를 쓰는 Linux 서버의 웹 패널: 1Panel.',
      '여러 대를 한 창에서: 에이전트를 함께 쓰는 SiliconScope.',
    ],
  },
  tldr: {
    title: '핵심 내용',
    one: '로컬 AI의 하드웨어 부하를 보여 주는 앱 3가지를 지원 시스템과 측정 항목으로 골랐습니다.',
    plain: '로컬 모델은 메모리에 들어가야 하고 칩이 계산해야 합니다. 모니터는 메모리가 얼마나 찼는지, GPU가 얼마나 바쁜지, 기기가 얼마나 뜨거운지 보여 주어 알맞은 모델 크기를 고르게 합니다.',
    items: [
      'Apple Silicon 수치: {app:siliconscope}.',
      'Mac의 앱별 로드된 모델: {app:llm-radar}.',
      'GPU 페이지가 있는 Linux 서버 패널: {app:1panel}.',
      'PromptQuorum은 이 앱들을 실행하거나 측정하지 않았습니다.',
    ],
  },
  which: {
    title: '내 컴퓨터에 맞는 모니터',
    text: '모델을 실행하는 컴퓨터부터 따져 보십시오.',
    items: [
      '모델이 느리게 느껴지는 Apple Silicon Mac: {app:siliconscope}.',
      '여러 앱이 모델을 불러오는 Mac: {app:llm-radar}.',
      '브라우저로 관리하는 Linux 서버: {app:1panel}.',
      'Mac에서 Linux GPU 장비 보기: 에이전트를 쓰는 {app:siliconscope}.',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Apple Silicon의 칩·메모리·발열 수치',
      bestFor: '모델의 제약 요인 파악',
      why: '**SiliconScope는 MIT 라이선스의 무료 Mac 모니터로, [README](https://github.com/kennss/SiliconScope)에 CPU, GPU, Neural Engine, 메모리 대역폭, 전력, 온도 수치가 안내되어 있습니다.** 로컬 AI용 카드는 일하는 연산부와 로드된 모델을 알려 주며, 작은 에이전트로 Linux NVIDIA 장비나 다른 Mac의 정보도 받을 수 있습니다.',
      skip: '유의할 점: 전체 기능 앱은 Apple Silicon의 macOS 14 이상이 필요하고 Apple의 비공개 인터페이스를 읽으므로, macOS 업데이트로 표시가 달라질 수 있습니다.',
    },
    {
      slug: 'llm-radar',
      role: '모델을 잡고 있는 Mac 앱 확인',
      bestFor: '잊힌 모델 찾기',
      why: '**LLM Radar는 Mac 메뉴 막대 앱으로, [개발사](https://llm-radar-eta.vercel.app)에 따르면 어떤 로컬 AI 앱이 모델을 잡고 있는지, 각각 메모리를 얼마나 쓰고 얼마나 쉬고 있는지 보여 줍니다.** 모니터링은 무료이며, 한 번 결제하는 Pro 라이선스로 모델 파일 삭제가 추가됩니다.',
      skip: '유의할 점: 소스가 공개되어 있지 않으며, [개인정보 처리방침](https://llm-radar-eta.vercel.app/#privacy)에 따르면 사용 통계와 충돌 보고는 끄기 전까지 켜져 있습니다.',
    },
    {
      slug: '1panel',
      role: 'Linux 서버 패널의 GPU 페이지',
      bestFor: '브라우저로 NVIDIA 서버 확인',
      why: '**1Panel은 GPL-3.0 라이선스의 Linux 서버 패널로, [GPU 페이지](https://1panel.pro/docs/v2/user_manual/ai/gpu/)가 nvidia-smi로 읽은 NVIDIA 카드를 표시합니다.** 같은 패널에서 Ollama를 설치하고 모델과 컨테이너를 관리합니다.',
      skip: '유의할 점: 본격적인 서버 패널이라 로그인하면 서버에 접근할 수 있습니다. 최신 상태로 두고 인터넷에 그대로 열지 마십시오. 일부 AI 기능은 유료 에디션이 필요합니다.',
    },
  ],
  table: {
    title: '추천 앱 비교',
    text: '지원 시스템, 가격, 라이선스, 최근 업데이트는 각 앱의 디렉터리 기록에서 가져옵니다.',
  },
  how: {
    title: '고르는 방법',
    items: [
      '**시스템.** 두 개는 Apple Silicon Mac용이고 하나는 Linux 서버용입니다.',
      '**알고 싶은 것.** 칩 수치, 로드된 모델 목록, 서버 현황 중에서 정합니다.',
      '**보는 위치.** 메뉴 막대, 데스크톱 창, 다른 컴퓨터의 브라우저.',
      '**데이터.** 앱이 무엇을 보내고 무엇을 끌 수 있는지 확인합니다.',
    ],
  },
  all: {
    title: '이 목록의 모니터링 앱 {N}개 전체',
    text: '디렉터리에서 GPU 모니터링으로 분류된 항목입니다. 최근 업데이트가 없는 항목에는 경고가 붙습니다.',
  },
  method: {
    title: '선정 방법',
    content: [
      '선정 조건은 PromptQuorum의 개별 리뷰가 있고, GPU 또는 모델 메모리 사용을 보여 주는 방법이 문서에 있으며, 최근 3개월 안에 업데이트가 있는 것입니다. 컴퓨터 유형별 편집 선정이며 측정 순위가 아닙니다.',
      '정보는 각 앱의 리뷰와 그 안에 연결된 개발사 페이지를 2026년 12월 17일부터 2027년 1월 2일 사이에 확인한 것입니다. PromptQuorum은 이 앱들을 실행하지 않았으므로 수치의 정확도는 평가하지 않습니다.',
    ],
  },
  mistakes: {
    title: '흔한 실수',
    items: [
      '**GPU 사용률만 보기.** GPU가 한가해 보여도 메모리 용량과 대역폭이 모델의 발목을 잡을 수 있습니다.',
      '**불러온 모델을 잊기.** 대화를 끝낸 뒤에도 모델이 메모리에 남을 수 있습니다.',
      '**겨우 들어가는 모델 불러오기.** 컨텍스트와 운영체제를 위한 여유를 두십시오.',
      '**서버 패널을 인터넷에 열어 두기.** 먼저 접근을 제한하십시오. 이 페이지는 일반 정보이며 보안 자문이 아닙니다.',
    ],
  },
  faq: {
    title: '자주 묻는 질문',
    faqs: [
      {
        q: '로컬 모델을 돌리려면 모니터가 꼭 필요합니까?',
        a: '아닙니다. 모델이 느리거나 들어가지 않는 이유와 어떤 프로그램이 메모리를 쓰는지 확인하는 데 도움이 됩니다.',
      },
      {
        q: 'Windows에서는 어떻습니까?',
        a: '여기 선정한 앱은 Mac과 Linux 서버용입니다. 문서에 따르면 SiliconScope의 에이전트는 더 적은 항목으로 Windows PC의 정보도 보낼 수 있습니다.',
      },
      {
        q: '무료입니까?',
        a: 'SiliconScope는 무료로 등록되어 있습니다. LLM Radar와 1Panel은 무료 모니터링 외에 유료 기능이 있는 프리미엄 방식입니다.',
      },
      {
        q: '모니터에 AI 모델이 들어 있습니까?',
        a: 'SiliconScope와 LLM Radar는 다른 앱이 실행하는 모델을 지켜봅니다. 1Panel은 모델을 실행하는 Ollama 같은 프로그램을 설치하고 관리합니다.',
      },
      {
        q: '모델에는 메모리가 얼마나 필요합니까?',
        a: '모델 크기와 양자화에 따라 다릅니다. 모니터는 로드된 모델이 내 컴퓨터에서 실제로 쓰는 양을 보여 줍니다.',
      },
      {
        q: 'PromptQuorum은 이 링크로 수익을 얻습니까?',
        a: '작성 시점 기준으로 이 페이지의 앱과 제휴 관계가 없으며, 어떤 링크도 수수료를 만들지 않습니다.',
      },
    ],
  },
  sources: {
    title: '출처',
    items: [
      '각 앱의 리뷰와 추천 항목에 연결한 개발사 페이지(2026년 12월 17일~2027년 1월 2일 확인).',
      '[PromptQuorum 로컬 AI 앱 디렉터리](/directory): 이 페이지가 읽는 기록.',
    ],
  },
  related: {
    title: '함께 읽기',
    items: [
      '[로컬 LLM 실행·서빙 도구 비교](/power-local-llm/local-llm-run-serve-compared): 부하를 지켜볼 프로그램.',
      '[로컬 추론 엔진 추천](/power-local-llm/best-local-inference-engines): 모델을 실행하는 부분.',
      '[로컬 AI 앱 디렉터리](/directory): 더 많은 로컬 AI 도구.',
    ],
  },
  breadcrumbHome: '홈',
  aboutTerms: [
    'GPU 모니터링',
    '로컬 LLM',
    'VRAM',
  ],
  labels: base.labels,
}
