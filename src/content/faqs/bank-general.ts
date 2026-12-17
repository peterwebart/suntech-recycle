/** Question bank A (general electronics recycling) and related questions. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

const HUB = "hub:electronics-recycling";

export const BANK_GENERAL: FaqEntry[] = [
  bank(
    1,
    HUB,
    "general",
    [
      "What is electronics recycling?",
      "Electronics recycling is the collection and processing of end-of-life electronic equipment so that its materials can be used again. Data-bearing devices and hazardous parts are separated for their own handling, and the rest is dismantled so that metals, circuit boards, plastics and cable can be recovered. For a business, it also includes documentation of what was collected and how data-bearing devices were handled. See our [electronics recycling service](/services/electronics-recycling).",
    ],
    [
      "Qu’est-ce que le recyclage électronique?",
      "Le recyclage électronique est la collecte et le traitement de l’équipement électronique en fin de vie afin que ses matières puissent être réutilisées. Les supports de données et les composants dangereux sont séparés pour un traitement distinct, puis le reste est démantelé pour récupérer les métaux, les cartes de circuits, les plastiques et les câbles. Pour une entreprise, il comprend aussi la documentation de ce qui a été collecté et du traitement des supports de données. Voyez notre [service de recyclage électronique](/services/electronics-recycling).",
    ],
    { kw: { en: ["what is electronics recycling", "e-waste recycling"], fr: ["recyclage électronique", "recyclage des déchets électroniques"] } },
  ),
  bank(
    2,
    HUB,
    "general",
    [
      "What types of electronic waste can businesses recycle?",
      "Almost any business equipment with a circuit board or a power cord: desktop and laptop computers, servers and storage, networking and telecom equipment, monitors, printers and copiers, phones and tablets, peripherals, power supplies, cables, and loose components such as boards, memory and processors. Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately. See [what we recycle](/services/electronics-recycling) and the [materials we buy as scrap](/materials).",
    ],
    [
      "Quels types de déchets électroniques une entreprise peut-elle recycler?",
      "Presque tout l’équipement d’entreprise muni d’une carte de circuits ou d’un cordon d’alimentation : ordinateurs de bureau et portables, serveurs et stockage, équipement réseau et de télécommunication, écrans, imprimantes et photocopieurs, téléphones et tablettes, périphériques, blocs d’alimentation, câbles et composants en vrac comme les cartes, la mémoire et les processeurs. Les batteries, les écrans cathodiques, les lampes et les appareils contenant du mercure font l’objet d’une évaluation distincte. Voyez [ce que nous recyclons](/services/electronics-recycling) et les [matières que nous achetons comme rebuts](/materials).",
    ],
  ),
  bank(
    3,
    HUB,
    "general",
    [
      "What electronic materials does Suntech Recycle accept?",
      "We recycle business electronics and buy eligible electronic scrap. The scrap we buy includes motherboards and circuit boards, RAM, CPUs, expansion cards, server and data centre scrap, networking and telecom scrap, hard drives and SSDs, power supplies and cables. Computers, monitors, printers and other equipment can be included in a recycling collection. We confirm acceptance when we review your list. Browse [all materials](/materials).",
    ],
    [
      "Quelles matières électroniques Suntech Recycle accepte-t-elle?",
      "Nous recyclons l’électronique d’entreprise et achetons les rebuts électroniques admissibles. Les rebuts que nous achetons comprennent les cartes mères et les cartes de circuits imprimés, la mémoire vive (RAM), les processeurs, les cartes d’extension, les rebuts de serveurs et de centres de données, les rebuts de réseau et de télécommunication, les disques durs et SSD, les blocs d’alimentation et les câbles. Les ordinateurs, écrans, imprimantes et autres appareils peuvent faire partie d’une collecte de recyclage. Nous confirmons l’acceptation en examinant votre liste. Consultez [toutes les matières](/materials).",
    ],
  ),
  bank(
    4,
    HUB,
    "general",
    [
      "What is considered electronic scrap?",
      "Electronic scrap, or e-scrap, is end-of-life electronic equipment and components valued for the materials they contain rather than for reuse: circuit boards, memory modules, processors, drives, power supplies, cables and stripped server or networking hardware. Its value comes from recoverable copper, gold, silver, palladium and other metals. Working condition does not matter, because scrap is valued on its material content, not on whether it powers on.",
    ],
    [
      "Qu’est-ce qu’on considère comme de la ferraille électronique?",
      "La ferraille électronique, aussi appelée rebuts électroniques, désigne l’équipement et les composants électroniques en fin de vie dont la valeur vient des matières qu’ils contiennent plutôt que de leur réemploi : cartes de circuits, barrettes de mémoire, processeurs, disques, blocs d’alimentation, câbles et matériel de serveur ou de réseau démonté. Cette valeur provient du cuivre, de l’or, de l’argent, du palladium et des autres métaux récupérables. L’état de fonctionnement n’a pas d’importance : les rebuts sont évalués selon leur contenu en matières, pas selon qu’ils s’allument ou non.",
    ],
    { kw: { en: ["what is electronic scrap", "e-scrap"], fr: ["ferraille électronique", "rebuts électroniques"] } },
  ),
  bank(
    5,
    HUB,
    "general",
    [
      "What is the difference between electronic scrap and reusable equipment?",
      "Reusable equipment is valued as a working product that can be refurbished, redeployed or resold. Electronic scrap is valued only for the materials it contains, which are recovered through recycling. Suntech buys electronic scrap and does not buy working equipment for refurbishment or resale. If equipment is still in good working order and you want it reused, a reuse channel is the better fit; if it is being retired, it can be recycled or sold to us as scrap.",
    ],
    [
      "Quelle est la différence entre la ferraille électronique et l’équipement réutilisable?",
      "L’équipement réutilisable a de la valeur comme produit fonctionnel qui peut être remis à neuf, redéployé ou revendu. La ferraille électronique n’a de valeur que pour les matières qu’elle contient, récupérées par le recyclage. Suntech achète des rebuts électroniques et n’achète pas d’équipement fonctionnel pour le remettre à neuf ou le revendre. Si votre équipement fonctionne encore bien et que vous souhaitez qu’il soit réutilisé, une filière de réemploi convient mieux; s’il est retiré du service, il peut être recyclé ou nous être vendu comme rebuts.",
    ],
  ),
  bank(
    8,
    HUB,
    "general",
    [
      "Can I recycle old, damaged or non-working electronic equipment?",
      "Yes. Equipment does not need to work to be recycled, and scrap is valued on its material content rather than its function. Broken screens, failed drives, damaged boards and obsolete hardware can all be recycled. Swollen or damaged lithium-ion batteries and leaking components must be declared before collection so they can be handled safely.",
    ],
    [
      "Puis-je recycler de l’équipement électronique vieux, endommagé ou défectueux?",
      "Oui. L’équipement n’a pas besoin de fonctionner pour être recyclé, et les rebuts sont évalués selon leur contenu en matières plutôt que selon leur fonctionnement. Les écrans brisés, les disques défaillants, les cartes endommagées et le matériel désuet peuvent tous être recyclés. Les batteries au lithium-ion gonflées ou endommagées et les composants qui fuient doivent être déclarés avant la collecte afin d’être manipulés de façon sécuritaire.",
    ],
  ),
  bank(
    [9, 119],
    "hub:commercial-collection",
    "collection",
    [
      "Can businesses recycle large quantities of electronic scrap?",
      "Yes. We handle bulk volumes such as pallets of computers, full server racks, warehouse clean-outs and recurring loads of boards or mixed scrap. Collection is free for businesses with 12 or more items, wherever we collect. Send an inventory or photos and we plan the logistics around your site and volume. See [bulk electronic scrap collection](/services/bulk-electronic-scrap-collection).",
    ],
    [
      "Une entreprise peut-elle recycler de grandes quantités de rebuts électroniques?",
      "Oui. Nous prenons en charge des volumes importants, comme des palettes d’ordinateurs, des baies de serveurs complètes, des vidanges d’entrepôt et des chargements réguliers de cartes ou de rebuts mélangés. La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Envoyez-nous un inventaire ou des photos et nous planifions la logistique selon votre site et votre volume. Voyez la [collecte de rebuts électroniques en vrac](/services/bulk-electronic-scrap-collection).",
    ],
    { kw: { en: ["commercial bulk electronics collection"], fr: ["collecte de déchets électroniques pour entreprises"] } },
  ),
  bank(
    10,
    HUB,
    "general",
    [
      "Can individuals bring electronic scrap for recycling?",
      "Our services are designed for businesses and institutions. Individuals with electronic scrap to sell, such as boards, memory or processors, can contact us before coming so we can confirm whether we can accept the material and when to deliver it to our Longueuil facility. Household electronics for disposal should go to an official ARPE-Québec drop-off point.",
    ],
    [
      "Les particuliers peuvent-ils apporter des rebuts électroniques pour les recycler?",
      "Nos services sont conçus pour les entreprises et les institutions. Les particuliers qui ont des rebuts électroniques à vendre, comme des cartes, de la mémoire ou des processeurs, peuvent communiquer avec nous avant de se déplacer afin que nous confirmions si nous pouvons accepter les matières et à quel moment les livrer à notre usine de Longueuil. L’électronique domestique à jeter doit être apportée à un point de dépôt officiel de l’ARPE-Québec.",
    ],
    {
      confirm:
        "Whether Suntech accepts deliveries or scrap purchases from individuals (non-business sellers) at the Longueuil facility, and on what conditions.",
    },
  ),
  bank(
    12,
    HUB,
    "general",
    [
      "What happens to electronic components during the recycling process?",
      "Each component follows its own stream. Circuit boards are graded and sent to refiners that recover copper, gold, silver and palladium. Steel and aluminum go to metal recyclers, copper cable to cable processors, and plastics to plastic recyclers. Drives are destroyed before their materials are recovered, and batteries are handled separately. Read more about [material recovery](/services/material-recovery).",
    ],
    [
      "Qu’arrive-t-il aux composants électroniques pendant le recyclage?",
      "Chaque composant suit sa propre filière. Les cartes de circuits sont classées puis envoyées à des affineurs qui récupèrent le cuivre, l’or, l’argent et le palladium. L’acier et l’aluminium vont à des recycleurs de métaux, les câbles de cuivre à des transformateurs de câbles et les plastiques à des recycleurs de plastique. Les disques sont détruits avant la récupération de leurs matières, et les batteries sont traitées à part. Pour en savoir plus, voyez la [récupération des matières](/services/material-recovery).",
    ],
  ),
  bank(
    13,
    HUB,
    "general",
    [
      "How are electronic materials sorted and separated?",
      "Equipment is first dismantled and separated into boards, drives, memory, processors, power supplies, cable, metals and plastics, and data-bearing devices are set aside for secure handling. Boards and components are then sorted by type and grade, because each grade goes to a different downstream processor. Mixed fractions are processed further by specialized downstream facilities.",
    ],
    [
      "Comment les matières électroniques sont-elles triées et séparées?",
      "L’équipement est d’abord démantelé et séparé en cartes, disques, mémoire, processeurs, blocs d’alimentation, câbles, métaux et plastiques, et les supports de données sont mis de côté pour un traitement sécurisé. Les cartes et les composants sont ensuite triés par type et par catégorie, puisque chaque catégorie est acheminée vers un transformateur en aval différent. Les fractions mélangées sont traitées plus à fond par des installations spécialisées en aval.",
    ],
  ),
  bank(
    14,
    HUB,
    "general",
    [
      "Why should electronic waste be recycled instead of sent to landfill?",
      "Electronics contain metals that can be recovered and reused, and substances such as lead, mercury and some flame retardants that should not end up in landfill. Recycling keeps those materials in circulation, reduces the need for new mining and keeps hazardous components under control. For a business, a certified recycler also handles data-bearing devices securely and documents the process, which a general waste hauler does not.",
    ],
    [
      "Pourquoi recycler les déchets électroniques plutôt que de les envoyer à l’enfouissement?",
      "L’électronique contient des métaux qui peuvent être récupérés et réutilisés, ainsi que des substances comme le plomb, le mercure et certains ignifuges qui ne devraient pas se retrouver dans un lieu d’enfouissement. Le recyclage garde ces matières en circulation, réduit le besoin de nouvelles extractions minières et permet de contrôler les composants dangereux. Pour une entreprise, un recycleur certifié traite aussi les supports de données de façon sécuritaire et documente le processus, ce que ne fait pas un transporteur de déchets ordinaire.",
    ],
  ),
  bank(
    15,
    HUB,
    "general",
    [
      "What are the environmental benefits of electronics recycling?",
      "Recycling electronics recovers metals such as copper, aluminum, steel, gold and palladium, so less ore has to be mined and processed. It keeps hazardous substances out of landfill and extends the life of materials that have already been extracted, and producing metals from recycled material generally takes less energy than producing them from ore. If your organization needs information for its own environmental reporting, ask us what documentation we can provide.",
    ],
    [
      "Quels sont les bienfaits environnementaux du recyclage électronique?",
      "Le recyclage de l’électronique récupère des métaux comme le cuivre, l’aluminium, l’acier, l’or et le palladium, ce qui réduit la quantité de minerai à extraire et à traiter. Il garde les substances dangereuses hors des lieux d’enfouissement et prolonge la vie des matières déjà extraites. De plus, produire des métaux à partir de matières recyclées demande généralement moins d’énergie que de les produire à partir de minerai. Si votre organisation a besoin d’information pour ses propres rapports environnementaux, demandez-nous quelle documentation nous pouvons fournir.",
    ],
  ),
  bank(
    17,
    HUB,
    "general",
    [
      "What is the difference between e-waste recycling, electronic scrap purchasing and IT asset disposition?",
      "E-waste recycling is the service of collecting and processing end-of-life electronics responsibly. Electronic scrap purchasing is a transaction: eligible scrap with recoverable value, such as boards, memory and processors, is bought from the supplier. IT asset disposition (ITAD) is the managed retirement of an organization’s IT assets, with inventory, data security and documentation. Suntech offers all three for end-of-life equipment and does not resell or refurbish equipment. See [ITAD](/services/itad).",
    ],
    [
      "Quelle est la différence entre le recyclage des déchets électroniques, l’achat de rebuts électroniques et la disposition des actifs TI?",
      "Le recyclage des déchets électroniques est le service de collecte et de traitement responsable de l’électronique en fin de vie. L’achat de rebuts électroniques est une transaction : les rebuts admissibles ayant une valeur récupérable, comme les cartes, la mémoire et les processeurs, sont achetés au fournisseur. La disposition des actifs TI (ITAD) est le retrait encadré des actifs informatiques d’une organisation, avec inventaire, sécurité des données et documentation. Suntech offre les trois pour l’équipement en fin de vie et ne revend ni ne remet à neuf d’équipement. Voyez la [disposition des actifs TI](/services/itad).",
    ],
  ),
  bank(
    114,
    HUB,
    "general",
    [
      "Are printers, monitors and display equipment accepted?",
      "Yes, for recycling. Flat-panel monitors, printers, copiers and other office electronics can be included in a business recycling collection. CRT monitors and televisions are reviewed separately, so mention them in your request. Many printers and copiers store documents on an internal drive; tell us if yours do and the drives will be handled through our [data destruction process](/services/secure-data-destruction).",
    ],
    [
      "Les imprimantes, les écrans et l’équipement d’affichage sont-ils acceptés?",
      "Oui, pour le recyclage. Les écrans plats, les imprimantes, les photocopieurs et les autres appareils de bureau peuvent faire partie d’une collecte de recyclage pour entreprises. Les écrans et téléviseurs cathodiques font l’objet d’une évaluation distincte : mentionnez-les dans votre demande. Plusieurs imprimantes et photocopieurs conservent des documents sur un disque interne; dites-le-nous et ces disques seront traités selon notre [processus de destruction des données](/services/secure-data-destruction).",
    ],
  ),
  bank(
    145,
    HUB,
    "general",
    [
      "What happens to hazardous materials in electronic waste?",
      "Hazardous components such as batteries, CRT glass, mercury lamps and some capacitors are kept apart from general electronics and sent to processors authorized to handle them, under the requirements that apply to each material. That is why we ask you to declare batteries, CRT displays, lamps and mercury-containing devices before collection: they are reviewed separately and are not processed with the rest of the equipment.",
    ],
    [
      "Qu’arrive-t-il aux matières dangereuses contenues dans les déchets électroniques?",
      "Les composants dangereux, comme les batteries, le verre des tubes cathodiques, les lampes au mercure et certains condensateurs, sont tenus à l’écart de l’électronique ordinaire et envoyés à des transformateurs autorisés à les traiter, selon les exigences applicables à chaque matière. C’est pourquoi nous vous demandons de déclarer les batteries, les écrans cathodiques, les lampes et les appareils contenant du mercure avant la collecte : ils font l’objet d’une évaluation distincte et ne sont pas traités avec le reste de l’équipement.",
    ],
  ),
];
