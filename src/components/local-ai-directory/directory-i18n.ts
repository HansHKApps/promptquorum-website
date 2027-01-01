// Local AI App Directory — shared UI-string dictionary for every chrome
// element (labels, buttons, aria-labels, placeholders, empty states) in
// src/components/local-ai-directory/*. Follows the same
// `Record<key, Record<Language, string>>` shape as `POST_UI` in
// PowerLocalLLMPostClient.tsx.
//
// Scope: this file only covers UI CHROME — the filter/search/sort/drawer
// controls around the tools. Tool DATA (ToolRecord.tagline, .name,
// .category labels sourced from src/lib/power-local-llm/apps/categories.ts,
// founder quotes, pqReview text) is out of scope; those already carry their
// own per-language fields or are proper nouns (OS names, tool names).
//
// Usage: `t('someKey', lang)` or `t('templateKey', lang, { name: 'Foo' })`
// for `{name}`-style placeholders.

import type { Language } from '@/lib/blog/blogContent'
import type { MachineCategory, MachineType } from './types'
import type { UseCaseKey } from '@/lib/power-local-llm/apps/types'

type Dict = Record<Language, string>

const DIR_UI = {
  // --- DirectoryClient: toolbar ---
  filtersButton: {
    en: 'Filters', de: 'Filter', fr: 'Filtres', ja: 'フィルター', zh: '筛选',
    es: 'Filtros', pt: 'Filtros', ar: 'الفلاتر', ko: '필터',
  },
  moreOptionsButton: {
    en: 'Device, sort & view', de: 'Gerät, Sortierung & Ansicht', fr: 'Appareil, tri et affichage',
    ja: 'デバイス・並び替え・表示', zh: '设备、排序与视图', es: 'Dispositivo, orden y vista',
    pt: 'Dispositivo, ordem e visualização', ar: 'الجهاز والترتيب والعرض', ko: '기기·정렬·보기',
  },
  searchAriaLabel: {
    en: 'Search by name, tagline, or license',
    de: 'Suche nach Name, Beschreibung oder Lizenz',
    fr: 'Rechercher par nom, description ou licence',
    ja: '名前、キャッチコピー、ライセンスで検索',
    zh: '按名称、简介或许可证搜索',
    es: 'Buscar por nombre, descripción o licencia',
    pt: 'Pesquisar por nome, descrição ou licença',
    ar: 'البحث حسب الاسم أو الوصف أو الترخيص',
    ko: '이름, 소개, 라이선스로 검색',
  },
  searchPlaceholder: {
    en: 'Search by name, tagline, or license…',
    de: 'Suche nach Name, Beschreibung oder Lizenz …',
    fr: 'Rechercher par nom, description ou licence…',
    ja: '名前、キャッチコピー、ライセンスで検索…',
    zh: '按名称、简介或许可证搜索…',
    es: 'Buscar por nombre, descripción o licencia…',
    pt: 'Pesquisar por nome, descrição ou licença…',
    ar: 'البحث حسب الاسم أو الوصف أو الترخيص…',
    ko: '이름, 소개, 라이선스로 검색…',
  },
  clearSearchAriaLabel: {
    en: 'Clear search', de: 'Suche löschen', fr: 'Effacer la recherche',
    ja: '検索をクリア', zh: '清除搜索', es: 'Borrar búsqueda',
    pt: 'Limpar pesquisa', ar: 'مسح البحث', ko: '검색 지우기',
  },
  myMachineLabel: {
    en: 'My machine:', de: 'Mein Gerät:', fr: 'Mon appareil :',
    ja: '使用機器:', zh: '我的设备：', es: 'Mi equipo:',
    pt: 'Meu equipamento:', ar: 'جهازي:', ko: '내 기기:',
  },
  fitMyMachineLabel: {
    en: 'Only apps that run on my machine', de: 'Nur Apps, die auf meinem Gerät laufen', fr: 'Seulement les apps compatibles avec mon appareil',
    ja: '使用機器で動くアプリのみ', zh: '仅显示可在我的设备上运行的应用', es: 'Solo apps que funcionan en mi equipo',
    pt: 'Apenas apps que rodam no meu equipamento', ar: 'التطبيقات التي تعمل على جهازي فقط', ko: '내 기기에서 실행되는 앱만',
  },
  deviceCategoryLabel: {
    en: 'Device:', de: 'Gerätetyp:', fr: 'Appareil :',
    ja: 'デバイス:', zh: '设备类型：', es: 'Dispositivo:',
    pt: 'Dispositivo:', ar: 'الجهاز:', ko: '기기 유형:',
  },
  deviceCategoryDesktop: {
    en: 'Laptop / Desktop', de: 'Laptop / Desktop', fr: 'Ordinateur portable / bureau',
    ja: 'ノート/デスクトップPC', zh: '笔记本/台式机', es: 'Portátil / Escritorio',
    pt: 'Notebook / Desktop', ar: 'حاسوب محمول / مكتبي', ko: '노트북/데스크톱',
  },
  deviceCategoryMobile: {
    en: 'Mobile', de: 'Mobilgerät', fr: 'Mobile',
    ja: 'モバイル', zh: '手机', es: 'Móvil',
    pt: 'Celular', ar: 'الجوال', ko: '모바일',
  },
  myPhoneLabel: {
    en: 'My phone:', de: 'Mein Handy:', fr: 'Mon téléphone :',
    ja: '使用スマートフォン:', zh: '我的手机：', es: 'Mi teléfono:',
    pt: 'Meu celular:', ar: 'هاتفي:', ko: '내 휴대폰:',
  },
  sortLabel: {
    en: 'Sort:', de: 'Sortieren:', fr: 'Trier :', ja: '並び替え:',
    zh: '排序：', es: 'Ordenar:', pt: 'Ordenar:', ar: 'الترتيب:', ko: '정렬:',
  },
  sortName: {
    en: 'Name', de: 'Name', fr: 'Nom', ja: '名前', zh: '名称',
    es: 'Nombre', pt: 'Nome', ar: 'الاسم', ko: '이름',
  },
  sortAdded: {
    en: 'Recently updated', de: 'Zuletzt aktualisiert', fr: 'Mis à jour récemment',
    ja: '更新順', zh: '最近更新', es: 'Actualizado recientemente',
    pt: 'Atualizado recentemente', ar: 'حُدِّث مؤخرًا', ko: '최근 업데이트순',
  },
  sortRam: {
    en: 'Hardware requirement', de: 'Hardware-Anforderung', fr: 'Configuration requise',
    ja: '必要スペック', zh: '硬件要求', es: 'Requisito de hardware',
    pt: 'Requisito de hardware', ar: 'متطلبات الجهاز', ko: '하드웨어 요구 사항',
  },
  toggleSortDirAriaLabel: {
    en: 'Toggle sort direction', de: 'Sortierrichtung umkehren', fr: "Inverser l'ordre de tri",
    ja: '並び順を切り替え', zh: '切换排序方向', es: 'Invertir orden de clasificación',
    pt: 'Inverter direção da ordenação', ar: 'تبديل اتجاه الترتيب', ko: '정렬 방향 전환',
  },
  viewModeAriaLabel: {
    en: 'View mode', de: 'Ansicht', fr: "Mode d'affichage", ja: '表示モード',
    zh: '视图模式', es: 'Modo de vista', pt: 'Modo de exibição',
    ar: 'وضع العرض', ko: '보기 모드',
  },
  viewCards: {
    en: 'Cards', de: 'Karten', fr: 'Cartes', ja: 'カード', zh: '卡片',
    es: 'Tarjetas', pt: 'Cartões', ar: 'بطاقات', ko: '카드',
  },
  viewTable: {
    en: 'Table', de: 'Tabelle', fr: 'Tableau', ja: '表', zh: '表格',
    es: 'Tabla', pt: 'Tabela', ar: 'جدول', ko: '표',
  },
  appsCountTemplate: {
    en: '{visible} of {total} apps', de: '{visible} von {total} Apps',
    fr: '{visible} sur {total} applis', ja: '{total}件中{visible}件のアプリ',
    zh: '共{total}款应用，显示{visible}款', es: '{visible} de {total} apps',
    pt: '{visible} de {total} apps', ar: '{visible} من {total} تطبيقًا',
    ko: '{total}개 중 {visible}개 앱',
  },
  noToolsMatch: {
    en: 'No tools match these filters.', de: 'Keine Tools passen zu diesen Filtern.',
    fr: 'Aucun outil ne correspond à ces filtres.', ja: 'これらの条件に一致するツールはありません。',
    zh: '没有符合这些筛选条件的工具。', es: 'Ninguna herramienta coincide con estos filtros.',
    pt: 'Nenhuma ferramenta corresponde a esses filtros.', ar: 'لا توجد أدوات تطابق هذه الفلاتر.',
    ko: '이 필터와 일치하는 도구가 없습니다.',
  },
  showMoreTemplate: {
    en: 'Show {n} more · {remaining} remaining',
    de: '{n} weitere anzeigen · noch {remaining}',
    fr: 'Afficher {n} de plus · {remaining} restants',
    ja: 'あと{n}件表示 · 残り{remaining}件',
    zh: '显示{n}个更多 · 还剩{remaining}个',
    es: 'Mostrar {n} más · quedan {remaining}',
    pt: 'Mostrar mais {n} · restam {remaining}',
    ar: 'عرض {n} إضافية · تبقّى {remaining}',
    ko: '{n}개 더 보기 · {remaining}개 남음',
  },

  // --- machine type selector ---
  machineDgpu: {
    en: 'Graphics Card', de: 'Grafikkarte', fr: 'Carte graphique',
    ja: 'グラフィックカード', zh: '独立显卡', es: 'Tarjeta gráfica',
    pt: 'Placa de vídeo', ar: 'بطاقة رسومات', ko: '그래픽카드',
  },
  machineApple: {
    en: 'Apple Silicon', de: 'Apple Silicon', fr: 'Apple Silicon',
    ja: 'Apple Silicon', zh: 'Apple 芯片', es: 'Apple Silicon',
    pt: 'Apple Silicon', ar: 'Apple Silicon', ko: 'Apple Silicon',
  },
  machineCpu: {
    en: 'CPU only', de: 'Nur CPU', fr: 'CPU uniquement', ja: 'CPUのみ',
    zh: '仅CPU', es: 'Solo CPU', pt: 'Somente CPU', ar: 'المعالج فقط', ko: 'CPU만',
  },
  machineIos: {
    en: 'iPhone / iPad', de: 'iPhone / iPad', fr: 'iPhone / iPad',
    ja: 'iPhone/iPad', zh: 'iPhone/iPad', es: 'iPhone / iPad',
    pt: 'iPhone / iPad', ar: 'آيفون / آيباد', ko: '아이폰/아이패드',
  },
  machineAndroid: {
    en: 'Android', de: 'Android', fr: 'Android',
    ja: 'Android', zh: 'Android', es: 'Android',
    pt: 'Android', ar: 'أندرويد', ko: '안드로이드',
  },

  // --- "I want to…" chips (WantChips + ActiveFilterChips share these) ---
  wantChat: { en: 'Chat', de: 'Chatten', fr: 'Discuter', ja: 'チャット', zh: '聊天', es: 'Chatear', pt: 'Conversar', ar: 'الدردشة', ko: '채팅' },
  wantCode: { en: 'Code', de: 'Programmieren', fr: 'Coder', ja: 'コーディング', zh: '编程', es: 'Programar', pt: 'Programar', ar: 'البرمجة', ko: '코딩' },
  wantAgent: { en: 'Run agents', de: 'Agenten ausführen', fr: 'Exécuter des agents', ja: 'エージェントを実行', zh: '运行智能体', es: 'Ejecutar agentes', pt: 'Executar agentes', ar: 'تشغيل الوكلاء', ko: '에이전트 실행' },
  wantDocs: { en: 'Chat with docs', de: 'Mit Dokumenten chatten', fr: 'Discuter avec des documents', ja: 'ドキュメントとチャット', zh: '与文档对话', es: 'Chatear con documentos', pt: 'Conversar com documentos', ar: 'الدردشة مع المستندات', ko: '문서와 채팅' },
  wantImage: { en: 'Generate images', de: 'Bilder generieren', fr: 'Générer des images', ja: '画像を生成', zh: '生成图像', es: 'Generar imágenes', pt: 'Gerar imagens', ar: 'توليد الصور', ko: '이미지 생성' },
  wantAudio: { en: 'Voice / audio', de: 'Sprache / Audio', fr: 'Voix / audio', ja: '音声・オーディオ', zh: '语音/音频', es: 'Voz / audio', pt: 'Voz / áudio', ar: 'الصوت', ko: '음성 / 오디오' },
  wantPhone: { en: 'Use on my phone', de: 'Auf dem Handy nutzen', fr: 'Utiliser sur mon téléphone', ja: 'スマホで使う', zh: '在手机上使用', es: 'Usar en mi teléfono', pt: 'Usar no celular', ar: 'الاستخدام على هاتفي', ko: '휴대폰에서 사용' },
  wantBuild: { en: 'Build my own app', de: 'Eigene App entwickeln', fr: 'Créer ma propre appli', ja: '自分でアプリを作る', zh: '构建自己的应用', es: 'Crear mi propia app', pt: 'Criar meu próprio app', ar: 'بناء تطبيقي الخاص', ko: '내 앱 만들기' },
  wantServe: { en: 'Serve a model', de: 'Ein Modell bereitstellen', fr: 'Servir un modèle', ja: 'モデルを配信する', zh: '部署模型', es: 'Servir un modelo', pt: 'Servir um modelo', ar: 'تشغيل نموذج كخدمة', ko: '모델 서빙' },
  wantGroupAriaLabel: {
    en: 'I want to…', de: 'Ich möchte …', fr: 'Je veux…', ja: 'やりたいこと…',
    zh: '我想要…', es: 'Quiero…', pt: 'Quero…', ar: 'أريد أن…', ko: '하고 싶은 것…',
  },

  activeFiltersAriaLabel: {
    en: 'Active filters', de: 'Aktive Filter', fr: 'Filtres actifs', ja: '適用中のフィルター',
    zh: '当前筛选条件', es: 'Filtros activos', pt: 'Filtros ativos', ar: 'الفلاتر النشطة', ko: '적용된 필터',
  },

  // --- SubcategoryChips ---
  narrowDownAriaLabel: {
    en: 'Narrow down by type', de: 'Nach Typ eingrenzen', fr: 'Affiner par type',
    ja: '種類で絞り込む', zh: '按类型筛选', es: 'Filtrar por tipo',
    pt: 'Filtrar por tipo', ar: 'التضييق حسب النوع', ko: '유형별로 좁히기',
  },
  narrowDownLabel: {
    en: 'Narrow down:', de: 'Eingrenzen:', fr: 'Affiner :', ja: '絞り込み:',
    zh: '缩小范围：', es: 'Filtrar:', pt: 'Refinar:', ar: 'تضييق:', ko: '좁히기:',
  },
  clear: {
    en: 'Clear', de: 'Zurücksetzen', fr: 'Effacer', ja: 'クリア', zh: '清除',
    es: 'Borrar', pt: 'Limpar', ar: 'مسح', ko: '지우기',
  },

  // --- FilterBar: group legends ---
  groupRuns: { en: 'Runs', de: 'Läuft', fr: 'Exécution', ja: '実行環境', zh: '运行方式', es: 'Ejecución', pt: 'Execução', ar: 'طريقة التشغيل', ko: '실행 방식' },
  groupEngine: { en: 'How it runs models', de: 'Wie Modelle ausgeführt werden', fr: 'Comment il exécute les modèles', ja: 'モデルの実行方法', zh: '模型运行方式', es: 'Cómo ejecuta los modelos', pt: 'Como executa os modelos', ar: 'كيفية تشغيل النماذج', ko: '모델 실행 방식' },
  groupWorksWith: { en: 'Works with', de: 'Kompatibel mit', fr: 'Compatible avec', ja: '対応先', zh: '兼容', es: 'Compatible con', pt: 'Compatível com', ar: 'يعمل مع', ko: '호환 대상' },
  groupPlatform: { en: 'Platform', de: 'Plattform', fr: 'Plateforme', ja: 'プラットフォーム', zh: '平台', es: 'Plataforma', pt: 'Plataforma', ar: 'المنصة', ko: '플랫폼' },
  groupCategory: { en: 'Category', de: 'Kategorie', fr: 'Catégorie', ja: 'カテゴリー', zh: '类别', es: 'Categoría', pt: 'Categoria', ar: 'الفئة', ko: '카테고리' },
  groupInterface: { en: 'Interface', de: 'Schnittstelle', fr: 'Interface', ja: 'インターフェース', zh: '界面', es: 'Interfaz', pt: 'Interface', ar: 'الواجهة', ko: '인터페이스' },
  groupPrice: { en: 'Price', de: 'Preis', fr: 'Prix', ja: '価格', zh: '价格', es: 'Precio', pt: 'Preço', ar: 'السعر', ko: '가격' },
  groupApi: { en: 'API', de: 'API', fr: 'API', ja: 'API', zh: 'API', es: 'API', pt: 'API', ar: 'API', ko: 'API' },
  groupMcp: { en: 'MCP support', de: 'MCP-Unterstützung', fr: 'Prise en charge MCP', ja: 'MCP対応', zh: 'MCP支持', es: 'Compatibilidad con MCP', pt: 'Compatibilidade com MCP', ar: 'دعم MCP', ko: 'MCP 지원' },
  // --- Install effort (ToolRecord.installEffort): how hard it is to get the tool running ---
  groupInstall: { en: 'Installation', de: 'Installation', fr: 'Installation', ja: 'インストール', zh: '安装方式', es: 'Instalación', pt: 'Instalação', ar: 'التثبيت', ko: '설치' },
  installInstaller: {
    en: 'Download & run', de: 'Herunterladen & starten', fr: 'Télécharger et lancer', ja: 'ダウンロードして実行', zh: '下载即用',
    es: 'Descargar y ejecutar', pt: 'Baixar e executar', ar: 'تنزيل وتشغيل', ko: '다운로드 후 실행',
  },
  installOneCommand: {
    en: 'One terminal command', de: 'Ein Terminal-Befehl', fr: 'Une commande terminal', ja: 'ターミナルコマンド1つ', zh: '一条终端命令',
    es: 'Un comando de terminal', pt: 'Um comando de terminal', ar: 'أمر طرفية واحد', ko: '터미널 명령 한 줄',
  },
  installTerminal: {
    en: 'Terminal setup', de: 'Terminal-Einrichtung', fr: 'Configuration via terminal', ja: 'ターミナルでセットアップ', zh: '需终端配置',
    es: 'Configuración por terminal', pt: 'Configuração via terminal', ar: 'إعداد عبر الطرفية', ko: '터미널 설정 필요',
  },
  installHosted: {
    en: 'Nothing to install', de: 'Nichts zu installieren', fr: 'Rien à installer', ja: 'インストール不要', zh: '无需安装',
    es: 'Nada que instalar', pt: 'Nada para instalar', ar: 'لا حاجة للتثبيت', ko: '설치 불필요',
  },
  installInstallerTip: {
    en: 'Double-click install (DMG, EXE, AppImage or an app-store listing). No terminal needed.',
    de: 'Installation per Doppelklick (DMG, EXE, AppImage oder App-Store-Eintrag). Kein Terminal nötig.',
    fr: 'Installation par double-clic (DMG, EXE, AppImage ou fiche de boutique d’applications). Aucun terminal requis.',
    ja: 'ダブルクリックでインストール（DMG・EXE・AppImage、またはアプリストア）。ターミナルは不要です。',
    zh: '双击即可安装（DMG、EXE、AppImage 或应用商店）。无需使用终端。',
    es: 'Instalación con doble clic (DMG, EXE, AppImage o ficha en una tienda de apps). No hace falta terminal.',
    pt: 'Instalação com duplo clique (DMG, EXE, AppImage ou loja de apps). Não precisa de terminal.',
    ar: 'تثبيت بنقرة مزدوجة (DMG أو EXE أو AppImage أو متجر التطبيقات). لا حاجة إلى الطرفية.',
    ko: '더블클릭으로 설치(DMG, EXE, AppImage 또는 앱 스토어). 터미널이 필요 없습니다.',
  },
  installOneCommandTip: {
    en: 'Installs with one documented terminal command (for example brew, pip, npm, curl or docker).',
    de: 'Installation mit einem dokumentierten Terminal-Befehl (z. B. brew, pip, npm, curl oder docker).',
    fr: 'S’installe avec une seule commande de terminal documentée (par exemple brew, pip, npm, curl ou docker).',
    ja: '公式に案内されたターミナルコマンド1つでインストールできます（brew、pip、npm、curl、dockerなど）。',
    zh: '只需一条官方终端命令即可安装（例如 brew、pip、npm、curl 或 docker）。',
    es: 'Se instala con un solo comando de terminal documentado (por ejemplo brew, pip, npm, curl o docker).',
    pt: 'Instala-se com um único comando de terminal documentado (por exemplo brew, pip, npm, curl ou docker).',
    ar: 'يُثبَّت بأمر واحد موثَّق في الطرفية (مثل brew أو pip أو npm أو curl أو docker).',
    ko: '문서화된 터미널 명령 한 줄로 설치됩니다(예: brew, pip, npm, curl, docker).',
  },
  installTerminalTip: {
    en: 'Developer-style setup in several steps: building from source, a Python or GPU toolchain, or several services.',
    de: 'Einrichtung im Entwicklerstil in mehreren Schritten: Build aus dem Quellcode, Python- oder GPU-Toolchain oder mehrere Dienste.',
    fr: 'Configuration de type développeur en plusieurs étapes : compilation depuis les sources, chaîne d’outils Python ou GPU, ou plusieurs services.',
    ja: '複数手順の開発者向けセットアップです（ソースからのビルド、PythonやGPUのツールチェーン、複数サービスなど）。',
    zh: '需要多步开发者式配置：从源码构建、Python 或 GPU 工具链，或多个服务。',
    es: 'Configuración en varios pasos al estilo de desarrollador: compilar desde el código fuente, una cadena de herramientas de Python o GPU, o varios servicios.',
    pt: 'Configuração em vários passos, ao estilo de desenvolvedor: compilar a partir do código-fonte, toolchain de Python ou GPU, ou vários serviços.',
    ar: 'إعداد بأسلوب المطوّرين على عدة خطوات: البناء من الشيفرة المصدرية أو أدوات Python أو GPU أو عدة خدمات.',
    ko: '여러 단계로 진행하는 개발자식 설정입니다(소스 빌드, Python 또는 GPU 툴체인, 여러 서비스 등).',
  },
  installHostedTip: {
    en: 'Runs in the browser or as a hosted service. Nothing to install locally.',
    de: 'Läuft im Browser oder als gehosteter Dienst. Lokal ist nichts zu installieren.',
    fr: 'Fonctionne dans le navigateur ou comme service hébergé. Rien à installer en local.',
    ja: 'ブラウザまたはホスト型サービスで動作します。ローカルへのインストールは不要です。',
    zh: '在浏览器或托管服务中运行，无需在本地安装。',
    es: 'Funciona en el navegador o como servicio alojado. No hay nada que instalar en local.',
    pt: 'Funciona no navegador ou como serviço hospedado. Não há nada para instalar localmente.',
    ar: 'يعمل في المتصفح أو كخدمة مستضافة. لا شيء يلزم تثبيته محليًا.',
    ko: '브라우저 또는 호스팅 서비스로 동작합니다. 로컬에 설치할 것이 없습니다.',
  },
  downloadLink: { en: 'Download ↗', de: 'Herunterladen ↗', fr: 'Télécharger ↗', ja: 'ダウンロード ↗', zh: '下载 ↗', es: 'Descargar ↗', pt: 'Baixar ↗', ar: 'تنزيل ↗', ko: '다운로드 ↗' },
  notCatalogued: {
    en: 'Not yet catalogued for these tools', de: 'Für diese Tools noch nicht erfasst',
    fr: 'Pas encore répertorié pour ces outils', ja: 'これらのツールではまだ未分類',
    zh: '这些工具尚未收录该信息', es: 'Aún no catalogado para estas herramientas',
    pt: 'Ainda não catalogado para essas ferramentas', ar: 'لم يُصنَّف بعد لهذه الأدوات', ko: '아직 분류되지 않음',
  },
  clearAllFilters: {
    en: 'Clear all filters', de: 'Alle Filter zurücksetzen', fr: 'Réinitialiser tous les filtres',
    ja: 'すべてのフィルターをクリア', zh: '清除所有筛选条件', es: 'Borrar todos los filtros',
    pt: 'Limpar todos os filtros', ar: 'مسح كل الفلاتر', ko: '모든 필터 지우기',
  },

  // --- locality / engine / price filter VALUES (FilterBar + ActiveFilterChips + ToolDrawer) ---
  localityLocalFilter: { en: 'Fully local', de: 'Vollständig lokal', fr: 'Entièrement local', ja: '完全ローカル', zh: '完全本地', es: 'Totalmente local', pt: 'Totalmente local', ar: 'محلي بالكامل', ko: '완전 로컬' },
  localityHybridFilter: { en: 'Hybrid (local + cloud)', de: 'Hybrid (lokal + Cloud)', fr: 'Hybride (local + cloud)', ja: 'ハイブリッド（ローカル＋クラウド）', zh: '混合（本地+云端）', es: 'Híbrido (local + nube)', pt: 'Híbrido (local + nuvem)', ar: 'هجين (محلي + سحابي)', ko: '하이브리드 (로컬 + 클라우드)' },
  localityCloud: { en: 'Cloud', de: 'Cloud', fr: 'Cloud', ja: 'クラウド', zh: '云端', es: 'Nube', pt: 'Nuvem', ar: 'سحابي', ko: '클라우드' },
  localityHybridShort: { en: 'Hybrid', de: 'Hybrid', fr: 'Hybride', ja: 'ハイブリッド', zh: '混合', es: 'Híbrido', pt: 'Híbrido', ar: 'هجين', ko: '하이브리드' },
  engineBuiltin: { en: 'Built-in engine', de: 'Integrierte Engine', fr: 'Moteur intégré', ja: '内蔵エンジン', zh: '内置引擎', es: 'Motor integrado', pt: 'Motor integrado', ar: 'محرك مدمج', ko: '내장 엔진' },
  engineExternal: { en: 'Needs external engine', de: 'Benötigt externe Engine', fr: 'Nécessite un moteur externe', ja: '外部エンジンが必要', zh: '需要外部引擎', es: 'Requiere motor externo', pt: 'Requer motor externo', ar: 'يحتاج محركًا خارجيًا', ko: '외부 엔진 필요' },
  engineBoth: { en: 'Either', de: 'Beides', fr: 'Les deux', ja: 'どちらも可', zh: '均可', es: 'Ambos', pt: 'Ambos', ar: 'كلاهما', ko: '둘 다 가능' },
  engineLibrary: { en: 'Library / SDK', de: 'Bibliothek / SDK', fr: 'Bibliothèque / SDK', ja: 'ライブラリ / SDK', zh: '库 / SDK', es: 'Biblioteca / SDK', pt: 'Biblioteca / SDK', ar: 'مكتبة / SDK', ko: '라이브러리 / SDK' },
  priceFree: { en: 'Free', de: 'Kostenlos', fr: 'Gratuit', ja: '無料', zh: '免费', es: 'Gratis', pt: 'Grátis', ar: 'مجاني', ko: '무료' },
  priceFreemium: { en: 'Freemium', de: 'Freemium', fr: 'Freemium', ja: 'フリーミアム', zh: '免费增值', es: 'Freemium', pt: 'Freemium', ar: 'مجاني جزئيًا', ko: '프리미엄(일부 유료)' },
  pricePaid: { en: 'Paid', de: 'Kostenpflichtig', fr: 'Payant', ja: '有料', zh: '付费', es: 'De pago', pt: 'Pago', ar: 'مدفوع', ko: '유료' },
  apiExposed: { en: 'Serves an API', de: 'Stellt eine API bereit', fr: 'Expose une API', ja: 'APIを提供', zh: '提供 API', es: 'Ofrece una API', pt: 'Oferece uma API', ar: 'يوفّر واجهة API', ko: 'API 제공' },
  mcpSupported: { en: 'Supports MCP', de: 'Unterstützt MCP', fr: 'Prend en charge MCP', ja: 'MCP対応', zh: '支持MCP', es: 'Compatible con MCP', pt: 'Compatível com MCP', ar: 'يدعم MCP', ko: 'MCP 지원' },

  // --- StatsBar ---
  statsLocalityLocal: { en: 'Fully local', de: 'Vollständig lokal', fr: 'Entièrement local', ja: '完全ローカル', zh: '完全本地', es: 'Totalmente local', pt: 'Totalmente local', ar: 'محلي بالكامل', ko: '완전 로컬' },
  statsToolsTotal: { en: '{total} tools', de: '{total} Tools', fr: '{total} outils', ja: 'ツール{total}件', zh: '{total}款工具', es: '{total} herramientas', pt: '{total} ferramentas', ar: '{total} أداة', ko: '도구 {total}개' },
  statsFitNote: { en: 'Showing only apps that run on your selected machine.', de: 'Nur Apps, die auf dem gewählten Gerät laufen.', fr: 'Seules les applis compatibles avec la machine choisie sont affichées.', ja: '選択中のマシンで動くアプリのみ表示しています。', zh: '仅显示可在所选设备上运行的应用。', es: 'Solo se muestran las apps que funcionan en el equipo elegido.', pt: 'Mostrando apenas apps que rodam na máquina selecionada.', ar: 'تُعرض فقط التطبيقات التي تعمل على جهازك المحدد.', ko: '선택한 기기에서 실행되는 앱만 표시합니다.' },
  statsShowAll: { en: 'Show all', de: 'Alle anzeigen', fr: 'Tout afficher', ja: 'すべて表示', zh: '显示全部', es: 'Mostrar todas', pt: 'Mostrar todos', ar: 'عرض الكل', ko: '모두 보기' },
  statsToolsVisible: { en: '{visible} of {total} tools', de: '{visible} von {total} Tools', fr: '{visible} sur {total} outils', ja: '{total}件中{visible}件のツール', zh: '共{total}款工具，显示{visible}款', es: '{visible} de {total} herramientas', pt: '{visible} de {total} ferramentas', ar: '{visible} من {total} أداة', ko: '{total}개 중 {visible}개 도구' },

  // --- ToolCard ---
  cardLocalityLocal: { en: '100% local', de: '100 % lokal', fr: '100 % local', ja: '100%ローカル', zh: '100%本地', es: '100 % local', pt: '100% local', ar: 'محلي 100٪', ko: '100% 로컬' },
  hqCountryTooltip: {
    en: 'Company HQ: {country}', de: 'Firmensitz: {country}', fr: "Siège de l'entreprise : {country}",
    ja: '本社所在地：{country}', zh: '公司总部：{country}', es: 'Sede de la empresa: {country}',
    pt: 'Sede da empresa: {country}', ar: 'مقر الشركة: {country}', ko: '회사 본사: {country}',
  },
  founderReviewedBadge: { en: 'Founder-reviewed', de: 'Vom Gründer geprüft', fr: 'Vérifié par le fondateur', ja: '創業者が確認済み', zh: '创始人已审核', es: 'Revisado por el fundador', pt: 'Revisado pelo fundador', ar: 'راجعه المؤسس', ko: '창립자 검토 완료' },
  founderReviewedTooltip: {
    en: "The founder reviewed this entry's technical specs and description for accuracy",
    de: 'Der Gründer hat die technischen Angaben und die Beschreibung dieses Eintrags auf Richtigkeit geprüft',
    fr: "Le fondateur a vérifié l'exactitude des caractéristiques techniques et de la description de cette fiche",
    ja: '創業者がこの項目の技術仕様と説明の正確性を確認しました',
    zh: '创始人已核实此条目的技术规格和描述的准确性',
    es: 'El fundador revisó la exactitud de las especificaciones técnicas y la descripción de esta ficha',
    pt: 'O fundador revisou a precisão das especificações técnicas e da descrição deste registro',
    ar: 'راجع المؤسس دقة المواصفات التقنية ووصف هذا العنصر',
    ko: '창립자가 이 항목의 기술 사양과 설명의 정확성을 검토했습니다',
  },
  fromTheMaker: { en: 'From the Maker', de: 'Vom Entwickler', fr: 'Par le créateur', ja: '開発者より', zh: '来自开发者', es: 'Del creador', pt: 'Do criador', ar: 'من صانع الأداة', ko: '제작자로부터' },
  cardEngineBuiltin: { en: 'Runs its own engine', de: 'Läuft mit eigener Engine', fr: 'Fonctionne avec son propre moteur', ja: '独自エンジンで動作', zh: '使用自带引擎运行', es: 'Funciona con su propio motor', pt: 'Funciona com motor próprio', ar: 'يعمل بمحرك خاص به', ko: '자체 엔진으로 실행' },
  cardEngineExternal: { en: 'Needs Ollama/LM Studio', de: 'Benötigt Ollama/LM Studio', fr: 'Nécessite Ollama/LM Studio', ja: 'Ollama/LM Studioが必要', zh: '需要Ollama/LM Studio', es: 'Requiere Ollama/LM Studio', pt: 'Requer Ollama/LM Studio', ar: 'يحتاج Ollama/LM Studio', ko: 'Ollama/LM Studio 필요' },
  cardEngineBoth: { en: 'Own engine + external', de: 'Eigene Engine + extern', fr: 'Moteur propre + externe', ja: '独自エンジン＋外部対応', zh: '自带引擎+外部引擎', es: 'Motor propio + externo', pt: 'Motor próprio + externo', ar: 'محرك خاص + خارجي', ko: '자체 엔진 + 외부 엔진' },
  cardPriceFreemium: { en: 'Free + paid tier', de: 'Kostenlos + kostenpflichtige Stufe', fr: 'Gratuit + offre payante', ja: '無料＋有料プラン', zh: '免费+付费版', es: 'Gratis + plan de pago', pt: 'Grátis + plano pago', ar: 'مجاني + خطة مدفوعة', ko: '무료 + 유료 요금제' },
  articleCountOne: { en: '{count} article', de: '{count} Artikel', fr: '{count} article', ja: '記事{count}件', zh: '{count}篇文章', es: '{count} artículo', pt: '{count} artigo', ar: '{count} مقال', ko: '기사 {count}개' },
  articleCountOther: { en: '{count} articles', de: '{count} Artikel', fr: '{count} articles', ja: '記事{count}件', zh: '{count}篇文章', es: '{count} artículos', pt: '{count} artigos', ar: '{count} مقالات', ko: '기사 {count}개' },
  readReview: { en: 'Read review', de: 'Rezension lesen', fr: "Lire l'avis", ja: 'レビューを読む', zh: '阅读点评', es: 'Leer la reseña', pt: 'Ler a análise', ar: 'قراءة المراجعة', ko: '리뷰 읽기' },
  handsOnTest: { en: 'Hands-on test', de: 'Praxistest', fr: 'Test pratique', ja: '実機テスト', zh: '实测', es: 'Prueba práctica', pt: 'Teste prático', ar: 'اختبار عملي', ko: '직접 테스트' },
  readGuide: { en: 'Compare with similar tools', de: 'Mit ähnlichen Tools vergleichen', fr: 'Comparer avec des outils similaires', ja: '類似ツールと比較', zh: '与同类工具对比', es: 'Comparar con herramientas similares', pt: 'Comparar com ferramentas semelhantes', ar: 'قارن مع أدوات مماثلة', ko: '유사한 도구와 비교' },
  // Badge/link shown only when the tool has an authoritative, single-subject
  // dedicated review (src/generated/feature-review-index.json) — visually
  // distinct from the plain "Read review" text link and from the "N articles
  // mention this tool" count, both of which stay unchanged.
  featureArticleBadge: { en: 'Feature Article', de: 'Ausführliche Rezension', fr: 'Article dédié', ja: '特集記事', zh: '专题文章', es: 'Artículo destacado', pt: 'Artigo destacado', ar: 'مقال متخصص', ko: '심층 리뷰' },
  archivedBadge: { en: 'Archived', de: 'Archiviert', fr: 'Archivé', ja: 'アーカイブ済み', zh: '已归档', es: 'Archivado', pt: 'Arquivado', ar: 'مؤرشف', ko: '보관됨' },
  delistedBadge: { en: 'Not found in store', de: 'Nicht mehr im Store', fr: 'Introuvable dans le store', ja: 'ストアで見つかりません', zh: '商店中已找不到', es: 'No aparece en la tienda', pt: 'Não encontrado na loja', ar: 'غير موجود في المتجر', ko: '스토어에서 찾을 수 없음' },
  unmaintainedBadge: { en: 'No longer maintained', de: 'Nicht mehr gepflegt', fr: 'Plus maintenu', ja: 'メンテナンス終了', zh: '已停止维护', es: 'Sin mantenimiento', pt: 'Sem manutenção', ar: 'لم يعد مُصانًا', ko: '유지보수 종료' },
  staleListingBadgeWarn: { en: 'Not verified in 6+ months', de: 'Seit über 6 Monaten nicht geprüft', fr: 'Non vérifié depuis plus de 6 mois', ja: '6ヶ月以上未確認', zh: '超过6个月未核实', es: 'Sin verificar desde hace más de 6 meses', pt: 'Não verificado há mais de 6 meses', ar: 'لم يُتحقَّق منه منذ أكثر من 6 أشهر', ko: '6개월 넘게 확인되지 않음' },
  staleListingTooltipWarn: {
    en: 'PromptQuorum has not re-verified this listing in over 6 months. Local-AI tools change fast — check the official source before installing.',
    de: 'PromptQuorum hat diesen Eintrag seit über 6 Monaten nicht erneut geprüft. Lokale KI-Tools ändern sich schnell — vor der Installation die offizielle Quelle prüfen.',
    fr: 'PromptQuorum n’a pas revérifié cette fiche depuis plus de 6 mois. Les outils d’IA locale évoluent vite — vérifiez la source officielle avant d’installer.',
    ja: 'PromptQuorumはこの情報を6ヶ月以上再確認していません。ローカルAIツールは変化が速いため、インストール前に公式情報源を確認してください。',
    zh: 'PromptQuorum 已超过6个月未重新核实该条目。本地 AI 工具变化很快——安装前请查看官方来源。',
    es: 'PromptQuorum no ha vuelto a verificar esta ficha en más de 6 meses. Las herramientas de IA local cambian rápido: revisa la fuente oficial antes de instalar.',
    pt: 'A PromptQuorum não reverificou este registro há mais de 6 meses. As ferramentas de IA local mudam rápido — confira a fonte oficial antes de instalar.',
    ar: 'لم تُعِد PromptQuorum التحقق من هذا العنصر منذ أكثر من 6 أشهر. تتغير أدوات الذكاء الاصطناعي المحلي بسرعة — تحقق من المصدر الرسمي قبل التثبيت.',
    ko: 'PromptQuorum이 6개월 넘게 이 항목을 다시 확인하지 않았습니다. 로컬 AI 도구는 빠르게 변하니 설치 전에 공식 출처를 확인하세요.',
  },
  staleListingBadgeOld: { en: 'Not verified in over a year', de: 'Seit über einem Jahr nicht geprüft', fr: 'Non vérifié depuis plus d’un an', ja: '1年以上未確認', zh: '一年多未核实', es: 'Sin verificar desde hace más de un año', pt: 'Não verificado há mais de um ano', ar: 'لم يُتحقَّق منه منذ أكثر من عام', ko: '1년 넘게 확인되지 않음' },
  staleListingTooltipOld: {
    en: 'PromptQuorum has not re-verified this listing in over a year. Details may be outdated — check the official source before installing.',
    de: 'PromptQuorum hat diesen Eintrag seit über einem Jahr nicht erneut geprüft. Angaben können veraltet sein — vor der Installation die offizielle Quelle prüfen.',
    fr: 'PromptQuorum n’a pas revérifié cette fiche depuis plus d’un an. Les informations peuvent être obsolètes — vérifiez la source officielle avant d’installer.',
    ja: 'PromptQuorumはこの情報を1年以上再確認していません。内容が古い可能性があるため、インストール前に公式情報源を確認してください。',
    zh: 'PromptQuorum 已超过一年未重新核实该条目，信息可能已过时——安装前请查看官方来源。',
    es: 'PromptQuorum no ha vuelto a verificar esta ficha en más de un año. Los datos pueden estar desactualizados: revisa la fuente oficial antes de instalar.',
    pt: 'A PromptQuorum não reverificou este registro há mais de um ano. Os dados podem estar desatualizados — confira a fonte oficial antes de instalar.',
    ar: 'لم تُعِد PromptQuorum التحقق من هذا العنصر منذ أكثر من عام. قد تكون التفاصيل قديمة — تحقق من المصدر الرسمي قبل التثبيت.',
    ko: 'PromptQuorum이 1년 넘게 이 항목을 다시 확인하지 않았습니다. 정보가 오래되었을 수 있으니 설치 전에 공식 출처를 확인하세요.',
  },
  appLastUpdateLabel: { en: 'App last updated', de: 'App zuletzt aktualisiert', fr: 'App mise à jour le', ja: 'アプリ最終更新', zh: '应用最近更新', es: 'App actualizada el', pt: 'App atualizado em', ar: 'آخر تحديث للتطبيق', ko: '앱 마지막 업데이트' },
  appQuietBadge: { en: 'No app update in 3+ months', de: 'Seit über 3 Monaten kein App-Update', fr: 'Aucune mise à jour depuis plus de 3 mois', ja: '3ヶ月以上アプリ更新なし', zh: '超过3个月没有应用更新', es: 'Sin actualizaciones desde hace más de 3 meses', pt: 'Sem atualização há mais de 3 meses', ar: 'لا تحديث للتطبيق منذ أكثر من 3 أشهر', ko: '3개월 넘게 앱 업데이트 없음' },
  appQuietTooltip: {
    en: 'The app itself has had no release or update in over 3 months. It may still work, but development has slowed — check the official source before relying on it.',
    de: 'Die App selbst hat seit über 3 Monaten kein Release oder Update erhalten. Sie funktioniert vielleicht noch, aber die Entwicklung hat sich verlangsamt — vor dem Einsatz die offizielle Quelle prüfen.',
    fr: 'L’application n’a reçu aucune version ni mise à jour depuis plus de 3 mois. Elle peut encore fonctionner, mais le développement ralentit — vérifiez la source officielle avant de vous y fier.',
    ja: 'このアプリ自体に3ヶ月以上リリースや更新がありません。まだ動作する可能性はありますが、開発が停滞しています。利用前に公式情報源を確認してください。',
    zh: '该应用本身已超过3个月没有发布或更新。它可能仍能使用，但开发已放缓——依赖前请查看官方来源。',
    es: 'La propia app no ha recibido versiones ni actualizaciones en más de 3 meses. Puede seguir funcionando, pero el desarrollo se ha ralentizado: revisa la fuente oficial antes de depender de ella.',
    pt: 'O próprio app não recebe versões nem atualizações há mais de 3 meses. Pode ainda funcionar, mas o desenvolvimento desacelerou — confira a fonte oficial antes de depender dele.',
    ar: 'لم يتلقَّ التطبيق نفسه أي إصدار أو تحديث منذ أكثر من 3 أشهر. قد يظل يعمل، لكن التطوير تباطأ — تحقق من المصدر الرسمي قبل الاعتماد عليه.',
    ko: '앱 자체가 3개월 넘게 릴리스나 업데이트가 없습니다. 아직 작동할 수 있지만 개발이 둔화되었으니 의존하기 전에 공식 출처를 확인하세요.',
  },
  appDeadBadge: { en: 'No update in 6+ months — likely a dead project', de: 'Seit über 6 Monaten kein Update — vermutlich ein totes Projekt', fr: 'Aucune mise à jour depuis plus de 6 mois — projet probablement abandonné', ja: '6ヶ月以上更新なし — 開発終了の可能性大', zh: '超过6个月没有更新——很可能已停止开发', es: 'Sin actualizaciones desde hace más de 6 meses — probablemente un proyecto abandonado', pt: 'Sem atualização há mais de 6 meses — provavelmente um projeto abandonado', ar: 'لا تحديث منذ أكثر من 6 أشهر — على الأرجح مشروع متوقف', ko: '6개월 넘게 업데이트 없음 — 중단된 프로젝트일 가능성 높음' },
  appDeadTooltip: {
    en: 'The app itself has had no release or update in over 6 months. This looks like a dead project: expect missing fixes, security patches and compatibility with new models or OS versions.',
    de: 'Die App selbst hat seit über 6 Monaten kein Release oder Update erhalten. Das sieht nach einem toten Projekt aus: Es fehlen vermutlich Fehlerbehebungen, Sicherheitspatches und Kompatibilität mit neuen Modellen oder Betriebssystemen.',
    fr: 'L’application n’a reçu aucune version ni mise à jour depuis plus de 6 mois. Il s’agit probablement d’un projet abandonné : attendez-vous à l’absence de correctifs, de correctifs de sécurité et de compatibilité avec les nouveaux modèles ou systèmes.',
    ja: 'このアプリ自体に6ヶ月以上リリースや更新がありません。開発が止まったプロジェクトと思われ、修正やセキュリティパッチ、新しいモデルやOSへの対応は期待できません。',
    zh: '该应用本身已超过6个月没有发布或更新。这看起来是一个已停止的项目：可能缺少修复、安全补丁以及对新模型或新系统的兼容。',
    es: 'La propia app no ha recibido versiones ni actualizaciones en más de 6 meses. Parece un proyecto abandonado: cabe esperar que falten correcciones, parches de seguridad y compatibilidad con modelos o sistemas nuevos.',
    pt: 'O próprio app não recebe versões nem atualizações há mais de 6 meses. Parece um projeto abandonado: espere falta de correções, patches de segurança e compatibilidade com novos modelos ou sistemas.',
    ar: 'لم يتلقَّ التطبيق نفسه أي إصدار أو تحديث منذ أكثر من 6 أشهر. يبدو أنه مشروع متوقف: توقّع غياب الإصلاحات والتصحيحات الأمنية والتوافق مع النماذج أو الأنظمة الجديدة.',
    ko: '앱 자체가 6개월 넘게 릴리스나 업데이트가 없습니다. 중단된 프로젝트로 보이며, 버그 수정·보안 패치·새 모델이나 OS 호환성을 기대하기 어렵습니다.',
  },
  detailsButton: { en: 'Details', de: 'Details', fr: 'Détails', ja: '詳細', zh: '详情', es: 'Detalles', pt: 'Detalhes', ar: 'التفاصيل', ko: '상세 정보' },
  githubLink: { en: 'GitHub ↗', de: 'GitHub ↗', fr: 'GitHub ↗', ja: 'GitHub ↗', zh: 'GitHub ↗', es: 'GitHub ↗', pt: 'GitHub ↗', ar: 'GitHub ↗', ko: 'GitHub ↗' },
  getItLink: { en: 'Get it ↗', de: 'Herunterladen ↗', fr: 'Télécharger ↗', ja: '入手する ↗', zh: '立即获取 ↗', es: 'Obtenerlo ↗', pt: 'Obter ↗', ar: 'احصل عليه ↗', ko: '받기 ↗' },

  // --- ToolDrawer ---
  statusPlanned: { en: 'Planned', de: 'Geplant', fr: 'Prévu', ja: '予定', zh: '计划中', es: 'Planeado', pt: 'Planejado', ar: 'مخطَّط له', ko: '예정됨' },
  statusListed: { en: 'Listed', de: 'Gelistet', fr: 'Répertorié', ja: '掲載中', zh: '已收录', es: 'Listado', pt: 'Listado', ar: 'مُدرج', ko: '등재됨' },
  statusVerified: { en: 'Verified', de: 'Verifiziert', fr: 'Vérifié', ja: '検証済み', zh: '已验证', es: 'Verificado', pt: 'Verificado', ar: 'مُتحقَّق منه', ko: '검증됨' },
  statusTested: { en: 'PromptQuorum-tested', de: 'Von PromptQuorum getestet', fr: 'Testé par PromptQuorum', ja: 'PromptQuorumがテスト済み', zh: 'PromptQuorum已测试', es: 'Probado por PromptQuorum', pt: 'Testado pela PromptQuorum', ar: 'اختبرته PromptQuorum', ko: 'PromptQuorum 테스트 완료' },
  detailCategory: { en: 'Category', de: 'Kategorie', fr: 'Catégorie', ja: 'カテゴリー', zh: '类别', es: 'Categoría', pt: 'Categoria', ar: 'الفئة', ko: '카테고리' },
  detailInterface: { en: 'Interface', de: 'Schnittstelle', fr: 'Interface', ja: 'インターフェース', zh: '界面', es: 'Interfaz', pt: 'Interface', ar: 'الواجهة', ko: '인터페이스' },
  detailRuns: { en: 'Runs', de: 'Läuft', fr: 'Exécution', ja: '実行環境', zh: '运行方式', es: 'Ejecución', pt: 'Execução', ar: 'طريقة التشغيل', ko: '실행 방식' },
  detailEngine: { en: 'Engine', de: 'Engine', fr: 'Moteur', ja: 'エンジン', zh: '引擎', es: 'Motor', pt: 'Motor', ar: 'المحرك', ko: '엔진' },
  detailPrice: { en: 'Price', de: 'Preis', fr: 'Prix', ja: '価格', zh: '价格', es: 'Precio', pt: 'Preço', ar: 'السعر', ko: '가격' },
  detailLicense: { en: 'License', de: 'Lizenz', fr: 'Licence', ja: 'ライセンス', zh: '许可证', es: 'Licencia', pt: 'Licença', ar: 'الترخيص', ko: '라이선스' },
  licenseModalMultiple: {
    en: 'Multiple licenses', de: 'Mehrere Lizenzen', fr: 'Licences multiples', ja: '複数のライセンス',
    zh: '多种许可证', es: 'Varias licencias', pt: 'Várias licenças', ar: 'رخص متعددة', ko: '복수 라이선스',
  },
  licenseModalMultipleNote: {
    en: 'This tool combines more than one license, one per component:',
    de: 'Dieses Tool kombiniert mehrere Lizenzen, eine pro Komponente:',
    fr: 'Cet outil combine plusieurs licences, une par composant :',
    ja: 'このツールは複数のライセンスをコンポーネントごとに組み合わせている：',
    zh: '该工具按组件组合了多种许可证：',
    es: 'Esta herramienta combina más de una licencia, una por componente:',
    pt: 'Esta ferramenta combina mais de uma licença, uma por componente:',
    ar: 'تجمع هذه الأداة أكثر من رخصة، واحدة لكل مكوّن:',
    ko: '이 도구는 구성 요소별로 서로 다른 라이선스를 함께 사용한다:',
  },
  licenseModalReadGuide: {
    en: 'Read the full license guide ↗', de: 'Vollständigen Lizenz-Leitfaden lesen ↗', fr: 'Lire le guide complet des licences ↗',
    ja: 'ライセンス完全ガイドを読む ↗', zh: '阅读完整许可证指南 ↗', es: 'Leer la guía completa de licencias ↗',
    pt: 'Ler o guia completo de licenças ↗', ar: 'قراءة الدليل الكامل للتراخيص ↗', ko: '전체 라이선스 가이드 읽기 ↗',
  },
  licenseModalRawLabel: {
    en: 'As listed for this tool:', de: 'Für dieses Tool angegeben:', fr: 'Tel qu’indiqué pour cet outil :',
    ja: 'このツールの表記:', zh: '本工具标注为：', es: 'Tal como figura para esta herramienta:',
    pt: 'Conforme listado para esta ferramenta:', ar: 'كما هو مُدرج لهذه الأداة:', ko: '이 도구에 표기된 값:',
  },
  detailPlatforms: { en: 'Platforms', de: 'Plattformen', fr: 'Plateformes', ja: '対応プラットフォーム', zh: '支持平台', es: 'Plataformas', pt: 'Plataformas', ar: 'المنصات', ko: '플랫폼' },
  detailWorksWith: { en: 'Works with', de: 'Kompatibel mit', fr: 'Compatible avec', ja: '対応先', zh: '兼容', es: 'Compatible con', pt: 'Compatível com', ar: 'يعمل مع', ko: '호환 대상' },
  detailMcp: { en: 'MCP support', de: 'MCP-Unterstützung', fr: 'Prise en charge MCP', ja: 'MCP対応', zh: 'MCP支持', es: 'Compatibilidad con MCP', pt: 'Compatibilidade com MCP', ar: 'دعم MCP', ko: 'MCP 지원' },
  detailHardware: { en: 'Hardware', de: 'Hardware', fr: 'Matériel', ja: 'ハードウェア', zh: '硬件', es: 'Hardware', pt: 'Hardware', ar: 'العتاد', ko: '하드웨어' },
  detailAdded: { en: 'Added', de: 'Hinzugefügt', fr: 'Ajouté', ja: '追加日', zh: '添加日期', es: 'Añadido', pt: 'Adicionado', ar: 'تاريخ الإضافة', ko: '추가일' },
  detailLastVerified: { en: 'Last verified', de: 'Zuletzt geprüft', fr: 'Dernière vérification', ja: '最終確認日', zh: '最后验证日期', es: 'Última verificación', pt: 'Última verificação', ar: 'آخر تحقق', ko: '마지막 확인일' },
  detailVersion: { en: 'Version', de: 'Version', fr: 'Version', ja: 'バージョン', zh: '版本', es: 'Versión', pt: 'Versão', ar: 'الإصدار', ko: '버전' },
  cardLastUpdatedTemplate: {
    en: 'Updated {date}', de: 'Aktualisiert am {date}', fr: 'Mis à jour le {date}', ja: '{date} 更新',
    zh: '{date} 更新', es: 'Actualizado el {date}', pt: 'Atualizado em {date}', ar: 'حُدِّث في {date}', ko: '{date} 업데이트',
  },
  cardLastUpdatedAriaLabel: {
    en: 'Last updated', de: 'Zuletzt aktualisiert', fr: 'Dernière mise à jour', ja: '最終更新日',
    zh: '最后更新日期', es: 'Última actualización', pt: 'Última atualização', ar: 'آخر تحديث', ko: '마지막 업데이트',
  },
  lastUpdatedTooltip: {
    en: 'This is the date PromptQuorum last verified this listing.',
    de: 'An diesem Datum hat PromptQuorum diesen Eintrag zuletzt geprüft.',
    fr: 'Date à laquelle PromptQuorum a vérifié cette fiche pour la dernière fois.',
    ja: 'PromptQuorumがこの情報を最後に確認した日付です。',
    zh: '这是 PromptQuorum 最后一次核实该条目的日期。',
    es: 'Fecha en la que PromptQuorum verificó por última vez esta ficha.',
    pt: 'Data em que a PromptQuorum verificou esta ficha pela última vez.',
    ar: 'هذا هو التاريخ الذي تحققت فيه PromptQuorum من هذا الإدراج آخر مرة.',
    ko: 'PromptQuorum이 이 항목을 마지막으로 확인한 날짜입니다.',
  },
  bestFor: { en: 'Best for:', de: 'Am besten für:', fr: 'Idéal pour :', ja: '最適な用途:', zh: '最适合：', es: 'Ideal para:', pt: 'Ideal para:', ar: 'الأنسب لـ:', ko: '적합한 용도:' },
  limits: { en: 'Limits:', de: 'Grenzen:', fr: 'Limites :', ja: '制限:', zh: '局限性：', es: 'Limitaciones:', pt: 'Limitações:', ar: 'القيود:', ko: '한계:' },
  founderConnect: { en: 'Connect:', de: 'Kontakt:', fr: 'Contact :', ja: '連絡先:', zh: '联系方式：', es: 'Contacto:', pt: 'Contato:', ar: 'تواصل:', ko: '연락처:' },
  claimEntryTemplate: {
    en: 'Claim this entry — if you build or maintain {appName}, email hello@promptquorum.com to add a founder statement.',
    de: 'Diesen Eintrag beanspruchen — wenn du {appName} entwickelst oder betreust, schreib an hello@promptquorum.com, um ein Gründer-Statement hinzuzufügen.',
    fr: 'Revendiquer cette fiche — si vous développez ou maintenez {appName}, écrivez à hello@promptquorum.com pour ajouter une déclaration du fondateur.',
    ja: 'このエントリーを申請する — {appName}を開発・運営している場合は、hello@promptquorum.com宛にメールして創業者コメントを追加してください。',
    zh: '认领此条目——如果你开发或维护{appName}，请发邮件至hello@promptquorum.com添加创始人声明。',
    es: 'Reclamar esta ficha: si desarrollas o mantienes {appName}, escribe a hello@promptquorum.com para añadir una declaración del fundador.',
    pt: 'Reivindicar este registro — se você desenvolve ou mantém o {appName}, envie um e-mail para hello@promptquorum.com para adicionar um depoimento do fundador.',
    ar: 'طالِب بهذا العنصر — إذا كنت تطوّر أو تُشرف على {appName}، راسلنا على hello@promptquorum.com لإضافة تصريح من المؤسس.',
    ko: '이 항목 소유권 주장하기 — {appName}을(를) 개발하거나 운영하신다면 hello@promptquorum.com으로 이메일을 보내 창립자 의견을 추가하세요.',
  },
  whyClaimIt: { en: 'Why claim it', de: 'Warum beanspruchen?', fr: 'Pourquoi la revendiquer', ja: '申請するメリット', zh: '为什么要认领', es: 'Por qué reclamarla', pt: 'Por que reivindicar', ar: 'لماذا تطالب بها', ko: '소유권 주장하는 이유' },
  hideDetails: { en: 'Hide details', de: 'Details ausblenden', fr: 'Masquer les détails', ja: '詳細を非表示', zh: '隐藏详情', es: 'Ocultar detalles', pt: 'Ocultar detalhes', ar: 'إخفاء التفاصيل', ko: '상세 정보 숨기기' },
  verifiedBadgeTitle: { en: 'Get the "Verified" badge.', de: 'Erhalte das „Verifiziert"-Abzeichen.', fr: 'Obtenez le badge « Vérifié ».', ja: '「検証済み」バッジを取得。', zh: '获取"已验证"徽章。', es: 'Consigue la insignia "Verificado".', pt: 'Obtenha o selo "Verificado".', ar: 'احصل على شارة "مُتحقَّق منه".', ko: "'검증됨' 배지 받기." },
  verifiedBadgeBodyTemplate: {
    en: 'Claimed entries carry a visible marker showing the details on this page were confirmed by the people who actually build {appName}, not just pulled from a repository.',
    de: 'Beanspruchte Einträge tragen ein sichtbares Zeichen, das zeigt, dass die Angaben auf dieser Seite von den Leuten bestätigt wurden, die {appName} tatsächlich entwickeln — nicht nur aus einem Repository übernommen.',
    fr: "Les fiches revendiquées portent un repère visible indiquant que les informations de cette page ont été confirmées par les personnes qui développent réellement {appName}, et non simplement extraites d'un dépôt.",
    ja: '申請済みのエントリーには、このページの情報が{appName}を実際に開発している人によって確認されたことを示す目印が表示されます。単にリポジトリから取得したものではありません。',
    zh: '已认领的条目会带有明显标记，表明此页面上的信息已由实际开发{appName}的团队确认，而非仅从代码仓库抓取。',
    es: 'Las fichas reclamadas llevan una marca visible que indica que la información de esta página fue confirmada por las personas que realmente desarrollan {appName}, no solo extraída de un repositorio.',
    pt: 'Os registros reivindicados exibem uma marca visível mostrando que as informações desta página foram confirmadas pelas pessoas que realmente desenvolvem o {appName}, e não apenas extraídas de um repositório.',
    ar: 'تحمل العناصر التي تمت المطالبة بها علامة واضحة تُظهر أن المعلومات في هذه الصفحة أكدها الأشخاص الذين يطوّرون {appName} فعليًا، وليست مأخوذة فقط من مستودع الشيفرة.',
    ko: '소유권이 확인된 항목에는 이 페이지의 정보가 {appName}을(를) 실제로 개발하는 사람들이 확인한 내용임을 보여주는 표시가 붙습니다. 단순히 저장소에서 가져온 정보가 아닙니다.',
  },
  correctRecordTitle: { en: 'Correct the record.', de: 'Fehler korrigieren.', fr: 'Corriger les informations.', ja: '情報を修正する。', zh: '更正信息。', es: 'Corregir la información.', pt: 'Corrigir as informações.', ar: 'تصحيح المعلومات.', ko: '정보 수정하기.' },
  correctRecordBody: {
    en: 'Flag wrong specs, outdated benchmarks, or missing features directly to us, and they get fixed in the article — before the next reader sees them.',
    de: 'Melde uns falsche Angaben, veraltete Benchmarks oder fehlende Funktionen direkt — sie werden im Artikel korrigiert, bevor der nächste Leser sie sieht.',
    fr: "Signalez-nous directement des caractéristiques erronées, des benchmarks obsolètes ou des fonctionnalités manquantes, et elles seront corrigées dans l'article avant que le prochain lecteur ne les voie.",
    ja: '誤った仕様、古いベンチマーク、不足している機能を直接私たちに知らせてください。次の読者が見る前に記事内で修正します。',
    zh: '直接向我们反馈错误的规格、过时的基准数据或缺失的功能，我们会在下一位读者看到之前更正文章内容。',
    es: 'Avísanos directamente de especificaciones incorrectas, puntos de referencia desactualizados o funciones faltantes, y los corregiremos en el artículo antes de que el próximo lector los vea.',
    pt: 'Aponte diretamente para nós especificações incorretas, benchmarks desatualizados ou recursos ausentes, e eles serão corrigidos no artigo antes que o próximo leitor os veja.',
    ar: 'أبلغنا مباشرة عن المواصفات الخاطئة أو المعايير القديمة أو الميزات الناقصة، وسيتم تصحيحها في المقال قبل أن يراها القارئ التالي.',
    ko: '잘못된 사양, 오래된 벤치마크, 누락된 기능을 저희에게 직접 알려주시면 다음 독자가 보기 전에 기사에서 수정하겠습니다.',
  },
  addStatementTitle: { en: 'Add your own statement.', de: 'Eigenes Statement hinzufügen.', fr: 'Ajouter votre propre déclaration.', ja: '独自のコメントを追加。', zh: '添加你自己的声明。', es: 'Añade tu propia declaración.', pt: 'Adicione seu próprio depoimento.', ar: 'أضف تصريحك الخاص.', ko: '나만의 의견 추가하기.' },
  addStatementBody: {
    en: "A short founder note — why you built it, what it's best at, where it falls short — runs next to the editorial review, in your own words.",
    de: 'Ein kurzes Statement des Gründers — warum du es entwickelt hast, worin es besonders gut ist, wo es Grenzen hat — erscheint neben der redaktionellen Bewertung, in deinen eigenen Worten.',
    fr: "Une brève note du fondateur — pourquoi vous l'avez créé, ce en quoi il excelle, ses limites — s'affiche à côté de l'avis éditorial, dans vos propres mots.",
    ja: 'なぜ開発したのか、何が得意なのか、どこに限界があるのか — 創業者からの短いコメントが、あなた自身の言葉で編集レビューの隣に掲載されます。',
    zh: '一段简短的创始人说明——为什么开发它、擅长什么、局限在哪里——将以你自己的话呈现在编辑点评旁边。',
    es: 'Una breve nota del fundador — por qué lo creaste, en qué destaca, dónde tiene límites — aparece junto a la reseña editorial, en tus propias palabras.',
    pt: 'Uma breve nota do fundador — por que você o criou, no que ele se destaca, onde ele tem limitações — aparece ao lado da análise editorial, em suas próprias palavras.',
    ar: 'ملاحظة قصيرة من المؤسس — لماذا طوّرته، وما الذي يتميز فيه، وأين تكمن حدوده — تظهر بجانب المراجعة التحريرية، بكلماتك أنت.',
    ko: '왜 만들었는지, 무엇을 가장 잘하는지, 어떤 한계가 있는지에 대한 창립자의 짧은 메모가 여러분 자신의 말로 편집 리뷰 옆에 실립니다.',
  },
  freeVisibilityTitle: { en: 'Free, ongoing visibility.', de: 'Kostenlose, dauerhafte Sichtbarkeit.', fr: 'Visibilité gratuite et continue.', ja: '無料で継続的な露出。', zh: '免费的长期曝光。', es: 'Visibilidad gratuita y continua.', pt: 'Visibilidade gratuita e contínua.', ar: 'ظهور مستمر ومجاني.', ko: '무료로 지속되는 노출.' },
  freeVisibilityBodyTemplate: {
    en: 'No cost, no ad spend. Everyone who compares {appName} against alternatives on this site sees your correction and your statement.',
    de: 'Keine Kosten, keine Werbeausgaben. Jeder, der {appName} auf dieser Seite mit Alternativen vergleicht, sieht deine Korrektur und dein Statement.',
    fr: 'Aucun coût, aucune dépense publicitaire. Toute personne qui compare {appName} aux alternatives sur ce site voit votre correction et votre déclaration.',
    ja: '費用も広告費も不要です。このサイトで{appName}を他の選択肢と比較する人は誰でも、あなたの修正とコメントを目にします。',
    zh: '无需费用，无需广告支出。每个在本站将{appName}与其他方案对比的人都会看到你的更正和声明。',
    es: 'Sin costo, sin gasto publicitario. Todos los que comparen {appName} con alternativas en este sitio verán tu corrección y tu declaración.',
    pt: 'Sem custo, sem gasto com anúncios. Todos que comparam o {appName} com alternativas neste site veem sua correção e seu depoimento.',
    ar: 'بلا تكلفة وبلا إنفاق إعلاني. كل من يقارن {appName} بالبدائل على هذا الموقع سيرى تصحيحك وتصريحك.',
    ko: '비용도, 광고비도 들지 않습니다. 이 사이트에서 {appName}을(를) 다른 대안과 비교하는 모든 사람이 여러분의 수정 사항과 의견을 보게 됩니다.',
  },
  emailPrefix: { en: 'Email', de: 'E-Mail an', fr: 'Envoyez un e-mail à', ja: 'メール送信先:', zh: '发送邮件至', es: 'Envía un correo a', pt: 'Envie um e-mail para', ar: 'راسلنا على', ko: '이메일 보내기:' },
  emailSuffixTemplate: {
    en: '— put {appName} in the subject line.', de: '— gib {appName} als Betreff an.',
    fr: "— indiquez {appName} dans l'objet.", ja: '— 件名に{appName}と記載してください。',
    zh: '——请在邮件主题中注明{appName}。', es: '— indica {appName} en el asunto.',
    pt: '— coloque {appName} no assunto.', ar: '— واذكر {appName} في سطر الموضوع.',
    ko: '— 제목에 {appName}을(를) 적어주세요.',
  },
  copyEntryAriaLabel: { en: 'Copy entry details', de: 'Eintragsdetails kopieren', fr: 'Copier les détails de la fiche', ja: 'エントリーの詳細をコピー', zh: '复制条目详情', es: 'Copiar detalles de la ficha', pt: 'Copiar detalhes do registro', ar: 'نسخ تفاصيل العنصر', ko: '항목 세부정보 복사' },
  copied: { en: 'Copied', de: 'Kopiert', fr: 'Copié', ja: 'コピーしました', zh: '已复制', es: 'Copiado', pt: 'Copiado', ar: 'تم النسخ', ko: '복사됨' },
  copyLabel: { en: 'Copy', de: 'Kopieren', fr: 'Copier', ja: 'コピー', zh: '复制', es: 'Copiar', pt: 'Copiar', ar: 'نسخ', ko: '복사' },
  closeAriaLabel: { en: 'Close', de: 'Schließen', fr: 'Fermer', ja: '閉じる', zh: '关闭', es: 'Cerrar', pt: 'Fechar', ar: 'إغلاق', ko: '닫기' },
  founderReviewedBannerLabel: { en: 'Founder-reviewed.', de: 'Vom Gründer geprüft.', fr: 'Vérifié par le fondateur.', ja: '創業者確認済み。', zh: '创始人已审核。', es: 'Revisado por el fundador.', pt: 'Revisado pelo fundador.', ar: 'راجعه المؤسس.', ko: '창립자 검토 완료.' },
  founderReviewedBannerBodyTemplate: {
    en: "{name}'s founder reviewed this entry's technical specs and description for accuracy. The review itself remains independent PromptQuorum editorial content.",
    de: 'Der Gründer von {name} hat die technischen Angaben und die Beschreibung dieses Eintrags auf Richtigkeit geprüft. Die Bewertung selbst bleibt unabhängiger redaktioneller Inhalt von PromptQuorum.',
    fr: "Le fondateur de {name} a vérifié l'exactitude des caractéristiques techniques et de la description de cette fiche. L'avis lui-même reste un contenu éditorial indépendant de PromptQuorum.",
    ja: '{name}の創業者が、このエントリーの技術仕様と説明の正確性を確認しました。レビュー自体はPromptQuorumの独立した編集コンテンツのままです。',
    zh: '{name}的创始人已核实此条目的技术规格和描述的准确性。点评本身仍为PromptQuorum独立的编辑内容。',
    es: 'El fundador de {name} revisó la exactitud de las especificaciones técnicas y la descripción de esta ficha. La reseña en sí sigue siendo contenido editorial independiente de PromptQuorum.',
    pt: 'O fundador do {name} revisou a precisão das especificações técnicas e da descrição deste registro. A análise em si continua sendo conteúdo editorial independente da PromptQuorum.',
    ar: 'راجع مؤسس {name} دقة المواصفات التقنية ووصف هذا العنصر. تبقى المراجعة نفسها محتوى تحريريًا مستقلاً من PromptQuorum.',
    ko: '{name}의 창립자가 이 항목의 기술 사양과 설명의 정확성을 검토했습니다. 리뷰 자체는 PromptQuorum의 독립적인 편집 콘텐츠로 유지됩니다.',
  },
  founderReviewedAgainTemplate: {
    en: 'Reviewed {count} times by the founder: {dates}.',
    de: 'Vom Gründer {count}-mal geprüft: {dates}.',
    fr: 'Vérifié {count} fois par le fondateur : {dates}.',
    ja: '創業者が{count}回確認しました:{dates}。',
    zh: '创始人已审核{count}次:{dates}。',
    es: 'Revisado {count} veces por el fundador: {dates}.',
    pt: 'Revisado {count} vezes pelo fundador: {dates}.',
    ar: 'راجعه المؤسس {count} مرات: {dates}.',
    ko: '창립자가 {count}회 검토했습니다: {dates}.',
  },
  staleAppsBannerLabel: { en: 'Maintenance warning.', de: 'Wartungswarnung.', fr: 'Avertissement de maintenance.', ja: 'メンテナンス警告。', zh: '维护警告。', es: 'Advertencia de mantenimiento.', pt: 'Aviso de manutenção.', ar: 'تحذير الصيانة.', ko: '유지보수 경고.' },
  staleAppsBannerBodyTemplate: {
    en: 'This article covers apps that have had no update in more than 3 months (date of the last upstream update in brackets): {apps}. They may be unmaintained, so check that they still work for you before relying on them.',
    de: 'Dieser Artikel behandelt Apps, die seit mehr als 3 Monaten kein Update erhalten haben (Datum des letzten Upstream-Updates in Klammern): {apps}. Sie werden möglicherweise nicht mehr gepflegt. Prüfen Sie daher, ob sie bei Ihnen noch funktionieren, bevor Sie sich darauf verlassen.',
    fr: "Cet article traite d'apps sans mise à jour depuis plus de 3 mois (date de la dernière mise à jour en amont entre parenthèses) : {apps}. Elles ne sont peut-être plus maintenues : vérifiez qu'elles fonctionnent encore chez vous avant de vous y fier.",
    ja: 'この記事は、3か月以上更新がないアプリを扱っています（括弧内は最後のアップストリーム更新日）：{apps}。メンテナンスされていない可能性があるため、頼る前にお使いの環境で動作するか確認してください。',
    zh: '本文涉及超过3个月没有更新的应用（括号内为上游最后一次更新日期）：{apps}。它们可能已无人维护，依赖之前请先确认其在您的设备上仍能正常运行。',
    es: 'Este artículo trata de apps sin actualizaciones desde hace más de 3 meses (entre paréntesis, la fecha de la última actualización original): {apps}. Es posible que ya no tengan mantenimiento: comprueba que siguen funcionando en tu equipo antes de depender de ellas.',
    pt: 'Este artigo trata de apps sem atualização há mais de 3 meses (entre parênteses, a data da última atualização original): {apps}. Elas podem estar sem manutenção: confirme que ainda funcionam no seu computador antes de depender delas.',
    ar: 'يتناول هذا المقال تطبيقات لم تتلقَّ أي تحديث منذ أكثر من 3 أشهر (تاريخ آخر تحديث أصلي بين قوسين): {apps}. قد لا تكون قيد الصيانة، فتأكد من أنها ما زالت تعمل على جهازك قبل الاعتماد عليها.',
    ko: '이 글은 3개월 넘게 업데이트가 없는 앱을 다룹니다(괄호 안은 마지막 업스트림 업데이트 날짜): {apps}. 더 이상 유지보수되지 않을 수 있으므로 의존하기 전에 사용 중인 환경에서 여전히 작동하는지 확인하십시오.',
  },
  pqReviewHeading: { en: 'PromptQuorum review', de: 'PromptQuorum-Bewertung', fr: 'Avis de PromptQuorum', ja: 'PromptQuorumレビュー', zh: 'PromptQuorum点评', es: 'Reseña de PromptQuorum', pt: 'Análise da PromptQuorum', ar: 'مراجعة PromptQuorum', ko: 'PromptQuorum 리뷰' },
  testedOnTemplate: { en: 'Tested {date} on {hw}', de: 'Getestet am {date} auf {hw}', fr: 'Testé le {date} sur {hw}', ja: '{hw}で{date}にテスト', zh: '于{date}在{hw}上测试', es: 'Probado el {date} en {hw}', pt: 'Testado em {date} em {hw}', ar: 'اختُبر في {date} على {hw}', ko: '{hw}에서 {date}에 테스트' },
  pqArticlesHeading: { en: 'PromptQuorum articles', de: 'PromptQuorum-Artikel', fr: 'Articles PromptQuorum', ja: 'PromptQuorumの記事', zh: 'PromptQuorum文章', es: 'Artículos de PromptQuorum', pt: 'Artigos da PromptQuorum', ar: 'مقالات PromptQuorum', ko: 'PromptQuorum 기사' },
  alternativesHeading: { en: 'Alternatives', de: 'Alternativen', fr: 'Alternatives', ja: '代替ツール', zh: '替代方案', es: 'Alternativas', pt: 'Alternativas', ar: 'بدائل', ko: '대안' },

  // --- ArticlesBlock ---
  noArticlesYet: {
    en: 'No PromptQuorum articles mention this tool yet.',
    de: 'Noch keine PromptQuorum-Artikel erwähnen dieses Tool.',
    fr: 'Aucun article PromptQuorum ne mentionne encore cet outil.',
    ja: 'この項目に言及するPromptQuorumの記事はまだありません。',
    zh: '目前还没有PromptQuorum文章提到此工具。',
    es: 'Ningún artículo de PromptQuorum menciona aún esta herramienta.',
    pt: 'Nenhum artigo da PromptQuorum menciona esta ferramenta ainda.',
    ar: 'لا توجد مقالات من PromptQuorum تذكر هذه الأداة بعد.',
    ko: '아직 이 도구를 언급한 PromptQuorum 기사가 없습니다.',
  },
  alsoMentionedIn: { en: 'Also mentioned in:', de: 'Auch erwähnt in:', fr: 'Également mentionné dans :', ja: 'その他の言及記事:', zh: '其他提及：', es: 'También mencionado en:', pt: 'Também mencionado em:', ar: 'مذكور أيضًا في:', ko: '다음에서도 언급됨:' },
  updatedPrefix: { en: 'Updated', de: 'Aktualisiert', fr: 'Mis à jour', ja: '更新日', zh: '更新于', es: 'Actualizado', pt: 'Atualizado', ar: 'تم التحديث', ko: '업데이트됨' },
  moreNotShownTemplate: { en: '+{n} more not shown', de: '+{n} weitere nicht angezeigt', fr: '+{n} de plus non affichés', ja: '他{n}件は非表示', zh: '另有{n}篇未显示', es: '+{n} más sin mostrar', pt: '+{n} não exibidos', ar: '+{n} أخرى غير معروضة', ko: '+{n}개 더 있음 (표시 안 됨)' },

  // --- ToolTable columns ---
  colTool: { en: 'Tool', de: 'Tool', fr: 'Outil', ja: 'ツール', zh: '工具', es: 'Herramienta', pt: 'Ferramenta', ar: 'الأداة', ko: '도구' },
  colLastUpdated: { en: 'Last Updated', de: 'Zuletzt aktualisiert', fr: 'Dernière mise à jour', ja: '最終更新日', zh: '最后更新日期', es: 'Última actualización', pt: 'Última atualização', ar: 'آخر تحديث', ko: '마지막 업데이트' },
  colStars: { en: 'Stars', de: 'Sterne', fr: 'Étoiles', ja: 'スター数', zh: '星标数', es: 'Estrellas', pt: 'Estrelas', ar: 'النجوم', ko: '스타 수' },
  colStatus: { en: 'Status', de: 'Status', fr: 'Statut', ja: 'ステータス', zh: '状态', es: 'Estado', pt: 'Status', ar: 'الحالة', ko: '상태' },
  colCategory: { en: 'Category', de: 'Kategorie', fr: 'Catégorie', ja: 'カテゴリー', zh: '类别', es: 'Categoría', pt: 'Categoria', ar: 'الفئة', ko: '카테고리' },
  colCompatFit: { en: 'Fit', de: 'Passt?', fr: 'Compatibilité', ja: '適合度', zh: '适配度', es: 'Compatibilidad', pt: 'Compatibilidade', ar: 'الملاءمة', ko: '적합도' },

  // --- hardware.ts headline/detail strings ---
  hwSetByEngine: { en: 'Set by your engine', de: 'Wird von deiner Engine bestimmt', fr: 'Déterminé par votre moteur', ja: '使用エンジンにより異なる', zh: '由所用引擎决定', es: 'Depende de tu motor', pt: 'Definido pelo seu motor', ar: 'يحدده المحرك الذي تستخدمه', ko: '사용 중인 엔진에 따라 결정됨' },
  hwSetByEngineDetail: {
    en: 'This is a client — Ollama, LM Studio or your server holds the model',
    de: 'Dies ist ein Client — Ollama, LM Studio oder dein Server hält das Modell vor',
    fr: 'Ceci est un client — Ollama, LM Studio ou votre serveur héberge le modèle',
    ja: 'これはクライアントです — モデルはOllama、LM Studio、またはあなたのサーバーが保持します',
    zh: '这是一个客户端——模型由Ollama、LM Studio或你的服务器承载',
    es: 'Esto es un cliente: Ollama, LM Studio o tu servidor aloja el modelo',
    pt: 'Isto é um cliente — o modelo fica no Ollama, LM Studio ou no seu servidor',
    ar: 'هذا عميل — يحتفظ Ollama أو LM Studio أو خادمك بالنموذج',
    ko: '이것은 클라이언트입니다 — Ollama, LM Studio 또는 사용자의 서버가 모델을 보유합니다',
  },
  hwSetByModel: { en: 'Set by the model you load', de: 'Wird vom geladenen Modell bestimmt', fr: 'Déterminé par le modèle que vous chargez', ja: '読み込むモデルにより異なる', zh: '由所加载的模型决定', es: 'Depende del modelo que cargues', pt: 'Definido pelo modelo que você carrega', ar: 'يحدده النموذج الذي تحمّله', ko: '로드하는 모델에 따라 결정됨' },
  hwSetByModelDetail: { en: 'The library itself is lightweight', de: 'Die Bibliothek selbst ist schlank', fr: 'La bibliothèque elle-même est légère', ja: 'ライブラリ自体は軽量です', zh: '该库本身非常轻量', es: 'La biblioteca en sí es ligera', pt: 'A biblioteca em si é leve', ar: 'المكتبة نفسها خفيفة', ko: '라이브러리 자체는 가볍습니다' },
  hwApproxRamHeadline: { en: '≈8 GB RAM for a 7B model', de: '≈8 GB RAM für ein 7B-Modell', fr: '≈8 Go de RAM pour un modèle 7B', ja: '7Bモデルで約8GBのRAM', zh: '7B模型约需8GB内存', es: '≈8 GB de RAM para un modelo de 7B', pt: '≈8 GB de RAM para um modelo de 7B', ar: '≈8 جيجابايت رام لنموذج 7B', ko: '7B 모델 기준 약 8GB RAM' },
  hwApproxRamDetail: {
    en: 'Loads models itself — scales with model size and quantisation',
    de: 'Lädt Modelle selbst — abhängig von Modellgröße und Quantisierung',
    fr: 'Charge les modèles lui-même — dépend de la taille du modèle et de la quantisation',
    ja: 'モデルを自身で読み込みます — モデルサイズと量子化によって変動します',
    zh: '自行加载模型——需求随模型大小和量化方式变化',
    es: 'Carga los modelos por sí mismo — varía según el tamaño del modelo y la cuantización',
    pt: 'Carrega os modelos sozinho — varia conforme o tamanho do modelo e a quantização',
    ar: 'يحمّل النماذج بنفسه — يختلف حسب حجم النموذج والتكميم',
    ko: '모델을 직접 로드함 — 모델 크기와 양자화 수준에 따라 달라짐',
  },
  hwUnifiedMemoryTemplate: { en: 'Min. {n} GB unified memory', de: 'Mind. {n} GB Unified Memory', fr: '{n} Go de mémoire unifiée min.', ja: '最低{n}GBのユニファイドメモリ', zh: '最低{n}GB统一内存', es: 'Mín. {n} GB de memoria unificada', pt: 'Mín. {n} GB de memória unificada', ar: 'الحد الأدنى {n} جيجابايت ذاكرة موحدة', ko: '최소 {n}GB 통합 메모리' },
  hwRunsCpuOnlySlower: {
    en: 'Runs CPU-only if needed (slower)', de: 'Läuft bei Bedarf auch nur mit CPU (langsamer)',
    fr: 'Fonctionne uniquement sur CPU si nécessaire (plus lent)', ja: '必要に応じてCPUのみでも動作します（低速）',
    zh: '需要时可仅用CPU运行（速度较慢）', es: 'Funciona solo con CPU si es necesario (más lento)',
    pt: 'Funciona apenas com CPU se necessário (mais lento)', ar: 'يعمل بالمعالج فقط عند الحاجة (أبطأ)', ko: '필요 시 CPU만으로도 실행 가능(속도 느림)',
  },
  hwGpuRecommended: { en: 'GPU recommended', de: 'GPU empfohlen', fr: 'GPU recommandé', ja: 'GPU推奨', zh: '建议使用GPU', es: 'Se recomienda GPU', pt: 'GPU recomendada', ar: 'يُنصح باستخدام معالج رسومات', ko: 'GPU 권장' },
  hwRamMinimumCpuSlowTemplate: {
    en: '{n} GB RAM minimum — CPU-only will be slow',
    de: 'Mindestens {n} GB RAM — nur mit CPU ist es langsam',
    fr: '{n} Go de RAM minimum — le mode CPU seul sera lent',
    ja: '最低{n}GBのRAMが必要 — CPUのみでは低速です',
    zh: '至少需要{n}GB内存——仅用CPU运行会很慢',
    es: 'Mínimo {n} GB de RAM — solo con CPU será lento',
    pt: 'Mínimo de {n} GB de RAM — apenas com CPU será lento',
    ar: 'الحد الأدنى {n} جيجابايت رام — التشغيل بالمعالج فقط سيكون بطيئًا',
    ko: '최소 {n}GB RAM 필요 — CPU만 사용 시 느림',
  },
  hwCpuOnlySlowGeneric: {
    en: 'CPU-only will be slow for this tool', de: 'Nur mit CPU ist dieses Tool langsam',
    fr: 'Le mode CPU seul sera lent pour cet outil', ja: 'このツールはCPUのみでは低速になります',
    zh: '此工具仅用CPU运行会很慢', es: 'Solo con CPU, esta herramienta será lenta',
    pt: 'Apenas com CPU, esta ferramenta será lenta', ar: 'سيكون التشغيل بالمعالج فقط بطيئًا لهذه الأداة', ko: '이 도구는 CPU만 사용 시 느립니다',
  },
  hwRamTemplate: { en: 'Min. {n} GB RAM', de: 'Mind. {n} GB RAM', fr: '{n} Go de RAM min.', ja: '最低{n}GBのRAM', zh: '最低{n}GB内存', es: 'Mín. {n} GB de RAM', pt: 'Mín. {n} GB de RAM', ar: 'الحد الأدنى {n} جيجابايت رام', ko: '최소 {n}GB RAM' },
  hwCpuOnlySupported: { en: 'CPU-only supported', de: 'Nur-CPU-Betrieb unterstützt', fr: 'Fonctionnement CPU seul pris en charge', ja: 'CPUのみでの動作に対応', zh: '支持仅用CPU运行', es: 'Compatible con solo CPU', pt: 'Compatível com apenas CPU', ar: 'يدعم التشغيل بالمعالج فقط', ko: 'CPU 전용 실행 지원' },
  hwVramTemplate: { en: 'Min. {n} GB VRAM', de: 'Mind. {n} GB VRAM', fr: '{n} Go de VRAM min.', ja: '最低{n}GBのVRAM', zh: '最低{n}GB显存', es: 'Mín. {n} GB de VRAM', pt: 'Mín. {n} GB de VRAM', ar: 'الحد الأدنى {n} جيجابايت VRAM', ko: '최소 {n}GB VRAM' },
  hwPlusSystemRamTemplate: { en: '+ {n} GB system RAM', de: '+ {n} GB System-RAM', fr: '+ {n} Go de RAM système', ja: '＋システムRAM {n}GB', zh: '+{n}GB系统内存', es: '+ {n} GB de RAM del sistema', pt: '+ {n} GB de RAM do sistema', ar: '+ {n} جيجابايت رام النظام', ko: '+ 시스템 RAM {n}GB' },
  hwNoDedicatedGpu: { en: 'No dedicated GPU required', de: 'Keine dedizierte GPU erforderlich', fr: 'Aucun GPU dédié requis', ja: '専用GPUは不要', zh: '无需独立显卡', es: 'No requiere GPU dedicada', pt: 'Não requer GPU dedicada', ar: 'لا يتطلب معالج رسومات مخصصًا', ko: '전용 GPU 불필요' },
  hwVariesByModel: {
    en: 'Depends on the model you run', de: 'Hängt vom verwendeten Modell ab',
    fr: 'Dépend du modèle utilisé', ja: '実行するモデルによって異なります',
    zh: '取决于运行的模型', es: 'Depende del modelo que uses',
    pt: 'Depende do modelo usado', ar: 'يعتمد على النموذج الذي تشغّله',
    ko: '실행하는 모델에 따라 다름',
  },
  hwNoIosApp: {
    en: 'No iPhone/iPad app', de: 'Keine iPhone-/iPad-App', fr: "Pas d'appli iPhone/iPad",
    ja: 'iPhone/iPad版なし', zh: '没有iPhone/iPad应用', es: 'Sin app para iPhone/iPad',
    pt: 'Sem app para iPhone/iPad', ar: 'لا يوجد تطبيق لآيفون/آيباد', ko: '아이폰/아이패드 앱 없음',
  },
  hwNoAndroidApp: {
    en: 'No Android app', de: 'Keine Android-App', fr: "Pas d'appli Android",
    ja: 'Android版なし', zh: '没有Android应用', es: 'Sin app para Android',
    pt: 'Sem app para Android', ar: 'لا يوجد تطبيق أندرويد', ko: '안드로이드 앱 없음',
  },
  hwVariesByModelDetail: {
    en: 'No fixed requirement — set by whichever model or backend you load',
    de: 'Keine feste Anforderung — abhängig vom geladenen Modell oder Backend',
    fr: 'Pas de configuration fixe — dépend du modèle ou du backend chargé',
    ja: '固定要件はありません — 読み込むモデルやバックエンドによって決まります',
    zh: '没有固定要求——取决于你加载的模型或后端',
    es: 'Sin requisito fijo — depende del modelo o backend que cargues',
    pt: 'Sem requisito fixo — depende do modelo ou backend carregado',
    ar: 'لا يوجد متطلب ثابت — يحدده النموذج أو الواجهة الخلفية التي تحمّلها',
    ko: '고정된 요구 사항 없음 — 불러오는 모델이나 백엔드에 따라 결정됨',
  },
  hwVariesByModelFitTemplate: {
    en: 'Fits models up to ~{n} GB (Q4)', de: 'Passend für Modelle bis ~{n} GB (Q4)',
    fr: 'Adapté aux modèles jusqu\'à ~{n} Go (Q4)', ja: '約{n}GBまでのモデルに対応（Q4）',
    zh: '可运行约{n}GB以内的模型（Q4）', es: 'Compatible con modelos de hasta ~{n} GB (Q4)',
    pt: 'Compatível com modelos de até ~{n} GB (Q4)', ar: 'يناسب النماذج حتى ~{n} جيجابايت (Q4)',
    ko: '약 {n}GB까지의 모델에 적합 (Q4)',
  },
  hwVariesByModelFitDetailTemplate: {
    en: 'Estimated from your saved setup — actual fit depends on context length and the specific model.',
    de: 'Geschätzt anhand deines gespeicherten Setups — die tatsächliche Passung hängt von Kontextlänge und Modell ab.',
    fr: 'Estimation basée sur votre configuration enregistrée — la compatibilité réelle dépend de la longueur de contexte et du modèle.',
    ja: '保存された設定からの推定値です — 実際の適合性はコンテキスト長や具体的なモデルによって変わります。',
    zh: '根据你保存的配置估算——实际是否合适取决于上下文长度和具体模型。',
    es: 'Estimado a partir de tu configuración guardada — el ajuste real depende de la longitud de contexto y del modelo concreto.',
    pt: 'Estimativa com base na sua configuração salva — o encaixe real depende do tamanho do contexto e do modelo específico.',
    ar: 'تقدير استناداً إلى إعدادك المحفوظ — يعتمد الملاءمة الفعلية على طول السياق والنموذج المحدد.',
    ko: '저장된 설정을 기준으로 한 추정치입니다 — 실제 적합성은 컨텍스트 길이와 구체적인 모델에 따라 달라집니다.',
  },

  // --- CompatibilityBadge (per-tool "can I run it" verdict) ---
  compatRunsWell: { en: 'Runs well', de: 'Läuft gut', fr: 'Fonctionne bien', ja: '快適に動作', zh: '运行流畅', es: 'Funciona bien', pt: 'Funciona bem', ar: 'يعمل بسلاسة', ko: '원활하게 실행됨' },
  compatMarginal: { en: 'Marginal', de: 'Grenzwertig', fr: 'Tout juste', ja: 'ギリギリ', zh: '勉强够用', es: 'Ajustado', pt: 'No limite', ar: 'على الحد الأدنى', ko: '아슬아슬함' },
  compatWontRun: { en: "Won't run", de: 'Läuft nicht', fr: 'Ne fonctionnera pas', ja: '動作不可', zh: '无法运行', es: 'No funcionará', pt: 'Não vai rodar', ar: 'لن يعمل', ko: '실행 불가' },
  compatSetHardware: { en: 'Set your hardware', de: 'Hardware angeben', fr: 'Indiquer votre matériel', ja: 'スペックを設定', zh: '设置你的硬件', es: 'Indica tu hardware', pt: 'Informe seu hardware', ar: 'حدد جهازك', ko: '내 사양 설정' },
  compatNotReviewed: {
    en: 'Not yet reviewed for hardware fit', de: 'Hardware-Eignung noch nicht geprüft',
    fr: "Compatibilité matérielle pas encore vérifiée", ja: 'ハードウェア適合性は未確認',
    zh: '尚未评估硬件适配性', es: 'Compatibilidad de hardware aún no evaluada',
    pt: 'Compatibilidade de hardware ainda não avaliada', ar: 'لم تُراجع ملاءمة الجهاز بعد',
    ko: '하드웨어 적합성 미검토',
  },
  compatVariesByModel: {
    en: 'Depends on the model you run', de: 'Hängt vom verwendeten Modell ab',
    fr: 'Dépend du modèle utilisé', ja: '実行するモデルによって異なります',
    zh: '取决于运行的模型', es: 'Depende del modelo que uses',
    pt: 'Depende do modelo usado', ar: 'يعتمد على النموذج الذي تشغّله',
    ko: '실행하는 모델에 따라 다름',
  },
  compatVariesByModelFitTemplate: {
    en: 'Fits models up to ~{n} GB', de: 'Bis ~{n} GB Modellgröße',
    fr: 'Jusqu\'à ~{n} Go', ja: '約{n}GBまで対応',
    zh: '最高约{n}GB', es: 'Hasta ~{n} GB',
    pt: 'Até ~{n} GB', ar: 'حتى ~{n} جيجابايت',
    ko: '약 {n}GB까지',
  },

  // --- HardwareProfileWidget ("Your setup" panel) ---
  hwProfileSetLink: { en: 'Set your exact specs', de: 'Genaue Werte angeben', fr: 'Indiquer vos caractéristiques exactes', ja: '正確なスペックを入力', zh: '输入你的确切配置', es: 'Indica tus specs exactas', pt: 'Informe suas especificações exatas', ar: 'أدخل مواصفاتك الدقيقة', ko: '정확한 사양 입력' },
  hwProfileSummaryDgpuTemplate: { en: '{ram} GB RAM / {vram} GB VRAM · Edit', de: '{ram} GB RAM / {vram} GB VRAM · Bearbeiten', fr: '{ram} Go de RAM / {vram} Go de VRAM · Modifier', ja: '{ram}GB RAM / {vram}GB VRAM · 編集', zh: '{ram}GB内存 / {vram}GB显存 · 编辑', es: '{ram} GB RAM / {vram} GB VRAM · Editar', pt: '{ram} GB RAM / {vram} GB VRAM · Editar', ar: '{ram} جيجا رام / {vram} جيجا VRAM · تعديل', ko: '{ram}GB RAM / {vram}GB VRAM · 수정' },
  hwProfileSummaryCpuTemplate: { en: '{ram} GB RAM · Edit', de: '{ram} GB RAM · Bearbeiten', fr: '{ram} Go de RAM · Modifier', ja: '{ram}GB RAM · 編集', zh: '{ram}GB内存 · 编辑', es: '{ram} GB RAM · Editar', pt: '{ram} GB RAM · Editar', ar: '{ram} جيجا رام · تعديل', ko: '{ram}GB RAM · 수정' },
  hwProfileSummaryAppleTemplate: { en: '{unified} GB unified · Edit', de: '{unified} GB Unified Memory · Bearbeiten', fr: '{unified} Go unifiés · Modifier', ja: '{unified}GBユニファイド · 編集', zh: '{unified}GB统一内存 · 编辑', es: '{unified} GB unificada · Editar', pt: '{unified} GB unificada · Editar', ar: '{unified} جيجا موحدة · تعديل', ko: '{unified}GB 통합 · 수정' },
  hwProfileRamLabel: { en: 'RAM (GB)', de: 'RAM (GB)', fr: 'RAM (Go)', ja: 'RAM（GB）', zh: '内存（GB）', es: 'RAM (GB)', pt: 'RAM (GB)', ar: 'الرام (جيجابايت)', ko: 'RAM(GB)' },
  hwProfileVramLabel: { en: 'VRAM (GB)', de: 'VRAM (GB)', fr: 'VRAM (Go)', ja: 'VRAM（GB）', zh: '显存（GB）', es: 'VRAM (GB)', pt: 'VRAM (GB)', ar: 'VRAM (جيجابايت)', ko: 'VRAM(GB)' },
  hwProfileUnifiedLabel: { en: 'Unified memory (GB)', de: 'Unified Memory (GB)', fr: 'Mémoire unifiée (Go)', ja: 'ユニファイドメモリ（GB）', zh: '统一内存（GB）', es: 'Memoria unificada (GB)', pt: 'Memória unificada (GB)', ar: 'الذاكرة الموحدة (جيجابايت)', ko: '통합 메모리(GB)' },
  hwProfileDetectedHintTemplate: {
    en: '≈{n} GB detected — confirm or adjust', de: '≈{n} GB erkannt — bestätigen oder anpassen',
    fr: '≈{n} Go détectés — confirmez ou ajustez', ja: '約{n}GBを検出 — 確認または調整してください',
    zh: '检测到约{n}GB——请确认或调整', es: '≈{n} GB detectados — confirma o ajusta',
    pt: '≈{n} GB detectados — confirme ou ajuste', ar: 'تم رصد ≈{n} جيجابايت — أكّد أو عدّل',
    ko: '약 {n}GB 감지됨 — 확인 또는 조정',
  },
  hwProfileSaveButton: { en: 'Save my setup', de: 'Mein Setup speichern', fr: 'Enregistrer ma config', ja: '設定を保存', zh: '保存我的配置', es: 'Guardar mi configuración', pt: 'Salvar minha configuração', ar: 'حفظ إعداداتي', ko: '내 사양 저장' },
  hwProfileForgetButton: { en: 'Forget my hardware', de: 'Hardware vergessen', fr: 'Oublier mon matériel', ja: 'スペックを削除', zh: '忘记我的硬件', es: 'Olvidar mi hardware', pt: 'Esquecer meu hardware', ar: 'نسيان جهازي', ko: '내 사양 삭제' },
  hwProfileCancelButton: { en: 'Cancel', de: 'Abbrechen', fr: 'Annuler', ja: 'キャンセル', zh: '取消', es: 'Cancelar', pt: 'Cancelar', ar: 'إلغاء', ko: '취소' },
  hwProfilePrivacyNote: {
    en: 'Stored only in this browser — never sent anywhere.', de: 'Wird nur in diesem Browser gespeichert — nirgendwohin übertragen.',
    fr: 'Enregistré uniquement dans ce navigateur — jamais transmis.', ja: 'このブラウザにのみ保存されます — どこにも送信されません。',
    zh: '仅保存在此浏览器中——不会发送到任何地方。', es: 'Se guarda solo en este navegador — nunca se envía a ningún sitio.',
    pt: 'Salvo apenas neste navegador — nunca é enviado a lugar nenhum.', ar: 'يُحفظ في هذا المتصفح فقط — لا يُرسل إلى أي مكان.',
    ko: '이 브라우저에만 저장되며 어디로도 전송되지 않습니다.',
  },
  hwProfileStaleForMachineTemplate: {
    en: 'Saved for a different machine type — set it for {machine}',
    de: 'Für einen anderen Gerätetyp gespeichert — für {machine} neu angeben',
    fr: "Enregistré pour un autre type d'appareil — à définir pour {machine}",
    ja: '別の機器タイプ用に保存されています — {machine}用に設定してください',
    zh: '为其他设备类型保存——请为{machine}重新设置',
    es: 'Guardado para otro tipo de equipo — configúralo para {machine}',
    pt: 'Salvo para outro tipo de equipamento — configure para {machine}',
    ar: 'محفوظ لنوع جهاز مختلف — اضبطه لـ {machine}',
    ko: '다른 기기 유형으로 저장됨 — {machine}용으로 다시 설정하세요',
  },

  // --- CloudAlternativeLookup (image-generation pilot) ---
  altTitle: {
    en: "Find a local alternative to an online app",
    de: "Lokale Alternative zu einer Online-App finden",
    fr: "Trouver une alternative locale à une application en ligne",
    ja: "オンラインアプリのローカル代替を探す",
    zh: "为在线应用寻找本地替代方案",
    es: "Encuentra una alternativa local a una aplicación en línea",
    pt: "Encontre uma alternativa local para um app online",
    ar: "ابحث عن بديل محلي لتطبيق عبر الإنترنت",
    ko: "온라인 앱의 로컬 대안 찾기",
  },
  altBadge: {
    en: 'Test feature', de: 'Testfunktion', fr: 'Fonction de test', ja: 'テスト機能', zh: '测试功能',
    es: 'Función de prueba', pt: 'Recurso de teste', ar: 'ميزة تجريبية', ko: '테스트 기능',
  },
  altScopeNotice: {
    en: 'Test feature. This lookup currently covers {count} online apps; any other app returns no result. Search terms are saved anonymously (text only, no IP address) so we can decide what to map next.', de: 'Testfunktion. Die Suche deckt derzeit {count} Online-Apps ab; jede andere App liefert kein Ergebnis. Suchbegriffe werden anonym gespeichert (nur Text, keine IP-Adresse), damit wir entscheiden können, was wir als Nächstes erfassen.', fr: 'Fonction de test. Cette recherche couvre actuellement {count} applications en ligne ; toute autre application ne renvoie aucun résultat. Les termes recherchés sont enregistrés de façon anonyme (texte uniquement, sans adresse IP) pour décider de la suite à couvrir.', ja: 'テスト機能です。現在この検索が対象とするオンラインアプリは{count}件で、それ以外のアプリでは結果が表示されません。次に対応するアプリを決めるため、検索語は匿名で保存されます（テキストのみ、IPアドレスなし）。', zh: '测试功能。目前此查询涵盖 {count} 个在线应用，其他应用不会返回结果。搜索词会匿名保存（仅文本，不含 IP 地址），用于决定下一步收录哪些应用。', es: 'Función de prueba. Esta búsqueda cubre actualmente {count} aplicaciones en línea; cualquier otra no devuelve resultados. Los términos de búsqueda se guardan de forma anónima (solo texto, sin dirección IP) para decidir qué añadir después.', pt: 'Recurso de teste. Esta busca cobre atualmente {count} apps online; qualquer outro app não retorna resultado. Os termos pesquisados são salvos de forma anônima (somente texto, sem endereço IP) para decidirmos o que mapear a seguir.', ar: 'ميزة تجريبية. يغطي هذا البحث حاليًا {count} من التطبيقات عبر الإنترنت، وأي تطبيق آخر لا يعرض نتيجة. تُحفظ مصطلحات البحث دون كشف الهوية (نص فقط، بدون عنوان IP) لنقرر ما سنضيفه لاحقًا.', ko: '테스트 기능입니다. 현재 온라인 앱 {count}개를 다루며, 그 외의 앱은 결과가 나오지 않습니다. 다음에 추가할 대상을 정하기 위해 검색어는 익명으로 저장됩니다(텍스트만, IP 주소 없음).',
  },
  altInputLabel: {
    en: 'Online app name', de: 'Name der Online-App', fr: 'Nom de l’application en ligne', ja: 'オンラインアプリ名', zh: '在线应用名称',
    es: 'Nombre de la aplicación en línea', pt: 'Nome do app online', ar: 'اسم التطبيق عبر الإنترنت', ko: '온라인 앱 이름',
  },
  altPlaceholder: {
    en: "e.g. Midjourney, ElevenLabs, Otter.ai",
    de: "z. B. Midjourney, ElevenLabs, Otter.ai",
    fr: "p. ex. Midjourney, ElevenLabs, Otter.ai",
    ja: "例: Midjourney、ElevenLabs、Otter.ai",
    zh: "例如 Midjourney、ElevenLabs、Otter.ai",
    es: "p. ej. Midjourney, ElevenLabs, Otter.ai",
    pt: "ex.: Midjourney, ElevenLabs, Otter.ai",
    ar: "مثال: Midjourney، ElevenLabs، Otter.ai",
    ko: "예: Midjourney, ElevenLabs, Otter.ai",
  },
  altButton: {
    en: 'Find alternatives', de: 'Alternativen finden', fr: 'Trouver des alternatives', ja: '代替を探す', zh: '查找替代方案',
    es: 'Buscar alternativas', pt: 'Buscar alternativas', ar: 'ابحث عن بدائل', ko: '대안 찾기',
  },
  altSupported: {
    en: 'Try:', de: 'Probieren:', fr: 'Essayez :', ja: '例:', zh: '试试：', es: 'Prueba:', pt: 'Experimente:', ar: 'جرّب:', ko: '예시:',
  },
  altTierClosest: {
    en: 'Closest', de: 'Am nächsten', fr: 'Les plus proches', ja: '最も近い', zh: '最接近',
    es: 'Más cercanas', pt: 'Mais próximas', ar: 'الأقرب', ko: '가장 가까움',
  },
  altTierSimilar: {
    en: 'Similar workflow', de: 'Ähnlicher Workflow', fr: 'Flux de travail similaire', ja: '似たワークフロー', zh: '相似的工作流程',
    es: 'Flujo de trabajo similar', pt: 'Fluxo de trabalho semelhante', ar: 'سير عمل مشابه', ko: '비슷한 워크플로',
  },
  altTierPartial: {
    en: 'Partial overlap', de: 'Teilweise Überschneidung', fr: 'Recouvrement partiel', ja: '部分的に重なる', zh: '部分重叠',
    es: 'Coincidencia parcial', pt: 'Sobreposição parcial', ar: 'تداخل جزئي', ko: '일부 겹침',
  },
  altResultTitle: {
    en: 'Local alternatives to {name}', de: 'Lokale Alternativen zu {name}', fr: 'Alternatives locales à {name}',
    ja: '{name}のローカル代替', zh: '{name} 的本地替代方案', es: 'Alternativas locales a {name}',
    pt: 'Alternativas locais ao {name}', ar: 'بدائل محلية لـ {name}', ko: '{name}의 로컬 대안',
  },
  altNoLocal: {
    en: 'No close local equivalent mapped yet.',
    de: 'Noch kein nahes lokales Gegenstück erfasst.',
    fr: 'Aucun équivalent local proche n’est encore répertorié.',
    ja: '近いローカル代替はまだ登録されていません。',
    zh: '尚未收录相近的本地替代方案。',
    es: 'Todavía no hay un equivalente local cercano registrado.',
    pt: 'Ainda não há um equivalente local próximo mapeado.',
    ar: 'لم يُسجَّل بعد بديل محلي قريب.',
    ko: '아직 가까운 로컬 대안이 등록되지 않았습니다.',
  },
  altMissTitle: {
    en: 'No mapping for "{query}" yet', de: 'Noch keine Zuordnung für „{query}“', fr: 'Pas encore de correspondance pour « {query} »',
    ja: '「{query}」の対応はまだありません', zh: '尚无“{query}”的对应项', es: 'Aún no hay correspondencia para «{query}»',
    pt: 'Ainda não há mapeamento para "{query}"', ar: 'لا يوجد ربط لـ "{query}" بعد', ko: '"{query}"에 대한 매핑이 아직 없습니다',
  },
  altMissBody: {
    en: 'This app is not covered yet. Your search was saved anonymously so we can prioritise what to add next.', de: 'Diese App ist noch nicht erfasst. Deine Suche wurde anonym gespeichert, damit wir priorisieren können, was als Nächstes hinzukommt.', fr: 'Cette application n’est pas encore couverte. Votre recherche a été enregistrée de façon anonyme pour prioriser les prochains ajouts.', ja: 'このアプリはまだ対象外です。次に追加する内容の優先順位付けのため、検索内容は匿名で保存されました。', zh: '尚未收录该应用。您的搜索已匿名保存，以便我们确定下一步优先添加的内容。', es: 'Esta app aún no está cubierta. Tu búsqueda se guardó de forma anónima para priorizar lo que añadiremos después.', pt: 'Este app ainda não está coberto. Sua busca foi salva de forma anônima para priorizarmos o que adicionar a seguir.', ar: 'هذا التطبيق غير مشمول بعد. حُفظ بحثك دون كشف الهوية لنحدد أولويات ما سنضيفه لاحقًا.', ko: '아직 다루지 않는 앱입니다. 다음에 추가할 항목의 우선순위를 정하기 위해 검색어가 익명으로 저장되었습니다.',
  },
  altBrowseImage: {
    en: 'Browse all image generation apps', de: 'Alle Apps zur Bildgenerierung ansehen', fr: 'Parcourir toutes les applications de génération d’images',
    ja: '画像生成アプリをすべて見る', zh: '浏览所有图像生成应用', es: 'Ver todas las aplicaciones de generación de imágenes',
    pt: 'Ver todos os apps de geração de imagens', ar: 'تصفّح جميع تطبيقات توليد الصور', ko: '이미지 생성 앱 모두 보기',
  },
  altAssumption: {
    en: 'Editorial judgment, not verified', de: 'Redaktionelle Einschätzung, nicht geprüft', fr: 'Appréciation éditoriale, non vérifiée',
    ja: '編集上の判断（未検証）', zh: '编辑判断，未经核实', es: 'Criterio editorial, no verificado',
    pt: 'Julgamento editorial, não verificado', ar: 'تقدير تحريري، غير مُتحقَّق منه', ko: '편집 판단, 미검증',
  },
  altVerifiedOn: {
    en: 'Mapping checked on {date}', de: 'Zuordnung geprüft am {date}', fr: 'Correspondance vérifiée le {date}',
    ja: '対応関係の確認日: {date}', zh: '对应关系核查日期：{date}', es: 'Correspondencia comprobada el {date}',
    pt: 'Mapeamento verificado em {date}', ar: 'تم التحقق من الربط في {date}', ko: '매핑 확인일: {date}',
  },
  altSources: {
    en: 'Sources', de: 'Quellen', fr: 'Sources', ja: '出典', zh: '来源', es: 'Fuentes', pt: 'Fontes', ar: 'المصادر', ko: '출처',
  },
  altAutoNote: {
    en: 'Apps with a closeness label were assigned by an editor. The others are included automatically from their directory category and features. Neither means we tested them.',
    de: 'Apps mit Nähe-Kennzeichnung wurden redaktionell zugeordnet. Die übrigen werden automatisch anhand ihrer Kategorie und Funktionen im Verzeichnis aufgenommen. Beides bedeutet nicht, dass wir sie getestet haben.',
    fr: 'Les applications portant une indication de proximité ont été classées par la rédaction. Les autres sont ajoutées automatiquement selon leur catégorie et leurs fonctions. Dans les deux cas, cela ne signifie pas que nous les avons testées.',
    ja: '近さのラベルは編集部が付けたものです。その他はディレクトリのカテゴリーと機能に基づいて自動的に掲載しています。いずれも当サイトで動作検証したことを意味しません。',
    zh: '带接近程度标签的应用由编辑归类，其余应用根据目录类别和功能自动收录。两者都不代表我们测试过这些应用。',
    es: 'Las apps con etiqueta de cercanía las clasificó la redacción. Las demás se incluyen automáticamente según su categoría y funciones. En ningún caso significa que las hayamos probado.',
    pt: 'Os apps com indicação de proximidade foram classificados pela redação. Os demais entram automaticamente pela categoria e pelos recursos. Em nenhum caso significa que os testamos.',
    ar: 'صنّف المحررون التطبيقات التي تحمل وسم القرب، وتُدرج الباقية تلقائيًا حسب فئتها وميزاتها. ولا يعني أيٌّ من ذلك أننا اختبرناها.',
    ko: '근접도 표시는 편집자가 지정한 것이며, 나머지는 디렉터리의 카테고리와 기능에 따라 자동으로 포함됩니다. 어느 쪽도 직접 테스트했다는 뜻은 아닙니다.',
  },
  altSectionChat: {
    en: 'Chat', de: 'Chat', fr: 'Chat', ja: 'チャット', zh: '聊天', es: 'Chat', pt: 'Chat', ar: 'الدردشة', ko: '채팅',
  },
  altSectionVoice: {
    en: 'Voice and audio', de: 'Sprache und Audio', fr: 'Voix et audio', ja: '音声', zh: '语音与音频', es: 'Voz y audio', pt: 'Voz e áudio', ar: 'الصوت', ko: '음성·오디오',
  },
  altSectionImage: {
    en: 'Images', de: 'Bilder', fr: 'Images', ja: '画像', zh: '图像', es: 'Imágenes', pt: 'Imagens', ar: 'الصور', ko: '이미지',
  },
  altSectionMedia: {
    en: 'Photos, video and music', de: 'Fotos, Video und Musik', fr: 'Photos, vidéo et musique', ja: '写真・動画・音楽', zh: '照片、视频和音乐', es: 'Fotos, vídeo y música', pt: 'Fotos, vídeo e música', ar: 'الصور والفيديو والموسيقى', ko: '사진·영상·음악',
  },
  altSectionCode: {
    en: 'Coding', de: 'Programmieren', fr: 'Code', ja: 'コーディング', zh: '编程', es: 'Programación', pt: 'Programação', ar: 'البرمجة', ko: '코딩',
  },
  altSectionResearch: {
    en: 'Search and research', de: 'Suche und Recherche', fr: 'Recherche', ja: '検索・調査', zh: '搜索与研究', es: 'Búsqueda e investigación', pt: 'Busca e pesquisa', ar: 'البحث', ko: '검색·리서치',
  },
  altSectionWriting: {
    en: 'Writing and work', de: 'Schreiben und Arbeiten', fr: 'Rédaction et travail', ja: '文章・業務', zh: '写作与办公', es: 'Escritura y trabajo', pt: 'Escrita e trabalho', ar: 'الكتابة والعمل', ko: '글쓰기·업무',
  },
  altSectionAutomation: {
    en: 'Automation and cameras', de: 'Automatisierung und Kameras', fr: 'Automatisation et caméras', ja: '自動化・カメラ', zh: '自动化与摄像头', es: 'Automatización y cámaras', pt: 'Automação e câmeras', ar: 'الأتمتة والكاميرات', ko: '자동화·카메라',
  },
  altBrowseArea: {
    en: 'Browse more apps in this area', de: 'Weitere Apps aus diesem Bereich ansehen', fr: 'Parcourir d’autres applications de ce domaine', ja: 'この分野のアプリをもっと見る', zh: '浏览该领域的更多应用', es: 'Ver más apps de esta área', pt: 'Ver mais apps desta área', ar: 'تصفّح المزيد من تطبيقات هذا المجال', ko: '이 분야의 앱 더 보기',
  },
  altDisclaimer: {
    en: "Closeness reflects tool type and workflow, not output quality. Results depend on the model you load and your hardware. Data may be outdated; report corrections.",
    de: "Die Nähe beschreibt Werkzeugtyp und Workflow, nicht die Ergebnisqualität. Die Ergebnisse hängen vom geladenen Modell und deiner Hardware ab. Daten können veraltet sein; Korrekturen bitte melden.",
    fr: "La proximité reflète le type d’outil et le flux de travail, pas la qualité du résultat. Les résultats dépendent du modèle chargé et de votre matériel. Les données peuvent être obsolètes ; signalez les corrections.",
    ja: "近さはツールの種類とワークフローを示すもので、出力品質を示すものではありません。結果は読み込むモデルとお使いのハードウェアに依存します。情報が古い場合があります。修正があればお知らせください。",
    zh: "接近程度反映的是工具类型和工作流程，而非输出质量。结果取决于您加载的模型和硬件。数据可能已过时，欢迎反馈更正。",
    es: "La cercanía refleja el tipo de herramienta y el flujo de trabajo, no la calidad del resultado. Los resultados dependen del modelo que cargues y de tu hardware. Los datos pueden estar desactualizados; comunica las correcciones.",
    pt: "A proximidade reflete o tipo de ferramenta e o fluxo de trabalho, não a qualidade do resultado. Os resultados dependem do modelo que você carrega e do seu hardware. Os dados podem estar desatualizados; informe correções.",
    ar: "يعكس القرب نوع الأداة وسير العمل، لا جودة المخرجات. تعتمد النتائج على النموذج الذي تحمّله وعلى جهازك. قد تكون البيانات قديمة؛ يُرجى الإبلاغ عن التصحيحات.",
    ko: "근접도는 도구 유형과 워크플로를 나타내며 출력 품질을 뜻하지 않습니다. 결과물은 불러오는 모델과 하드웨어에 따라 달라집니다. 데이터가 오래되었을 수 있으니 수정 사항을 알려 주세요.",
  },
  altHw: {
    en: 'Hardware', de: 'Hardware', fr: 'Matériel', ja: 'ハードウェア', zh: '硬件', es: 'Hardware', pt: 'Hardware', ar: 'العتاد', ko: '하드웨어',
  },
  altHwVaries: {
    en: 'Depends on the model you load', de: 'Hängt vom geladenen Modell ab', fr: 'Dépend du modèle chargé',
    ja: '読み込むモデルによる', zh: '取决于您加载的模型', es: 'Depende del modelo que cargues',
    pt: 'Depende do modelo que você carrega', ar: 'يعتمد على النموذج الذي تحمّله', ko: '불러오는 모델에 따라 다름',
  },
  altBrowseAudio: {
    en: "Browse all voice and audio apps",
    de: "Alle Apps für Sprache und Audio ansehen",
    fr: "Parcourir toutes les applications voix et audio",
    ja: "音声・オーディオアプリをすべて見る",
    zh: "浏览所有语音和音频应用",
    es: "Ver todas las aplicaciones de voz y audio",
    pt: "Ver todos os apps de voz e áudio",
    ar: "تصفّح جميع تطبيقات الصوت",
    ko: "음성·오디오 앱 모두 보기",
  },
  altGroupImage: {
    en: "Images:",
    de: "Bilder:",
    fr: "Images :",
    ja: "画像:",
    zh: "图像：",
    es: "Imágenes:",
    pt: "Imagens:",
    ar: "الصور:",
    ko: "이미지:",
  },
  altGroupVoice: {
    en: "Voice & audio:",
    de: "Sprache & Audio:",
    fr: "Voix et audio :",
    ja: "音声・オーディオ:",
    zh: "语音与音频：",
    es: "Voz y audio:",
    pt: "Voz e áudio:",
    ar: "الصوت:",
    ko: "음성·오디오:",
  },
  altHide: {
    en: "Hide",
    de: "Ausblenden",
    fr: "Masquer",
    ja: "閉じる",
    zh: "收起",
    es: "Ocultar",
    pt: "Ocultar",
    ar: "إخفاء",
    ko: "접기",
  },
  altShow: {
    en: "Show",
    de: "Einblenden",
    fr: "Afficher",
    ja: "開く",
    zh: "展开",
    es: "Mostrar",
    pt: "Mostrar",
    ar: "إظهار",
    ko: "펼치기",
  },
  altReplaceTitle: {
    en: "Replace a cloud app", de: "Eine Cloud-App ersetzen", fr: "Remplacer une application cloud", ja: "クラウドアプリを置き換える", zh: "替换云端应用",
    es: "Reemplaza una aplicación en la nube", pt: "Substitua um app na nuvem", ar: "استبدل تطبيقًا سحابيًا", ko: "클라우드 앱 대체하기",
  },
  altCountAlternatives: {
    en: "{count} alternatives", de: "{count} Alternativen", fr: "{count} alternatives", ja: "代替{count}件", zh: "{count} 个替代方案",
    es: "{count} alternativas", pt: "{count} alternativas", ar: "{count} بدائل", ko: "대안 {count}개",
  },
  altAppAlternatives: {
    en: "{name} alternatives", de: "{name}-Alternativen", fr: "Alternatives à {name}", ja: "{name}の代替", zh: "{name} 的替代方案",
    es: "Alternativas a {name}", pt: "Alternativas ao {name}", ar: "بدائل {name}", ko: "{name} 대안",
  },
  altSeeAll: {
    en: "See all {count} {name} alternatives", de: "Alle {count} {name}-Alternativen anzeigen", fr: "Voir les {count} alternatives à {name}",
    ja: "{name}の代替{count}件をすべて見る", zh: "查看全部 {count} 个 {name} 替代方案", es: "Ver las {count} alternativas a {name}",
    pt: "Ver todas as {count} alternativas ao {name}", ar: "عرض جميع بدائل {name} ({count})", ko: "{name} 대안 {count}개 모두 보기",
  },
  altSeeFewer: {
    en: "Show fewer", de: "Weniger anzeigen", fr: "Afficher moins", ja: "表示を減らす", zh: "收起",
    es: "Mostrar menos", pt: "Mostrar menos", ar: "عرض أقل", ko: "간단히 보기",
  },
  altClearResults: {
    en: "Close results",
    de: "Ergebnisse schließen",
    fr: "Fermer les résultats",
    ja: "結果を閉じる",
    zh: "关闭结果",
    es: "Cerrar resultados",
    pt: "Fechar resultados",
    ar: "إغلاق النتائج",
    ko: "결과 닫기",
  },
  // --- Hub-style page hero + numbered sections (directory page only) ---
  heroPill: { en: 'App Directory', de: 'App-Verzeichnis', fr: 'Répertoire d\'apps', ja: 'アプリディレクトリ', zh: '应用目录', es: 'Directorio de apps', pt: 'Diretório de apps', ar: 'دليل التطبيقات', ko: '앱 디렉토리' },
  heroHighlight: { en: 'Local AI & LLM', de: 'KI- & LLM-Software', fr: 'IA et de LLM locaux', ja: 'ローカルAI・LLM', zh: '本地AI与LLM', es: 'IA y LLM local', pt: 'IA e LLM local', ar: 'الذكاء الاصطناعي والنماذج اللغوية المحلية', ko: '로컬 AI·LLM' },
  heroCtaBrowse: { en: 'Browse all apps', de: 'Alle Apps ansehen', fr: 'Parcourir toutes les apps', ja: 'すべてのアプリを見る', zh: '浏览全部应用', es: 'Ver todas las apps', pt: 'Ver todos os apps', ar: 'تصفح جميع التطبيقات', ko: '모든 앱 보기' },
  heroCtaReplace: { en: 'Replace a cloud app', de: 'Cloud-App ersetzen', fr: 'Remplacer une app cloud', ja: 'クラウドアプリを置き換える', zh: '替换云端应用', es: 'Reemplaza una app en la nube', pt: 'Substituir um app na nuvem', ar: 'استبدال تطبيق سحابي', ko: '클라우드 앱 대체하기' },
  heroCard1Label: { en: 'In one sentence', de: 'In einem Satz', fr: 'En une phrase', ja: '一文で言うと', zh: '一句话概括', es: 'En una frase', pt: 'Em uma frase', ar: 'في جملة واحدة', ko: '한 문장으로' },
  heroCard1Text: {
    en: 'The directory lists **{tools} local AI and LLM apps** with license, price, platforms and hardware needs, so you can compare before you install.',
    de: 'Das Verzeichnis listet **{tools} lokale KI- und LLM-Apps** mit Lizenz, Preis, Plattformen und Hardware-Anforderungen, damit Sie vor der Installation vergleichen können.',
    fr: 'Le répertoire recense **{tools} apps d\'IA et de LLM locaux** avec licence, prix, plateformes et besoins matériels, pour que vous puissiez comparer avant d\'installer.',
    ja: 'このディレクトリは、ライセンス、価格、対応プラットフォーム、必要なハードウェアとともに**{tools}件のローカルAI・LLMアプリ**を掲載しています。インストール前に比較できます。',
    zh: '本目录收录**{tools}款本地AI与LLM应用**，列出许可证、价格、支持平台和硬件需求，方便您在安装前进行比较。',
    es: 'El directorio reúne **{tools} apps de IA y LLM local** con licencia, precio, plataformas y requisitos de hardware, para que compares antes de instalar.',
    pt: 'O diretório reúne **{tools} apps de IA e LLM local** com licença, preço, plataformas e requisitos de hardware, para você comparar antes de instalar.',
    ar: 'يضم الدليل **{tools} تطبيقاً للذكاء الاصطناعي والنماذج اللغوية المحلية** مع الترخيص والسعر والمنصات ومتطلبات الأجهزة، لتقارن قبل التثبيت.',
    ko: '이 디렉토리는 라이선스, 가격, 지원 플랫폼, 하드웨어 요구 사항과 함께 **로컬 AI·LLM 앱 {tools}개**를 소개합니다. 설치하기 전에 비교해 보세요.',
  },
  heroCard2Label: { en: 'In plain terms', de: 'Einfach gesagt', fr: 'En clair', ja: 'わかりやすく言うと', zh: '通俗地说', es: 'En pocas palabras', pt: 'Em linguagem simples', ar: 'ببساطة', ko: '쉽게 말하면' },
  heroCard2Text: {
    en: 'Pick what you want to do, filter by your device, and open a review before you install anything.',
    de: 'Wählen Sie, was Sie tun möchten, filtern Sie nach Ihrem Gerät und öffnen Sie vor der Installation eine Rezension.',
    fr: 'Choisissez ce que vous voulez faire, filtrez selon votre appareil et ouvrez un avis avant d\'installer quoi que ce soit.',
    ja: 'やりたいことを選び、お使いの端末で絞り込み、インストール前にレビューを開いてください。',
    zh: '先选择您想做的事，再按设备筛选，安装前先阅读点评。',
    es: 'Elige lo que quieres hacer, filtra por tu dispositivo y abre una reseña antes de instalar nada.',
    pt: 'Escolha o que você quer fazer, filtre pelo seu dispositivo e abra uma análise antes de instalar qualquer coisa.',
    ar: 'اختر ما تريد فعله، وصفِّ النتائج حسب جهازك، ثم افتح المراجعة قبل تثبيت أي شيء.',
    ko: '하고 싶은 일을 고르고, 사용하는 기기로 걸러낸 뒤, 설치하기 전에 리뷰를 열어 보세요.',
  },
  heroFlowTitle: { en: 'How it fits together', de: 'So hängt es zusammen', fr: 'Comment tout s\'articule', ja: '全体の流れ', zh: '整体流程', es: 'Cómo encaja todo', pt: 'Como tudo se encaixa', ar: 'كيف يتكامل كل شيء', ko: '전체 흐름' },
  heroFlowCaption: {
    en: 'Diagram: from your goal to a filtered list to a reviewed app.',
    de: 'Diagramm: von Ihrem Ziel über eine gefilterte Liste zur geprüften App.',
    fr: 'Schéma : de votre objectif à une liste filtrée, puis à une app avec avis.',
    ja: '図：目的から絞り込んだ一覧、そしてレビュー済みのアプリへ。',
    zh: '示意图：从您的目标到筛选后的列表，再到有点评的应用。',
    es: 'Diagrama: de tu objetivo a una lista filtrada y a una app con reseña.',
    pt: 'Diagrama: do seu objetivo a uma lista filtrada e a um app com análise.',
    ar: 'مخطط: من هدفك إلى قائمة مفلترة ثم إلى تطبيق له مراجعة.',
    ko: '도식: 목표에서 필터링된 목록, 그리고 리뷰가 있는 앱까지.',
  },
  heroFlowAria: {
    en: 'Diagram: your goal leads to a filtered list of apps, which leads to a reviewed app',
    de: 'Diagramm: Ihr Ziel führt zu einer gefilterten App-Liste und dann zu einer geprüften App',
    fr: 'Schéma : votre objectif mène à une liste d\'apps filtrée, puis à une app avec avis',
    ja: '図：目的から絞り込んだアプリ一覧、そしてレビュー済みのアプリへ',
    zh: '示意图：您的目标引向筛选后的应用列表，再引向有点评的应用',
    es: 'Diagrama: tu objetivo lleva a una lista filtrada de apps y luego a una app con reseña',
    pt: 'Diagrama: seu objetivo leva a uma lista filtrada de apps e depois a um app com análise',
    ar: 'مخطط: هدفك يقود إلى قائمة تطبيقات مفلترة ثم إلى تطبيق له مراجعة',
    ko: '도식: 목표에서 필터링된 앱 목록, 그리고 리뷰가 있는 앱으로 이어집니다',
  },
  heroFlow1: { en: 'Your goal|Chat|Code|Images', de: 'Ihr Ziel|Chat|Code|Bilder', fr: 'Votre objectif|Chat|Code|Images', ja: '目的|チャット|コード|画像', zh: '您的目标|聊天|编程|图像', es: 'Tu objetivo|Chat|Código|Imágenes', pt: 'Seu objetivo|Chat|Código|Imagens', ar: 'هدفك|دردشة|برمجة|صور', ko: '목표|채팅|코드|이미지' },
  heroFlow2: { en: 'Filter|Device|License|Price', de: 'Filtern|Gerät|Lizenz|Preis', fr: 'Filtrer|Appareil|Licence|Prix', ja: '絞り込み|端末|ライセンス|価格', zh: '筛选|设备|许可证|价格', es: 'Filtrar|Dispositivo|Licencia|Precio', pt: 'Filtrar|Dispositivo|Licença|Preço', ar: 'التصفية|الجهاز|الترخيص|السعر', ko: '필터|기기|라이선스|가격' },
  heroFlow3: { en: 'Pick an app|Compare|Read review|Install', de: 'App wählen|Vergleichen|Rezension lesen|Installieren', fr: 'Choisir une app|Comparer|Lire l\'avis|Installer', ja: 'アプリを選ぶ|比較|レビューを読む|インストール', zh: '选择应用|比较|阅读点评|安装', es: 'Elegir una app|Comparar|Leer la reseña|Instalar', pt: 'Escolher um app|Comparar|Ler a análise|Instalar', ar: 'اختر تطبيقاً|قارن|اقرأ المراجعة|ثبّت', ko: '앱 고르기|비교|리뷰 읽기|설치' },
  secGoalTitle: { en: 'Find an app by goal', de: 'App nach Ziel finden', fr: 'Trouver une app selon l\'objectif', ja: '目的でアプリを探す', zh: '按目标查找应用', es: 'Encuentra una app según tu objetivo', pt: 'Encontre um app pelo objetivo', ar: 'ابحث عن تطبيق حسب هدفك', ko: '목표로 앱 찾기' },
  secGoalIntro: {
    en: 'One click filters the directory below to apps for that job.',
    de: 'Ein Klick filtert das Verzeichnis unten auf Apps für diese Aufgabe.',
    fr: 'Un clic filtre le répertoire ci-dessous sur les apps adaptées à cette tâche.',
    ja: 'クリックすると、下のディレクトリがその用途のアプリに絞り込まれます。',
    zh: '点击一次，下方目录即筛选出适合该用途的应用。',
    es: 'Un clic filtra el directorio de abajo con las apps para esa tarea.',
    pt: 'Um clique filtra o diretório abaixo com os apps para essa tarefa.',
    ar: 'نقرة واحدة تصفّي الدليل أدناه إلى التطبيقات المناسبة لهذه المهمة.',
    ko: '한 번 클릭하면 아래 디렉토리가 해당 용도의 앱으로 필터링됩니다.',
  },
  secAllTitle: { en: 'Browse all apps', de: 'Alle Apps durchsuchen', fr: 'Parcourir toutes les apps', ja: 'すべてのアプリを見る', zh: '浏览全部应用', es: 'Explora todas las apps', pt: 'Explore todos os apps', ar: 'تصفح جميع التطبيقات', ko: '모든 앱 둘러보기' },
  secAllIntro: {
    en: 'Filter by device, license and price, then open a card for details.',
    de: 'Filtern Sie nach Gerät, Lizenz und Preis und öffnen Sie eine Karte für Details.',
    fr: 'Filtrez par appareil, licence et prix, puis ouvrez une fiche pour les détails.',
    ja: '端末、ライセンス、価格で絞り込み、カードを開いて詳細をご確認ください。',
    zh: '按设备、许可证和价格筛选，然后打开卡片查看详情。',
    es: 'Filtra por dispositivo, licencia y precio, y abre una tarjeta para ver los detalles.',
    pt: 'Filtre por dispositivo, licença e preço e abra um cartão para ver os detalhes.',
    ar: 'صفِّ النتائج حسب الجهاز والترخيص والسعر، ثم افتح البطاقة لمعرفة التفاصيل.',
    ko: '기기, 라이선스, 가격으로 걸러낸 뒤 카드를 열어 자세한 내용을 확인하세요.',
  },
} satisfies Record<string, Dict>

export type DirUiKey = keyof typeof DIR_UI

/** Looks up one UI string in the caller's language, falling back to English, with optional `{token}` substitution. */
export function t(key: DirUiKey, lang: Language, vars?: Record<string, string | number>): string {
  const entry = DIR_UI[key]
  let text = entry[lang] ?? entry.en
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.split(`{${k}}`).join(String(v))
    }
  }
  return text
}

export function getMachineLabels(lang: Language): Record<MachineType, string> {
  return {
    dgpu: t('machineDgpu', lang),
    apple: t('machineApple', lang),
    ios: t('machineIos', lang),
    android: t('machineAndroid', lang),
    cpu: t('machineCpu', lang),
  }
}

export function getDeviceCategoryLabels(lang: Language): Record<MachineCategory, string> {
  return {
    desktop: t('deviceCategoryDesktop', lang),
    mobile: t('deviceCategoryMobile', lang),
  }
}

export function getWantLabels(lang: Language): Record<UseCaseKey, string> {
  return {
    chat: t('wantChat', lang),
    code: t('wantCode', lang),
    agent: t('wantAgent', lang),
    docs: t('wantDocs', lang),
    image: t('wantImage', lang),
    audio: t('wantAudio', lang),
    phone: t('wantPhone', lang),
    build: t('wantBuild', lang),
    serve: t('wantServe', lang),
  }
}

/**
 * Bundle-size fix (Item 3, directory/power-local-llm shared chunk): resolves
 * every DIR_UI key down to the one requested language, server-side. Server
 * components (page-helpers.tsx) call this once per request and pass the
 * resulting small `Record<DirUiKey, string>` down as a `ui` prop, so client
 * components can read `ui[key]` (or the `t(key, ui, vars)` shim in
 * `directory-ui-client.ts`) instead of importing this file's full 9-language
 * DIR_UI object directly. This function itself still touches the whole
 * dictionary and must never be imported from a 'use client' file — only from
 * server-side code (page.tsx / page-helpers.tsx).
 */
export function resolveAll(lang: Language): Record<DirUiKey, string> {
  const out = {} as Record<DirUiKey, string>
  for (const key of Object.keys(DIR_UI) as DirUiKey[]) {
    const entry = DIR_UI[key]
    out[key] = entry[lang] ?? entry.en
  }
  return out
}
