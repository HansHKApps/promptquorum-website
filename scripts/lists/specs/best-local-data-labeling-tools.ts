import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-data-labeling-tools/de'
import { copy as fr } from './best-local-data-labeling-tools/fr'
import { copy as ja } from './best-local-data-labeling-tools/ja'
import { copy as zh } from './best-local-data-labeling-tools/zh'
import { copy as es } from './best-local-data-labeling-tools/es'
import { copy as pt } from './best-local-data-labeling-tools/pt'
import { copy as ar } from './best-local-data-labeling-tools/ar'
import { copy as ko } from './best-local-data-labeling-tools/ko'
import { spec as mac } from './best-local-rag-frameworks-for-mac'

// Local data labeling and annotation tools (directory category data-labeling).
// Facts per pick come from the apps' PromptQuorum reviews and the maker pages they link; upstream activity re-checked 2027-01-02.
export const en: ListCopy = {
  title: 'Best Local Data Labeling Tools: Build Datasets on Your Own Machine',
  seoTitle: 'Best Local Data Labeling Tools for Your Own Datasets',
  metaDescription: 'Label data on your own machine: Labelme, X-AnyLabeling, Label Studio, CVAT and more compared by data type, team use, platform, price and licence.',
  twitterDescription: 'Data labeling tools that run on your own computer or server, for images, video, text, audio, cells and animal poses, with price and licence.',
  intro: 'These tools let you mark up your own data on hardware you control, as the first step to training or checking a model. Picks cover single-user desktop labeling ({app:labelme}, {app:x-anylabeling}), team servers ({app:cvat}, {app:label-studio}, {app:geti}), dataset review ({app:fiftyone}) and science images ({app:sleap}, {app:cellpose}). The table at the end lists all {N} entries on this list.',
  audience: 'People building or cleaning datasets who want the data to stay on their own machines',
  readTime: '6 min read',
  primaryTerm: 'local data labeling tool',
  targetKeywords: ['local data labeling tool', 'self hosted annotation tool', 'offline image annotation', 'open source image labeling', 'label studio alternative self hosted', 'build dataset for local ai', 'video annotation tool self hosted'],
  leadAnswerBlock: '**For one person labeling images, start with Labelme or X-AnyLabeling.** For a team, use CVAT, and for text, audio and images in one place, Label Studio.',
  quickAnswer: {
    question: 'What is the best local data labeling tool?',
    answer: 'It depends on your data and team. Labelme and X-AnyLabeling suit one person with images, CVAT suits image and video teams, and Label Studio covers text, audio and images in one server.',
    bullets: [
      'Desktop image labeling for one person: Labelme or X-AnyLabeling.',
      'Image and video teams with review steps: CVAT.',
      'Text, audio, images and time series: Label Studio.',
      'Cells or animal poses: Cellpose or SLEAP.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Local labeling tools are picked by data type, team size and how much model assistance you want.',
    plain: 'To teach a model, someone has to mark what is in the data: a box around an object, a category for a sentence. These tools do that work on your own computer or server.',
    items: [
      'One person, images: {app:labelme} or {app:x-anylabeling}.',
      'Teams: {app:cvat}, {app:label-studio} or {app:geti}.',
      'Finding problems in a dataset: {app:fiftyone}.',
      'Science images: {app:cellpose} for cells, {app:sleap} for animal poses.',
    ],
  },
  which: {
    title: 'Which Labeling Tool Fits Your Job',
    text: 'Start with the type of data and the number of people.',
    items: [
      'You want a simple desktop program: {app:labelme}.',
      'You want models to draft labels for you: {app:x-anylabeling}.',
      'Several annotators share a server: {app:cvat} or {app:label-studio}.',
      'You want to label, train and run a vision model in one place: {app:geti}.',
    ],
  },
  picks: [
    { slug: 'x-anylabeling', role: 'Desktop Labeling With Model Pre-Labels', bestFor: 'One person, many images',
      why: '**X-AnyLabeling is a free GPL-3.0 desktop tool that uses models such as YOLO, SAM and OCR to draft labels.** It handles images, video and point clouds.',
      skip: 'Keep in mind that the macOS downloads on the [release page](https://github.com/CVHub520/X-AnyLabeling/releases/tag/v4.3.5) are marked as unsigned, and that the chatbot and document parser features can send data to outside services you configure.' },
    { slug: 'labelme', role: 'Plain Desktop Annotation to JSON', bestFor: 'A simple start',
      why: '**Labelme saves one JSON file per image, with polygons, rectangles and other shapes, and offers offline AI drafting.** According to its [privacy policy](https://labelme.io/privacy-policy), your images are not uploaded. If you connect an AI agent in the paid app, that agent can receive the open image and its labels.',
      skip: 'Keep in mind that there are two routes: the open-source GPL-3.0 Python package, or a paid [standalone app](https://labelme.io/docs/install-labelme-app) with a sign-in download and a short trial.' },
    { slug: 'label-studio', role: 'One Server for Many Data Types', bestFor: 'Mixed text, audio and image work',
      why: '**Label Studio Community Edition is an Apache-2.0 web app for text, audio, images, video, HTML and time series, with a REST API.** It installs with pip or Docker; the documentation asks for at least 8 GB of RAM.',
      skip: 'Keep in mind that usage statistics and error reports are on by default, the free edition has no user roles, and you should run version 1.23.2 or later because of published [security advisories](https://github.com/HumanSignal/label-studio/security/advisories).' },
    { slug: 'cvat', role: 'Image and Video Annotation for Teams', bestFor: 'Review workflows and roles',
      why: '**CVAT Community is an MIT-licensed, self-hosted tool for images, video, audio and 3D data with organizations, roles and review steps.** It is installed with Docker Compose.',
      skip: 'Keep in mind that the newest segmentation models are not in the free edition, and that you should run version 2.87.0 or later because of published [security advisories](https://github.com/cvat-ai/cvat/security/advisories).' },
    { slug: 'geti', role: 'Label, Train and Run Vision Models', bestFor: 'Going from photos to a model',
      why: '**Geti is an open-source platform to label images, train a vision model and run it on your own hardware.** Its documentation asks for 8 CPU threads, 16 GB of RAM and 40 GB of disk.',
      skip: 'Keep in mind that the [install guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) describes no built-in login and listening on all network interfaces by default, and that some bundled models carry their own licences, including AGPL.' },
    { slug: 'fiftyone', role: 'Curate and Check Existing Datasets', bestFor: 'Finding annotation errors',
      why: '**FiftyOne is a tool to browse datasets, compare model predictions and find annotation mistakes.** Its [annotation guide](https://docs.voxel51.com/user_guide/annotation.html) describes the built-in editing as meant for ad hoc fixes.',
      skip: 'Keep in mind that usage tracking is on by default and can be turned off with FIFTYONE_DO_NOT_TRACK, and that the CVAT connection points to a hosted server unless you change it.' },
    { slug: 'sleap', role: 'Animal Pose Tracking', bestFor: 'Behaviour research videos',
      why: '**SLEAP tracks animal poses: you label a few frames, train, predict and correct.** It is free under the BSD-3-Clause-Clear licence, which grants no patent rights.',
      skip: 'Keep in mind that it installs from a terminal and that a usage ping is on by default, as its [preferences file](https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py) shows.' },
    { slug: 'cellpose', role: 'Cell and Nucleus Masks', bestFor: 'Microscopy images',
      why: '**Cellpose draws masks around cells and nuclei, lets you correct them in a window and fine-tunes on your corrections.** It is a Python install that needs at least 8 GB of RAM.',
      skip: 'Keep in mind that the [project page](https://github.com/MouseLand/cellpose) says the models were trained on data under a non-commercial licence, so check this before commercial use.' },
  ],
  table: { title: 'The Picks Side by Side', text: 'Platforms, price, licence and last update, read from each app’s directory record.' },
  how: {
    title: 'How to Choose',
    items: [
      '**Data type.** Images, video, text, audio, 3D or science images narrow the list quickly.',
      '**People.** One person can use a desktop program; a team needs accounts and review steps.',
      '**Model help.** Pre-labels save clicks but have to be checked by a person.',
      '**Export.** Make sure the format matches what your training tool reads.',
    ],
  },
  all: { title: 'All {N} Labeling Tools on This List', text: 'Directory entries in the data labeling category. Entries with no recent update carry a warning.' },
  method: {
    title: 'How We Chose',
    content: [
      'A pick needs its own PromptQuorum review, a way to run on your own computer or server and an upstream update within the last three months. Picks are editorial choices for different jobs, not a measured ranking.',
      'The facts come from each app’s review and the maker pages it links, checked up to 2 January 2027. PromptQuorum did not run or benchmark these tools, so it makes no claim about label quality or speed.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Accepting pre-labels unchecked.** A model’s draft can be wrong in ways that repeat across the whole set.',
      '**Starting without a labeling guide.** Write down what each class means before the first batch.',
      '**Labeling people without a basis.** Check privacy and consent rules for images, voices and text about persons. This page is general information, not legal advice.',
      '**Opening a labeling server to the internet.** Keep it behind a login and updated. This is not security advice.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'Does my data stay on my machine?', a: 'Local installs keep files with you, but some tools send usage statistics or connect to services you configure. Check the note under each pick.' },
      { q: 'Which tool is best for text labeling?', a: 'Label Studio is the pick here for text, alongside audio and images.' },
      { q: 'Are these tools free?', a: 'Several are open source. Labelme also sells a standalone app, and some projects offer paid editions. The table shows price and licence.' },
      { q: 'Do I need a graphics card?', a: 'Manual labeling usually does not. Model pre-labels and training run faster with one.' },
      { q: 'Can I use the labels to fine-tune a model?', a: 'Yes, if the export format matches your training tool and you hold the rights to the data.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the tools on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s review and the maker pages linked in its pick, checked up to 2 January 2027.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local LLM training and operations tools compared](/power-local-llm/local-llm-train-operate-compared): what to do with a finished dataset.',
      '[Fine-tuning local LLMs with LoRA](/local-llms/fine-tuning-local-llms-lora): how training uses your examples.',
      '[Local AI app directory](/directory): more local AI tools.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Data labeling', 'Image annotation', 'Datasets'],
  labels: mac.copy.en.labels,
}

export const spec: ListSpec = {
  slug: 'best-local-data-labeling-tools',
  theme: 'Overview & Reference',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['data-labeling'] },
  guideSlug: 'local-llm-train-operate-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
