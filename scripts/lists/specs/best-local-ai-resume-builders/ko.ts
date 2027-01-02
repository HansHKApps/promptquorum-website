import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/ko'

export const copy: ListCopy = {
  title: '로컬 AI 이력서 작성 도구 추천: 작성과 맞춤 수정에 좋은 3가지',
  seoTitle: '로컬 AI 이력서 도구 추천: Ollama 지원 3선',
  metaDescription: '로컬 모델로 이력서를 만들고 맞춤 수정하세요. Reactive Resume, Resume Matcher, Dossier를 용도, 플랫폼, 라이선스, 데이터 흐름으로 비교합니다.',
  twitterDescription: 'Ollama를 통해 로컬 모델로 쓸 수 있는 무료 이력서 도구 3가지와 선택 방법입니다.',
  intro: '이력서를 디자인하고 작성하려면 {app:reactive-resume}, 채용 공고마다 맞추려면 {app:resume-matcher}, 구직 활동 전체를 한곳에서 관리하려면 {app:dossier}를 선택합니다. 세 가지 모두 무료 오픈소스이며 Ollama를 통해 내 컴퓨터의 모델을 사용할 수 있습니다. 가격, 플랫폼, 라이선스, 마지막 업데이트는 각 앱의 디렉터리 기록에서 가져오며, 끝의 표에는 디렉터리의 이력서 도구 {N}개가 모두 실려 있습니다.',
  audience: '이력서나 자기소개서에 AI의 도움을 받되 글은 내 컴퓨터에 두고 싶은 구직자',
  readTime: '6분 읽기',
  primaryTerm: '로컬 AI 이력서 작성 도구',
  targetKeywords: ['로컬 ai 이력서 작성', 'ollama 이력서 도구', '자체 호스팅 이력서 작성', '오픈소스 ai 이력서', '클라우드 없는 무료 ai 이력서', '자기소개서 로컬 ai', '오프라인 이력서 작성'],
  leadAnswerBlock: '**대부분의 사용자에게 이력서를 작성하고 디자인하기에 가장 알맞은 로컬 AI 도구는 Reactive Resume입니다. 기본 이력서를 공고마다 맞추려면 Resume Matcher, 맞춤 수정과 자기소개서, 지원 관리를 함께 하려면 Dossier를 선택합니다.**',
  quickAnswer: {
    question: '가장 좋은 로컬 AI 이력서 작성 도구는 무엇입니까?',
    answer: '이력서 자체를 만들 때는 템플릿과 PDF·Word 내보내기를 갖춘 Reactive Resume를 추천합니다. 공고에 맞춘 수정은 Resume Matcher, 구직 활동 전체 관리는 Dossier입니다. 모두 Ollama를 통해 로컬 모델을 사용할 수 있습니다.',
    bullets: [
      '작성과 디자인: Reactive Resume(무료, MIT, 온라인·iOS·Android·자체 호스팅).',
      '공고별 맞춤: Resume Matcher(무료, Apache-2.0, 직접 실행).',
      '구직 관리: Dossier(무료, AGPL-3.0, Windows·Linux·자체 호스팅).',
      '글을 내 컴퓨터에 두려면 직접 실행하고 로컬 모델을 연결합니다.',
    ],
  },
  tldr: {
    title: '핵심 내용',
    one: 'Reactive Resume는 이력서를 만들고, Resume Matcher는 공고에 맞추며, Dossier는 구직 활동 전체를 관리합니다. 세 가지 모두 로컬 모델을 사용할 수 있습니다.',
    plain: '로컬 AI 이력서 도구는 내 컴퓨터에서 실행되는 언어 모델로 이력서 작성과 수정을 돕습니다. 글을 클라우드 AI 서비스로 보낼 필요가 없습니다. 다만 앱을 직접 실행하고 로컬 모델을 연결한 경우에 한합니다.',
    items: [
      '작성, 템플릿, 내보내기: {app:reactive-resume}.',
      '기본 이력서 하나와 공고별 맞춤본: {app:resume-matcher}.',
      '맞춤 문서와 지원 현황 관리: {app:dossier}.',
      '클라우드 제공업체를 쓰면 이력서 글이 그 업체로 전송됩니다.',
    ],
  },
  which: {
    title: '용도별 선택',
    text: '**시간이 가장 많이 드는 작업을 기준으로 고릅니다.** 각 줄은 먼저 써 볼 앱입니다.',
    items: [
      '**보기 좋은 이력서를 처음부터 만들기:** {app:reactive-resume}.',
      '**기존 이력서를 여러 공고에 맞추기:** {app:resume-matcher}.',
      '**공고, 문서, 지원 상태를 함께 관리하기:** {app:dossier}.',
      '**서버 없이 브라우저나 휴대전화에서 쓰기:** {app:reactive-resume}는 호스팅 서비스를 제공하며 문서는 운영자의 서버에 저장됩니다.',
      '**한국어 화면으로 쓰기:** {app:resume-matcher}의 공식 저장소는 한국어 화면을 제공한다고 안내합니다. 국내 채용 양식에 맞는지는 내보낸 결과로 확인하십시오.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: '템플릿을 갖춘 이력서·자기소개서 작성 도구',
      bestFor: '이력서 작성과 디자인',
      why: '**Reactive Resume는 MIT 라이선스의 무료 이력서·자기소개서 작성 도구입니다.** [README](https://github.com/reactive-resume/reactive-resume)에는 실시간 PDF 미리보기, 템플릿 18종, PDF·Word·Markdown·JSON 내보내기, 채용 공고 키워드 점검, 지원 현황 관리가 나와 있습니다. AI 어시스턴트는 선택 사항이며 Ollama 등 직접 연결한 제공업체를 사용합니다.',
      skip: 'AI가 내장된 도구를 원하면 맞지 않습니다. 모델은 직접 연결해야 합니다. 로컬로 쓰려면 자체 호스팅하십시오. [개인정보 처리방침](https://docs.rxresu.me/legal/privacy-policy)(2026년 12월 23일 확인)은 계정과 문서를 저장하는 호스팅 서비스를 설명합니다.',
    },
    {
      slug: 'resume-matcher',
      role: '공고마다 이력서 맞추기',
      bestFor: '여러 공고에 맞춤 수정',
      why: '**Resume Matcher는 지원할 때마다 기본 이력서의 사본을 다시 씁니다.** [저장소](https://github.com/srbhr/Resume-Matcher)에 따르면 자기소개서 작성과 PDF 내보내기도 지원합니다. [1.4.0 릴리스 노트](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)는 숫자, 이름, 도구, 기술이 추가되거나 빠진 수정안을 버리는 사실 확인을 설명합니다.',
      skip: 'Docker나 소스 실행을 원하지 않으면 맞지 않습니다. [개발사 글](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)(2027년 1월 2일 확인)에 따르면 내용은 내 컴퓨터에 암호화 없이 저장되며, 클라우드 제공업체를 쓰면 연락처를 포함한 이력서 전체가 전송됩니다.',
    },
    {
      slug: 'dossier',
      role: '맞춤 문서를 지원하는 구직 작업 공간',
      bestFor: '구직 활동 전체 관리',
      why: '**Dossier는 맞춤 이력서와 자기소개서 초안을 만들고 지원 현황을 관리합니다.** [프로젝트 설명](https://github.com/AienTech/dossier)에 따르면 공고 요건 중 프로필이 충족하는 항목을 보여 주고, 프로필에 있는 사실만으로 초안을 작성합니다. Ollama와 LM Studio를 지원합니다.',
      skip: 'Mac 데스크톱 앱이나 한국어 화면이 필요하면 맞지 않습니다. 데스크톱 앱은 Windows와 Linux용이며 화면은 영어입니다. 호스팅 모델을 쓰면 [이력서를 가져올 때 파일의 전체 글이 전송됩니다](https://github.com/AienTech/dossier/blob/main/PRIVACY.md).',
    },
  ],
  table: { title: '추천 3가지 비교', text: ref.table.text },
  how: {
    title: '선택 방법',
    items: [
      '**글이 어디까지 나가도 되는지 정합니다.** 완전히 로컬로 쓰려면 앱을 직접 실행하고 Ollama 등 로컬 서버를 연결합니다.',
      '**컴퓨터 사양을 확인합니다.** [Dossier의 제공업체 안내](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)는 메모리 약 6 GB가 필요한 7B 모델을 제안하며, 제안이 아직 측정되지 않았다고 밝힙니다.',
      '**필요한 내보내기 형식을 확인합니다.** 일부 지원 양식은 PDF가 아닌 Word를 요구합니다.',
      '**AI의 수정 사항을 모두 읽습니다.** 보내기 전에 날짜, 회사, 수치, 기술을 확인합니다.',
    ],
  },
  all: { title: '디렉터리의 모든 이력서 도구', text: '표에는 PromptQuorum 리뷰가 있는 이력서 도구 {N}개가 알파벳순으로 실려 있습니다.' },
  method: {
    title: ref.method.title,
    content: [
      '가격, 라이선스, 플랫폼, 실행 위치, 마지막 업데이트 날짜는 각 앱의 디렉터리 기록에 한 번만 저장됩니다. 이 페이지는 그곳에서 읽어 옵니다.',
      '추천은 각 개발사의 웹사이트, README, 문서를 따르며 각 앱이 목적으로 하는 작업을 기준으로 골랐습니다. PromptQuorum은 이 앱들을 설치하거나 시험하지 않았으므로 글의 품질, 채용 시스템 결과, 속도에 대해 어떤 주장도 하지 않습니다.',
      'PromptQuorum 자체 리뷰가 있는 앱만 실립니다. 추천끼리는 순위를 매기지 않습니다.',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**무료 앱이면 로컬 모델이라고 생각하기.** 글이 어디로 가는지는 연결한 모델이 결정합니다.',
      '**AI가 쓴 글을 읽지 않고 보내기.** 모델이 사실이 아닌 기술이나 수치를 넣을 수 있습니다.',
      '**자체 호스팅 도구를 인터넷에 공개하기.** [1.4.0 노트](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)에 따르면 Resume Matcher에는 로그인 기능이 없습니다. 내 컴퓨터에서만 사용하십시오.',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: '가장 좋은 로컬 AI 이력서 작성 도구는 무엇입니까?', a: '작성과 디자인은 Reactive Resume, 공고별 맞춤은 Resume Matcher, 구직 관리는 Dossier입니다. 어떤 작업이 가장 필요한지에 따라 고릅니다.' },
      { q: '클라우드에 올리지 않고 AI로 이력서를 쓸 수 있습니까?', a: '네. 이 앱 중 하나를 내 컴퓨터나 서버에서 실행하고 Ollama 등의 로컬 모델을 연결하면 됩니다. 클라우드 제공업체나 호스팅 서비스를 쓰면 글이 컴퓨터 밖으로 나갑니다.' },
      { q: '이 이력서 도구들은 무료입니까?', a: '세 가지 모두 무료 오픈소스로 기록되어 있습니다. 서버 운영이나 유료 AI 제공업체 이용에는 비용이 들 수 있습니다.' },
      { q: '어떤 로컬 모델이 필요합니까?', a: 'Resume Matcher 개발사는 Ollama 선택지 중 하나로 Llama 3.2를 안내하고, Dossier 안내는 메모리 약 6 GB의 qwen2.5:7b를 제안합니다. 둘 다 PromptQuorum이 시험한 최소 사양은 아닙니다.' },
      { q: 'AI로 만든 이력서는 채용 시스템을 통과합니까?', a: '어떤 도구도 약속할 수 없습니다. 키워드 점검은 이력서와 공고의 차이를 보여 줄 뿐이며 결정은 채용하는 쪽이 합니다.' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[Reactive Resume README](https://github.com/reactive-resume/reactive-resume): 기능, 라이선스, AI 제공업체.',
      '[Resume Matcher 저장소](https://github.com/srbhr/Resume-Matcher): 기능, 설치, 라이선스.',
      '[Dossier 저장소](https://github.com/AienTech/dossier): 기능, 플랫폼, 개인정보 안내.',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[로컬 AI 글쓰기·이메일·문서 도구 비교](/power-local-llm/local-ai-writing-document-apps-compared): 기능 비교표.',
      '[Reactive Resume 리뷰](/power-local-llm/reactive-resume-review): 설치, 개인정보, 한계.',
      '[Resume Matcher 리뷰](/power-local-llm/resume-matcher-review): 데이터 흐름과 설치.',
      '[Dossier 리뷰](/power-local-llm/dossier-review): 설치 전 확인 사항.',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['이력서', '로컬 AI', 'Ollama'],
  labels: ref.labels,
}
