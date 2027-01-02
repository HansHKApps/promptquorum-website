import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/fr'

export const copy: ListCopy = {
  title: 'Meilleures sandbox locales pour agents IA : des limites nettes chez vous',
  seoTitle: 'Sandbox locales pour agents IA sur votre ordinateur',
  metaDescription: 'Fixez des limites nettes aux agents IA : nono, Agent Safehouse, sandboxd et ToolHive comparés par système, licence, isolation et dernière mise à jour.',
  twitterDescription: 'Quatre outils qui fixent des limites aux agents IA et à leurs serveurs d’outils sur votre machine, avec systèmes, licences et limites annoncées.',
  intro: 'Quatre outils couvrent les principales façons de limiter un agent IA sur votre machine : {app:nono}, {app:agent-safehouse}, {app:sandboxd} et {app:toolhive}. Deux enveloppent l’agent que vous utilisez déjà, un exécute les tâches d’agents dans des conteneurs et un isole les serveurs d’outils appelés par l’agent. Le tableau final réunit les {N} entrées de cette liste.',
  audience: 'Les personnes qui laissent des agents IA exécuter des commandes ou appeler des outils sur leur ordinateur ou serveur',
  readTime: '6 min de lecture',
  primaryTerm: 'sandbox pour agent IA',
  targetKeywords: ['sandbox agent ia', 'bac à sable agent ia', 'sandbox ia locale', 'sandbox claude code mac', 'agent de code en sandbox', 'isoler serveur mcp', 'sandbox open source agent'],
  leadAnswerBlock: '**Pour encadrer un agent de code que vous utilisez déjà, commencez par nono sur Mac ou Linux, ou Agent Safehouse sur Mac.** Pour des tâches d’agents en conteneurs, prenez sandboxd ; pour des serveurs MCP, ToolHive.',
  quickAnswer: {
    question: 'Quelle est la meilleure sandbox locale pour un agent IA ?',
    answer: 'Cela dépend de ce que vous voulez encadrer. nono et Agent Safehouse enveloppent un agent existant, sandboxd exécute tâches et builds d’applications en conteneurs, ToolHive lance les serveurs MCP en conteneurs.',
    bullets: [
      'Un agent sur Mac ou Linux avec règles réseau et proxy de clés : nono.',
      'Un script unique pour Mac qui part d’un refus total : Agent Safehouse.',
      'Tâches d’agents et création d’apps en conteneurs séparés : sandboxd.',
      'Serveurs d’outils MCP en conteneurs : ToolHive.',
    ],
  },
  tldr: {
    title: 'Points clés',
    one: 'Quatre outils qui limitent l’accès des agents IA et de leurs serveurs d’outils, choisis selon la méthode, le système et la licence.',
    plain: 'Une sandbox (bac à sable) est une clôture autour d’un programme. Vous décidez quels dossiers, sites et clés il peut utiliser, et le système ou un conteneur l’impose. Elle limite les dégâts sans rendre sûr un agent risqué ; lisez donc ce que chacune laisse ouvert.',
    items: [
      'Enveloppes pour votre agent actuel : {app:nono} et {app:agent-safehouse}.',
      'Conteneurs pour les tâches d’agents : {app:sandboxd}. Conteneurs pour serveurs d’outils : {app:toolhive}.',
      'Vérifiez le réglage réseau par défaut de toute sandbox avant de vous y fier.',
      'PromptQuorum n’a ni exécuté ni audité ces outils.',
    ],
  },
  which: {
    title: 'Quelle sandbox pour votre installation',
    text: 'Partez de ce que vous voulez encadrer.',
    items: [
      'Un agent de code dans le terminal sous Linux : {app:nono}.',
      'Un agent de code ou un client de bureau sur Mac : {app:agent-safehouse} ou {app:nono}.',
      'Des agents planifiés et de petits builds sur un serveur : {app:sandboxd}.',
      'Des serveurs MCP tiers pour votre client IA : {app:toolhive}.',
    ],
  },
  picks: [
    { slug: 'nono', role: 'Règles au niveau noyau : fichiers, réseau, clés', bestFor: 'Agents sur Mac ou Linux',
      why: '**nono est une sandbox sous licence Apache 2.0 qui enveloppe une commande et impose les règles de fichiers et de réseau dans le noyau.** Sa [documentation](https://github.com/nolabs-ai/nono) couvre macOS, Linux et Windows via WSL2, un proxy qui garde les clés API à l’extérieur, des journaux de session et le retour arrière des fichiers.',
      skip: 'À savoir : le réseau reste ouvert tant que vous n’ajoutez pas `--block-net` ou une liste de domaines, et le [modèle de sécurité](https://github.com/nolabs-ai/nono/blob/main/docs/cli/internals/security-model.mdx) précise que nono n’est pas une machine virtuelle.' },
    { slug: 'agent-safehouse', role: 'Un script Mac qui part d’un refus total', bestFor: 'Installation légère sur Mac',
      why: '**Agent Safehouse est un script gratuit sous Apache 2.0 qui exécute les agents de code dans une sandbox macOS qui, selon [son site](https://agent-safehouse.dev), part d’un refus total.** Il propose des profils pour Claude Code, Codex, OpenCode, Aider, Goose et Gemini CLI et s’installe avec Homebrew.',
      skip: 'À savoir : macOS uniquement, réseau ouvert par défaut, et le [README](https://github.com/eugene1g/agent-safehouse) le décrit comme une couche de durcissement et non une frontière de sécurité parfaite.' },
    { slug: 'sandboxd', role: 'Des conteneurs pour tâches d’agents et builds', bestFor: 'Serveur d’agents auto-hébergé',
      why: '**sandboxd est un moteur sous licence MIT qui, selon son [dépôt](https://github.com/tastyeffectco/sandboxd), exécute chaque tâche et chaque application dans son propre conteneur sur votre machine.** Il ajoute une console web, des agents planifiés et un proxy qui insère les clés de modèle hors de la sandbox.',
      skip: 'À savoir : il monte le socket Docker, et le projet indique que l’authentification de l’API est désactivée par défaut, que l’isolation repose sur des conteneurs et que le trafic sortant est ouvert.' },
    { slug: 'toolhive', role: 'Des conteneurs pour les serveurs MCP appelés', bestFor: 'Isoler les serveurs d’outils',
      why: '**ToolHive est un outil Apache 2.0 de Stacklok qui lance chaque serveur MCP dans un conteneur et le relie à votre client IA.** Sa [documentation](https://docs.stacklok.com/toolhive/guides-ui/network-isolation) indique que l’isolation réseau est active par défaut pour les serveurs locaux et couvre les trafics HTTP et HTTPS.',
      skip: 'À savoir : il encadre les serveurs d’outils, pas l’agent ; Docker, Podman ou équivalent est requis, et, selon le [README de l’app de bureau](https://github.com/stacklok/toolhive-studio#privacy-and-telemetry), la télémétrie d’erreurs reste active tant que vous ne la coupez pas.' },
  ],
  table: { title: 'Les choix côte à côte', text: 'Systèmes, prix, licence et dernière mise à jour, lus dans la fiche de chaque outil.' },
  how: {
    title: 'Comment choisir',
    items: [
      '**Ce qui est encadré.** L’agent lui-même, une tâche entière ou seulement les serveurs d’outils.',
      '**Réseau par défaut.** Vérifiez si le trafic sortant est bloqué ou ouvert avant de vous y fier.',
      '**Clés.** Vérifiez si l’agent peut lire vos clés API ou seulement les utiliser via un proxy.',
      '**Frontière.** Règles de processus et conteneurs sont plus légers qu’une machine virtuelle et isolent moins.',
    ],
  },
  all: { title: 'Les {N} outils de sandbox de cette liste', text: 'Entrées de l’annuaire marquées sandboxing, plus ToolHive pour les serveurs d’outils. Les entrées sans mise à jour récente portent un avertissement.' },
  method: {
    title: 'Comment nous avons choisi',
    content: [
      'Un choix doit avoir sa propre analyse PromptQuorum, un moyen documenté de limiter l’accès d’un agent ou de ses outils sur votre machine et une mise à jour dans les trois derniers mois. Il s’agit de choix éditoriaux pour des usages différents, pas d’un classement mesuré.',
      'Les faits viennent de l’analyse de chaque outil et des pages de l’éditeur qu’elle cite, lues entre le 25 décembre 2026 et le 2 janvier 2027. PromptQuorum n’a ni exécuté, ni attaqué, ni audité ces outils et ne se prononce pas sur la solidité d’une sandbox.',
    ],
  },
  mistakes: {
    title: 'Erreurs fréquentes',
    items: [
      '**Croire le réseau bloqué.** Plusieurs outils autorisent le trafic sortant tant que vous ne le restreignez pas.',
      '**Ouvrir tout le dossier personnel.** N’ouvrez que le dossier du projet nécessaire à la tâche.',
      '**Voir la sandbox comme une garantie.** Elle réduit les risques ; sauvegardes et relecture des changements restent utiles.',
      '**Exposer un serveur d’agents sans contrôle d’accès.** Activez d’abord l’authentification. Cette page est une information générale, pas un conseil en sécurité.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'Faut-il une sandbox avec un modèle local ?', a: 'La sandbox concerne ce que l’agent peut faire, pas l’endroit où tourne le modèle. Avec un modèle local, un agent peut toujours supprimer des fichiers ou appeler des sites.' },
      { q: 'Un conteneur vaut-il une machine virtuelle ?', a: 'Non. Un conteneur partage le noyau de l’hôte. Une machine virtuelle avec son propre noyau isole davantage.' },
      { q: 'Lesquels fonctionnent sous Windows ?', a: 'ToolHive a une app de bureau Windows, sandboxd une version préliminaire Windows, et nono passe par WSL2. Agent Safehouse est réservé à macOS.' },
      { q: 'Sont-ils gratuits ?', a: 'nono et Agent Safehouse sont indiqués gratuits. sandboxd et ToolHive sont en freemium, avec des offres payantes à côté du cœur open source.' },
      { q: 'Ces outils incluent-ils un modèle d’IA ?', a: 'nono et Agent Safehouse enveloppent un agent que vous avez déjà. sandboxd et ToolHive se connectent à des modèles ou clients que vous configurez ou choisissez.' },
      { q: 'PromptQuorum gagne-t-il de l’argent avec ces liens ?', a: 'PromptQuorum n’a aucune relation d’affiliation avec les outils de cette page à la date de rédaction, et aucun lien ne rapporte de commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'L’analyse de chaque outil et les pages de l’éditeur liées dans chaque choix, lues entre le 25 décembre 2026 et le 2 janvier 2027.',
      '[Annuaire PromptQuorum des apps d’IA locale](/directory) : les fiches que lit cette page.',
    ],
  },
  related: {
    title: 'À lire aussi',
    items: [
      '[Agents IA locaux comparés](/power-local-llm/local-ai-agents-compared) : les agents que vous pourriez encadrer.',
      '[Meilleurs agents de code locaux en terminal](/power-local-llm/best-local-terminal-coding-agents) : des agents de code pour votre terminal.',
      '[Meilleurs serveurs MCP locaux](/power-local-llm/best-local-mcp-servers) : des serveurs d’outils pour votre client IA.',
    ],
  },
  breadcrumbHome: 'Accueil',
  aboutTerms: ['Agents IA', 'Sandboxing', 'IA locale'],
  labels: base.labels,
}
