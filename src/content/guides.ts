/**
 * Guides: longer answers that FAQs link to. Body text uses a small Markdown
 * subset (## and ### headings, paragraphs, "- " and "1. " lists, **bold** and
 * [links](/english-path)), rendered by components/ui/Markdown.tsx.
 *
 * The CMS is seeded from these entries. Only status "published" AND
 * verification "verified" is shown on the site.
 */
import type { GuideEntry } from "@/content/types";

export const GUIDES: GuideEntry[] = [
  {
    slug: "prepare-electronic-scrap-for-evaluation",
    frSlug: "preparer-rebuts-electroniques-evaluation",
    status: "published",
    verification: "verified",
    publishedOn: "2026-12-17",
    lastReviewed: "2026-12-17",
    category: "selling",
    related: ["/services/electronic-scrap-buying", "/materials", "/faqs/selling-electronic-scrap"],
    copy: {
      en: {
        title: "How to prepare electronic scrap for evaluation",
        summary:
          "Sorting, packing and describing a lot of electronic scrap so it can be graded clearly and quoted quickly.",
        body: `Electronic scrap is graded by material family, so the way a lot is prepared has a direct effect on how clearly it can be evaluated. A few simple steps before you request a quote make the process faster for everyone.

## 1. Sort by material family

Keep each family in its own box, bag or bin:

- processors (keep ceramic and gold-cap processors apart from fiber processors if you can)
- memory, separated into desktop, laptop and server modules
- high-grade boards, such as server and computer motherboards
- low-grade boards, such as power supply and consumer electronics boards
- expansion cards
- hard drives and SSDs
- power supplies
- cables and wiring

Mixed lots are accepted, but each family is graded differently, and separating them usually gives a clearer and often better quote. See the preparation tips on each [material page](/materials).

## 2. Remove batteries and heavy non-board parts

Remove batteries, including laptop battery packs, and keep them apart. Swollen or damaged lithium-ion batteries must be declared before anything is shipped or collected.

Large heatsinks, steel brackets, fans and plastic shrouds can be removed from boards, which usually improves the grade. Leave chips, connectors and other components on the boards: they are part of what is graded.

## 3. Keep drives separate

Hard drives and SSDs are data-bearing devices. Keep them in their own sealed boxes with an approximate count. At Suntech, every drive is destroyed securely before its materials are recovered, and businesses receive a certificate of destruction for hard drives at no charge. Read more about [secure data destruction](/services/secure-data-destruction).

## 4. Pack for transport

Use closed, sturdy boxes or bins. Heavy loads travel best on pallets, wrapped and labelled. Keep small, high-value items such as processors and memory in smaller containers rather than mixed into a large box of boards.

## 5. Describe the lot

When you request a quote, include:

- the type of material in each container
- an approximate quantity: pieces, boxes, pallets or weight
- photos of the lot
- whether memory or processors are still installed on the boards
- whether the lot contains drives or batteries
- where the material is located

You can attach up to three photos or an inventory file to the [request form](/collection); choose “Sell electronic scrap”. We reply within one business day.

## 6. Deliver, ship or book a collection

Once you have a quote, you can deliver the lot to our facility in Longueuil after contacting us, ship it, or have it collected. Collection is free for businesses with 12 or more items, wherever we collect. The material is checked and graded when it arrives.

Suntech buys electronic scrap for material recovery. We do not buy working equipment for resale or refurbishment.`,
        seo: {
          title: "How to Prepare Electronic Scrap for Evaluation | Suntech",
          description:
            "Sort, pack and describe electronic scrap so it can be graded clearly: material families, batteries, drives, packing and what to include in a quote request.",
        },
        keywords: {
          primary: "how to prepare electronic scrap",
          secondary: ["sort electronic scrap", "e-scrap grading", "sell scrap computer parts"],
          intent: "informational",
        },
      },
      fr: {
        title: "Comment préparer des rebuts électroniques pour l’évaluation",
        summary:
          "Trier, emballer et décrire un lot de rebuts électroniques pour qu’il soit classé clairement et que la soumission soit rapide.",
        body: `Les rebuts électroniques sont classés par famille de matières : la façon de préparer un lot influence donc directement la clarté de son évaluation. Quelques étapes simples avant de demander une soumission accélèrent le processus pour tout le monde.

## 1. Trier par famille de matières

Gardez chaque famille dans sa propre boîte, son propre sac ou son propre bac :

- les processeurs (si possible, séparez les processeurs en céramique et à capot doré des processeurs en fibre)
- la mémoire, séparée en barrettes de bureau, de portable et de serveur
- les cartes de catégorie supérieure, comme les cartes mères de serveurs et d’ordinateurs
- les cartes de catégorie inférieure, comme les cartes de blocs d’alimentation et d’appareils grand public
- les cartes d’extension
- les disques durs et SSD
- les blocs d’alimentation
- les câbles et le filage

Les lots mélangés sont acceptés, mais chaque famille est classée différemment, et les séparer donne habituellement une soumission plus claire et souvent plus avantageuse. Consultez les conseils de préparation sur chaque [page de matière](/materials).

## 2. Retirer les batteries et les pièces lourdes

Retirez les batteries, y compris les blocs-batteries de portables, et gardez-les à part. Les batteries au lithium-ion gonflées ou endommagées doivent être déclarées avant toute expédition ou collecte.

Les gros dissipateurs, les supports en acier, les ventilateurs et les caches en plastique peuvent être retirés des cartes, ce qui améliore généralement la catégorie. Laissez les puces, les connecteurs et les autres composants sur les cartes : ils font partie de ce qui est classé.

## 3. Garder les disques à part

Les disques durs et les SSD sont des supports de données. Gardez-les dans des boîtes scellées distinctes, avec un nombre approximatif. Chez Suntech, chaque disque est détruit de façon sécuritaire avant la récupération de ses matières, et les entreprises reçoivent sans frais un certificat de destruction pour les disques durs. Pour en savoir plus, voyez la [destruction sécurisée des données](/services/secure-data-destruction).

## 4. Emballer pour le transport

Utilisez des boîtes ou des bacs fermés et solides. Les chargements lourds voyagent mieux sur palettes, emballés et étiquetés. Gardez les petits articles de grande valeur, comme les processeurs et la mémoire, dans de plus petits contenants plutôt que mélangés à une grosse boîte de cartes.

## 5. Décrire le lot

Dans votre demande de soumission, indiquez :

- le type de matière dans chaque contenant
- une quantité approximative : pièces, boîtes, palettes ou poids
- des photos du lot
- si de la mémoire ou des processeurs sont encore installés sur les cartes
- si le lot contient des disques ou des batteries
- l’endroit où se trouvent les matières

Vous pouvez joindre jusqu’à trois photos ou un fichier d’inventaire au [formulaire de demande](/collection) en choisissant « Vente de rebuts électroniques ». Nous répondons en un jour ouvrable.

## 6. Livrer, expédier ou réserver une collecte

Une fois la soumission reçue, vous pouvez livrer le lot à notre usine de Longueuil après avoir communiqué avec nous, l’expédier ou le faire collecter. La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les matières sont vérifiées et classées à leur arrivée.

Suntech achète des rebuts électroniques pour la récupération des matières. Nous n’achetons pas d’équipement fonctionnel pour le revendre ou le remettre à neuf.`,
        seo: {
          title: "Préparer des rebuts électroniques pour l’évaluation | Suntech",
          description:
            "Trier, emballer et décrire vos rebuts électroniques pour un classement clair : familles de matières, batteries, disques, emballage et demande de soumission.",
        },
        keywords: {
          primary: "préparer des rebuts électroniques",
          secondary: ["trier la ferraille électronique", "vente de pièces informatiques usagées au rebut", "achat de cartes électroniques"],
          intent: "informational",
        },
      },
    },
  },
  {
    slug: "municipal-drop-off-vs-commercial-recycling",
    frSlug: "depot-municipal-ou-recyclage-commercial",
    status: "published",
    verification: "verified",
    publishedOn: "2026-12-17",
    lastReviewed: "2026-12-17",
    category: "quebec",
    related: ["/locations/quebec", "/services/commercial-electronics-collection", "/faqs/commercial-collection"],
    copy: {
      en: {
        title: "Municipal drop-off or commercial electronics recycling in Quebec?",
        summary:
          "How Quebec’s ecocentres and official drop-off points differ from a commercial recycler, and which one fits a business.",
        body: `Quebec has a well-established network for recycling household electronics. Businesses often wonder whether they can use it too, or whether they need a commercial recycler. The answer depends on volume, data security and whether the material has scrap value.

## How the public network works

Under Quebec’s extended producer responsibility rules, companies that sell electronics in the province fund a recovery program run by ARPE-Québec under the name Recycler mes électroniques. It operates a large network of official drop-off points across Quebec, including municipal ecocentres and participating retailers.

Ecocentres are run by municipalities for their residents. Access rules vary: some require proof of residence, and some limit the number of devices accepted per visit. The network is designed mainly for household quantities.

## What a commercial recycler adds

A commercial electronics recycler is designed for organizations:

- **Collection from your site.** Equipment is picked up from your offices, warehouse or plant, often on a schedule that suits a move or an IT refresh.
- **Data security.** Drives and other data-bearing devices are handled through a documented destruction process, with documentation you can file.
- **Documentation.** You receive records of what was collected and processed, which supports audits and environmental reporting.
- **Payment for scrap.** Boards, memory, processors and other scrap with recoverable value can be sold rather than simply dropped off.

## Which one fits your organization?

A drop-off point can make sense for a few household-type items with no data on them. For anything else, such as computers and servers with drives, pallets of equipment, recurring volumes or scrap with value, a commercial recycler is usually the better fit.

| Situation | Usual fit |
| --- | --- |
| A few household-type devices, no data | Official drop-off point |
| Computers, laptops or servers with drives | Commercial recycler |
| An office move, closure or IT refresh | Commercial recycler |
| Boards, memory, processors to sell | Commercial scrap buyer |

## How Suntech works with Quebec businesses

Suntech Recycle is an R2v3, ISO 14001 and ISO 45001 certified electronics recycler based in Longueuil. Collection is free for businesses with 12 or more items, wherever we collect, and smaller lots can be dropped off at our facility after you contact us, or shipped. We buy eligible electronic scrap, handle data-bearing devices securely and provide a certificate of destruction for hard drives.

To get started, send your equipment list through the [collection request form](/collection), or see how we serve [Quebec](/locations/quebec).`,
        seo: {
          title: "Municipal Drop-Off or Commercial E-Waste Recycling? | Suntech",
          description:
            "How Quebec ecocentres and ARPE-Québec drop-off points differ from a commercial electronics recycler, and which option fits a business’s volume and data.",
        },
        keywords: {
          primary: "municipal electronics drop-off vs commercial recycling",
          secondary: ["ecocentre electronics business", "ARPE-Québec drop-off", "business e-waste Quebec"],
          intent: "informational",
        },
      },
      fr: {
        title: "Dépôt municipal ou recyclage électronique commercial au Québec?",
        summary:
          "En quoi les écocentres et les points de dépôt officiels du Québec diffèrent d’un recycleur commercial, et lequel convient à une entreprise.",
        body: `Le Québec dispose d’un réseau bien établi pour recycler l’électronique domestique. Les entreprises se demandent souvent si elles peuvent l’utiliser aussi, ou s’il leur faut un recycleur commercial. La réponse dépend du volume, de la sécurité des données et de la valeur des rebuts.

## Le fonctionnement du réseau public

En vertu des règles québécoises de responsabilité élargie des producteurs, les entreprises qui vendent de l’électronique au Québec financent un programme de récupération géré par l’ARPE-Québec sous le nom Recycler mes électroniques. Ce programme compte un vaste réseau de points de dépôt officiels partout au Québec, notamment des écocentres municipaux et des détaillants participants.

Les écocentres sont exploités par les municipalités pour leurs résidents. Les règles d’accès varient : certains exigent une preuve de résidence, et certains limitent le nombre d’appareils acceptés par visite. Le réseau est conçu surtout pour des quantités domestiques.

## Ce qu’apporte un recycleur commercial

Un recycleur électronique commercial est conçu pour les organisations :

- **La collecte à votre site.** L’équipement est collecté à vos bureaux, à votre entrepôt ou à votre usine, souvent selon un calendrier adapté à un déménagement ou à un renouvellement informatique.
- **La sécurité des données.** Les disques et les autres supports de données sont traités selon un processus de destruction documenté, avec des documents que vous pouvez conserver.
- **La documentation.** Vous recevez une trace de ce qui a été collecté et traité, utile pour les audits et les rapports environnementaux.
- **Le paiement des rebuts.** Les cartes, la mémoire, les processeurs et les autres rebuts ayant une valeur récupérable peuvent être vendus plutôt que simplement déposés.

## Quelle option convient à votre organisation?

Un point de dépôt peut convenir pour quelques appareils de type domestique sans données. Pour tout le reste, comme des ordinateurs et des serveurs avec disques, des palettes d’équipement, des volumes réguliers ou des rebuts ayant une valeur, un recycleur commercial est habituellement le meilleur choix.

| Situation | Option habituelle |
| --- | --- |
| Quelques appareils de type domestique, sans données | Point de dépôt officiel |
| Ordinateurs, portables ou serveurs avec disques | Recycleur commercial |
| Déménagement, fermeture ou renouvellement TI | Recycleur commercial |
| Cartes, mémoire ou processeurs à vendre | Acheteur commercial de rebuts |

## Comment Suntech travaille avec les entreprises québécoises

Suntech Recycle est un recycleur électronique certifié R2v3, ISO 14001 et ISO 45001 établi à Longueuil. La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons, et les plus petits lots peuvent être déposés à notre usine après avoir communiqué avec nous, ou expédiés. Nous achetons les rebuts électroniques admissibles, traitons les supports de données de façon sécuritaire et fournissons un certificat de destruction pour les disques durs.

Pour commencer, envoyez votre liste d’équipement au moyen du [formulaire de demande de collecte](/collection), ou voyez comment nous desservons le [Québec](/locations/quebec).`,
        seo: {
          title: "Dépôt municipal ou recyclage électronique commercial? | Suntech",
          description:
            "En quoi les écocentres et les points de dépôt de l’ARPE-Québec diffèrent d’un recycleur électronique commercial, et quelle option convient à une entreprise.",
        },
        keywords: {
          primary: "dépôt municipal ou recyclage électronique commercial",
          secondary: ["écocentre électronique entreprise", "recyclage des déchets électroniques", "recyclage électronique au Québec"],
          intent: "informational",
        },
      },
    },
  },
  {
    slug: "data-destruction-options-hard-drives-ssds",
    frSlug: "options-destruction-donnees-disques-durs-ssd",
    status: "published",
    verification: "verified",
    publishedOn: "2026-12-17",
    lastReviewed: "2026-12-17",
    category: "drives",
    related: ["/services/secure-data-destruction", "/services/hard-drive-shredding", "/faqs/data-destruction"],
    copy: {
      en: {
        title: "Data destruction options for hard drives and SSDs",
        summary:
          "Deleting, formatting, wiping, degaussing and physical destruction compared, and what to ask for when drives leave your organization.",
        body: `Every computer, server, copier and phone your organization retires holds data. Before those devices are recycled, the data has to be made unrecoverable. The right method depends on the type of storage and on your organization’s policy.

## Deleting and formatting are not enough

Deleting files or emptying the recycle bin only removes the references to the data. A quick format does much the same. In both cases most of the data stays on the drive until it is overwritten, and it can often be recovered with freely available tools.

## The main options

### Data wiping

Wiping software overwrites the storage so the original data cannot be recovered, and leaves the device physically intact. It works well on functioning hard drives. It cannot be used on a drive that no longer works.

### Degaussing

Degaussing exposes magnetic media, such as hard drives and backup tapes, to a strong magnetic field that erases them. It usually leaves a hard drive unusable. It does not work on SSDs, USB keys or other flash memory, which do not store data magnetically.

### Physical destruction

Physical destruction, such as shredding, destroys the storage medium itself. It works on any drive, including failed ones, and many organizations require it for drives that held sensitive information.

## SSDs and flash memory need particular care

SSDs spread data across memory cells and keep spare capacity that ordinary overwriting may not reach. Use a method designed for flash storage, or physical destruction. Remember that many recent laptops have storage soldered to the motherboard; those boards have to be handled as data-bearing material too.

## Documentation matters as much as the method

Whatever method you use, keep a record:

1. an inventory of the devices, with serial numbers if your policy requires them
2. how and when the data was destroyed
3. a certificate of destruction from your recycler

Keep the certificates with your asset records so you can answer an auditor or a client.

## How Suntech handles data-bearing devices

At Suntech, every drive we receive is treated as a data-bearing device and handled through our data destruction process before its materials are recovered. Businesses receive a certificate of destruction for hard drives at no charge. You do not need to remove drives from computers or servers before collection. Learn more about [secure data destruction](/services/secure-data-destruction) and [hard drive shredding](/services/hard-drive-shredding), or [request a collection](/collection).`,
        seo: {
          title: "Data Destruction Options for Hard Drives & SSDs | Suntech",
          description:
            "Deleting, wiping, degaussing and physical destruction compared for hard drives and SSDs, with the documentation to keep when retired drives leave your company.",
        },
        keywords: {
          primary: "data destruction options for hard drives",
          secondary: ["wiping vs shredding hard drives", "SSD data destruction", "degaussing hard drives"],
          intent: "informational",
        },
      },
      fr: {
        title: "Options de destruction des données pour les disques durs et les SSD",
        summary:
          "La suppression, le formatage, l’effacement, la démagnétisation et la destruction physique comparés, et ce qu’il faut exiger quand des disques quittent votre organisation.",
        body: `Chaque ordinateur, serveur, photocopieur et téléphone que votre organisation retire contient des données. Avant le recyclage de ces appareils, les données doivent être rendues irrécupérables. La bonne méthode dépend du type de stockage et de la politique de votre organisation.

## Supprimer et formater ne suffit pas

Supprimer des fichiers ou vider la corbeille ne retire que les références aux données. Un formatage rapide fait à peu près la même chose. Dans les deux cas, la plupart des données restent sur le disque jusqu’à ce qu’elles soient écrasées, et elles peuvent souvent être récupérées avec des outils gratuits.

## Les principales options

### L’effacement des données

Un logiciel d’effacement écrase les données afin qu’elles soient irrécupérables, sans endommager l’appareil. Cette méthode convient aux disques durs fonctionnels. Elle ne peut pas être utilisée sur un disque défaillant.

### La démagnétisation

La démagnétisation expose les supports magnétiques, comme les disques durs et les bandes de sauvegarde, à un champ magnétique puissant qui les efface. Elle rend habituellement le disque dur inutilisable. Elle ne fonctionne pas sur les SSD, les clés USB et les autres mémoires flash, qui ne stockent pas les données de façon magnétique.

### La destruction physique

La destruction physique, comme le déchiquetage, détruit le support lui-même. Elle convient à tous les disques, y compris ceux qui sont défaillants, et plusieurs organisations l’exigent pour les disques ayant contenu de l’information sensible.

## Les SSD et la mémoire flash demandent une attention particulière

Les SSD répartissent les données dans des cellules de mémoire et conservent une capacité de réserve que l’écrasement ordinaire peut ne pas atteindre. Utilisez une méthode conçue pour le stockage flash, ou la destruction physique. N’oubliez pas que plusieurs portables récents ont un stockage soudé à la carte mère : ces cartes doivent aussi être traitées comme des supports de données.

## La documentation compte autant que la méthode

Quelle que soit la méthode, conservez une trace :

1. un inventaire des appareils, avec les numéros de série si votre politique l’exige
2. la méthode et la date de destruction des données
3. un certificat de destruction de votre recycleur

Conservez les certificats avec vos registres d’actifs afin de pouvoir répondre à un auditeur ou à un client.

## Comment Suntech traite les supports de données

Chez Suntech, chaque disque reçu est traité comme un support de données et pris en charge selon notre processus de destruction des données avant la récupération de ses matières. Les entreprises reçoivent sans frais un certificat de destruction pour les disques durs. Vous n’avez pas à retirer les disques des ordinateurs ou des serveurs avant la collecte. Pour en savoir plus, voyez la [destruction sécurisée des données](/services/secure-data-destruction) et le [déchiquetage de disques durs](/services/hard-drive-shredding), ou [demandez une collecte](/collection).`,
        seo: {
          title: "Destruction des données : disques durs et SSD | Suntech",
          description:
            "Suppression, effacement, démagnétisation et destruction physique comparés pour les disques durs et les SSD, et la documentation à conserver.",
        },
        keywords: {
          primary: "options de destruction des données",
          secondary: ["destruction sécurisée des données", "recyclage de disques durs", "effacement ou déchiquetage de disques", "destruction de données SSD"],
          intent: "informational",
        },
      },
    },
  },
];
