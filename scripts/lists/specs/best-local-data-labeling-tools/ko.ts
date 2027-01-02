import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/ko'

export const copy: ListCopy = {
  title: '로컬 데이터 라벨링 도구 추천: 내 컴퓨터에서 데이터셋 만들기',
  seoTitle: '로컬 데이터 라벨링 도구 추천: 내 컴퓨터에서 작업',
  metaDescription: '내 컴퓨터에서 데이터를 라벨링하세요. Labelme, X-AnyLabeling, Label Studio, CVAT 등을 데이터 유형, 팀 사용, 시스템, 가격, 라이선스로 비교합니다.',
  twitterDescription: '내 컴퓨터나 서버에서 돌아가는 라벨링 도구. 이미지, 영상, 텍스트, 음성, 세포, 동물 자세를 지원하며 가격과 라이선스를 함께 정리했습니다.',
  intro: '이 도구들은 직접 관리하는 하드웨어에서 데이터에 주석을 달게 해 줍니다. 모델을 학습하거나 검증하는 첫 단계입니다. 1인용 데스크톱 작업({app:labelme}, {app:x-anylabeling}), 팀 서버({app:cvat}, {app:label-studio}, {app:geti}), 데이터셋 점검({app:fiftyone}), 연구 이미지({app:sleap}, {app:cellpose})를 골랐습니다. 끝의 표에는 이 목록의 항목 {N}개가 모두 있습니다.',
  audience: '데이터셋을 만들거나 정리하면서 데이터를 자기 기기에 두려는 사용자',
  readTime: '6분 읽기',
  primaryTerm: '로컬 데이터 라벨링 도구',
  targetKeywords: [
    '로컬 데이터 라벨링 도구',
    '셀프 호스팅 어노테이션 도구',
    '오프라인 이미지 라벨링',
    '오픈 소스 이미지 라벨링',
    'label studio 대안 셀프 호스팅',
    '로컬 ai 데이터셋 만들기',
    '셀프 호스팅 영상 어노테이션',
  ],
  leadAnswerBlock: '**혼자 이미지를 라벨링한다면 Labelme나 X-AnyLabeling으로 시작하세요.** 팀은 CVAT, 텍스트와 음성, 이미지를 한곳에서 다루려면 Label Studio가 맞습니다.',
  quickAnswer: {
    question: '로컬에서 쓰는 데이터 라벨링 도구 가운데 무엇이 가장 좋습니까?',
    answer: '데이터와 인원에 따라 다릅니다. 혼자 이미지를 다루면 Labelme나 X-AnyLabeling, 이미지·영상 팀은 CVAT, 텍스트·음성·이미지를 한 서버에서 다루려면 Label Studio입니다.',
    bullets: [
      '1인 데스크톱 이미지 라벨링: Labelme 또는 X-AnyLabeling.',
      '검수 단계가 있는 이미지·영상 팀: CVAT.',
      '텍스트, 음성, 이미지, 시계열: Label Studio.',
      '세포나 동물 자세: Cellpose 또는 SLEAP.',
    ],
  },
  tldr: {
    title: '핵심 내용',
    one: '로컬 라벨링 도구는 데이터 유형, 팀 규모, 원하는 모델 지원 수준으로 고릅니다.',
    plain: '모델을 가르치려면 데이터에 무엇이 있는지 누군가 표시해야 합니다. 물체에 상자를 치거나 문장에 분류를 붙이는 식입니다. 이 도구들은 그 작업을 내 컴퓨터나 서버에서 합니다.',
    items: [
      '1인, 이미지: {app:labelme} 또는 {app:x-anylabeling}.',
      '팀: {app:cvat}, {app:label-studio} 또는 {app:geti}.',
      '데이터셋의 문제 찾기: {app:fiftyone}.',
      '연구 이미지: 세포는 {app:cellpose}, 동물 자세는 {app:sleap}.',
    ],
  },
  which: {
    title: '작업에 맞는 라벨링 도구',
    text: '데이터 유형과 인원부터 따져 보십시오.',
    items: [
      '간단한 데스크톱 프로그램을 원한다면: {app:labelme}.',
      '모델이 라벨 초안을 만들어 주길 원한다면: {app:x-anylabeling}.',
      '여러 명이 서버를 함께 쓴다면: {app:cvat} 또는 {app:label-studio}.',
      '라벨링, 학습, 실행을 한곳에서: {app:geti}.',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: '모델 초안을 지원하는 데스크톱 라벨링',
      bestFor: '혼자, 많은 이미지',
      why: '**X-AnyLabeling은 YOLO, SAM, OCR 같은 모델로 라벨 초안을 만드는 GPL-3.0 무료 데스크톱 도구입니다.** 이미지, 영상, 점군을 다룹니다.',
      skip: '유의할 점: [릴리스 페이지](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5)의 macOS 다운로드는 서명되지 않은 것으로 표시되어 있고, 챗봇과 문서 파서 기능은 설정한 외부 서비스로 데이터를 보낼 수 있습니다.',
    },
    {
      slug: 'labelme',
      role: 'JSON으로 저장하는 단순한 데스크톱 주석',
      bestFor: '간단한 시작',
      why: '**Labelme는 다각형, 사각형 등의 도형을 이미지마다 JSON 파일로 저장하며 오프라인 AI 초안을 지원합니다.** [개인정보 처리방침](https://labelme.io/privacy-policy)에 따르면 이미지는 업로드되지 않습니다. 유료 앱에서 AI 에이전트를 연결하면 열려 있는 이미지와 라벨이 그 에이전트에 전달될 수 있습니다.',
      skip: '유의할 점: 오픈 소스 GPL-3.0 Python 패키지, 또는 로그인 후 내려받는 유료 [독립 실행 앱](https://labelme.io/docs/install-labelme-app)(짧은 체험판) 두 가지 방식이 있습니다.',
    },
    {
      slug: 'label-studio',
      role: '여러 데이터 유형을 다루는 서버 하나',
      bestFor: '텍스트·음성·이미지 혼합 작업',
      why: '**Label Studio Community Edition은 텍스트, 음성, 이미지, 영상, HTML, 시계열을 다루는 Apache-2.0 웹 앱이며 REST API가 있습니다.** pip나 Docker로 설치하며, 문서는 최소 8GB RAM을 요구합니다.',
      skip: '유의할 점: 사용 통계와 오류 보고가 기본으로 켜져 있고 무료판에는 사용자 역할이 없습니다. 공개된 [보안 권고](https://github.com/HumanSignal/label-studio/security/advisories) 때문에 1.23.2 이상을 쓰십시오.',
    },
    {
      slug: 'cvat',
      role: '팀용 이미지·영상 주석',
      bestFor: '검수 흐름과 역할',
      why: '**CVAT Community는 이미지, 영상, 음성, 3D 데이터를 다루는 MIT 라이선스 셀프 호스팅 도구로 조직, 역할, 검수 단계를 갖췄습니다.** Docker Compose로 설치합니다.',
      skip: '유의할 점: 최신 분할 모델은 무료판에 없습니다. 공개된 [보안 권고](https://github.com/cvat-ai/cvat/security/advisories) 때문에 2.87.0 이상을 쓰십시오.',
    },
    {
      slug: 'geti',
      role: '비전 모델 라벨링부터 실행까지',
      bestFor: '사진에서 모델까지',
      why: '**Geti는 이미지를 라벨링하고 비전 모델을 학습해 내 하드웨어에서 실행하는 오픈 소스 플랫폼입니다.** 문서는 CPU 8스레드, RAM 16GB, 디스크 40GB를 요구합니다.',
      skip: '유의할 점: [설치 안내](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md)에는 내장 로그인이 없고 기본적으로 모든 네트워크 인터페이스에서 대기한다고 되어 있습니다. 일부 모델은 AGPL 등 자체 라이선스를 따릅니다.',
    },
    {
      slug: 'fiftyone',
      role: '기존 데이터셋 점검',
      bestFor: '주석 오류 찾기',
      why: '**FiftyOne은 데이터셋을 살펴보고 모델 예측을 비교하며 주석 오류를 찾는 도구입니다.** [주석 가이드](https://docs.voxel51.com/user_guide/annotation.html)는 내장 편집 기능을 그때그때의 수정용으로 설명합니다.',
      skip: '유의할 점: 사용 추적이 기본으로 켜져 있으며 FIFTYONE_DO_NOT_TRACK으로 끌 수 있습니다. CVAT 연결은 바꾸지 않으면 호스팅 서버를 가리킵니다.',
    },
    {
      slug: 'sleap',
      role: '동물 자세 추적',
      bestFor: '행동 연구 영상',
      why: '**SLEAP은 동물 자세를 추적합니다. 일부 프레임에 라벨을 달고 학습, 예측, 수정합니다.** 특허권을 부여하지 않는 BSD-3-Clause-Clear 라이선스의 무료 도구입니다.',
      skip: '유의할 점: 터미널에서 설치하며, [환경설정 파일](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py)에서 보듯 사용 알림이 기본으로 켜져 있습니다.',
    },
    {
      slug: 'cellpose',
      role: '세포와 핵 마스크',
      bestFor: '현미경 이미지',
      why: '**Cellpose는 세포와 핵의 마스크를 그리고 창에서 수정하게 하며, 수정 내용으로 추가 학습합니다.** Python으로 설치하고 최소 8GB RAM이 필요합니다.',
      skip: '유의할 점: [프로젝트 페이지](https://github.com/MouseLand/cellpose)에 따르면 모델은 비상업 라이선스 데이터로 학습되었습니다. 상업적 사용 전에 확인하십시오.',
    },
  ],
  table: {
    title: '추천 도구 비교',
    text: '지원 시스템, 가격, 라이선스, 최근 업데이트는 각 앱의 디렉터리 기록에서 가져옵니다.',
  },
  how: {
    title: '고르는 방법',
    items: [
      '**데이터 유형.** 이미지, 영상, 텍스트, 음성, 3D, 연구 이미지에 따라 금방 좁혀집니다.',
      '**인원.** 혼자라면 데스크톱 프로그램이면 되고, 팀은 계정과 검수 단계가 필요합니다.',
      '**모델 지원.** 초안은 클릭을 줄이지만 사람이 확인해야 합니다.',
      '**내보내기.** 학습 도구가 읽는 형식인지 확인합니다.',
    ],
  },
  all: {
    title: '이 목록의 라벨링 도구 {N}개 전체',
    text: '디렉터리의 데이터 라벨링 분류 항목입니다. 최근 업데이트가 없는 항목에는 경고가 붙습니다.',
  },
  method: {
    title: '선정 방법',
    content: [
      '선정 조건은 PromptQuorum의 개별 리뷰가 있고, 내 컴퓨터나 서버에서 실행할 수 있으며, 최근 3개월 안에 업데이트가 있는 것입니다. 작업 유형별 편집 선정이며 측정 순위가 아닙니다.',
      '정보는 각 앱의 리뷰와 그 안에 연결된 개발사 페이지를 2027년 1월 2일까지 확인한 것입니다. PromptQuorum은 이 도구들을 실행하거나 벤치마크하지 않았으므로 라벨 품질이나 속도는 평가하지 않습니다.',
    ],
  },
  mistakes: {
    title: '흔한 실수',
    items: [
      '**초안을 확인 없이 받아들이기.** 모델의 오류가 데이터셋 전체에서 반복될 수 있습니다.',
      '**라벨링 기준 없이 시작하기.** 첫 묶음 전에 각 클래스의 뜻을 적어 두십시오.',
      '**근거 없이 사람을 라벨링하기.** 사람에 관한 이미지, 음성, 글은 개인정보와 동의 규정을 확인하십시오. 이 페이지는 일반 정보이며 법률 자문이 아닙니다.',
      '**라벨링 서버를 인터넷에 열기.** 로그인 뒤에 두고 최신으로 유지하십시오. 보안 자문이 아닙니다.',
    ],
  },
  faq: {
    title: '자주 묻는 질문',
    faqs: [
      {
        q: '데이터가 내 컴퓨터에 남습니까?',
        a: '로컬 설치는 파일을 내 쪽에 두지만, 일부 도구는 사용 통계를 보내거나 설정한 서비스에 연결합니다. 각 추천 항목의 안내를 확인하십시오.',
      },
      {
        q: '텍스트 라벨링에는 어떤 도구가 좋습니까?',
        a: '여기서는 Label Studio를 골랐습니다. 음성과 이미지도 다룹니다.',
      },
      {
        q: '무료입니까?',
        a: '여러 개가 오픈 소스입니다. Labelme는 유료 독립 앱도 판매하며, 유료 에디션이 있는 프로젝트도 있습니다. 가격과 라이선스는 표를 보십시오.',
      },
      {
        q: '그래픽 카드가 필요합니까?',
        a: '수작업 라벨링에는 보통 필요 없습니다. 초안 생성과 학습은 있으면 빨라집니다.',
      },
      {
        q: '이 라벨로 파인튜닝할 수 있습니까?',
        a: '내보내기 형식이 학습 도구에 맞고 데이터 권리가 있다면 가능합니다.',
      },
      {
        q: 'PromptQuorum은 이 링크로 수익을 얻습니까?',
        a: '작성 시점 기준으로 이 페이지의 도구와 제휴 관계가 없으며, 어떤 링크도 수수료를 만들지 않습니다.',
      },
    ],
  },
  sources: {
    title: '출처',
    items: [
      '각 앱의 리뷰와 추천 항목에 연결한 개발사 페이지(2027년 1월 2일까지 확인).',
      '[PromptQuorum 로컬 AI 앱 디렉터리](/directory): 이 페이지가 읽는 기록.',
    ],
  },
  related: {
    title: '함께 읽기',
    items: [
      '[로컬 LLM 학습·운영 도구 비교](/power-local-llm/local-llm-train-operate-compared): 완성한 데이터셋의 다음 단계.',
      '[LoRA로 로컬 LLM 파인튜닝하기](/local-llms/fine-tuning-local-llms-lora): 학습이 예시를 쓰는 방식.',
      '[로컬 AI 앱 디렉터리](/directory): 더 많은 로컬 AI 도구.',
    ],
  },
  breadcrumbHome: '홈',
  aboutTerms: [
    '데이터 라벨링',
    '이미지 어노테이션',
    '데이터셋',
  ],
  labels: base.labels,
}
