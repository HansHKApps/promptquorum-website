import type { ListCopy } from '../../list-spec'
import { copy as base } from '../best-local-rag-frameworks-for-mac/fr'

export const copy: ListCopy = {
  title: 'Meilleurs outils locaux d’annotation : créez vos jeux de données chez vous',
  seoTitle: 'Meilleurs outils locaux d’annotation de données à choisir',
  metaDescription: 'Annotez vos données sur votre machine : Labelme, X-AnyLabeling, Label Studio, CVAT et autres comparés par type de données, équipe, prix et licence.',
  twitterDescription: 'Des outils d’annotation qui tournent sur votre ordinateur ou serveur : images, vidéo, texte, audio, cellules, poses animales, avec prix et licence.',
  intro: 'Ces outils servent à annoter vos propres données sur du matériel que vous contrôlez, première étape pour entraîner ou vérifier un modèle. Les choix couvrent l’annotation de bureau pour une personne ({app:labelme}, {app:x-anylabeling}), les serveurs d’équipe ({app:cvat}, {app:label-studio}, {app:geti}), la revue de jeux de données ({app:fiftyone}) et les images scientifiques ({app:sleap}, {app:cellpose}). Le tableau final réunit les {N} entrées de cette liste.',
  audience: 'Les personnes qui construisent ou nettoient des jeux de données et veulent les garder sur leurs machines',
  readTime: '6 min de lecture',
  primaryTerm: 'outil d’annotation local',
  targetKeywords: [
    'outil d’annotation local',
    'annotation auto-hébergée',
    'annoter des images hors ligne',
    'annotation d’images open source',
    'alternative label studio auto-hébergée',
    'créer un dataset pour ia locale',
    'annotation vidéo auto-hébergée',
  ],
  leadAnswerBlock: '**Pour annoter des images seul, commencez par Labelme ou X-AnyLabeling.** En équipe, prenez CVAT ; pour le texte, l’audio et les images au même endroit, Label Studio.',
  quickAnswer: {
    question: 'Quel est le meilleur outil local d’annotation de données ?',
    answer: 'Cela dépend des données et de l’équipe. Labelme et X-AnyLabeling conviennent à une personne avec des images, CVAT aux équipes image et vidéo, et Label Studio couvre texte, audio et images sur un serveur.',
    bullets: [
      'Annotation d’images de bureau pour une personne : Labelme ou X-AnyLabeling.',
      'Équipes image et vidéo avec relecture : CVAT.',
      'Texte, audio, images et séries temporelles : Label Studio.',
      'Cellules ou poses animales : Cellpose ou SLEAP.',
    ],
  },
  tldr: {
    title: 'Points clés',
    one: 'On choisit un outil d’annotation local selon le type de données, la taille de l’équipe et l’aide des modèles souhaitée.',
    plain: 'Pour apprendre à un modèle, quelqu’un doit indiquer ce que contiennent les données : un cadre autour d’un objet, une catégorie pour une phrase. Ces outils font ce travail sur votre ordinateur ou serveur.',
    items: [
      'Une personne, des images : {app:labelme} ou {app:x-anylabeling}.',
      'Équipes : {app:cvat}, {app:label-studio} ou {app:geti}.',
      'Repérer les problèmes d’un jeu de données : {app:fiftyone}.',
      'Images scientifiques : {app:cellpose} pour les cellules, {app:sleap} pour les poses animales.',
    ],
  },
  which: {
    title: 'Quel outil pour votre tâche',
    text: 'Partez du type de données et du nombre de personnes.',
    items: [
      'Vous voulez un programme de bureau simple : {app:labelme}.',
      'Vous voulez des annotations proposées par des modèles : {app:x-anylabeling}.',
      'Plusieurs annotateurs partagent un serveur : {app:cvat} ou {app:label-studio}.',
      'Annoter, entraîner et exécuter au même endroit : {app:geti}.',
    ],
  },
  picks: [
    {
      slug: 'x-anylabeling',
      role: 'Annotation de bureau avec pré-étiquetage',
      bestFor: 'Une personne, beaucoup d’images',
      why: '**X-AnyLabeling est un outil de bureau gratuit sous GPL-3.0 qui utilise des modèles comme YOLO, SAM et l’OCR pour proposer des annotations.** Il traite images, vidéos et nuages de points.',
      skip: 'À savoir : les téléchargements macOS de la [page des versions](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5) sont indiqués comme non signés, et le chatbot comme l’analyseur de documents peuvent envoyer des données à des services externes que vous configurez.',
    },
    {
      slug: 'labelme',
      role: 'Annotation de bureau simple vers JSON',
      bestFor: 'Un début simple',
      why: '**Labelme enregistre un fichier JSON par image, avec polygones, rectangles et autres formes, et propose une aide IA hors ligne.** Selon sa [politique de confidentialité](https://labelme.io/privacy-policy), vos images ne sont pas envoyées. Si vous connectez un agent IA dans l’application payante, cet agent peut recevoir l’image ouverte et ses annotations.',
      skip: 'À savoir : deux voies existent, le paquet Python open source sous GPL-3.0 ou une [application autonome](https://labelme.io/docs/install-labelme-app) payante, téléchargée après connexion, avec un court essai.',
    },
    {
      slug: 'label-studio',
      role: 'Un serveur pour de nombreux types de données',
      bestFor: 'Texte, audio et images mélangés',
      why: '**Label Studio Community Edition est une application web sous Apache-2.0 pour texte, audio, images, vidéo, HTML et séries temporelles, avec API REST.** Elle s’installe avec pip ou Docker ; la documentation demande au moins 8 Go de RAM.',
      skip: 'À savoir : statistiques d’usage et rapports d’erreurs sont actifs par défaut, l’édition libre n’a pas de rôles, et des [avis de sécurité](https://github.com/HumanSignal/label-studio/security/advisories) publiés imposent la version 1.23.2 ou plus récente.',
    },
    {
      slug: 'cvat',
      role: 'Annotation image et vidéo pour les équipes',
      bestFor: 'Relecture et rôles',
      why: '**CVAT Community est un outil auto-hébergé sous licence MIT pour images, vidéo, audio et 3D, avec organisations, rôles et relecture.** Il s’installe avec Docker Compose.',
      skip: 'À savoir : les modèles de segmentation les plus récents ne sont pas dans l’édition gratuite, et des [avis de sécurité](https://github.com/cvat-ai/cvat/security/advisories) publiés imposent la version 2.87.0 ou plus récente.',
    },
    {
      slug: 'geti',
      role: 'Annoter, entraîner et exécuter des modèles de vision',
      bestFor: 'De la photo au modèle',
      why: '**Geti est une plateforme open source pour annoter des images, entraîner un modèle de vision et l’exécuter sur votre matériel.** La documentation demande 8 fils CPU, 16 Go de RAM et 40 Go de disque.',
      skip: 'À savoir : le [guide d’installation](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) ne décrit pas de connexion intégrée et indique une écoute sur toutes les interfaces réseau par défaut ; certains modèles ont leurs propres licences, dont l’AGPL.',
    },
    {
      slug: 'fiftyone',
      role: 'Trier et vérifier des jeux existants',
      bestFor: 'Trouver les erreurs d’annotation',
      why: '**FiftyOne sert à parcourir des jeux de données, comparer les prédictions et repérer les erreurs d’annotation.** Son [guide d’annotation](https://docs.voxel51.com/user_guide/annotation.html) présente l’édition intégrée comme destinée aux corrections ponctuelles.',
      skip: 'À savoir : le suivi d’usage est actif par défaut et se coupe avec FIFTYONE_DO_NOT_TRACK ; la connexion CVAT pointe vers un serveur hébergé tant que vous ne la changez pas.',
    },
    {
      slug: 'sleap',
      role: 'Suivi de poses animales',
      bestFor: 'Vidéos d’étude du comportement',
      why: '**SLEAP suit les poses d’animaux : on annote quelques images, on entraîne, on prédit et on corrige.** Il est gratuit sous licence BSD-3-Clause-Clear, qui n’accorde aucun droit de brevet.',
      skip: 'À savoir : l’installation passe par un terminal et un signal d’usage est actif par défaut, comme le montre le [fichier de préférences](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py).',
    },
    {
      slug: 'cellpose',
      role: 'Masques de cellules et de noyaux',
      bestFor: 'Images de microscopie',
      why: '**Cellpose dessine des masques autour des cellules et noyaux, permet de les corriger et affine le modèle avec vos corrections.** Il s’installe en Python et demande au moins 8 Go de RAM.',
      skip: 'À savoir : selon la [page du projet](https://github.com/MouseLand/cellpose), les modèles ont été entraînés sur des données sous licence non commerciale ; vérifiez ce point avant un usage commercial.',
    },
  ],
  table: {
    title: 'Les choix côte à côte',
    text: 'Systèmes, prix, licence et dernière mise à jour, lus dans la fiche de chaque app.',
  },
  how: {
    title: 'Comment choisir',
    items: [
      '**Type de données.** Images, vidéo, texte, audio, 3D ou images scientifiques réduisent vite la liste.',
      '**Personnes.** Seul, un programme de bureau suffit ; une équipe a besoin de comptes et de relecture.',
      '**Aide des modèles.** Le pré-étiquetage économise des clics mais doit être vérifié par une personne.',
      '**Export.** Le format doit correspondre à votre outil d’entraînement.',
    ],
  },
  all: {
    title: 'Les {N} outils d’annotation de cette liste',
    text: 'Entrées de l’annuaire dans la catégorie annotation de données. Les entrées sans mise à jour récente portent un avertissement.',
  },
  method: {
    title: 'Comment nous avons choisi',
    content: [
      'Un choix doit avoir sa propre analyse PromptQuorum, fonctionner sur votre ordinateur ou serveur et avoir reçu une mise à jour dans les trois derniers mois. Il s’agit de choix éditoriaux pour des tâches différentes, pas d’un classement mesuré.',
      'Les faits viennent de l’analyse de chaque app et des pages de l’éditeur qu’elle cite, vérifiées jusqu’au 2 janvier 2027. PromptQuorum n’a ni exécuté ni mesuré ces outils et ne se prononce pas sur la qualité des annotations ni sur la vitesse.',
    ],
  },
  mistakes: {
    title: 'Erreurs fréquentes',
    items: [
      '**Accepter le pré-étiquetage sans vérifier.** Un brouillon de modèle peut contenir des erreurs répétées dans tout le jeu.',
      '**Commencer sans consignes.** Écrivez le sens de chaque classe avant le premier lot.',
      '**Annoter des personnes sans base.** Vérifiez les règles de vie privée et de consentement pour les images, voix et textes concernant des personnes. Cette page est une information générale, pas un conseil juridique.',
      '**Ouvrir un serveur d’annotation sur internet.** Gardez-le derrière une connexion et à jour. Ceci n’est pas un conseil en sécurité.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      {
        q: 'Mes données restent-elles sur ma machine ?',
        a: 'Une installation locale garde les fichiers chez vous, mais certains outils envoient des statistiques ou se connectent à des services configurés. Voyez la remarque sous chaque choix.',
      },
      {
        q: 'Quel outil pour annoter du texte ?',
        a: 'Label Studio est le choix ici pour le texte, avec l’audio et les images.',
      },
      {
        q: 'Ces outils sont-ils gratuits ?',
        a: 'Plusieurs sont open source. Labelme vend aussi une application autonome et certains projets ont des éditions payantes. Le tableau indique prix et licence.',
      },
      {
        q: 'Faut-il une carte graphique ?',
        a: 'En général non pour l’annotation manuelle. Le pré-étiquetage et l’entraînement vont plus vite avec.',
      },
      {
        q: 'Puis-je affiner un modèle avec ces annotations ?',
        a: 'Oui, si le format d’export convient à votre outil d’entraînement et si vous détenez les droits sur les données.',
      },
      {
        q: 'PromptQuorum gagne-t-il de l’argent avec ces liens ?',
        a: 'PromptQuorum n’a aucune relation d’affiliation avec les outils de cette page à la date de rédaction, et aucun lien ne rapporte de commission.',
      },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'L’analyse de chaque app et les pages de l’éditeur liées dans chaque choix, vérifiées jusqu’au 2 janvier 2027.',
      '[Annuaire PromptQuorum des apps d’IA locale](/directory) : les fiches que lit cette page.',
    ],
  },
  related: {
    title: 'À lire aussi',
    items: [
      '[Outils d’entraînement et d’exploitation de LLM locaux comparés](/power-local-llm/local-llm-train-operate-compared) : que faire du jeu de données terminé.',
      '[Affiner des LLM locaux avec LoRA](/local-llms/fine-tuning-local-llms-lora) : comment l’entraînement utilise vos exemples.',
      '[Annuaire des apps d’IA locale](/directory) : d’autres outils d’IA locale.',
    ],
  },
  breadcrumbHome: 'Accueil',
  aboutTerms: [
    'Annotation de données',
    'Annotation d’images',
    'Jeux de données',
  ],
  labels: base.labels,
}
