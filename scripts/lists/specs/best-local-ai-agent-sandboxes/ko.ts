import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ko'

export const copy: ListCopy = {
  title: '로컬 AI 에이전트 샌드박스 추천: 내 컴퓨터에서 분명한 경계 세우기',
  seoTitle: '로컬 AI 에이전트 샌드박스 추천: 내 컴퓨터 보호',
  metaDescription: 'AI 에이전트에 분명한 경계를 세우세요. nono, Agent Safehouse, sandboxd, ToolHive를 지원 시스템, 라이선스, 격리 방식, 최근 업데이트로 비교합니다.',
  twitterDescription: '내 컴퓨터에서 AI 에이전트와 도구 서버에 제한을 두는 도구 4가지를 지원 시스템, 라이선스, 개발사가 밝힌 한계와 함께 정리했습니다.',
  intro: '내 컴퓨터에서 AI 에이전트에 제한을 두는 주요 방법은 네 가지 도구로 살펴볼 수 있습니다. {app:nono}, {app:agent-safehouse}, {app:sandboxd}, {app:toolhive}입니다. 두 개는 이미 쓰는 에이전트를 감싸고, 하나는 에이전트 작업을 컨테이너에서 실행하며, 하나는 에이전트가 호출하는 도구 서버를 컨테이너에 넣습니다. 끝의 표에는 이 목록의 항목 {N}개가 모두 있습니다.',
  audience: '자신의 컴퓨터나 서버에서 AI 에이전트에게 명령 실행이나 도구 호출을 맡기는 사용자',
  readTime: '6분 읽기',
  primaryTerm: 'AI 에이전트 샌드박스',
  targetKeywords: ['ai 에이전트 샌드박스', '로컬 ai 샌드박스', 'claude code 맥 샌드박스', '코딩 에이전트 격리', 'mcp 서버 컨테이너 격리', '오픈소스 에이전트 샌드박스'],
  leadAnswerBlock: '**이미 쓰는 코딩 에이전트를 가두려면 Mac이나 Linux에서는 nono, Mac에서는 Agent Safehouse로 시작하세요.** 에이전트 작업을 컨테이너에서 돌리려면 sandboxd, MCP 도구 서버에는 ToolHive가 맞습니다.',
  quickAnswer: {
    question: 'AI 에이전트를 위한 가장 좋은 로컬 샌드박스는 무엇입니까?',
    answer: '무엇을 가두려는지에 따라 다릅니다. nono와 Agent Safehouse는 기존 에이전트를 감싸고, sandboxd는 작업과 앱 빌드를 컨테이너에서 실행하며, ToolHive는 MCP 서버를 컨테이너에서 실행합니다.',
    bullets: [
      'Mac이나 Linux에서 네트워크 규칙과 키 프록시가 필요하면: nono.',
      '모두 차단에서 시작하는 Mac용 단일 스크립트: Agent Safehouse.',
      '작업과 앱 빌드를 분리된 컨테이너에서: sandboxd.',
      'MCP 도구 서버를 컨테이너에서: ToolHive.',
    ],
  },
  tldr: {
    title: '핵심 내용',
    one: 'AI 에이전트와 도구 서버의 접근 범위를 제한하는 도구 4가지를 방식, 시스템, 라이선스로 골랐습니다.',
    plain: '샌드박스는 프로그램 둘레의 울타리입니다. 사용할 폴더, 사이트, 키를 정하면 운영체제나 컨테이너가 이를 강제합니다. 피해를 줄여 주지만 위험한 에이전트를 안전하게 만들지는 않으므로 무엇이 열려 있는지 확인해야 합니다.',
    items: [
      '기존 에이전트를 감싸는 도구: {app:nono}, {app:agent-safehouse}.',
      '에이전트 작업용 컨테이너: {app:sandboxd}. 도구 서버용 컨테이너: {app:toolhive}.',
      '어떤 샌드박스든 믿고 쓰기 전에 네트워크 기본 설정을 확인하세요.',
      'PromptQuorum은 이 도구들을 실행하거나 감사하지 않았습니다.',
    ],
  },
  which: {
    title: '내 환경에 맞는 샌드박스',
    text: '무엇을 가둘지부터 정하십시오.',
    items: [
      'Linux 터미널의 코딩 에이전트: {app:nono}.',
      'Mac의 코딩 에이전트나 데스크톱 클라이언트: {app:agent-safehouse} 또는 {app:nono}.',
      '서버에서 예약 실행하는 에이전트와 작은 앱 빌드: {app:sandboxd}.',
      'AI 클라이언트용 외부 MCP 서버: {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: '커널에서 파일·네트워크·키를 통제', bestFor: 'Mac·Linux의 에이전트',
      why: '**nono는 Apache 2.0 라이선스의 샌드박스로, 명령을 감싸고 파일과 네트워크 규칙을 운영체제 커널에서 적용합니다.** [문서](https://github.com/nolabs-ai/nono)에는 macOS, Linux, WSL2를 통한 Windows, API 키를 밖에 두는 프록시, 세션 기록, 파일 변경 되돌리기가 설명되어 있습니다.',
      skip: '유의할 점: `--block-net`이나 도메인 목록을 지정하기 전까지 네트워크는 열려 있으며, [보안 모델](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx)은 nono가 가상 머신이 아니라고 밝힙니다.' },
    { slug: 'agent-safehouse', role: '모두 차단에서 시작하는 Mac 스크립트', bestFor: 'Mac의 가벼운 설정',
      why: '**Agent Safehouse는 무료 Apache 2.0 스크립트로, [공식 사이트](https://agent-safehouse.dev)에 따르면 모두 차단에서 시작하는 macOS 샌드박스에서 코딩 에이전트를 실행합니다.** Claude Code, Codex, OpenCode, Aider, Goose, Gemini CLI용 프로필이 있고 Homebrew로 설치합니다.',
      skip: '유의할 점: macOS 전용이고 네트워크는 기본으로 열려 있으며, [README](https://github.com/eugene1g/agent-safehouse)는 완벽한 보안 경계가 아니라 방어를 강화하는 층이라고 설명합니다.' },
    { slug: 'sandboxd', role: '에이전트 작업과 앱을 위한 컨테이너', bestFor: '자체 호스팅 에이전트 서버',
      why: '**sandboxd는 MIT 라이선스 엔진으로, [저장소](https://github.com/tastyeffectco/sandboxd)에 따르면 각 작업과 앱을 내 컴퓨터의 개별 컨테이너에서 실행합니다.** 웹 콘솔, 예약 에이전트, 샌드박스 밖에서 모델 키를 붙이는 프록시를 제공합니다.',
      skip: '유의할 점: Docker 소켓을 마운트하며, 프로젝트는 API 인증이 기본으로 꺼져 있고 격리는 컨테이너 방식이며 외부 통신이 열려 있다고 밝힙니다.' },
    { slug: 'toolhive', role: '에이전트가 부르는 MCP 서버용 컨테이너', bestFor: '도구 서버 격리',
      why: '**ToolHive는 Stacklok의 Apache 2.0 도구로, MCP 서버를 각각 컨테이너에서 실행해 AI 클라이언트에 연결합니다.** [문서](https://docs.stacklok.com/toolhive/guides-ui/network-isolation)에 따르면 로컬 서버는 네트워크 격리가 기본으로 켜져 있고 HTTP와 HTTPS 통신이 대상입니다.',
      skip: '유의할 점: 에이전트가 아니라 도구 서버를 격리하며, Docker나 Podman 같은 런타임이 필요하고, [데스크톱 앱 README](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry)에 따르면 오류 원격 전송은 끄기 전까지 켜져 있습니다.' },
  ],
  table: { title: '추천 도구 비교', text: '지원 시스템, 가격, 라이선스, 최근 업데이트는 각 도구의 디렉터리 기록에서 가져옵니다.' },
  how: {
    title: '고르는 방법',
    items: [
      '**가두는 대상.** 에이전트 자체, 작업 전체, 또는 도구 서버만.',
      '**네트워크 기본값.** 믿고 쓰기 전에 외부 통신이 차단인지 허용인지 확인합니다.',
      '**키.** 에이전트가 API 키를 읽을 수 있는지, 프록시로만 쓰는지 확인합니다.',
      '**경계의 강도.** 프로세스 규칙과 컨테이너는 가상 머신보다 가볍고 격리가 약합니다.',
    ],
  },
  all: { title: '이 목록의 샌드박스 도구 {N}개 전체', text: '디렉터리에서 sandboxing으로 분류된 항목과 도구 서버용 ToolHive입니다. 최근 업데이트가 없는 항목에는 경고가 붙습니다.' },
  method: {
    title: '선정 방법',
    content: [
      '선정 조건은 PromptQuorum의 개별 리뷰가 있고, 내 컴퓨터에서 에이전트나 도구의 접근 범위를 제한하는 방법이 문서에 있으며, 최근 3개월 안에 업데이트가 있는 것입니다. 용도별 편집 선정이며 측정 순위가 아닙니다.',
      '정보는 각 도구의 리뷰와 그 안에 연결된 개발사 페이지를 2026년 12월 25일부터 2027년 1월 2일 사이에 확인한 것입니다. PromptQuorum은 이 도구들을 실행하거나 공격 시험, 감사하지 않았으므로 샌드박스의 강도는 평가하지 않습니다.',
    ],
  },
  mistakes: {
    title: '흔한 실수',
    items: [
      '**네트워크가 막혔다고 가정하기.** 제한하기 전까지 외부 통신을 허용하는 도구가 있습니다.',
      '**홈 폴더 전체를 허용하기.** 작업에 필요한 프로젝트 폴더만 여십시오.',
      '**샌드박스를 보증으로 여기기.** 문제의 범위를 좁힐 뿐이며 백업과 변경 검토는 계속 필요합니다.',
      '**접근 통제 없이 에이전트 서버를 네트워크에 노출하기.** 먼저 인증을 켜십시오. 이 페이지는 일반 정보이며 보안 자문이 아닙니다.',
    ],
  },
  faq: {
    title: '자주 묻는 질문',
    faqs: [
      { q: '로컬 모델에도 샌드박스가 필요합니까?', a: '샌드박스는 모델 위치가 아니라 에이전트가 할 수 있는 일을 다룹니다. 로컬 모델을 쓰는 에이전트도 파일을 지우거나 사이트에 접속할 수 있습니다.' },
      { q: '컨테이너는 가상 머신만큼 강합니까?', a: '아닙니다. 컨테이너는 호스트 커널을 공유합니다. 자체 커널을 가진 가상 머신이 더 강한 경계입니다.' },
      { q: 'Windows에서 되는 것은 무엇입니까?', a: 'ToolHive는 Windows 데스크톱 앱이 있고, sandboxd는 Windows 미리보기 버전을 제공하며, nono는 WSL2에서 동작합니다. Agent Safehouse는 macOS용입니다.' },
      { q: '무료입니까?', a: 'nono와 Agent Safehouse는 무료로 등록되어 있습니다. sandboxd와 ToolHive는 오픈소스 핵심 외에 유료 서비스가 있는 프리미엄 방식입니다.' },
      { q: '이 도구에 AI 모델이 들어 있습니까?', a: 'nono와 Agent Safehouse는 이미 가진 에이전트를 감쌉니다. sandboxd와 ToolHive는 직접 설정하거나 고른 모델 또는 클라이언트에 연결합니다.' },
      { q: 'PromptQuorum은 이 링크로 수익을 얻습니까?', a: '작성 시점 기준으로 이 페이지의 도구와 제휴 관계가 없으며, 어떤 링크도 수수료를 만들지 않습니다.' },
    ],
  },
  sources: {
    title: '출처',
    items: [
      '각 도구의 리뷰와 추천 항목에 연결한 개발사 페이지(2026년 12월 25일~2027년 1월 2일 확인).',
      '[PromptQuorum 로컬 AI 앱 디렉터리](/directory): 이 페이지가 읽는 기록.',
    ],
  },
  related: {
    title: '함께 읽기',
    items: [
      '[로컬 AI 에이전트 비교](/power-local-llm/local-ai-agents-compared): 가두고 싶을 수 있는 에이전트.',
      '[로컬 터미널 코딩 에이전트 추천](/power-local-llm/best-local-terminal-coding-agents): 터미널에서 쓰는 코딩 에이전트.',
      '[로컬 MCP 서버 추천](/power-local-llm/best-local-mcp-servers): AI 클라이언트용 도구 서버.',
    ],
  },
  breadcrumbHome: '홈',
  aboutTerms: ['AI 에이전트', '샌드박스', '로컬 AI'],
  labels: base.labels,
}
