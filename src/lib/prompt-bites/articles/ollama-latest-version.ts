import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-en.webp',
    title: 'What Is the Latest Ollama Version?',
    dateModified: '2026-12-11',
    seoTitle: 'Latest Ollama Version 2026: Check and Update Guide',
    metaDescription: 'Latest Ollama version: v0.40.21, checked 11 December 2026. See yours with ollama --version and update on Mac, Windows or Linux while keeping your models.',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    educationalLevel: 'Beginner',
    audience: 'Developers keeping Ollama up to date',
    parentArticle: '/local-llms/local-llm-model-updates-2026',
    siblingBites: ['best-ollama-models-right-now', 'can-you-run-qwen3-on-ollama'],
    is_living_page: true,
    quickAnswerTop: {
      en: {
        question: 'What is the latest Ollama version?',
        answer: 'As of 11 December 2026, the latest stable Ollama release is v0.40.21 (published 4 December 2026). Check yours with ollama --version. On Mac and Windows, Ollama downloads updates automatically; on Linux, rerun the install script.',
        bullets: [
          'Latest stable release: v0.40.21 (checked 11 December 2026)',
          'Linux update: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows: click the Ollama icon, then Restart to update',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Run <code>ollama --version</code> to see your installed build; compare it to the GitHub releases page',
          'Linux update is one command: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac and Windows download updates automatically: click the menu bar or taskbar icon, then Restart to update',
          'Your models are kept. Since v0.40.2, older models are converted on first run and a backup temporarily uses extra disk space',
        ],
      },
      body1: {
        title: 'Where to Check Ollama\'s Version',
        content: [
          '<strong>The latest stable Ollama release is always listed at github.com/ollama/ollama/releases — that page shows the exact version number and release notes.</strong>',
          'Run <code>ollama --version</code> in a terminal to see your installed build. The output is one line. If the GitHub releases page shows a higher version number, your install is behind.',
          'Two recent changes matter when you update: since v0.40.0, supported models run on MLX by default on Apple Silicon, and since <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> models downloaded with earlier versions are upgraded in the background the first time you run them.',
        ],
      },
      body2: {
        title: 'How to Update Ollama Safely',
        content: [
          '<strong>Updating keeps your downloaded models, but check your free disk space first.</strong> After the v0.40 model upgrade, Ollama keeps the original copy as a backup so you can downgrade safely. The <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2 release notes</a> say a future release will remove these backups automatically and give a command to remove them now.',
          'If you are several versions behind, run <code>ollama list</code> before updating to note your current models. This takes a few seconds and lets you check afterwards that they all still run.',
          'For a complete changelog of what each Ollama release changed and which model families benefit, see the <a href="/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">local LLM model updates guide for 2026</a>.',
        ],
        columns: ['Platform', 'Update Method', 'Notes'],
        rows: [
          { 'Platform': 'Linux', 'Update Method': 'Run install script (one command)', 'Notes': 'Overwrites binary, keeps models' },
          { 'Platform': 'macOS', 'Update Method': 'Restart to update from the menu bar', 'Notes': 'Or download from ollama.com' },
          { 'Platform': 'Windows', 'Update Method': 'Restart to update from the taskbar', 'Notes': 'Or run the installer from ollama.com' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'Version number checked on 11 December 2026. Ollama releases often, so confirm on the <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">GitHub releases page</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Ollama Updates',
        faqs: [
          {
            q: 'How do I check which Ollama version I have installed?',
            a: 'Run <code>ollama --version</code> in a terminal. It prints your build number in one line, for example <code>ollama version 0.x.y</code>.',
          },
          {
            q: 'Will updating Ollama delete my downloaded models?',
            a: 'No. Models are stored apart from the application: <code>~/.ollama/models</code> on macOS, <code>/usr/share/ollama/.ollama/models</code> on Linux with the standard installer, and your user folder under <code>.ollama\\models</code> on Windows (<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama FAQ</a>). Since v0.40.2 an upgraded model also keeps a backup copy for a while, which uses extra space.',
          },
          {
            q: 'Is it safe to skip multiple Ollama versions when updating?',
            a: 'Yes. The Ollama installer always brings you to the latest version in one step regardless of how many versions you have missed. No incremental updates are required.',
          },
          {
            q: 'Does updating Ollama require updating my installed models?',
            a: 'You do not need to do anything for most models: since v0.40.2 Ollama upgrades older downloads in the background on first run. If you remove the backups and later go back to a version older than 0.40, you have to download those models again. One exception: llama3.2-vision does not load on v0.30.0 or later.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Best VPN for Downloading AI Models](/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Ollama 128K Context Models](/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-de.webp',
    title: 'Was ist die neueste Ollama-Version?',
    seoTitle: 'Neueste Ollama-Version 2026: prüfen und aktualisieren',
    metaDescription: 'Neueste Ollama-Version: v0.40.21, Stand 11. Dezember 2026. Eigene Version mit ollama --version prüfen und unter Mac, Windows oder Linux aktualisieren.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      de: {
        question: 'Was ist die neueste Ollama-Version?',
        answer: 'Stand 11. Dezember 2026 ist v0.40.21 (veröffentlicht am 4. Dezember 2026) die neueste stabile Ollama-Version. Prüfen Sie Ihre mit ollama --version. Auf Mac und Windows lädt Ollama Updates automatisch herunter; unter Linux führen Sie das Installationsskript erneut aus.',
        bullets: [
          'Neueste stabile Version: v0.40.21 (Stand 11. Dezember 2026)',
          'Linux-Update: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows: Ollama-Symbol anklicken, dann Neustart zum Aktualisieren',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '<code>ollama --version</code> ausführen, um den installierten Build zu sehen; mit der GitHub-Releases-Seite vergleichen',
          'Linux-Update mit einem Befehl: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac und Windows laden Updates automatisch: Symbol in Menü- oder Taskleiste anklicken, dann „Restart to update“',
          'Ihre Modelle bleiben erhalten. Seit v0.40.2 werden ältere Modelle beim ersten Start umgewandelt; ein Backup belegt vorübergehend zusätzlichen Speicherplatz',
        ],
      },
      body1: {
        title: 'Wo Sie die Ollama-Version prüfen können',
        content: [
          '<strong>Die jeweils neueste stabile Ollama-Version ist unter github.com/ollama/ollama/releases aufgeführt — dort finden Sie die genaue Versionsnummer und die Release-Notes.</strong>',
          '<code>ollama --version</code> in einem Terminal ausführen, um den installierten Build zu sehen. Die Ausgabe besteht aus einer Zeile. Wenn die GitHub-Releases-Seite eine höhere Versionsnummer anzeigt, ist Ihre Installation veraltet.',
          'Zwei neuere Änderungen sind beim Update wichtig: Seit v0.40.0 laufen unterstützte Modelle auf Apple Silicon standardmäßig mit MLX, und seit <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> werden mit älteren Versionen heruntergeladene Modelle beim ersten Start im Hintergrund aktualisiert.',
        ],
      },
      body2: {
        title: 'Ollama sicher aktualisieren',
        content: [
          '<strong>Ein Update behält Ihre Modelle, prüfen Sie aber vorher den freien Speicherplatz.</strong> Nach der Modellaktualisierung seit v0.40 bewahrt Ollama die Originalkopie als Backup auf, damit ein Downgrade möglich bleibt. Laut den <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">Release-Notes zu v0.40.2</a> entfernt eine spätere Version diese Backups automatisch; dort steht auch ein Befehl zum sofortigen Löschen.',
          'Wenn Sie mehrere Versionen zurückliegen, notieren Sie vor dem Update mit <code>ollama list</code> Ihre Modelle. Das dauert wenige Sekunden, und Sie können danach prüfen, ob alle noch laufen.',
          'Für ein vollständiges Changelog der Änderungen je Ollama-Release und welche Modellfamilien davon profitieren, lesen Sie den <a href="/de/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">Leitfaden zu lokalen LLM-Modell-Updates 2026</a>.',
        ],
        columns: ['Plattform', 'Updatemethode', 'Hinweise'],
        rows: [
          { 'Plattform': 'Linux', 'Updatemethode': 'Installationsskript ausführen (ein Befehl)', 'Hinweise': 'Überschreibt Binary, behält Modelle' },
          { 'Plattform': 'macOS', 'Updatemethode': '„Restart to update“ in der Menüleiste', 'Hinweise': 'Oder von ollama.com laden' },
          { 'Plattform': 'Windows', 'Updatemethode': '„Restart to update“ in der Taskleiste', 'Hinweise': 'Oder Installer von ollama.com ausführen' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'Versionsnummer geprüft am 11. Dezember 2026. Ollama veröffentlicht häufig neue Versionen, prüfen Sie daher die <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">GitHub-Releases-Seite</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu Ollama-Updates',
        faqs: [
          {
            q: 'Wie kann ich prüfen, welche Ollama-Version ich installiert habe?',
            a: '<code>ollama --version</code> in einem Terminal ausführen. Es gibt Ihre Build-Nummer in einer Zeile aus, zum Beispiel <code>ollama version 0.x.y</code>.',
          },
          {
            q: 'Löscht ein Ollama-Update meine heruntergeladenen Modelle?',
            a: 'Nein. Modelle liegen getrennt von der Anwendung: <code>~/.ollama/models</code> unter macOS, <code>/usr/share/ollama/.ollama/models</code> unter Linux mit dem Standard-Installer und unter Windows im Benutzerordner unter <code>.ollama\\models</code> (<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama-FAQ</a>). Seit v0.40.2 behält ein aktualisiertes Modell zudem vorübergehend eine Backup-Kopie, die zusätzlichen Platz belegt.',
          },
          {
            q: 'Ist es sicher, beim Update mehrere Ollama-Versionen zu überspringen?',
            a: 'Ja. Das Ollama-Installationsprogramm bringt Sie in einem Schritt auf die neueste Version, unabhängig davon, wie viele Versionen Sie verpasst haben. Schrittweise Updates sind nicht erforderlich.',
          },
          {
            q: 'Muss ich nach einem Ollama-Update auch meine installierten Modelle aktualisieren?',
            a: 'Bei den meisten Modellen müssen Sie nichts tun: Seit v0.40.2 aktualisiert Ollama ältere Downloads beim ersten Start im Hintergrund. Wenn Sie die Backups löschen und später zu einer Version vor 0.40 zurückkehren, müssen Sie diese Modelle erneut herunterladen. Eine Ausnahme: llama3.2-vision lädt ab v0.30.0 nicht mehr.',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Bestes VPN zum Herunterladen von KI-Modellen](/de/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Ollama 128K-Kontext-Modelle](/de/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-fr.webp',
    title: 'Quelle est la dernière version d\'Ollama ?',
    seoTitle: 'Dernière version d’Ollama 2026 : vérifier et mettre à jour',
    metaDescription: 'Dernière version d’Ollama : v0.40.21, vérifiée le 11 décembre 2026. Contrôlez la vôtre avec ollama --version et mettez à jour sur Mac, Windows ou Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      fr: {
        question: 'Quelle est la dernière version d\'Ollama ?',
        answer: 'Au 11 décembre 2026, la dernière version stable d’Ollama est la v0.40.21 (publiée le 4 décembre 2026). Vérifiez la vôtre avec ollama --version. Sur Mac et Windows, Ollama télécharge les mises à jour automatiquement ; sous Linux, relancez le script d’installation.',
        bullets: [
          'Dernière version stable : v0.40.21 (vérifiée le 11 décembre 2026)',
          'Mise à jour Linux : curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows : cliquez sur l’icône Ollama, puis « Restart to update »',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Exécutez <code>ollama --version</code> pour voir votre build installé ; comparez-le à la page des releases GitHub',
          'Mise à jour Linux en une commande : <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac et Windows téléchargent les mises à jour automatiquement : cliquez sur l’icône dans la barre des menus ou des tâches, puis « Restart to update »',
          'Vos modèles sont conservés. Depuis la v0.40.2, les anciens modèles sont convertis au premier lancement et une sauvegarde occupe temporairement de l’espace disque',
        ],
      },
      body1: {
        title: 'Où vérifier la version d\'Ollama',
        content: [
          '<strong>La dernière version stable d\'Ollama est toujours listée sur github.com/ollama/ollama/releases — cette page affiche le numéro de version exact et les notes de release.</strong>',
          'Exécutez <code>ollama --version</code> dans un terminal pour voir votre build installé. La sortie tient sur une ligne. Si la page des releases GitHub affiche un numéro de version supérieur, votre installation est en retard.',
          'Deux changements récents comptent lors d’une mise à jour : depuis la v0.40.0, les modèles pris en charge utilisent MLX par défaut sur Apple Silicon, et depuis la <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> les modèles téléchargés avec d’anciennes versions sont mis à niveau en arrière-plan à leur premier lancement.',
        ],
      },
      body2: {
        title: 'Comment mettre à jour Ollama en toute sécurité',
        content: [
          '<strong>La mise à jour conserve vos modèles, mais vérifiez d’abord l’espace disque libre.</strong> Après la mise à niveau des modèles introduite avec la v0.40, Ollama garde la copie d’origine en sauvegarde pour permettre un retour en arrière. Les <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">notes de la v0.40.2</a> indiquent qu’une future version supprimera ces sauvegardes automatiquement et donnent une commande pour le faire dès maintenant.',
          'Si vous avez plusieurs versions de retard, lancez <code>ollama list</code> avant la mise à jour pour noter vos modèles. Cela prend quelques secondes et permet de vérifier ensuite qu’ils fonctionnent tous.',
          'Pour un journal complet des modifications de chaque release Ollama et des familles de modèles concernées, consultez le <a href="/fr/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">guide des mises à jour de modèles LLM locaux 2026</a>.',
        ],
        columns: ['Plateforme', 'Méthode de mise à jour', 'Remarques'],
        rows: [
          { 'Plateforme': 'Linux', 'Méthode de mise à jour': 'Exécuter le script d\'installation (une commande)', 'Remarques': 'Remplace le binaire, conserve les modèles' },
          { 'Plateforme': 'macOS', 'Méthode de mise à jour': '« Restart to update » (barre des menus)', 'Remarques': 'Ou télécharger sur ollama.com' },
          { 'Plateforme': 'Windows', 'Méthode de mise à jour': '« Restart to update » (barre des tâches)', 'Remarques': 'Ou lancer l’installateur d’ollama.com' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'Numéro de version vérifié le 11 décembre 2026. Ollama publie souvent, confirmez donc sur la <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">page des versions GitHub</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les mises à jour Ollama',
        faqs: [
          {
            q: 'Comment vérifier quelle version d\'Ollama j\'ai installée ?',
            a: 'Exécutez <code>ollama --version</code> dans un terminal. Cela affiche votre numéro de build en une ligne, par exemple <code>ollama version 0.x.y</code>.',
          },
          {
            q: 'La mise à jour d\'Ollama supprime-t-elle mes modèles téléchargés ?',
            a: 'Non. Les modèles sont stockés à part de l’application : <code>~/.ollama/models</code> sur macOS, <code>/usr/share/ollama/.ollama/models</code> sous Linux avec l’installateur standard, et sous Windows dans votre dossier utilisateur, sous <code>.ollama\\models</code> (<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ d’Ollama</a>). Depuis la v0.40.2, un modèle mis à niveau garde aussi une copie de sauvegarde pendant un temps, qui occupe de la place.',
          },
          {
            q: 'Est-il sûr de sauter plusieurs versions Ollama lors d\'une mise à jour ?',
            a: 'Oui. L\'installeur Ollama vous amène toujours à la dernière version en une seule étape, quel que soit le nombre de versions manquées. Aucune mise à jour incrémentale n\'est requise.',
          },
          {
            q: 'La mise à jour d\'Ollama nécessite-t-elle de mettre à jour mes modèles installés ?',
            a: 'Pour la plupart des modèles, vous n’avez rien à faire : depuis la v0.40.2, Ollama met à niveau les anciens téléchargements en arrière-plan au premier lancement. Si vous supprimez les sauvegardes puis revenez à une version antérieure à 0.40, il faudra retélécharger ces modèles. Une exception : llama3.2-vision ne se charge plus à partir de la v0.30.0.',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Meilleur VPN pour télécharger des modèles IA](/fr/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Modèles Ollama à contexte 128K](/fr/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-ja.webp',
    title: 'Ollamaの最新バージョンは？',
    seoTitle: 'Ollama最新バージョン2026：確認と更新方法',
    metaDescription: 'Ollamaの最新版はv0.40.21（2026年12月11日確認）。ollama --versionで手元のバージョンを調べ、Mac・Windows・Linuxでモデルを残したまま更新する方法を解説します。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      ja: {
        question: 'Ollamaの最新バージョンは？',
        answer: '2026年12月11日時点で、Ollamaの最新安定版はv0.40.21（2026年12月4日公開）です。手元の版はollama --versionで確認できます。MacとWindowsでは更新が自動でダウンロードされ、Linuxではインストールスクリプトを再実行します。',
        bullets: [
          '最新安定版：v0.40.21（2026年12月11日確認）',
          'Linux更新: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows：Ollamaのアイコンから「Restart to update」',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '<code>ollama --version</code> を実行してインストール済みのビルドを確認し、GitHubリリースページと比較してください',
          'Linux更新は1コマンド: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'MacとWindowsは更新を自動でダウンロードします。メニューバーかタスクバーのアイコンから「Restart to update」を選びます',
          'モデルは残ります。v0.40.2以降、古いモデルは初回実行時に変換され、バックアップが一時的にディスク容量を使います',
        ],
      },
      body1: {
        title: 'Ollamaのバージョンを確認する場所',
        content: [
          '<strong>最新の安定版Ollamaリリースは常にgithub.com/ollama/ollama/releasesに掲載されています — 正確なバージョン番号とリリースノートが確認できます。</strong>',
          'ターミナルで <code>ollama --version</code> を実行して、インストール済みのビルドを確認してください。出力は1行です。GitHubリリースページがより高いバージョン番号を示している場合、インストールが古くなっています。',
          '更新時に知っておきたい変更は2つです。v0.40.0以降、Apple Siliconでは対応モデルが標準でMLXで動作します。また<a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a>以降、旧バージョンでダウンロードしたモデルは初回実行時にバックグラウンドで更新されます。',
        ],
      },
      body2: {
        title: 'Ollamaを安全に更新する方法',
        content: [
          '<strong>更新してもモデルは残りますが、先に空き容量を確認してください。</strong>v0.40以降のモデル更新後、Ollamaはダウングレードできるように元のコピーをバックアップとして保持します。<a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2のリリースノート</a>によると、将来の版でこのバックアップは自動削除される予定で、今すぐ削除するコマンドも掲載されています。',
          '何世代も古い版を使っている場合は、更新前に<code>ollama list</code>でモデルを控えておきましょう。数秒で済み、更新後にすべて動くか確認できます。',
          '各Ollamaリリースの変更内容と恩恵を受けるモデルファミリーの詳細については、<a href="/ja/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">2026年ローカルLLMモデル更新ガイド</a>をご覧ください。',
        ],
        columns: ['プラットフォーム', '更新方法', '備考'],
        rows: [
          { 'プラットフォーム': 'Linux', '更新方法': 'インストールスクリプトを実行（1コマンド）', '備考': 'バイナリを上書き、モデルは保持' },
          { 'プラットフォーム': 'macOS', '更新方法': 'メニューバーから「Restart to update」', '備考': 'またはollama.comから再ダウンロード' },
          { 'プラットフォーム': 'Windows', '更新方法': 'タスクバーから「Restart to update」', '備考': 'またはollama.comのインストーラーを実行' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'バージョン番号は2026年12月11日に確認しました。Ollamaは頻繁にリリースするため、<a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">GitHubのリリースページ</a>で確認してください。' }],
      },
      faq: {
        id: 'faq',
        title: 'Ollama更新に関するクイックアンサー',
        faqs: [
          {
            q: 'インストール済みのOllamaバージョンを確認するには？',
            a: 'ターミナルで <code>ollama --version</code> を実行してください。例えば <code>ollama version 0.x.y</code> のように、ビルド番号が1行で表示されます。',
          },
          {
            q: 'Ollamaを更新するとダウンロード済みのモデルは削除されますか？',
            a: 'いいえ。モデルはアプリ本体とは別の場所に保存されます。macOSは<code>~/.ollama/models</code>、標準インストーラーのLinuxは<code>/usr/share/ollama/.ollama/models</code>、Windowsはユーザーフォルダー内の<code>.ollama\\models</code>です（<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama FAQ</a>）。v0.40.2以降、更新されたモデルはしばらくバックアップも保持するため、その分の容量を使います。',
          },
          {
            q: '更新時に複数のOllamaバージョンをスキップしても安全ですか？',
            a: 'はい。Ollamaインストーラーは、スキップしたバージョン数に関わらず、1ステップで常に最新バージョンに更新します。段階的な更新は不要です。',
          },
          {
            q: 'Ollamaを更新する際にインストール済みのモデルも更新が必要ですか？',
            a: 'ほとんどのモデルでは何もする必要はありません。v0.40.2以降、古いダウンロードは初回実行時にバックグラウンドで更新されます。バックアップを削除した後に0.40より前の版へ戻す場合は、再ダウンロードが必要です。例外として、llama3.2-visionはv0.30.0以降では読み込めません。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[AIモデルダウンロードに最適なVPN](/ja/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Ollama 128Kコンテキストモデル](/ja/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-zh.webp',
    title: 'Ollama最新版本是什么？',
    seoTitle: 'Ollama最新版本2026：查看版本与更新方法',
    metaDescription: 'Ollama最新版本为v0.40.21（2026年12月11日查证）。用ollama --version查看本机版本，并了解如何在Mac、Windows和Linux上更新且保留已下载的模型。',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      zh: {
        question: 'Ollama最新版本是什么？',
        answer: '截至2026年12月11日，Ollama最新稳定版为v0.40.21（2026年12月4日发布）。用ollama --version查看本机版本。Mac和Windows会自动下载更新；Linux重新运行安装脚本即可。',
        bullets: [
          '最新稳定版：v0.40.21（2026年12月11日查证）',
          'Linux更新: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows：点击Ollama图标，选择“Restart to update”',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '运行 <code>ollama --version</code> 查看已安装的版本，与GitHub发布页面进行比较',
          'Linux一键更新: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac和Windows会自动下载更新：点击菜单栏或任务栏图标，选择“Restart to update”',
          '模型会保留。自v0.40.2起，旧模型首次运行时会被转换，备份会暂时占用额外磁盘空间',
        ],
      },
      body1: {
        title: '在哪里查看Ollama版本',
        content: [
          '<strong>最新稳定版 Ollama 始终发布在 github.com/ollama/ollama/releases — 该页面显示确切的版本号和发布说明。</strong>',
          '在终端运行 <code>ollama --version</code> 查看已安装的版本。输出只有一行。如果GitHub发布页面显示更高的版本号，说明您的安装已过时。',
          '更新时有两项近期变化需要注意：自v0.40.0起，Apple Silicon上受支持的模型默认使用MLX运行；自<a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a>起，旧版本下载的模型会在首次运行时于后台升级。',
        ],
      },
      body2: {
        title: '如何安全更新Ollama',
        content: [
          '<strong>更新会保留已下载的模型，但请先检查剩余磁盘空间。</strong>v0.40的模型升级完成后，Ollama会保留原始副本作为备份，以便安全降级。<a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2发布说明</a>称，未来版本会自动删除这些备份，并给出了立即删除的命令。',
          '如果落后了多个版本，更新前先运行<code>ollama list</code>记录现有模型。只需几秒钟，更新后即可逐一确认它们是否仍能运行。',
          '有关每个Ollama版本更改内容及受益模型系列的完整变更日志，请参阅<a href="/zh/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">2026年本地LLM模型更新指南</a>。',
        ],
        columns: ['平台', '更新方式', '备注'],
        rows: [
          { '平台': 'Linux', '更新方式': '运行安装脚本（一条命令）', '备注': '覆盖二进制文件，模型保留' },
          { '平台': 'macOS', '更新方式': '在菜单栏选择“Restart to update”', '备注': '或从ollama.com重新下载' },
          { '平台': 'Windows', '更新方式': '在任务栏选择“Restart to update”', '备注': '或运行ollama.com的安装程序' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: '版本号于2026年12月11日查证。Ollama发布频繁，请以<a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">GitHub发布页面</a>为准。' }],
      },
      faq: {
        id: 'faq',
        title: '关于Ollama更新的快速解答',
        faqs: [
          {
            q: '如何查看已安装的Ollama版本？',
            a: '在终端运行 <code>ollama --version</code>。它会在一行内输出版本号，例如 <code>ollama version 0.x.y</code>。',
          },
          {
            q: '更新Ollama会删除已下载的模型吗？',
            a: '不会。模型与应用程序分开存放：macOS为<code>~/.ollama/models</code>，使用标准安装脚本的Linux为<code>/usr/share/ollama/.ollama/models</code>，Windows在用户目录下的<code>.ollama\\models</code>（<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama常见问题</a>）。自v0.40.2起，升级后的模型还会暂时保留一份备份，占用额外空间。',
          },
          {
            q: '更新时跳过多个Ollama版本安全吗？',
            a: '安全。无论跳过多少版本，Ollama安装程序始终一步将您升级到最新版本。无需逐步更新。',
          },
          {
            q: '更新Ollama需要同时更新已安装的模型吗？',
            a: '大多数模型无需任何操作：自v0.40.2起，Ollama会在首次运行时于后台升级旧下载。如果删除了备份后又退回0.40之前的版本，需要重新下载这些模型。一个例外：llama3.2-vision在v0.30.0及以后版本无法加载。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[下载AI模型的最佳VPN](/zh/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Ollama 128K上下文模型](/zh/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-pt.webp',
    title: 'Qual é a versão mais recente do Ollama?',
    seoTitle: 'Última versão do Ollama 2026: verificar e atualizar',
    metaDescription: 'Última versão do Ollama: v0.40.21, verificada em 11 de dezembro de 2026. Veja a sua com ollama --version e atualize no Mac, Windows ou Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      pt: {
        question: 'Qual é a versão mais recente do Ollama?',
        answer: 'Em 11 de dezembro de 2026, a versão estável mais recente do Ollama é a v0.40.21 (publicada em 4 de dezembro de 2026). Verifique a sua com ollama --version. No Mac e no Windows, o Ollama baixa as atualizações automaticamente; no Linux, execute o script de instalação novamente.',
        bullets: [
          'Versão estável mais recente: v0.40.21 (verificada em 11 de dezembro de 2026)',
          'Atualização no Linux: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows: clique no ícone do Ollama e em “Restart to update”',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Execute <code>ollama --version</code> para ver sua versão instalada; compare com a página de lançamentos do GitHub',
          'Atualização no Linux com um único comando: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac e Windows baixam atualizações automaticamente: clique no ícone na barra de menus ou de tarefas e em “Restart to update”',
          'Seus modelos são mantidos. Desde a v0.40.2, os antigos são convertidos na primeira execução e um backup ocupa espaço extra temporariamente',
        ],
      },
      body1: {
        title: 'Onde verificar a versão do Ollama',
        content: [
          '<strong>O lançamento estável mais recente do Ollama está sempre listado em github.com/ollama/ollama/releases — essa página mostra o número exato da versão e as notas de lançamento.</strong>',
          'Execute <code>ollama --version</code> em um terminal para ver sua versão instalada. A saída é uma única linha. Se a página de lançamentos do GitHub mostrar um número de versão mais alto, sua instalação está desatualizada.',
          'Duas mudanças recentes importam ao atualizar: desde a v0.40.0, os modelos compatíveis usam MLX por padrão no Apple Silicon, e desde a <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> os modelos baixados com versões anteriores são atualizados em segundo plano na primeira execução.',
        ],
      },
      body2: {
        title: 'Como atualizar o Ollama com segurança',
        content: [
          '<strong>A atualização mantém seus modelos, mas verifique antes o espaço livre em disco.</strong> Depois da atualização de modelos introduzida com a v0.40, o Ollama guarda a cópia original como backup para permitir voltar à versão anterior. As <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">notas da v0.40.2</a> dizem que uma versão futura removerá esses backups automaticamente e trazem um comando para removê-los agora.',
          'Se você está várias versões atrás, execute <code>ollama list</code> antes de atualizar para anotar seus modelos. Leva poucos segundos e permite conferir depois se todos continuam funcionando.',
          'Para um registro completo de mudanças de cada lançamento do Ollama e quais famílias de modelos se beneficiam, consulte o <a href="/pt/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">guia de atualizações de modelos LLM locais para 2026</a>.',
        ],
        columns: ['Plataforma', 'Método de atualização', 'Notas'],
        rows: [
          { 'Plataforma': 'Linux', 'Método de atualização': 'Executar script de instalação (um comando)', 'Notas': 'Substitui o binário, mantém os modelos' },
          { 'Plataforma': 'macOS', 'Método de atualização': '“Restart to update” na barra de menus', 'Notas': 'Ou baixar em ollama.com' },
          { 'Plataforma': 'Windows', 'Método de atualização': '“Restart to update” na barra de tarefas', 'Notas': 'Ou executar o instalador de ollama.com' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'Número da versão verificado em 11 de dezembro de 2026. O Ollama lança versões com frequência, então confirme na <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">página de releases no GitHub</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre atualizações do Ollama',
        faqs: [
          {
            q: 'Como posso verificar qual versão do Ollama tenho instalada?',
            a: 'Execute <code>ollama --version</code> em um terminal. Ele exibe seu número de compilação em uma linha, por exemplo <code>ollama version 0.x.y</code>.',
          },
          {
            q: 'Atualizar o Ollama excluirá meus modelos baixados?',
            a: 'Não. Os modelos ficam separados do aplicativo: <code>~/.ollama/models</code> no macOS, <code>/usr/share/ollama/.ollama/models</code> no Linux com o instalador padrão e, no Windows, na sua pasta de usuário em <code>.ollama\\models</code> (<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ do Ollama</a>). Desde a v0.40.2, um modelo atualizado também mantém uma cópia de backup por um tempo, que ocupa espaço.',
          },
          {
            q: 'É seguro pular várias versões do Ollama ao atualizar?',
            a: 'Sim. O instalador do Ollama sempre leva você à versão mais recente em um único passo, independentemente de quantas versões você perdeu. Não são necessárias atualizações incrementais.',
          },
          {
            q: 'Atualizar o Ollama requer atualizar também os modelos instalados?',
            a: 'Na maioria dos modelos você não precisa fazer nada: desde a v0.40.2, o Ollama atualiza downloads antigos em segundo plano na primeira execução. Se você remover os backups e depois voltar a uma versão anterior à 0.40, terá de baixar esses modelos novamente. Uma exceção: o llama3.2-vision não carrega a partir da v0.30.0.',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Melhor VPN para baixar modelos de IA](/pt/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Modelos Ollama com contexto de 128K](/pt/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-es.webp',
    title: '¿Cuál es la versión más reciente de Ollama?',
    seoTitle: 'Última versión de Ollama 2026: comprobar y actualizar',
    metaDescription: 'Última versión de Ollama: v0.40.21, comprobada el 11 de diciembre de 2026. Mira la tuya con ollama --version y actualiza en Mac, Windows o Linux.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la versión más reciente de Ollama?',
        answer: 'A 11 de diciembre de 2026, la última versión estable de Ollama es la v0.40.21 (publicada el 4 de diciembre de 2026). Comprueba la tuya con ollama --version. En Mac y Windows, Ollama descarga las actualizaciones automáticamente; en Linux, vuelve a ejecutar el script de instalación.',
        bullets: [
          'Última versión estable: v0.40.21 (comprobada el 11 de diciembre de 2026)',
          'Actualización en Linux: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows: haz clic en el icono de Ollama y en «Restart to update»',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ejecuta <code>ollama --version</code> para ver tu versión instalada; compárala con la página de lanzamientos de GitHub',
          'Actualización en Linux con un solo comando: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac y Windows descargan las actualizaciones solos: haz clic en el icono de la barra de menús o de tareas y en «Restart to update»',
          'Tus modelos se conservan. Desde la v0.40.2, los antiguos se convierten al ejecutarlos y una copia de seguridad ocupa espacio extra temporalmente',
        ],
      },
      body1: {
        title: 'Dónde comprobar la versión de Ollama',
        content: [
          '<strong>La última versión estable de Ollama siempre está disponible en github.com/ollama/ollama/releases — esa página muestra el número de versión exacto y las notas de lanzamiento.</strong>',
          'Ejecuta <code>ollama --version</code> en una terminal para ver tu versión instalada. La salida es una sola línea. Si la página de lanzamientos de GitHub muestra un número de versión superior, tu instalación está desactualizada.',
          'Dos cambios recientes importan al actualizar: desde la v0.40.0, los modelos compatibles usan MLX por defecto en Apple Silicon, y desde la <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> los modelos descargados con versiones anteriores se actualizan en segundo plano la primera vez que los ejecutas.',
        ],
      },
      body2: {
        title: 'Cómo actualizar Ollama de forma segura',
        content: [
          '<strong>Actualizar conserva tus modelos, pero comprueba antes el espacio libre en disco.</strong> Tras la actualización de modelos introducida con la v0.40, Ollama guarda la copia original como respaldo para poder volver atrás. Las <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">notas de la v0.40.2</a> dicen que una versión futura borrará estas copias automáticamente e incluyen un comando para borrarlas ya.',
          'Si llevas varias versiones de retraso, ejecuta <code>ollama list</code> antes de actualizar para anotar tus modelos. Son unos segundos y así puedes comprobar después que todos siguen funcionando.',
          'Para un registro de cambios completo de cada lanzamiento de Ollama y qué familias de modelos se benefician, consulta la <a href="/es/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">guía de actualizaciones de modelos LLM locales para 2026</a>.',
        ],
        columns: ['Plataforma', 'Método de actualización', 'Notas'],
        rows: [
          { 'Plataforma': 'Linux', 'Método de actualización': 'Ejecutar script de instalación (un comando)', 'Notas': 'Sobrescribe el binario, conserva los modelos' },
          { 'Plataforma': 'macOS', 'Método de actualización': '«Restart to update» en la barra de menús', 'Notas': 'O descargar desde ollama.com' },
          { 'Plataforma': 'Windows', 'Método de actualización': '«Restart to update» en la barra de tareas', 'Notas': 'O ejecutar el instalador de ollama.com' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'Número de versión comprobado el 11 de diciembre de 2026. Ollama publica a menudo, así que confírmalo en la <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">página de versiones de GitHub</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre las actualizaciones de Ollama',
        faqs: [
          {
            q: '¿Cómo puedo comprobar qué versión de Ollama tengo instalada?',
            a: 'Ejecuta <code>ollama --version</code> en una terminal. Muestra tu número de compilación en una línea, por ejemplo <code>ollama version 0.x.y</code>.',
          },
          {
            q: '¿Actualizar Ollama eliminará mis modelos descargados?',
            a: 'No. Los modelos se guardan aparte de la aplicación: <code>~/.ollama/models</code> en macOS, <code>/usr/share/ollama/.ollama/models</code> en Linux con el instalador estándar y, en Windows, en tu carpeta de usuario bajo <code>.ollama\\models</code> (<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ de Ollama</a>). Desde la v0.40.2, un modelo actualizado conserva además una copia de seguridad durante un tiempo, que ocupa espacio.',
          },
          {
            q: '¿Es seguro omitir varias versiones de Ollama al actualizar?',
            a: 'Sí. El instalador de Ollama siempre te lleva a la versión más reciente en un solo paso, independientemente de cuántas versiones hayas omitido. No se requieren actualizaciones incrementales.',
          },
          {
            q: '¿Actualizar Ollama requiere actualizar también los modelos instalados?',
            a: 'Con la mayoría de modelos no tienes que hacer nada: desde la v0.40.2, Ollama actualiza las descargas antiguas en segundo plano al ejecutarlas por primera vez. Si borras las copias de seguridad y luego vuelves a una versión anterior a la 0.40, tendrás que descargar esos modelos otra vez. Una excepción: llama3.2-vision no carga desde la v0.30.0.',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Mejor VPN para descargar modelos de IA](/es/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Modelos Ollama con contexto de 128K](/es/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-ar.webp',
    title: 'ما هو أحدث إصدار من ⁨Ollama⁩؟',
    seoTitle: 'أحدث إصدار من Ollama لعام 2026: التحقق والتحديث',
    metaDescription: 'أحدث إصدار من Ollama هو v0.40.21 (تم التحقق في 11 ديسمبر 2026). اعرف إصدارك بالأمر ollama --version وحدّثه على Mac وWindows وLinux دون فقدان النماذج.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      ar: {
        question: 'ما هو أحدث إصدار من Ollama؟',
        answer: 'حتى 11 ديسمبر 2026، أحدث إصدار مستقر من Ollama هو v0.40.21 (صدر في 4 ديسمبر 2026). تحقق من إصدارك بالأمر ollama --version. على Mac وWindows ينزّل Ollama التحديثات تلقائياً، وعلى Linux أعد تشغيل سكربت التثبيت.',
        bullets: [
          'أحدث إصدار مستقر: v0.40.21 (تم التحقق في 11 ديسمبر 2026)',
          'التحديث على Linux: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac وWindows: انقر أيقونة Ollama ثم Restart to update',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'شغّل <code>ollama --version</code> لمعرفة إصدارك المثبّت؛ قارنه بصفحة الإصدارات على GitHub',
          'التحديث على Linux بأمر واحد: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'ينزّل Mac وWindows التحديثات تلقائياً: انقر الأيقونة في شريط القوائم أو شريط المهام ثم Restart to update',
          'تبقى نماذجك. منذ v0.40.2 تُحوَّل النماذج القديمة عند أول تشغيل، وتشغل نسخة احتياطية مساحة إضافية مؤقتاً',
        ],
      },
      body1: {
        title: 'أين تتحقق من إصدار Ollama',
        content: [
          '<strong>أحدث إصدار مستقر من Ollama متاح دائمًا على github.com/ollama/ollama/releases — تلك الصفحة تعرض رقم الإصدار الدقيق وملاحظات الإصدار.</strong>',
          'شغّل <code>ollama --version</code> في طرفية لمعرفة إصدارك المثبّت. المخرجات سطر واحد. إذا أظهرت صفحة إصدارات GitHub رقماً أعلى، فإصدارك قديم.',
          'تغييران حديثان مهمان عند التحديث: منذ v0.40.0 تعمل النماذج المدعومة عبر MLX افتراضياً على Apple Silicon، ومنذ <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a> تُرقّى النماذج المنزّلة بإصدارات سابقة في الخلفية عند أول تشغيل.',
        ],
      },
      body2: {
        title: 'كيفية تحديث Ollama بأمان',
        content: [
          '<strong>التحديث يحافظ على نماذجك، لكن تحقق أولاً من المساحة الحرة على القرص.</strong> بعد ترقية النماذج التي بدأت مع v0.40، يحتفظ Ollama بالنسخة الأصلية احتياطياً لتتمكن من الرجوع بأمان. تذكر <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">ملاحظات الإصدار v0.40.2</a> أن إصداراً لاحقاً سيحذف هذه النسخ تلقائياً، وتتضمن أمراً لحذفها الآن.',
          'إذا كنت متأخراً بعدة إصدارات، فشغّل <code>ollama list</code> قبل التحديث لتسجيل نماذجك. يستغرق ذلك ثوانيَ، ويتيح لك التأكد بعدها من أنها ما زالت تعمل.',
          'للاطلاع على سجل التغييرات الكامل لكل إصدار من Ollama وما تستفيد منه عائلات النماذج، راجع <a href="/ar/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">دليل تحديثات نماذج LLM المحلية لعام 2026</a>.',
        ],
        columns: ['المنصة', 'طريقة التحديث', 'ملاحظات'],
        rows: [
          { 'المنصة': 'Linux', 'طريقة التحديث': 'تشغيل سكريبت التثبيت (أمر واحد)', 'ملاحظات': 'يستبدل الملف الثنائي، يحتفظ بالنماذج' },
          { 'المنصة': 'macOS', 'طريقة التحديث': 'Restart to update من شريط القوائم', 'ملاحظات': 'أو نزّل من ollama.com' },
          { 'المنصة': 'Windows', 'طريقة التحديث': 'Restart to update من شريط المهام', 'ملاحظات': 'أو شغّل المثبّت من ollama.com' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: 'تم التحقق من رقم الإصدار في 11 ديسمبر 2026. يصدر Ollama إصدارات كثيرة، لذا تأكد من <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">صفحة الإصدارات على GitHub</a>.' }],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول تحديثات Ollama',
        faqs: [
          {
            q: 'كيف أتحقق من إصدار Ollama المثبّت لديّ؟',
            a: 'شغّل <code>ollama --version</code> في طرفية. يعرض رقم الإصدار في سطر واحد، مثلاً <code>ollama version 0.x.y</code>.',
          },
          {
            q: 'هل يحذف تحديث Ollama نماذجي المنزّلة؟',
            a: 'لا. تُخزَّن النماذج منفصلة عن التطبيق: <code>~/.ollama/models</code> على macOS، و<code>/usr/share/ollama/.ollama/models</code> على Linux مع المثبّت القياسي، وفي مجلد المستخدم ضمن <code>.ollama\\models</code> على Windows ‏(<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">الأسئلة الشائعة لـ Ollama</a>). ومنذ v0.40.2 يحتفظ النموذج المرقّى بنسخة احتياطية لفترة، ما يشغل مساحة إضافية.',
          },
          {
            q: 'هل من الآمن تخطّي عدة إصدارات من Ollama عند التحديث؟',
            a: 'نعم. يأخذك مثبّت Ollama دائماً إلى أحدث إصدار في خطوة واحدة، بغض النظر عن عدد الإصدارات التي تخطيتها. لا تحديثات تدريجية مطلوبة.',
          },
          {
            q: 'هل يستلزم تحديث Ollama تحديث النماذج المثبّتة أيضاً؟',
            a: 'لا تحتاج إلى فعل شيء مع معظم النماذج: منذ v0.40.2 يرقّي Ollama التنزيلات القديمة في الخلفية عند أول تشغيل. إذا حذفت النسخ الاحتياطية ثم عدت إلى إصدار أقدم من 0.40، فعليك تنزيل تلك النماذج مجدداً. استثناء واحد: لا يعمل llama3.2-vision على v0.30.0 وما بعده.',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل VPN لتنزيل نماذج الذكاء الاصطناعي](/ar/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[نماذج Ollama ذات السياق 128K](/ar/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Ollama',
    heroImage: '/images/ollama-latest-version-overview-hero-ko.webp',
    title: 'Ollama 최신 버전은 무엇입니까?',
    seoTitle: 'Ollama 최신 버전 2026: 확인과 업데이트 방법',
    metaDescription: 'Ollama 최신 버전은 v0.40.21입니다(2026년 12월 11일 확인). ollama --version으로 확인하고 Mac·Windows·Linux에서 모델을 유지한 채 업데이트하세요.',
    publishDate: '2026-05-18',
    dateModified: '2026-12-11',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    is_living_page: true,
    quickAnswerTop: {
      ko: {
        question: 'Ollama 최신 버전은 무엇입니까?',
        answer: '2026년 12월 11일 기준 Ollama의 최신 안정 버전은 v0.40.21(2026년 12월 4일 공개)입니다. ollama --version으로 설치된 버전을 확인하십시오. Mac과 Windows는 업데이트를 자동으로 내려받으며, Linux는 설치 스크립트를 다시 실행하면 됩니다.',
        bullets: [
          '최신 안정 버전: v0.40.21 (2026년 12월 11일 확인)',
          'Linux 업데이트: curl -fsSL https://ollama.com/install.sh | sh',
          'Mac/Windows: Ollama 아이콘을 클릭한 뒤 Restart to update',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '<code>ollama --version</code>을 실행하여 설치된 빌드를 확인하고 GitHub 릴리스 페이지와 비교하십시오',
          'Linux 업데이트는 명령어 하나로 가능합니다: <code>curl -fsSL https://ollama.com/install.sh | sh</code>',
          'Mac과 Windows는 업데이트를 자동으로 내려받습니다. 메뉴 막대나 작업 표시줄 아이콘에서 Restart to update를 선택하십시오',
          '모델은 유지됩니다. v0.40.2부터 이전 모델은 처음 실행할 때 변환되며, 백업이 일시적으로 디스크 공간을 더 사용합니다',
        ],
      },
      body1: {
        title: 'Ollama 버전을 확인하는 방법',
        content: [
          '<strong>최신 안정 버전 Ollama 릴리스는 항상 github.com/ollama/ollama/releases에서 확인할 수 있습니다 — 해당 페이지에서 정확한 버전 번호와 릴리스 노트를 볼 수 있습니다.</strong>',
          '터미널에서 <code>ollama --version</code>을 실행하면 설치된 빌드를 확인할 수 있습니다. 출력은 한 줄입니다. GitHub 릴리스 페이지에 더 높은 버전 번호가 표시되면 현재 설치가 오래된 것입니다.',
          '업데이트할 때 알아 둘 최근 변경은 두 가지입니다. v0.40.0부터 Apple Silicon에서는 지원 모델이 기본적으로 MLX로 실행되고, <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2</a>부터는 이전 버전에서 받은 모델이 처음 실행할 때 백그라운드에서 업그레이드됩니다.',
        ],
      },
      body2: {
        title: 'Ollama를 안전하게 업데이트하는 방법',
        content: [
          '<strong>업데이트해도 모델은 유지되지만, 먼저 디스크 여유 공간을 확인하십시오.</strong> v0.40의 모델 업그레이드 후 Ollama는 안전하게 다운그레이드할 수 있도록 원본을 백업으로 보관합니다. <a href="https://github.com/ollama/ollama/releases/tag/v0.40.2" class="text-primary hover:underline">v0.40.2 릴리스 노트</a>에 따르면 이후 버전에서 이 백업을 자동으로 삭제할 예정이며, 지금 삭제하는 명령도 안내되어 있습니다.',
          '여러 버전이 뒤처져 있다면 업데이트 전에 <code>ollama list</code>로 현재 모델을 기록해 두십시오. 몇 초면 되고, 업데이트 후 모두 실행되는지 확인할 수 있습니다.',
          '각 Ollama 릴리스의 변경 내용과 혜택을 받는 모델 계열에 대한 전체 변경 로그는 <a href="/ko/local-llms/local-llm-model-updates-2026" class="text-primary hover:underline">2026년 로컬 LLM 모델 업데이트 가이드</a>를 참조하십시오.',
        ],
        columns: ['플랫폼', '업데이트 방법', '참고 사항'],
        rows: [
          { '플랫폼': 'Linux', '업데이트 방법': '설치 스크립트 실행 (명령어 하나)', '참고 사항': '바이너리 덮어쓰기, 모델 유지' },
          { '플랫폼': 'macOS', '업데이트 방법': '메뉴 막대에서 Restart to update', '참고 사항': '또는 ollama.com에서 다시 다운로드' },
          { '플랫폼': 'Windows', '업데이트 방법': '작업 표시줄에서 Restart to update', '참고 사항': '또는 ollama.com 설치 프로그램 실행' },
        ],
        codeBlock: 'curl -fsSL https://ollama.com/install.sh | sh',
        callouts: [{ type: 'info', text: '버전 번호는 2026년 12월 11일에 확인했습니다. Ollama는 자주 출시되므로 <a href="https://github.com/ollama/ollama/releases" class="text-primary hover:underline">GitHub 릴리스 페이지</a>에서 확인하십시오.' }],
      },
      faq: {
        id: 'faq',
        title: 'Ollama 업데이트에 관한 빠른 답변',
        faqs: [
          {
            q: '설치된 Ollama 버전을 어떻게 확인합니까?',
            a: '터미널에서 <code>ollama --version</code>을 실행하십시오. 예를 들어 <code>ollama version 0.x.y</code>와 같이 빌드 번호가 한 줄로 출력됩니다.',
          },
          {
            q: 'Ollama를 업데이트하면 다운로드된 모델이 삭제됩니까?',
            a: '아닙니다. 모델은 앱과 별도로 저장됩니다. macOS는 <code>~/.ollama/models</code>, 표준 설치 프로그램을 쓴 Linux는 <code>/usr/share/ollama/.ollama/models</code>, Windows는 사용자 폴더의 <code>.ollama\\models</code>입니다(<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama FAQ</a>). v0.40.2부터 업그레이드된 모델은 한동안 백업도 유지하므로 공간을 더 사용합니다.',
          },
          {
            q: 'Ollama 업데이트 시 여러 버전을 건너뛰어도 안전합니까?',
            a: '예. Ollama 설치 프로그램은 건너뛴 버전 수에 관계없이 항상 한 번에 최신 버전으로 업데이트합니다. 단계적 업데이트는 필요하지 않습니다.',
          },
          {
            q: 'Ollama를 업데이트할 때 설치된 모델도 업데이트해야 합니까?',
            a: '대부분의 모델은 따로 할 일이 없습니다. v0.40.2부터 Ollama가 처음 실행할 때 이전 다운로드를 백그라운드에서 업그레이드합니다. 백업을 삭제한 뒤 0.40 이전 버전으로 돌아가면 해당 모델을 다시 받아야 합니다. 예외로 llama3.2-vision은 v0.30.0 이상에서 로드되지 않습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 가이드',
        items: [
          '[AI 모델 다운로드를 위한 최고의 VPN](/ko/prompt-bites/best-vpn-downloading-ai-models) -- VPN for AI downloads',
          '[Ollama 128K 컨텍스트 모델](/ko/prompt-bites/ollama-128k-context-models) -- long context models',
        ],
      },
    },
  },
}
