/** Question bank B (selling electronic scrap) and related questions. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

const HUB = "hub:selling-electronic-scrap";

export const BANK_SELLING: FaqEntry[] = [
  bank(
    19,
    HUB,
    "selling",
    [
      "Where can I sell electronic scrap in Quebec?",
      "Suntech Recycle buys eligible electronic scrap at its R2v3 certified facility in Longueuil, on Montreal’s South Shore, and from businesses across Quebec. Small lots can be delivered after you contact us, and collection is free for businesses with 12 or more items, including outside Greater Montreal. Send photos and quantities through the [request form](/collection), choosing “Sell electronic scrap”, and we reply within one business day. See [electronic scrap buying](/services/electronic-scrap-buying).",
    ],
    [
      "Où vendre de la ferraille électronique au Québec?",
      "Suntech Recycle achète la ferraille électronique admissible à son usine certifiée R2v3 de Longueuil, sur la Rive-Sud de Montréal, et auprès d’entreprises de partout au Québec. Les petits lots peuvent être livrés après avoir communiqué avec nous, et la collecte est gratuite pour les entreprises à partir de 12 articles, y compris à l’extérieur du Grand Montréal. Envoyez des photos et les quantités au moyen du [formulaire de demande](/collection) en choisissant « Vente de rebuts électroniques »; nous répondons en un jour ouvrable. Voyez notre [service d’achat de rebuts électroniques](/services/electronic-scrap-buying).",
    ],
    {
      intent: "local",
      kw: {
        en: ["where to sell electronic scrap in Quebec", "electronic scrap buyer Quebec"],
        fr: ["où vendre de la ferraille électronique au Québec", "acheteur de ferraille électronique"],
      },
    },
  ),
  bank(
    [21, 24],
    HUB,
    "selling",
    [
      "Does Suntech buy scrap computer components such as motherboards, RAM and CPUs?",
      "Yes. We buy eligible scrap computer components, including [motherboards](/materials/scrap-motherboards), [RAM](/materials/scrap-ram), [CPUs](/materials/scrap-cpus), [expansion cards](/materials/expansion-cards), [power supplies](/materials/computer-power-supplies) and [hard drives](/materials/hard-drive-ssd-scrap). Components do not need to work. Each lot is quoted on material type, grade, quantity, composition and current market conditions, and keeping each type of component separate makes the quote clearer.",
    ],
    [
      "Suntech achète-t-elle des pièces informatiques au rebut comme les cartes mères, la RAM et les processeurs?",
      "Oui. Nous achetons les pièces informatiques au rebut admissibles, notamment les [cartes mères](/materials/scrap-motherboards), la [mémoire vive (RAM)](/materials/scrap-ram), les [processeurs](/materials/scrap-cpus), les [cartes d’extension](/materials/expansion-cards), les [blocs d’alimentation](/materials/computer-power-supplies) et les [disques durs](/materials/hard-drive-ssd-scrap). Les pièces n’ont pas besoin de fonctionner. Chaque lot fait l’objet d’une soumission selon le type de matière, la catégorie, la quantité, la composition et les conditions actuelles du marché; garder chaque type de pièce à part rend la soumission plus claire.",
    ],
    {
      kw: {
        en: ["sell scrap computer parts", "sell scrap motherboards RAM CPUs"],
        fr: ["vente de pièces informatiques usagées au rebut", "achat de matériel électronique au rebut"],
      },
    },
  ),
  bank(
    22,
    HUB,
    "selling",
    [
      "What types of electronic scrap have purchasing value?",
      "Scrap with a high concentration of recoverable metals usually has the most value: processors, memory, server and older computer motherboards, telecom and networking boards, and gold-plated connectors. Lower-grade boards, power supplies, cables and drives also have value, mainly from copper, aluminum and steel. Whether a specific lot has purchasing value depends on its type, grade, quantity and composition and on current market conditions, which is why every lot is quoted individually.",
    ],
    [
      "Quels types de rebuts électroniques ont une valeur d’achat?",
      "Les rebuts qui contiennent une forte concentration de métaux récupérables ont habituellement le plus de valeur : processeurs, mémoire, cartes mères de serveurs et d’ordinateurs plus anciens, cartes de télécommunication et de réseau, et connecteurs plaqués or. Les cartes de catégorie inférieure, les blocs d’alimentation, les câbles et les disques ont aussi une valeur, surtout pour le cuivre, l’aluminium et l’acier. La valeur d’un lot dépend de son type, de sa catégorie, de sa quantité, de sa composition et des conditions actuelles du marché; c’est pourquoi chaque lot fait l’objet d’une soumission individuelle.",
    ],
  ),
  bank(
    23,
    HUB,
    "selling",
    [
      "How do I sell scrap computer parts?",
      "Sort the parts by type if you can, then send photos and an approximate quantity through the [request form](/collection), choosing “Sell electronic scrap”. We review the material and send a quote. Once you accept it, you deliver the lot to our Longueuil facility, ship it, or we collect it, free for businesses with 12 or more items. The material is checked and graded when it arrives.",
    ],
    [
      "Comment vendre des pièces informatiques au rebut?",
      "Triez les pièces par type si possible, puis envoyez des photos et une quantité approximative au moyen du [formulaire de demande](/collection) en choisissant « Vente de rebuts électroniques ». Nous examinons les matières et vous envoyons une soumission. Une fois la soumission acceptée, vous livrez le lot à notre usine de Longueuil, vous l’expédiez ou nous le collectons, gratuitement pour les entreprises à partir de 12 articles. Les matières sont vérifiées et classées à leur arrivée.",
    ],
  ),
  bank(
    25,
    HUB,
    "selling",
    [
      "Does Suntech buy electronic scrap by the pound or kilogram?",
      "Many electronic scrap categories are valued by weight, while some items, such as processors, can also be counted by the piece. Each quote states how the lot is valued. We do not publish per-pound or per-kilogram rates, because scrap values change with commodity markets.",
    ],
    [
      "Suntech achète-t-elle les rebuts électroniques à la livre ou au kilogramme?",
      "Plusieurs catégories de rebuts électroniques sont évaluées au poids, tandis que certains articles, comme les processeurs, peuvent aussi être comptés à la pièce. Chaque soumission précise comment le lot est évalué. Nous ne publions pas de prix à la livre ou au kilogramme, puisque la valeur des rebuts varie selon les marchés des métaux.",
    ],
    {
      confirm:
        "How lots are valued and settled: by weight or by piece, in pounds or kilograms, and what the quote states. Answer withheld until confirmed.",
    },
  ),
  bank(
    28,
    HUB,
    "selling",
    [
      "Do different grades of electronic scrap have different values?",
      "Yes. Electronic scrap is sorted into grades, and each grade is valued differently. For circuit boards, high-grade boards with dense components and gold-plated connectors are valued above low-grade boards such as power supply and many consumer electronics boards. Memory, processors, cables and power supplies have their own grading. Your lot’s grade is confirmed when we inspect it; see [how circuit boards are graded](/materials/computer-circuit-boards).",
    ],
    [
      "Les différentes catégories de rebuts électroniques ont-elles des valeurs différentes?",
      "Oui. Les rebuts électroniques sont triés par catégorie, et chaque catégorie a sa propre valeur. Pour les cartes de circuits, les cartes de catégorie supérieure, denses en composants et munies de connecteurs plaqués or, valent plus que les cartes de catégorie inférieure comme les cartes de blocs d’alimentation et de nombreux appareils grand public. La mémoire, les processeurs, les câbles et les blocs d’alimentation ont leur propre classement. La catégorie de votre lot est confirmée à l’inspection; voyez [comment les cartes de circuits sont classées](/materials/computer-circuit-boards).",
    ],
  ),
  bank(
    31,
    HUB,
    "selling",
    [
      "Do you accept mixed electronic scrap?",
      "Yes. Mixed lots are accepted and graded as a whole or sorted into categories when we inspect them. Separating high-value items such as processors, memory and high-grade boards from low-grade material usually gives a clearer and often better quote. Tell us if the lot contains drives, batteries or other items that need separate handling.",
    ],
    [
      "Acceptez-vous les rebuts électroniques mélangés?",
      "Oui. Les lots mélangés sont acceptés et classés dans leur ensemble ou triés par catégorie à l’inspection. Séparer les articles de grande valeur, comme les processeurs, la mémoire et les cartes de catégorie supérieure, des matières de catégorie inférieure donne habituellement une soumission plus claire et souvent plus avantageuse. Dites-nous si le lot contient des disques, des batteries ou d’autres articles qui doivent être traités à part.",
    ],
  ),
  bank(
    34,
    HUB,
    "selling",
    [
      "Can I receive a quote before bringing in my materials?",
      "Yes, and we recommend it. Send the type of material, an approximate quantity and photos through the [request form](/collection), choosing “Sell electronic scrap”, or call (514) 808-4061. We reply within one business day. The final grade is confirmed when the material is inspected at our facility.",
    ],
    [
      "Puis-je obtenir une soumission avant d’apporter mes matières?",
      "Oui, et nous le recommandons. Envoyez le type de matière, une quantité approximative et des photos au moyen du [formulaire de demande](/collection) en choisissant « Vente de rebuts électroniques », ou appelez-nous au 514 808-4061. Nous répondons en un jour ouvrable. La catégorie finale est confirmée lors de l’inspection des matières à notre usine.",
    ],
  ),
  bank(
    35,
    HUB,
    "selling",
    [
      "Do scrap prices change over time?",
      "Yes. Electronic scrap values follow the markets for the metals recovered from it, such as copper, gold, silver and palladium, as well as downstream demand for each grade. That is why we do not publish fixed prices and quote each lot individually, based on current market conditions.",
    ],
    [
      "Les prix des rebuts varient-ils avec le temps?",
      "Oui. La valeur des rebuts électroniques suit les marchés des métaux qu’on en récupère, comme le cuivre, l’or, l’argent et le palladium, ainsi que la demande en aval pour chaque catégorie. C’est pourquoi nous ne publions pas de prix fixes et que chaque lot fait l’objet d’une soumission individuelle selon les conditions actuelles du marché.",
    ],
  ),
  bank(
    36,
    HUB,
    "selling",
    [
      "How can I arrange delivery or collection of electronic scrap?",
      "There are three options. You can deliver the lot to our facility at 2193 Rue de la Métropole in Longueuil, Monday to Friday from 8 a.m. to 5 p.m., after contacting us. We can collect it, free for businesses with 12 or more items, wherever we collect. Or you can ship it to us: smaller lots can be shipped securely and palletized lots travel by freight. Confirm the option with us before sending anything.",
    ],
    [
      "Comment organiser la livraison ou la collecte de rebuts électroniques?",
      "Trois options s’offrent à vous. Vous pouvez livrer le lot à notre usine du 2193, rue de la Métropole, à Longueuil, du lundi au vendredi de 8 h à 17 h, après avoir communiqué avec nous. Nous pouvons le collecter, gratuitement pour les entreprises à partir de 12 articles, partout où nous collectons. Vous pouvez aussi nous l’expédier : les petits lots peuvent être expédiés de façon sécuritaire et les lots sur palettes voyagent par transport de marchandises. Confirmez l’option avec nous avant tout envoi.",
    ],
  ),
  bank(
    37,
    HUB,
    "selling",
    [
      "What information should I provide when requesting a scrap quote?",
      "The type of material, an approximate quantity (pieces, boxes, pallets or weight), photos of the lot, whether components such as memory or processors are still installed, whether the lot contains drives or batteries, and where the material is located. For recurring volumes, add the expected frequency. You can attach up to three photos or an inventory file to the [request form](/collection).",
    ],
    [
      "Quels renseignements fournir pour obtenir une soumission pour des rebuts?",
      "Le type de matière, une quantité approximative (pièces, boîtes, palettes ou poids), des photos du lot, si des composants comme la mémoire ou les processeurs sont encore installés, si le lot contient des disques ou des batteries, et l’endroit où se trouvent les matières. Pour des volumes réguliers, ajoutez la fréquence prévue. Vous pouvez joindre jusqu’à trois photos ou un fichier d’inventaire au [formulaire de demande](/collection).",
    ],
  ),
  bank(
    38,
    HUB,
    "selling",
    [
      "Can I sell electronic scrap from a business liquidation or IT upgrade?",
      "Yes. Equipment retired in a liquidation, closure or IT refresh often includes scrap with recoverable value, such as boards, memory and processors. We assess the lot as scrap, not for resale, and handle any drives through our data destruction process. Collection is free for businesses with 12 or more items. Share an inventory or photos to get a quote.",
    ],
    [
      "Puis-je vendre des rebuts électroniques provenant d’une liquidation ou d’une mise à niveau TI?",
      "Oui. L’équipement retiré lors d’une liquidation, d’une fermeture ou d’un renouvellement informatique contient souvent des rebuts ayant une valeur récupérable, comme des cartes, de la mémoire et des processeurs. Nous évaluons le lot comme rebuts, et non pour la revente, et les disques sont traités selon notre processus de destruction des données. La collecte est gratuite pour les entreprises à partir de 12 articles. Transmettez-nous un inventaire ou des photos pour obtenir une soumission.",
    ],
  ),
  bank(
    116,
    HUB,
    "selling",
    [
      "How should different electronic scrap materials be separated?",
      "Keep each family in its own box or bag: processors; memory; high-grade boards such as server and computer motherboards; low-grade boards such as power supply boards; expansion cards; drives; power supplies; and cables. Remove batteries and keep them apart, and keep loose steel, aluminum and plastic out of board lots. Each family is graded differently, so separation makes grading clearer. See the preparation tips on each [material page](/materials).",
    ],
    [
      "Comment séparer les différentes matières de rebuts électroniques?",
      "Gardez chaque famille dans sa propre boîte ou son propre sac : processeurs; mémoire; cartes de catégorie supérieure comme les cartes mères de serveurs et d’ordinateurs; cartes de catégorie inférieure comme les cartes de blocs d’alimentation; cartes d’extension; disques; blocs d’alimentation; câbles. Retirez les batteries et gardez-les à part, et tenez l’acier, l’aluminium et le plastique en vrac à l’écart des lots de cartes. Chaque famille est classée différemment : la séparation rend le classement plus clair. Voyez les conseils de préparation sur chaque [page de matière](/materials).",
    ],
  ),
];
