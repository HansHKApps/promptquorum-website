import type { ListCopy } from '../../list-spec'
import { copy as ref } from '../best-local-ai-photo-libraries/fr'

export const copy: ListCopy = {
  title: 'Meilleurs créateurs de CV avec IA locale : 3 choix pour rédiger et adapter',
  seoTitle: 'CV avec IA locale : 3 outils compatibles Ollama',
  metaDescription: 'Créez et adaptez votre CV avec un modèle local : Reactive Resume, Resume Matcher et Dossier comparés par usage, plateformes, licence et données.',
  twitterDescription: 'Trois outils de CV gratuits qui fonctionnent avec un modèle local via Ollama, et lequel choisir.',
  intro: 'Choisissez {app:reactive-resume} pour rédiger et mettre en page un CV, {app:resume-matcher} pour l’adapter à chaque offre et {app:dossier} pour suivre toute la recherche d’emploi au même endroit. Les trois sont gratuits, open source et peuvent utiliser un modèle sur votre ordinateur via Ollama. Prix, plateformes, licence et dernière mise à jour viennent de la fiche de chaque application ; le tableau final réunit les {N} outils de CV de notre répertoire.',
  audience: 'Personnes en recherche d’emploi qui veulent l’aide de l’IA pour un CV ou une lettre et garder le texte sur leur ordinateur',
  readTime: '5 min de lecture',
  primaryTerm: 'créateur de CV IA locale',
  targetKeywords: ['créer un cv avec ia locale', 'créateur de cv ollama', 'cv auto-hébergé', 'créateur de cv open source ia', 'cv ia gratuit sans cloud', 'lettre de motivation ia locale', 'créer cv hors ligne'],
  leadAnswerBlock: '**Pour la plupart des gens, le meilleur créateur de CV avec IA locale pour rédiger et mettre en page est Reactive Resume. Choisissez Resume Matcher pour adapter un CV de base à chaque offre, et Dossier pour réunir adaptation, lettres et suivi des candidatures.**',
  quickAnswer: {
    question: 'Quel est le meilleur créateur de CV avec IA locale ?',
    answer: 'Reactive Resume est notre choix pour le CV lui-même, avec modèles de mise en page et export PDF ou Word. Resume Matcher pour l’adapter à une offre, Dossier pour gérer toute la recherche. Chacun peut utiliser un modèle local via Ollama.',
    bullets: [
      'Rédiger et mettre en page : Reactive Resume (gratuit, MIT ; en ligne, iOS, Android ou auto-hébergé).',
      'Adapter à chaque offre : Resume Matcher (gratuit, Apache-2.0 ; vous l’exécutez vous-même).',
      'Suivre la recherche : Dossier (gratuit, AGPL-3.0 ; Windows, Linux ou auto-hébergé).',
      'Pour garder le texte chez vous, hébergez l’outil et connectez un modèle local.',
    ],
  },
  tldr: {
    title: 'Points clés',
    one: 'Reactive Resume construit le CV, Resume Matcher l’adapte à une offre et Dossier gère toute la recherche ; les trois peuvent utiliser un modèle local.',
    plain: 'Un créateur de CV avec IA locale vous aide à rédiger ou adapter un CV avec un modèle de langage exécuté sur votre ordinateur ; le texte n’a pas besoin d’aller vers un service d’IA en ligne. Cela suppose d’exécuter vous-même l’application et de connecter un modèle local.',
    items: [
      'Rédaction, modèles et export : {app:reactive-resume}.',
      'Un CV de base, une copie adaptée par offre : {app:resume-matcher}.',
      'Documents adaptés et suivi des candidatures : {app:dossier}.',
      'Avec un fournisseur cloud, le texte de votre CV lui est envoyé.',
    ],
  },
  which: {
    title: 'Quel outil pour quel besoin',
    text: '**Choisissez selon la tâche qui vous prend le plus de temps.** Chaque ligne nomme l’application à essayer en premier.',
    items: [
      '**Créer un CV soigné à partir de zéro :** {app:reactive-resume}.',
      '**Adapter un CV existant à de nombreuses offres :** {app:resume-matcher}.',
      '**Réunir offres, documents et état des candidatures :** {app:dossier}.',
      '**Travailler dans le navigateur ou sur téléphone sans serveur :** {app:reactive-resume} propose un service hébergé, qui conserve vos documents sur les serveurs de l’exploitant.',
    ],
  },
  picks: [
    {
      slug: 'reactive-resume',
      role: 'Créateur de CV et de lettres avec modèles',
      bestFor: 'Rédiger et mettre en page le CV',
      why: '**Reactive Resume est un créateur de CV et de lettres de motivation gratuit sous licence MIT.** Son [README](https://github.com/reactive-resume/reactive-resume) cite l’aperçu PDF en direct, 18 modèles, l’export PDF, Word, Markdown et JSON, la vérification des mots-clés d’une offre et un suivi des candidatures. L’assistant IA est facultatif et peut utiliser Ollama ou un autre fournisseur que vous connectez.',
      skip: 'Passez votre chemin si vous voulez une IA intégrée : vous connectez le modèle vous-même. Pour un usage local, auto-hébergez-le, car la [politique de confidentialité](https://docs.rxresu.me/legal/privacy-policy) (lue le 23 décembre 2026) décrit un service hébergé qui conserve compte et documents.',
    },
    {
      slug: 'resume-matcher',
      role: 'Adapter un CV à chaque offre',
      bestFor: 'Adapter à de nombreuses offres',
      why: '**Resume Matcher réécrit une copie de votre CV de base pour chaque candidature.** Selon son [dépôt](https://github.com/srbhr/Resume-Matcher), il rédige aussi des lettres et exporte en PDF. Les [notes de la version 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) décrivent un contrôle des faits qui écarte une réécriture ajoutant ou perdant un chiffre, un nom, un outil ou une compétence.',
      skip: 'Passez votre chemin si vous ne voulez ni Docker ni lancement depuis le code source. Selon l’[article de l’éditeur](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) (lu le 2 janvier 2027), le contenu est stocké sans chiffrement sur votre machine, et un fournisseur cloud reçoit le CV entier, coordonnées comprises.',
    },
    {
      slug: 'dossier',
      role: 'Espace de recherche d’emploi avec documents adaptés',
      bestFor: 'Gérer toute la recherche d’emploi',
      why: '**Dossier rédige des CV et lettres adaptés et suit vos candidatures.** Selon le [projet](https://github.com/AienTech/dossier), il montre quelles exigences d’une offre votre profil couvre et ne rédige qu’à partir des faits de ce profil. Il fonctionne avec Ollama ou LM Studio.',
      skip: 'Passez votre chemin s’il vous faut une application de bureau Mac ou une interface en français : l’application de bureau vise Windows et Linux, l’interface est en anglais. Avec un modèle hébergé, [l’import de CV envoie tout le texte du fichier](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) à ce modèle.',
    },
  ],
  table: { title: 'Comparaison des 3 choix', text: ref.table.text },
  how: {
    title: 'Comment choisir',
    items: [
      '**Décidez où le texte peut aller.** Pour une configuration entièrement locale, exécutez l’application vous-même et connectez Ollama ou un autre serveur local.',
      '**Vérifiez votre ordinateur.** Le [guide des fournisseurs de Dossier](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) suggère un modèle 7B avec environ 6 Go de mémoire et précise que ses suggestions ne sont pas encore mesurées.',
      '**Vérifiez le format d’export requis.** Certains formulaires demandent du Word, pas du PDF.',
      '**Relisez chaque modification de l’IA.** Dates, employeurs, chiffres et compétences, avant tout envoi.',
    ],
  },
  all: { title: 'Tous les outils de CV du répertoire', text: 'Le tableau réunit les {N} outils de CV ayant un avis PromptQuorum, par ordre alphabétique.' },
  method: {
    title: ref.method.title,
    content: [
      'Le prix, la licence, les plateformes, le lieu d’exécution et la date de dernière mise à jour sont enregistrés une seule fois, dans la fiche de chaque application. Cette page les lit à cet endroit.',
      'Les choix suivent le site web, le README ou la documentation de chaque éditeur, selon la tâche pour laquelle chaque application est conçue. PromptQuorum n’a ni installé ni testé ces applications et ne fait donc aucune affirmation sur la qualité des textes, les résultats dans les logiciels de recrutement ou la vitesse.',
      'Une application n’est listée que si elle a son propre avis PromptQuorum. Les choix ne sont pas classés entre eux.',
    ],
  },
  mistakes: {
    title: ref.mistakes.title,
    items: [
      '**Croire qu’une application gratuite implique un modèle local.** C’est le modèle connecté qui décide où va votre texte.',
      '**Envoyer un texte d’IA sans le relire.** Un modèle peut ajouter des compétences ou des chiffres inexacts.',
      '**Exposer un outil auto-hébergé sur internet.** Selon les [notes 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), Resume Matcher n’a pas de connexion par identifiant ; gardez-le sur votre machine.',
    ],
  },
  faq: {
    title: ref.faq.title,
    faqs: [
      { q: 'Quel est le meilleur créateur de CV avec IA locale ?', a: 'Reactive Resume pour construire et mettre en page le CV, Resume Matcher pour l’adapter aux offres et Dossier pour gérer la recherche d’emploi. Tout dépend de la tâche dont vous avez le plus besoin.' },
      { q: 'Puis-je rédiger un CV avec l’IA sans l’envoyer dans le cloud ?', a: 'Oui. Exécutez l’une de ces applications sur votre ordinateur ou serveur et connectez un modèle local, par exemple servi par Ollama. Avec un fournisseur cloud ou un service hébergé, le texte quitte votre ordinateur.' },
      { q: 'Ces créateurs de CV sont-ils gratuits ?', a: 'Les trois sont répertoriés comme gratuits et open source. Héberger un serveur ou utiliser un fournisseur d’IA payant peut coûter de l’argent.' },
      { q: 'Quel modèle local me faut-il ?', a: 'L’éditeur de Resume Matcher mentionne Llama 3.2 parmi les options Ollama, et le guide de Dossier suggère qwen2.5:7b avec environ 6 Go de mémoire. Aucun n’est un minimum testé par PromptQuorum.' },
      { q: 'Un CV fait avec l’IA passera-t-il les logiciels de recrutement ?', a: 'Aucun outil ne peut le promettre. La vérification des mots-clés montre les écarts entre votre CV et l’offre ; la décision revient à l’employeur.' },
    ],
  },
  sources: {
    title: ref.sources.title,
    items: [
      '[README de Reactive Resume](https://github.com/reactive-resume/reactive-resume) : fonctions, licence et fournisseurs d’IA.',
      '[Dépôt de Resume Matcher](https://github.com/srbhr/Resume-Matcher) : fonctions, installation et licence.',
      '[Dépôt de Dossier](https://github.com/AienTech/dossier) : fonctions, plateformes et confidentialité.',
    ],
  },
  related: {
    title: ref.related.title,
    items: [
      '[Outils d’écriture, d’e-mail et de documents avec IA locale, comparés](/power-local-llm/local-ai-writing-document-apps-compared) : tableau des fonctions.',
      '[Avis sur Reactive Resume](/power-local-llm/reactive-resume-review) : installation, confidentialité et limites.',
      '[Avis sur Resume Matcher](/power-local-llm/resume-matcher-review) : flux de données et installation.',
      '[Avis sur Dossier](/power-local-llm/dossier-review) : à vérifier avant d’installer.',
    ],
  },
  breadcrumbHome: ref.breadcrumbHome,
  aboutTerms: ['CV', 'IA locale', 'Ollama'],
  labels: ref.labels,
}
