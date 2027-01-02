import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/fr'

export const copy: ListCopy = {
  title: 'Meilleurs moniteurs GPU pour LLM locaux : voyez travailler votre matériel',
  seoTitle: 'Moniteurs GPU et système pour LLM locaux : le choix',
  metaDescription: 'Suivez GPU et mémoire pendant qu’un modèle local tourne : SiliconScope, LLM Radar et 1Panel comparés par système, prix, licence et mise à jour.',
  twitterDescription: 'Trois apps qui montrent GPU, mémoire et charge système pour les LLM locaux, sur Mac Apple Silicon et serveurs Linux, avec systèmes, prix et licences.',
  intro: 'Trois apps de l’annuaire montrent ce que fait votre matériel pendant que des modèles locaux tournent : {app:siliconscope}, {app:llm-radar} et {app:1panel}. Deux visent les Mac Apple Silicon, la troisième est un panneau web pour serveurs Linux. Les apps Mac n’exécutent pas de modèles elles-mêmes ; le panneau serveur installe les programmes qui le font. Le tableau final réunit les {N} entrées de cette liste.',
  audience: 'Les personnes qui utilisent des LLM locaux et veulent voir GPU, mémoire et charge système',
  readTime: '5 min de lecture',
  primaryTerm: 'moniteur GPU pour LLM local',
  targetKeywords: [
    'moniteur gpu llm local',
    'suivi vram llm',
    'moniteur gpu mac ollama',
    'moniteur llm apple silicon',
    'surveillance gpu nvidia serveur linux ollama',
    'mémoire utilisée par un modèle mac',
    'moniteur système ia locale',
  ],
  leadAnswerBlock: '**Sur un Mac Apple Silicon, commencez par SiliconScope pour la puce et la mémoire, ou LLM Radar pour voir les apps qui gardent des modèles.** Sur un serveur Linux avec carte NVIDIA, 1Panel affiche le GPU dans le navigateur.',
  quickAnswer: {
    question: 'Quelle est la meilleure app pour surveiller son GPU avec un LLM local ?',
    answer: 'Cela dépend de votre machine. SiliconScope lit la puce d’un Mac Apple Silicon, LLM Radar indique quelles apps Mac gardent un modèle en mémoire, et 1Panel affiche le GPU NVIDIA d’un serveur Linux.',
    bullets: [
      'Bande passante mémoire, calcul, chaleur et puissance sur Mac : SiliconScope.',
      'Quelle app Mac garde quel modèle : LLM Radar.',
      'Un panneau web pour un serveur Linux avec Ollama : 1Panel.',
      'Plusieurs machines dans une fenêtre : SiliconScope avec son agent.',
    ],
  },
  tldr: {
    title: 'Points clés',
    one: 'Trois apps qui montrent la charge matérielle de l’IA locale, choisies selon le système et ce qu’elles mesurent.',
    plain: 'Un modèle local doit tenir en mémoire et être calculé par une puce. Un moniteur montre le remplissage de la mémoire, l’activité du GPU et la température, pour choisir une taille de modèle adaptée.',
    items: [
      'Mesures sur Apple Silicon : {app:siliconscope}.',
      'Modèles chargés par app sur Mac : {app:llm-radar}.',
      'Panneau serveur Linux avec page GPU : {app:1panel}.',
      'PromptQuorum n’a ni exécuté ni mesuré ces apps.',
    ],
  },
  which: {
    title: 'Quel moniteur pour votre machine',
    text: 'Partez de l’ordinateur qui fait tourner le modèle.',
    items: [
      'Un Mac Apple Silicon où un modèle semble lent : {app:siliconscope}.',
      'Un Mac où plusieurs apps chargent des modèles : {app:llm-radar}.',
      'Un serveur Linux géré depuis un navigateur : {app:1panel}.',
      'Une machine GPU Linux à suivre depuis le Mac : {app:siliconscope} et son agent.',
    ],
  },
  picks: [
    {
      slug: 'siliconscope',
      role: 'Puce, mémoire et chaleur sur Apple Silicon',
      bestFor: 'Voir ce qui freine un modèle',
      why: '**SiliconScope est un moniteur Mac gratuit sous licence MIT dont le [README](https://github.com/kennss/SiliconScope) cite CPU, GPU, Neural Engine, bande passante mémoire, puissance et température.** Des cartes dédiées à l’IA locale nomment le moteur occupé et le modèle chargé, et un petit agent remonte les données d’une machine Linux NVIDIA ou d’un autre Mac.',
      skip: 'À savoir : l’app complète demande macOS 14 ou plus sur Apple Silicon et lit des interfaces privées d’Apple ; une mise à jour de macOS peut donc modifier les mesures.',
    },
    {
      slug: 'llm-radar',
      role: 'Quelles apps Mac gardent un modèle en mémoire',
      bestFor: 'Retrouver les modèles oubliés',
      why: '**LLM Radar est une app de barre des menus Mac qui, selon [son éditeur](https://llm-radar-eta.vercel.app), liste les apps d’IA locale gardant un modèle, la mémoire prise par chacun et sa durée d’inactivité.** La surveillance est gratuite et une licence Pro payée une fois ajoute la suppression des fichiers de modèles.',
      skip: 'À savoir : le code est fermé, et la [politique de confidentialité](https://llm-radar-eta.vercel.app/#privacy) indique que statistiques d’usage et rapports de plantage sont actifs tant que vous ne les coupez pas.',
    },
    {
      slug: '1panel',
      role: 'Une page GPU dans un panneau serveur Linux',
      bestFor: 'Serveurs NVIDIA au navigateur',
      why: '**1Panel est un panneau serveur Linux sous GPL-3.0 dont la [page GPU](https://1panel.pro/docs/v2/user_manual/ai/gpu/) affiche les cartes NVIDIA, lues via nvidia-smi.** Le même panneau installe Ollama et gère modèles et conteneurs.',
      skip: 'À savoir : c’est un panneau serveur complet, dont la connexion donne accès au serveur ; gardez-le à jour et fermé à l’internet public. Certaines fonctions d’IA demandent une édition payante.',
    },
  ],
  table: {
    title: 'Les choix côte à côte',
    text: 'Systèmes, prix, licence et dernière mise à jour, lus dans la fiche de chaque app.',
  },
  how: {
    title: 'Comment choisir',
    items: [
      '**Système.** Deux choix visent les Mac Apple Silicon, un tourne sur serveur Linux.',
      '**Question.** Voulez-vous des mesures de puce, la liste des modèles chargés ou une vue du serveur ?',
      '**Où regarder.** Barre des menus, fenêtre de bureau ou navigateur sur un autre ordinateur.',
      '**Données.** Vérifiez ce que l’app envoie et ce que vous pouvez désactiver.',
    ],
  },
  all: {
    title: 'Les {N} apps de surveillance de cette liste',
    text: 'Entrées de l’annuaire marquées surveillance GPU. Les entrées sans mise à jour récente portent un avertissement.',
  },
  method: {
    title: 'Comment nous avons choisi',
    content: [
      'Un choix doit avoir sa propre analyse PromptQuorum, un affichage documenté du GPU ou de la mémoire des modèles et une mise à jour dans les trois derniers mois. Il s’agit de choix éditoriaux pour des machines différentes, pas d’un classement mesuré.',
      'Les faits viennent de l’analyse de chaque app et des pages de l’éditeur qu’elle cite, lues entre le 17 décembre 2026 et le 2 janvier 2027. PromptQuorum n’a pas exécuté ces apps et ne se prononce pas sur la précision de leurs mesures.',
    ],
  },
  mistakes: {
    title: 'Erreurs fréquentes',
    items: [
      '**Ne regarder que le pourcentage GPU.** La mémoire et sa bande passante peuvent freiner un modèle alors que le GPU semble au repos.',
      '**Oublier les modèles chargés.** Un modèle peut rester en mémoire après la fin de la discussion.',
      '**Charger un modèle qui tient tout juste.** Gardez de la place pour le contexte et le système.',
      '**Exposer un panneau serveur sur internet.** Restreignez d’abord l’accès. Cette page est une information générale, pas un conseil en sécurité.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      {
        q: 'Faut-il un moniteur pour faire tourner un modèle local ?',
        a: 'Non. Il aide à voir pourquoi un modèle est lent ou ne tient pas, et quel programme occupe la mémoire.',
      },
      {
        q: 'Et sous Windows ?',
        a: 'Les choix ici visent les Mac et les serveurs Linux. Selon sa documentation, l’agent de SiliconScope peut aussi remonter, avec moins de mesures, les données d’un PC Windows.',
      },
      {
        q: 'Ces apps sont-elles gratuites ?',
        a: 'SiliconScope est indiqué gratuit. LLM Radar et 1Panel sont en freemium, avec des fonctions payantes à côté de la surveillance gratuite.',
      },
      {
        q: 'Un moniteur contient-il un modèle d’IA ?',
        a: 'SiliconScope et LLM Radar observent des modèles exécutés par d’autres apps. 1Panel installe et gère des programmes comme Ollama qui les exécutent.',
      },
      {
        q: 'Combien de mémoire faut-il pour un modèle ?',
        a: 'Cela dépend de sa taille et de sa quantification. Un moniteur montre ce qu’un modèle chargé occupe sur votre machine.',
      },
      {
        q: 'PromptQuorum gagne-t-il de l’argent avec ces liens ?',
        a: 'PromptQuorum n’a aucune relation d’affiliation avec les apps de cette page à la date de rédaction, et aucun lien ne rapporte de commission.',
      },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'L’analyse de chaque app et les pages de l’éditeur liées dans chaque choix, lues entre le 17 décembre 2026 et le 2 janvier 2027.',
      '[Annuaire PromptQuorum des apps d’IA locale](/directory) : les fiches que lit cette page.',
    ],
  },
  related: {
    title: 'À lire aussi',
    items: [
      '[Outils d’exécution et de service de LLM locaux comparés](/power-local-llm/local-llm-run-serve-compared) : les programmes dont vous suivez la charge.',
      '[Meilleurs moteurs d’inférence locaux](/power-local-llm/best-local-inference-engines) : ce qui exécute le modèle.',
      '[Annuaire des apps d’IA locale](/directory) : d’autres outils d’IA locale.',
    ],
  },
  breadcrumbHome: 'Accueil',
  aboutTerms: [
    'Surveillance GPU',
    'LLM local',
    'VRAM',
  ],
  labels: base.labels,
}
