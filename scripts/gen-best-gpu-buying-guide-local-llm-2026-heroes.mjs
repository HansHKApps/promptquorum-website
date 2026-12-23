#!/usr/bin/env node
// Regenerates the 9 localized decision-flowchart (set `flow`), common-mistakes (set `mistakes`) or comparison (set `comp`, 3 columns) hero images for best-gpu-buying-guide-local-llm
// (file names keep the old -2026 prefix on purpose). Renders an HTML table with Playwright Chromium,
// 1200x675, lossless WebP. Usage: node scripts/gen-best-gpu-buying-guide-local-llm-2026-heroes.mjs [flow|mistakes|comp] [lang...]
import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import { chromium } from 'playwright'

const DIR = path.join(process.cwd(), 'public/images')
const ARFONT = 'file://' + path.join(process.cwd(), 'public/fonts/noto-sans-arabic-3fd1b3eda9c5392f.woff2')

const FLOW = {
  en: { title: '4 Questions to Pick Your GPU', sub: 'Answer in order', h: ['Question', 'Answer'],
    rows: [['Biggest model you want to run?', '7B budget, 14B mid, 33B RTX 4090, 70B RTX 5090/dual'],
      ['Hard budget limit?', 'Tight: RTX 3060 12GB / $2,800+: RTX 4090 or 5090'],
      ['NVIDIA or AMD?', 'NVIDIA unless you already own AMD hardware'],
      ['Enough power supply headroom?', 'Compare the card\'s rated power with your PSU']],
    foot: 'Answer model size first, then budget, then brand, then PSU headroom.' },
  de: { title: '4 Fragen zur GPU-Wahl', sub: 'In dieser Reihenfolge beantworten', h: ['Frage', 'Antwort'],
    rows: [['Größtes Modell, das Sie ausführen wollen?', '7B Budget, 14B Mittelklasse, 33B RTX 4090, 70B RTX 5090/Dual'],
      ['Harte Budgetgrenze?', 'Knapp: RTX 3060 12GB / ab 2.800 $: RTX 4090 oder 5090'],
      ['NVIDIA oder AMD?', 'NVIDIA, außer Sie besitzen bereits AMD-Hardware'],
      ['Reicht die Netzteilreserve?', 'Leistungsangabe der Karte mit dem Netzteil abgleichen']],
    foot: 'Beantworten Sie zuerst die Modellgröße, dann Budget, dann Marke, dann Netzteilreserve.' },
  fr: { title: '4 Questions pour Choisir Votre GPU', sub: 'Répondez dans l\'ordre', h: ['Question', 'Réponse'],
    rows: [['Plus gros modèle que vous voulez exécuter ?', '7B budget, 14B milieu, 33B RTX 4090, 70B RTX 5090/double'],
      ['Limite budgétaire stricte ?', 'Serré : RTX 3060 12Go / dès 2 800 $ : RTX 4090 ou 5090'],
      ['NVIDIA ou AMD ?', 'NVIDIA sauf si vous possédez déjà du matériel AMD'],
      ['Marge d\'alimentation suffisante ?', 'Comparer la puissance de la carte et du bloc']],
    foot: 'Répondez d\'abord à la taille du modèle, puis au budget, puis à la marque, puis à la marge d\'alimentation.' },
  ja: { title: 'GPU選びの4つの質問', sub: '順番に答えましょう', h: ['質問', '回答'],
    rows: [['実行したい最大モデルは？', '7B予算重視、14B中位、33B RTX 4090、70B RTX 5090/デュアル'],
      ['厳格な予算上限は？', 'タイト：RTX 3060 12GB／2,800ドル以上：RTX 4090または5090'],
      ['NVIDIAかAMDか？', 'すでにAMDハードウェアを持っていない限りNVIDIA'],
      ['電源に余裕はありますか？', '定格電力と電源容量を照合する']],
    foot: 'まずモデルサイズ、次に予算、ブランド、電源余裕の順で答えましょう。' },
  zh: { title: '选购GPU的4个问题', sub: '按顺序回答', h: ['问题', '答案'],
    rows: [['你想运行的最大模型是？', '7B预算型，14B中端，33B RTX 4090，70B RTX 5090/双卡'],
      ['严格的预算上限是？', '紧张：RTX 3060 12GB／2800美元以上：RTX 4090或5090'],
      ['NVIDIA还是AMD？', '除非已拥有AMD硬件，否则选NVIDIA'],
      ['电源余量够吗？', '核对显卡额定功率与电源容量']],
    foot: '先确定模型大小，再考虑预算，然后品牌，最后电源余量。' },
  es: { title: '4 Preguntas para Elegir tu GPU', sub: 'Responde en orden', h: ['Pregunta', 'Respuesta'],
    rows: [['¿Modelo más grande que quieres ejecutar?', '7B económico, 14B medio, 33B RTX 4090, 70B RTX 5090/doble'],
      ['¿Límite de presupuesto estricto?', 'Ajustado: RTX 3060 12GB / desde 2.800 $: RTX 4090 o 5090'],
      ['¿NVIDIA o AMD?', 'NVIDIA a menos que ya tengas hardware AMD'],
      ['¿Margen de la fuente suficiente?', 'Compara la potencia de la tarjeta con tu fuente']],
    foot: 'Responde primero el tamaño del modelo, luego el presupuesto, la marca y el margen de la fuente.' },
  pt: { title: '4 Perguntas para Escolher sua GPU', sub: 'Responda em ordem', h: ['Pergunta', 'Resposta'],
    rows: [['Maior modelo que você quer rodar?', '7B econômico, 14B médio, 33B RTX 4090, 70B RTX 5090/dupla'],
      ['Limite de orçamento rígido?', 'Apertado: RTX 3060 12GB / a partir de US$ 2.800: RTX 4090 ou 5090'],
      ['NVIDIA ou AMD?', 'NVIDIA a menos que você já possua hardware AMD'],
      ['Margem da fonte suficiente?', 'Compare a potência da placa com a sua fonte']],
    foot: 'Responda primeiro o tamanho do modelo, depois orçamento, marca e margem da fonte.' },
  ar: { title: '٤ أسئلة لاختيار بطاقة الرسومات', sub: 'أجب بالترتيب', h: ['السؤال', 'الإجابة'], rtl: true,
    rows: [['ما أكبر نموذج تريد تشغيله؟', '7B اقتصادي، 14B متوسط، 33B RTX 4090، 70B RTX 5090 أو بطاقتان'],
      ['ما حد الميزانية الصارم؟', 'ضيقة — RTX 3060 12GB / من $2,800 — RTX 4090 أو 5090'],
      ['NVIDIA أم AMD؟', 'NVIDIA إلا إذا كنت تملك أجهزة AMD بالفعل'],
      ['هل هامش مزود الطاقة كافٍ؟', 'قارن قدرة البطاقة بقدرة مزود الطاقة']],
    foot: 'أجب أولًا عن حجم النموذج ثم الميزانية ثم العلامة التجارية ثم هامش الطاقة.' },
  ko: { title: 'GPU 선택을 위한 4가지 질문', sub: '순서대로 답하세요', h: ['질문', '답변'],
    rows: [['실행하려는 가장 큰 모델은?', '7B 예산형, 14B 중급, 33B RTX 4090, 70B RTX 5090/듀얼'],
      ['엄격한 예산 한도는?', '빠듯함: RTX 3060 12GB / $2,800 이상: RTX 4090 또는 5090'],
      ['NVIDIA인가 AMD인가?', '이미 AMD 하드웨어가 없다면 NVIDIA'],
      ['전원 공급 여유는 충분한가?', '카드 정격 전력과 파워 용량을 대조']],
    foot: '모델 크기를 먼저 답한 후, 예산, 브랜드, 전원 공급 여유 순으로 답하세요.' },
}

// Common-mistakes table (7 rows). Same layout, compact rows.
const MIST = {
  en: { title: '7 Common GPU Buying Mistakes', sub: 'Mistake and fix', h: ['Mistake', 'Fix'],
    rows: [['Buying for speed, not VRAM', 'Fit the model in VRAM first, with 2-4 GB spare'],
      ['6 GB RTX 3060 instead of 12 GB', 'Confirm the 12 GB variant in the listing'],
      ['Expecting the 16 GB RTX 4060 Ti to be faster', 'Same die, more memory: buy it for capacity'],
      ['Anchoring on MSRP', 'Budget against live retailer prices, new and used'],
      ['Ignoring power supply requirements', 'Check the card\'s rated power against your PSU'],
      ['Choosing AMD without setup time', 'Budget hours for the ROCm setup'],
      ['Overbuying for 7B models', 'Match the tier to the model, not the budget']],
    foot: 'Match VRAM to the model first, then compare speed and price.' },
  de: { title: '7 häufige Fehler beim GPU-Kauf', sub: 'Fehler und Lösung', h: ['Fehler', 'Lösung'],
    rows: [['Auf Tempo statt VRAM kaufen', 'Erst prüfen, ob das Modell in den VRAM passt'],
      ['RTX 3060 mit 6 GB statt 12 GB', 'Im Angebot die 12-GB-Variante bestätigen'],
      ['RTX 4060 Ti 16 GB für schneller halten', 'Gleicher Chip, mehr Speicher: für Kapazität kaufen'],
      ['Sich an der UVP orientieren', 'Gegen aktuelle Händlerpreise planen, neu und gebraucht'],
      ['Netzteilanforderungen ignorieren', 'Leistungsangabe der Karte mit dem Netzteil abgleichen'],
      ['AMD ohne Einrichtungszeit wählen', 'Stunden für die ROCm-Einrichtung einplanen'],
      ['Für 7B-Modelle überdimensionieren', 'Stufe am Modell ausrichten, nicht am Budget']],
    foot: 'Zuerst den VRAM zum Modell wählen, dann Tempo und Preis vergleichen.' },
  fr: { title: '7 Erreurs Courantes à l\'Achat d\'un GPU', sub: 'Erreur et correctif', h: ['Erreur', 'Correctif'],
    rows: [['Acheter pour la vitesse, pas la VRAM', 'D\'abord vérifier que le modèle tient en VRAM'],
      ['RTX 3060 de 6 Go au lieu de 12 Go', 'Confirmer la version 12 Go dans l\'annonce'],
      ['Croire la RTX 4060 Ti 16 Go plus rapide', 'Même puce, plus de mémoire : l\'acheter pour la capacité'],
      ['Se fier au prix conseillé', 'Se baser sur les prix actuels, neuf et occasion'],
      ['Ignorer l\'alimentation requise', 'Comparer la puissance de la carte et du bloc'],
      ['Choisir AMD sans prévoir l\'installation', 'Prévoir des heures pour configurer ROCm'],
      ['Surdimensionner pour des modèles 7B', 'Choisir le palier selon le modèle, pas le budget']],
    foot: 'D\'abord la VRAM adaptée au modèle, puis comparer vitesse et prix.' },
  ja: { title: 'GPU購入でよくある7つの間違い', sub: '間違いと対策', h: ['間違い', '対策'],
    rows: [['VRAMより速度で選ぶ', 'まずモデルがVRAMに収まるか確認する'],
      ['RTX 3060を12GBでなく6GBで買う', '出品情報で12GB版かを確認する'],
      ['RTX 4060 Ti 16GBが速いと思い込む', '同じGPUでメモリ増。容量目的で選ぶ'],
      ['メーカー希望価格を基準にする', '現在の販売価格で新品と中古を比べる'],
      ['電源要件を見落とす', 'カードの定格電力と電源容量を照らし合わせる'],
      ['セットアップ時間を見込まずAMDを選ぶ', 'ROCmの設定にかかる時間を見込む'],
      ['7Bモデルに過剰な投資をする', '予算でなくモデルに合う区分を選ぶ']],
    foot: 'まずモデルに合うVRAMを選び、次に速度と価格を比べましょう。' },
  zh: { title: '购买GPU的7个常见错误', sub: '错误与对策', h: ['错误', '对策'],
    rows: [['只看速度，不看显存', '先确认模型能装进显存'],
      ['买了6GB而非12GB的RTX 3060', '在商品页确认是12GB版本'],
      ['以为16GB的RTX 4060 Ti更快', '同一芯片、显存更大：为容量而买'],
      ['以建议零售价为准', '按当前零售价预算，比较新品与二手'],
      ['忽略电源要求', '核对显卡额定功率与电源容量'],
      ['选AMD却不预留配置时间', '预留ROCm配置所需的数小时'],
      ['为7B模型买得过大', '按模型而非预算选择档位']],
    foot: '先让显存匹配模型，再比较速度和价格。' },
  es: { title: '7 Errores Comunes al Comprar una GPU', sub: 'Error y solución', h: ['Error', 'Solución'],
    rows: [['Comprar por velocidad, no por VRAM', 'Primero comprueba que el modelo cabe en la VRAM'],
      ['RTX 3060 de 6 GB en vez de 12 GB', 'Confirma la versión de 12 GB en el anuncio'],
      ['Creer que la RTX 4060 Ti 16 GB es más rápida', 'Mismo chip, más memoria: cómprala por capacidad'],
      ['Guiarse por el precio de lanzamiento', 'Presupuesta con precios actuales, nuevo y usado'],
      ['Ignorar los requisitos de la fuente', 'Compara la potencia de la tarjeta con tu fuente'],
      ['Elegir AMD sin contar la instalación', 'Reserva horas para configurar ROCm'],
      ['Pasarse de gama para modelos de 7B', 'Elige el nivel según el modelo, no el presupuesto']],
    foot: 'Primero ajusta la VRAM al modelo; luego compara velocidad y precio.' },
  pt: { title: '7 Erros Comuns ao Comprar uma GPU', sub: 'Erro e solução', h: ['Erro', 'Solução'],
    rows: [['Comprar por velocidade, não por VRAM', 'Primeiro confirme que o modelo cabe na VRAM'],
      ['RTX 3060 de 6 GB em vez de 12 GB', 'Confirme a versão de 12 GB no anúncio'],
      ['Achar a RTX 4060 Ti 16 GB mais rápida', 'Mesmo chip, mais memória: compre pela capacidade'],
      ['Ancorar no preço de lançamento', 'Planeje pelos preços atuais, novo e usado'],
      ['Ignorar os requisitos da fonte', 'Compare a potência da placa com a sua fonte'],
      ['Escolher AMD sem prever a configuração', 'Reserve horas para configurar o ROCm'],
      ['Exagerar na escolha para modelos de 7B', 'Escolha a faixa pelo modelo, não pelo orçamento']],
    foot: 'Primeiro ajuste a VRAM ao modelo; depois compare velocidade e preço.' },
  ar: { title: '٧ أخطاء شائعة عند شراء بطاقة الرسومات', sub: 'الخطأ ثم الحل', h: ['الخطأ', 'الحل'], rtl: true,
    rows: [['الشراء من أجل السرعة بدل VRAM', 'تأكد أولًا أن النموذج يتسع في VRAM'],
      ['RTX 3060 بسعة 6GB بدل 12GB', 'تأكد من نسخة 12GB في الإعلان'],
      ['الظن أن RTX 4060 Ti 16GB أسرع', 'نفس الشريحة بذاكرة أكبر، اشترها للسعة'],
      ['الاعتماد على السعر الموصى به', 'خطط وفق الأسعار الحالية، الجديدة أو المستعملة'],
      ['تجاهل متطلبات مزود الطاقة', 'قارن قدرة البطاقة بقدرة مزود الطاقة'],
      ['اختيار AMD دون حساب وقت الإعداد', 'خصص ساعات لإعداد ROCm'],
      ['المبالغة في الشراء لنماذج 7B', 'اختر الفئة حسب النموذج لا الميزانية']],
    foot: 'طابق VRAM مع النموذج أولًا، ثم قارن السرعة، ثم السعر.' },
  ko: { title: 'GPU 구매 시 흔한 실수 7가지', sub: '실수와 해결책', h: ['실수', '해결책'],
    rows: [['속도만 보고 VRAM을 놓침', '먼저 모델이 VRAM에 들어가는지 확인'],
      ['RTX 3060 12GB 대신 6GB 구매', '판매 정보에서 12GB 버전인지 확인'],
      ['RTX 4060 Ti 16GB가 더 빠르다고 착각', '같은 칩, 더 큰 메모리: 용량 때문에 선택'],
      ['권장 소비자가에 의존', '현재 판매가 기준으로 신품과 중고 비교'],
      ['전원 공급 요건 무시', '카드 정격 전력과 파워 용량을 대조'],
      ['설정 시간 없이 AMD 선택', 'ROCm 설정에 걸리는 시간을 감안'],
      ['7B 모델에 과투자', '예산이 아닌 모델에 맞는 구간 선택']],
    foot: '먼저 모델에 맞는 VRAM을 고르고, 속도와 가격을 비교하세요.' },
}

// Comparison hero (3 columns: GPU / VRAM / Best for). Wording matches the page: 70B on the 32 GB RTX 5090 needs aggressive
// quantization or CPU offload; the RTX 4070 Ti Super is a lower-power 16 GB card (the RTX 5070 Ti is faster in the same tests).
const COMP = {
  en: { title: 'GPU Buying Guide for Local LLMs', sub: 'VRAM and best-fit tier', h: ['GPU', 'VRAM', 'Best For'], unit: 'GB',
    rows: [['RTX 3060', '12', 'Budget entry point'], ['RTX 4070 Ti Super', '16', 'Fast 14B, lower power'], ['RTX 4090', '24', '33B models, dual-GPU for 70B'], ['RTX 5090', '32', '70B only with quantization or offload']],
    foot: 'Buy for VRAM first, then optimize for speed within that class.' },
  de: { title: 'GPU-Kaufratgeber für Lokale LLMs', sub: 'VRAM und passende Klasse', h: ['GPU', 'VRAM', 'Am Besten Für'], unit: 'GB',
    rows: [['RTX 3060', '12', 'Budget-Einstieg'], ['RTX 4070 Ti Super', '16', 'Schnelle 14B, geringerer Verbrauch'], ['RTX 4090', '24', '33B-Modelle, Dual-GPU für 70B'], ['RTX 5090', '32', '70B nur mit Quantisierung oder Offload']],
    foot: 'Kaufen Sie zuerst nach VRAM, optimieren Sie dann die Geschwindigkeit innerhalb dieser Klasse.' },
  fr: { title: 'Guide d\'Achat GPU pour LLM Locaux', sub: 'VRAM et niveau adapté', h: ['GPU', 'VRAM', 'Idéal Pour'], unit: 'Go',
    rows: [['RTX 3060', '12', 'Point d\'entrée économique'], ['RTX 4070 Ti Super', '16', '14B rapide, moins énergivore'], ['RTX 4090', '24', 'Modèles 33B, bi-GPU pour 70B'], ['RTX 5090', '32', '70B avec quantification ou déport CPU']],
    foot: 'Achetez d\'abord pour la VRAM, puis optimisez la vitesse dans cette classe.' },
  ja: { title: 'ローカルLLM向けGPU購入ガイド', sub: 'VRAMと最適な階層', h: ['GPU', 'VRAM', '最適な用途'], unit: 'GB',
    rows: [['RTX 3060', '12', '予算重視の入門機'], ['RTX 4070 Ti Super', '16', '14Bが高速、消費電力は低め'], ['RTX 4090', '24', '33Bモデル、70B向けデュアルGPU'], ['RTX 5090', '32', '70Bは量子化かオフロードが必要']],
    foot: 'まずVRAMで選び、そのクラス内で速度を最適化しましょう。' },
  zh: { title: '本地LLM显卡购买指南', sub: '显存与最佳适用档位', h: ['显卡', '显存', '最适合'], unit: 'GB',
    rows: [['RTX 3060', '12', '经济入门之选'], ['RTX 4070 Ti Super', '16', '14B较快，功耗较低'], ['RTX 4090', '24', '33B模型，双卡运行70B'], ['RTX 5090', '32', '70B需量化或CPU卸载']],
    foot: '先按显存选购，再在该档位内优化速度。' },
  es: { title: 'Guía de Compra de GPU para LLMs Locales', sub: 'VRAM y nivel adecuado', h: ['GPU', 'VRAM', 'Mejor Para'], unit: 'GB',
    rows: [['RTX 3060', '12', 'Punto de entrada económico'], ['RTX 4070 Ti Super', '16', '14B rápido, menor consumo'], ['RTX 4090', '24', 'Modelos 33B, doble GPU para 70B'], ['RTX 5090', '32', '70B solo con cuantización u offload']],
    foot: 'Compra primero por VRAM, luego optimiza la velocidad dentro de esa clase.' },
  pt: { title: 'Guia de Compra de GPU para LLMs Locais', sub: 'VRAM e nível adequado', h: ['GPU', 'VRAM', 'Melhor Para'], unit: 'GB',
    rows: [['RTX 3060', '12', 'Ponto de entrada econômico'], ['RTX 4070 Ti Super', '16', '14B rápido, menor consumo'], ['RTX 4090', '24', 'Modelos 33B, GPU dupla para 70B'], ['RTX 5090', '32', '70B só com quantização ou offload']],
    foot: 'Compre primeiro pela VRAM, depois otimize a velocidade dentro dessa classe.' },
  ar: { title: 'دليل شراء بطاقة الرسومات للنماذج المحلية', sub: 'الذاكرة والفئة الأنسب', h: ['البطاقة', 'الذاكرة', 'الأفضل لـ'], unit: 'GB', rtl: true,
    rows: [['RTX 3060', '12', 'نقطة دخول اقتصادية'], ['RTX 4070 Ti Super', '16', '14B سريع — استهلاك أقل للطاقة'], ['RTX 4090', '24', 'نماذج 33B — بطاقتان لنماذج 70B'], ['RTX 5090', '32', '70B بتكمية أو بنقل جزئي إلى المعالج']],
    foot: 'اشتر حسب الذاكرة أولًا، ثم حسّن السرعة ضمن تلك الفئة.' },
  ko: { title: '로컬 LLM용 GPU 구매 가이드', sub: 'VRAM과 최적 등급', h: ['GPU', 'VRAM', '최적 용도'], unit: 'GB',
    rows: [['RTX 3060', '12', '경제적인 입문용'], ['RTX 4070 Ti Super', '16', '14B 빠름, 전력 소모 낮음'], ['RTX 4090', '24', '33B 모델, 70B용 듀얼 GPU'], ['RTX 5090', '32', '70B는 양자화나 오프로드 필요']],
    foot: '먼저 VRAM 기준으로 구매한 후, 해당 등급 내에서 속도를 최적화하세요.' },
}
const SETS = {
  flow: { data: FLOW, prefix: 'best-gpu-buying-guide-local-llm-2026-decision-flowchart-hero-' },
  mistakes: { data: MIST, prefix: 'best-gpu-buying-guide-local-llm-2026-common-mistakes-hero-', compact: true },
  comp: { data: COMP, prefix: 'best-gpu-buying-guide-local-llm-2026-comparison-hero-' },
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
// RTL: isolate Latin/number runs so model names and prices keep their order
const bidi = (s) => s.replace(/([A-Za-z0-9$][A-Za-z0-9$,.\/ ]*[A-Za-z0-9$]|[A-Za-z0-9$])/g, '<bdi dir="ltr">$1</bdi>')
const bdi3 = (t, rtl) => (rtl ? `<bdi dir="ltr">${t}</bdi>` : t)
const html = (lang, d, compact) => `<!doctype html><html lang="${lang}" dir="${d.rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
@font-face{font-family:NotoAr;src:url('${ARFONT}')}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:675px;background:#fff;font-family:${d.rtl ? "NotoAr," : ''}"Noto Sans","Helvetica Neue","PingFang SC","Hiragino Sans","Apple SD Gothic Neo","Geeza Pro",sans-serif;position:relative}
.top{background:#6750A4;height:128px;padding:30px 60px;color:#fff}
.top h1{font-size:32px;font-weight:400;line-height:40px}.top p{font-size:18px;opacity:.85;margin-top:8px}
table{margin:30px 60px 0;width:1080px;border-collapse:collapse;table-layout:fixed}
th{font-size:15px;font-weight:400;color:#79747E;text-align:start;padding:6px 0 10px;border-bottom:2px solid #E6E0F0}
td{font-size:${compact ? 19 : 22}px;padding:${compact ? 9 : 16}px 0;border-bottom:1px solid #EEE;vertical-align:middle;line-height:${compact ? 23 : 26}px}
td:first-child{color:#1C1B1F;padding-inline-end:30px}td:last-child{color:#6750A4}
col.a{width:${d.rtl ? 400 : 630}px}col.b{width:${d.rtl ? 680 : 450}px}${d.rtl ? 'td{font-size:' + (compact ? 18 : 20) + 'px}' : ''}
.foot{position:absolute;bottom:30px;left:60px;right:60px;display:flex;justify-content:space-between;font-size:15px;color:#79747E}
</style></head><body><div class="top"><h1>${esc(d.title)}</h1><p>${esc(d.sub)}</p></div>
${d.h.length === 3 ? `<table><colgroup><col style="width:${d.rtl ? 290 : 340}px"><col style="width:${d.rtl ? 160 : 170}px"><col style="width:${d.rtl ? 630 : 570}px"></colgroup><tr><th>${esc(d.h[0])}</th><th>${esc(d.h[1])}</th><th>${esc(d.h[2])}</th></tr>
${d.rows.map((r) => `<tr><td>${bdi3(esc(r[0]), d.rtl)}</td><td dir="ltr" style="text-align:${d.rtl ? 'right' : 'left'};color:#444">${esc(r[1])} ${d.unit}</td><td>${d.rtl ? bidi(esc(r[2])) : esc(r[2])}</td></tr>`).join('')}</table>` : `<table><colgroup><col class="a"><col class="b"></colgroup><tr><th>${esc(d.h[0])}</th><th>${esc(d.h[1])}</th></tr>
${d.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${d.rtl ? bidi(esc(r[1])) : esc(r[1])}</td></tr>`).join('')}</table>`}
<div class="foot"><span>${esc(d.foot)}</span><span dir="ltr">promptquorum.com</span></div></body></html>`

const args = process.argv.slice(2)
const setName = SETS[args[0]] ? args.shift() : 'flow'
const { data: D, prefix: PREFIX, compact } = SETS[setName]
const langs = args.length ? args : Object.keys(D)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } })
for (const lang of langs) {
  await page.setContent(html(lang, D[lang], compact), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const png = await page.screenshot({ type: 'png' })
  const out = path.join(DIR, `${PREFIX}${lang}.webp`)
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(out)
  console.log(`OK ${path.basename(out)} ${fs.statSync(out).size}`)
}
await browser.close()
