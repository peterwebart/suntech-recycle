import type { MaterialEntry } from "@/content/types";

/**
 * Board and component scrap (brief 2 categories A, B, C, D, H).
 * Grading notes describe common market factors, not Suntech price tiers.
 * Never add prices, price per pound/kilogram or yield figures.
 */
export const MATERIALS_BOARDS: MaterialEntry[] = [
  /* ── Motherboards ──────────────────────────────────────────────────── */
  {
    slug: "scrap-motherboards",
    relatedMaterials: ["computer-circuit-boards", "scrap-cpus", "scrap-ram", "server-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "bulk-electronic-scrap-collection"],
    copy: {
      en: {
        h1: "Scrap motherboard buyers: sell computer and server motherboards",
        summary: "Desktop, server, laptop and industrial motherboards bought as scrap for material recovery.",
        intro: [
          "Suntech Recycle buys scrap motherboards from repair shops, IT companies, wholesalers, data centres and businesses across Canada. Desktop, server and laptop motherboards contain copper, gold-plated connectors and other recoverable materials, and eligible boards are purchased based on their grade and quantity.",
          "Boards are processed for downstream material recovery through our R2v3 certified process. We buy motherboards as scrap; we do not buy working boards for resale.",
        ],
        types: [
          "Desktop motherboards",
          "Server motherboards",
          "Laptop motherboards",
          "Industrial computer boards",
          "Mixed motherboard lots",
          "High-grade and low-grade board scrap",
        ],
        condition:
          "Motherboards are bought as scrap, so they do not need to work. Untested and non-working boards are fine. Boards with heavy physical damage, burn damage or missing components are assessed when the lot is graded.",
        preparation: [
          "Remove batteries (CMOS coin cells and laptop batteries) where it is safe to do so",
          "Separate server boards from desktop boards, and laptop boards from both",
          "Heatsinks, fans and plastic shrouds can be left on, but removing them usually improves the grade",
          "Leave CPUs and RAM installed or remove them and sell them separately; tell us which",
          "Pack in boxes or gaylords on a pallet; do not mix with cable or loose metal",
        ],
        suppliers: [
          "Computer repair shops and refurbishers",
          "IT companies and managed service providers",
          "Data centres retiring servers",
          "Electronics wholesalers with obsolete stock",
          "Businesses clearing computer storage rooms",
        ],
        valuation:
          "Motherboards are generally graded by board type and component density. Server boards and older boards with more gold-plated connectors tend to grade higher than modern desktop boards, while boards with heavy steel, aluminum or plastic attached grade lower until those parts are removed. Whether CPUs and memory are installed also affects the quote.",
        logistics:
          "Smaller quantities can be delivered to our facility in Longueuil during business hours; contact us first so we can confirm acceptance and receiving. Larger lots can be collected in Greater Montreal or shipped by freight from other provinces.",
        faqs: [
          { q: "Does Suntech buy scrap computer motherboards?", a: "Yes. We buy eligible scrap motherboards from desktops, servers, laptops and industrial computers. Each lot is quoted based on board type, grade and quantity." },
          { q: "Do you accept server motherboards?", a: "Yes. Server motherboards are accepted and are usually graded separately from desktop boards. Keeping them apart in your lot makes grading clearer." },
          { q: "Can laptop motherboards be sold as scrap?", a: "Yes. Laptop motherboards are accepted as scrap. Remove laptop batteries before shipping, and tell us whether the boards still have memory or processors attached." },
          { q: "What is the difference between high-grade and low-grade PCB scrap?", a: "In the e-scrap market, high-grade boards generally have a higher density of components and gold-plated connectors, such as server and older computer boards. Low-grade boards, such as power supply and many consumer electronics boards, have fewer of them. Grade is confirmed when we inspect your lot." },
          { q: "How should motherboard scrap be sorted?", a: "Sort by type: server, desktop and laptop boards separately. Remove batteries, and keep motherboards apart from cable, loose metal and power supplies." },
          { q: "Does motherboard condition affect valuation?", a: "Function does not matter for scrap, but physical condition can. Missing components, burn damage or heavy attachments such as heatsinks and shrouds can lower the grade." },
          { q: "Do you accept mixed circuit board lots?", a: "Yes. Mixed lots are accepted and graded as a whole, but separating boards by type usually gives a clearer and often better quote." },
          { q: "How do I sell bulk motherboard scrap?", a: "Send us photos and an estimate of quantity or weight. We quote the lot, then arrange delivery, collection or freight depending on volume and location." },
        ],
        seo: {
          title: "Scrap Motherboard Buyers | Sell Motherboards | Suntech Recycle",
          description: "Sell scrap motherboards: desktop, server, laptop and industrial boards. Graded and quoted per lot, delivery or collection from Longueuil, freight across Canada.",
        },
        keywords: {
          primary: "scrap motherboard buyers",
          secondary: ["sell scrap motherboards", "motherboard scrap", "server motherboard scrap", "computer board scrap buyers"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your scrap motherboards",
      },
      fr: {
        h1: "Achat de cartes mères comme rebuts : vendez vos cartes mères d’ordinateurs et de serveurs",
        summary: "Cartes mères d’ordinateurs de bureau, de serveurs, de portables et industrielles achetées comme rebuts en vue de la récupération des matières.",
        intro: [
          "Suntech Recycle achète les cartes mères comme rebuts auprès des ateliers de réparation, des entreprises TI, des grossistes, des centres de données et des entreprises de partout au Canada. Les cartes mères d’ordinateurs de bureau, de serveurs et de portables contiennent du cuivre, des connecteurs plaqués or et d’autres matières récupérables; les cartes admissibles sont achetées selon leur catégorie et leur quantité.",
          "Les cartes sont traitées en vue de la récupération des matières en aval, selon notre processus certifié R2v3. Nous achetons les cartes mères comme rebuts; nous n’achetons pas de cartes fonctionnelles pour la revente.",
        ],
        types: [
          "Cartes mères d’ordinateurs de bureau",
          "Cartes mères de serveurs",
          "Cartes mères de portables",
          "Cartes d’ordinateurs industriels",
          "Lots mixtes de cartes mères",
          "Cartes de haute et de basse catégorie",
        ],
        condition:
          "Les cartes mères sont achetées comme rebuts : elles n’ont pas besoin de fonctionner. Les cartes non testées ou défectueuses sont acceptées. Les cartes très endommagées, brûlées ou auxquelles il manque des composants sont évaluées lors du classement du lot.",
        preparation: [
          "Retirez les piles (piles boutons CMOS et batteries de portables) lorsque c’est sécuritaire",
          "Séparez les cartes de serveurs des cartes d’ordinateurs de bureau, et les cartes de portables des deux autres",
          "Les dissipateurs, ventilateurs et carénages peuvent rester, mais les retirer améliore généralement la catégorie",
          "Laissez les processeurs et la mémoire en place ou retirez-les pour les vendre à part; précisez votre choix",
          "Emballez dans des boîtes ou des boîtes gaylord sur palette, sans mélanger avec des câbles ou du métal en vrac",
        ],
        suppliers: [
          "Les ateliers de réparation et de remise en état d’ordinateurs",
          "Les entreprises TI et les fournisseurs de services gérés",
          "Les centres de données qui retirent des serveurs",
          "Les grossistes en électronique qui ont du stock désuet",
          "Les entreprises qui vident leurs salles d’entreposage informatique",
        ],
        valuation:
          "Les cartes mères sont généralement classées selon le type de carte et la densité des composants. Les cartes de serveurs et les cartes plus anciennes, qui comptent plus de connecteurs plaqués or, se classent habituellement plus haut que les cartes récentes d’ordinateurs de bureau, tandis que les cartes auxquelles beaucoup d’acier, d’aluminium ou de plastique est fixé se classent plus bas tant que ces pièces ne sont pas retirées. La présence de processeurs et de mémoire influe aussi sur la soumission.",
        logistics:
          "Les petites quantités peuvent être livrées à notre usine de Longueuil pendant les heures d’ouverture; communiquez d’abord avec nous pour confirmer l’acceptation et la réception. Les lots importants peuvent être collectés dans le Grand Montréal ou expédiés par transporteur depuis les autres provinces.",
        faqs: [
          { q: "Suntech achète-t-elle les cartes mères d’ordinateurs comme rebuts?", a: "Oui. Nous achetons les cartes mères admissibles d’ordinateurs de bureau, de serveurs, de portables et d’ordinateurs industriels. Chaque lot fait l’objet d’une soumission selon le type de carte, la catégorie et la quantité." },
          { q: "Acceptez-vous les cartes mères de serveurs?", a: "Oui. Les cartes mères de serveurs sont acceptées et sont généralement classées à part des cartes d’ordinateurs de bureau. Les garder séparées dans votre lot rend le classement plus clair." },
          { q: "Les cartes mères de portables peuvent-elles être vendues comme rebuts?", a: "Oui. Les cartes mères de portables sont acceptées comme rebuts. Retirez les batteries avant l’envoi et précisez si les cartes ont encore leur mémoire ou leur processeur." },
          { q: "Quelle est la différence entre les rebuts de circuits imprimés de haute et de basse catégorie?", a: "Sur le marché des rebuts électroniques, les cartes de haute catégorie présentent généralement une plus grande densité de composants et de connecteurs plaqués or, comme les cartes de serveurs et les anciennes cartes d’ordinateurs. Les cartes de basse catégorie, comme celles des blocs d’alimentation et de nombreux appareils grand public, en ont moins. La catégorie est confirmée à l’inspection de votre lot." },
          { q: "Comment trier les rebuts de cartes mères?", a: "Triez par type : cartes de serveurs, d’ordinateurs de bureau et de portables séparément. Retirez les piles et gardez les cartes mères à l’écart des câbles, du métal en vrac et des blocs d’alimentation." },
          { q: "L’état de la carte mère influe-t-il sur sa valeur?", a: "Le fonctionnement importe peu pour des rebuts, mais l’état physique peut compter. Des composants manquants, des traces de brûlure ou des pièces lourdes comme les dissipateurs et les carénages peuvent faire baisser la catégorie." },
          { q: "Acceptez-vous les lots mixtes de cartes électroniques?", a: "Oui. Les lots mixtes sont acceptés et classés dans leur ensemble, mais séparer les cartes par type donne une soumission plus claire et souvent meilleure." },
          { q: "Comment vendre des cartes mères en vrac?", a: "Envoyez-nous des photos et une estimation de la quantité ou du poids. Nous faisons une soumission pour le lot, puis organisons la livraison, la collecte ou le transport selon le volume et l’emplacement." },
        ],
        seo: {
          title: "Achat de cartes mères comme rebuts | Suntech Recycle",
          description: "Vendez vos cartes mères comme rebuts : ordinateurs de bureau, serveurs, portables et cartes industrielles. Soumission par lot, livraison ou collecte.",
        },
        keywords: {
          primary: "achat de cartes mères rebuts",
          secondary: ["vendre cartes mères", "rebuts de cartes mères", "acheteur cartes électroniques"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos cartes mères",
      },
    },
  },

  /* ── Printed circuit boards ────────────────────────────────────────── */
  {
    slug: "computer-circuit-boards",
    relatedMaterials: ["scrap-motherboards", "expansion-cards", "telecom-electronic-scrap", "networking-equipment-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "bulk-electronic-scrap-collection"],
    copy: {
      en: {
        h1: "Circuit board (PCB) scrap buyers",
        summary: "Computer, server, telecom, networking, industrial and power supply boards bought as scrap, graded by type.",
        intro: [
          "Printed circuit boards are the most valuable part of most electronic scrap. Suntech Recycle buys eligible circuit board scrap of all kinds, from computer and server boards to telecom, networking, industrial control and power supply boards.",
          "Boards are graded by type, sorted at our facility and sent to qualified downstream processors and refiners for material recovery under our R2v3 certified process.",
        ],
        types: [
          "Computer motherboards",
          "Server boards",
          "Laptop boards",
          "Telecom boards",
          "Networking boards",
          "Industrial control boards",
          "Power supply boards",
          "Consumer electronics boards",
          "Mixed PCB scrap",
          "High-grade and low-grade PCB scrap",
        ],
        condition:
          "Boards do not need to work. Populated boards with their components in place are expected. Boards with heavy attachments, such as large heatsinks or steel brackets, are accepted but graded according to the attached material.",
        preparation: [
          "Sort boards by family where you can: computer, server, telecom, networking, industrial, power supply",
          "Remove batteries, large capacitor banks from power equipment and any loose hardware",
          "Strip plastic housings and steel enclosures from the boards if practical",
          "Keep boards dry and pack them in boxes or gaylords on a pallet",
          "Label mixed boxes as mixed so they are graded as a mixed lot",
        ],
        suppliers: [
          "Electronics recyclers and repair shops",
          "Telecom and network service providers",
          "Manufacturers with rejected or obsolete boards",
          "Industrial maintenance teams replacing control boards",
          "Data centres and IT companies",
        ],
        valuation:
          "Circuit boards are commonly divided into high, medium and low grades. High-grade boards tend to have dense components and gold-plated connectors; low-grade boards, such as power supply and many consumer boards, carry fewer precious-metal-bearing parts and more bulk material. Your lot is graded on inspection, and sorting by board family before sale usually improves the result.",
        logistics:
          "Deliver smaller quantities to our Longueuil facility after confirming with us, or request collection in Greater Montreal. Palletized lots from other provinces can be shipped by freight.",
        faqs: [
          { q: "What circuit boards does Suntech buy?", a: "We buy eligible computer, server, laptop, telecom, networking, industrial control, power supply and consumer electronics boards, as well as mixed PCB lots." },
          { q: "How is PCB scrap graded?", a: "Boards are generally graded by type, component density and the amount of gold-plated connectors and other precious-metal-bearing parts. The grade of your lot is confirmed when we inspect it." },
          { q: "Do I need to remove components from the boards?", a: "No. Leave chips, connectors and other components on the boards, since they are part of what is graded. Do remove batteries, and removing heavy non-board material such as steel brackets, large heatsinks, fans and plastic housings usually improves the grade." },
          { q: "Do you buy low-grade boards?", a: "Yes. Low-grade boards such as power supply and many consumer electronics boards are accepted and quoted according to their grade." },
          { q: "Should I sort boards before selling them?", a: "Sorting by board family usually gives a clearer and often better quote than a mixed lot. If sorting is not practical, mixed lots are still accepted." },
          { q: "What happens to circuit boards after you buy them?", a: "Boards are sorted and graded at our facility and sent to qualified downstream processors and refiners, who recover copper, precious metals and other materials." },
          { q: "Can you collect PCB scrap from outside Quebec?", a: "Yes. Palletized lots from other provinces are collected by freight, free for businesses with 12 or more items." },
        ],
        seo: {
          title: "PCB Scrap Buyers | Sell Circuit Board Scrap | Suntech Recycle",
          description: "Sell circuit board scrap: computer, server, telecom, networking, industrial and power supply boards. Graded per lot, delivered or collected.",
        },
        keywords: {
          primary: "PCB scrap buyers",
          secondary: ["circuit board scrap", "computer circuit board recycling", "sell circuit boards", "high grade PCB scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your circuit board scrap",
      },
      fr: {
        h1: "Achat de rebuts de cartes de circuits imprimés",
        summary: "Cartes d’ordinateurs, de serveurs, de télécommunications, de réseau, industrielles et de blocs d’alimentation achetées comme rebuts, classées par type.",
        intro: [
          "Les cartes de circuits imprimés sont la partie la plus précieuse de la plupart des rebuts électroniques. Suntech Recycle achète les rebuts de cartes admissibles de toutes sortes, des cartes d’ordinateurs et de serveurs aux cartes de télécommunications, de réseau, de commande industrielle et de blocs d’alimentation.",
          "Les cartes sont classées par type, triées à notre usine et acheminées vers des transformateurs et des affineurs qualifiés pour la récupération des matières, selon notre processus certifié R2v3.",
        ],
        types: [
          "Cartes mères d’ordinateurs",
          "Cartes de serveurs",
          "Cartes de portables",
          "Cartes de télécommunications",
          "Cartes réseau",
          "Cartes de commande industrielle",
          "Cartes de blocs d’alimentation",
          "Cartes d’appareils grand public",
          "Rebuts de circuits imprimés mixtes",
          "Rebuts de circuits imprimés de haute et de basse catégorie",
        ],
        condition:
          "Les cartes n’ont pas besoin de fonctionner. Elles doivent être garnies de leurs composants. Les cartes avec des pièces lourdes, comme de gros dissipateurs ou des supports en acier, sont acceptées mais classées selon la matière qui y est fixée.",
        preparation: [
          "Triez les cartes par famille si possible : ordinateurs, serveurs, télécommunications, réseau, industrielles, blocs d’alimentation",
          "Retirez les batteries, les blocs de condensateurs de l’équipement électrique et la quincaillerie en vrac",
          "Enlevez les boîtiers en plastique et en acier des cartes lorsque c’est pratique",
          "Gardez les cartes au sec et emballez-les dans des boîtes ou des boîtes gaylord sur palette",
          "Identifiez les boîtes mixtes comme telles pour qu’elles soient classées en lot mixte",
        ],
        suppliers: [
          "Les recycleurs d’électronique et les ateliers de réparation",
          "Les fournisseurs de services de télécommunications et de réseau",
          "Les fabricants qui ont des cartes rejetées ou désuètes",
          "Les équipes d’entretien industriel qui remplacent des cartes de commande",
          "Les centres de données et les entreprises TI",
        ],
        valuation:
          "Les cartes de circuits imprimés sont couramment réparties en catégories haute, moyenne et basse. Les cartes de haute catégorie présentent généralement des composants denses et des connecteurs plaqués or; celles de basse catégorie, comme les cartes de blocs d’alimentation et de nombreux appareils grand public, comptent moins de pièces contenant des métaux précieux et plus de matière en vrac. Votre lot est classé à l’inspection, et un tri par famille avant la vente améliore généralement le résultat.",
        logistics:
          "Livrez les petites quantités à notre usine de Longueuil après en avoir convenu avec nous, ou demandez une collecte dans le Grand Montréal. Les lots sur palettes des autres provinces peuvent être expédiés par transporteur.",
        faqs: [
          { q: "Quelles cartes de circuits imprimés Suntech achète-t-elle?", a: "Nous achetons les cartes admissibles d’ordinateurs, de serveurs, de portables, de télécommunications, de réseau, de commande industrielle, de blocs d’alimentation et d’appareils grand public, ainsi que les lots mixtes." },
          { q: "Comment les rebuts de circuits imprimés sont-ils classés?", a: "Les cartes sont généralement classées selon leur type, la densité des composants et la quantité de connecteurs plaqués or et d’autres pièces contenant des métaux précieux. La catégorie de votre lot est confirmée à l’inspection." },
          { q: "Dois-je retirer les composants des cartes?", a: "Non. Laissez les puces, les connecteurs et les autres composants sur les cartes, puisqu’ils font partie de ce qui est classé. Retirez toutefois les batteries; enlever les matières lourdes qui ne font pas partie de la carte, comme les supports en acier, les gros dissipateurs, les ventilateurs et les boîtiers en plastique, améliore généralement la catégorie." },
          { q: "Achetez-vous les cartes de basse catégorie?", a: "Oui. Les cartes de basse catégorie, comme celles des blocs d’alimentation et de nombreux appareils grand public, sont acceptées et font l’objet d’une soumission selon leur catégorie." },
          { q: "Dois-je trier les cartes avant de les vendre?", a: "Un tri par famille de cartes donne généralement une soumission plus claire et souvent meilleure qu’un lot mixte. Si le tri n’est pas pratique, les lots mixtes sont tout de même acceptés." },
          { q: "Que deviennent les cartes après leur achat?", a: "Les cartes sont triées et classées à notre usine, puis acheminées vers des transformateurs et des affineurs qualifiés, qui récupèrent le cuivre, les métaux précieux et les autres matières." },
          { q: "Pouvez-vous collecter des rebuts de circuits imprimés à l’extérieur du Québec?", a: "Oui. Les lots sur palettes des autres provinces sont collectés par transporteur, gratuitement pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Achat de rebuts de circuits imprimés | Suntech Recycle",
          description: "Vendez vos rebuts de cartes de circuits imprimés : ordinateurs, serveurs, télécommunications, réseau et cartes industrielles. Soumission par lot.",
        },
        keywords: {
          primary: "achat de circuits imprimés rebuts",
          secondary: ["rebuts de cartes électroniques", "recyclage cartes de circuits imprimés", "vendre cartes électroniques"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos cartes de circuits imprimés",
      },
    },
  },

  /* ── Expansion cards ───────────────────────────────────────────────── */
  {
    slug: "expansion-cards",
    relatedMaterials: ["scrap-motherboards", "computer-circuit-boards", "server-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery"],
    copy: {
      en: {
        h1: "Expansion card and graphics card scrap buyers",
        summary: "Graphics cards, network cards, RAID and storage controllers, I/O and industrial control cards bought as scrap.",
        intro: [
          "Expansion cards are circuit boards with gold-plated edge connectors, and they turn up in every computer and server refresh. Suntech Recycle buys eligible scrap expansion cards, including graphics cards, network interface cards, RAID and storage controllers, I/O cards and industrial control boards.",
          "Cards are graded, separated from attached metal and fans, and sent for material recovery under our R2v3 certified process. We buy cards as scrap, not working cards for resale.",
        ],
        types: [
          "Graphics cards",
          "GPU boards",
          "Network interface cards (NICs)",
          "RAID controller cards",
          "Storage controller cards",
          "Industrial control boards",
          "I/O cards",
          "Other expansion boards",
        ],
        condition:
          "Cards do not need to work. Untested and non-working cards are accepted as scrap. Cards are graded with or without their coolers and brackets; tell us which applies to your lot.",
        preparation: [
          "Keep graphics cards apart from smaller cards such as NICs and controllers",
          "Removing large plastic shrouds and fans from graphics cards usually improves the grade",
          "Remove any batteries from RAID controller cache modules",
          "Pack cards flat in boxes so edge connectors are not damaged",
        ],
        suppliers: [
          "Computer repair shops and system builders",
          "IT companies and data centres",
          "Electronics wholesalers",
          "Industrial maintenance teams",
        ],
        valuation:
          "Cards are generally graded by type and by the amount of board compared with attached metal and plastic. Graphics cards with heavy coolers carry a lot of aluminum and copper alongside the board itself; network and controller cards are mostly board. Your lot is graded on inspection.",
        logistics:
          "Deliver smaller quantities to our Longueuil facility after confirming with us, or include cards in a collection in Greater Montreal. Larger lots from other provinces can be shipped by freight.",
        faqs: [
          { q: "Do you buy scrap graphics cards?", a: "Yes. We buy eligible scrap graphics cards and GPU boards. Tell us whether the coolers are still attached, since that affects grading." },
          { q: "Do you accept network cards and RAID controllers?", a: "Yes. Network interface cards, RAID controllers, storage controllers and I/O cards are accepted as scrap." },
          { q: "Do the cards need to work?", a: "No. Expansion cards are bought as scrap, so untested and non-working cards are accepted." },
          { q: "Should I remove the fan and heatsink from graphics cards?", a: "It is not required, but removing plastic shrouds and fans usually improves the grade. Heavy metal coolers can be sold with the cards or separately; let us know." },
          { q: "Can I sell cards mixed with motherboards?", a: "You can, but keeping cards separate from motherboards usually gives a clearer quote for both." },
          { q: "Do you buy working GPUs for resale?", a: "No. Suntech buys expansion cards as scrap for material recovery and does not purchase working cards for resale." },
        ],
        seo: {
          title: "Scrap Graphics Card & Expansion Card Buyers | Suntech Recycle",
          description: "Sell scrap graphics cards, GPU boards, network cards, RAID and storage controllers and I/O cards. Graded and quoted per lot by Suntech Recycle, Longueuil.",
        },
        keywords: {
          primary: "scrap graphics card buyers",
          secondary: ["expansion card scrap", "sell scrap GPUs", "RAID controller scrap", "network card scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your scrap cards",
      },
      fr: {
        h1: "Achat de cartes d’extension et de cartes graphiques comme rebuts",
        summary: "Cartes graphiques, cartes réseau, contrôleurs RAID et de stockage, cartes d’entrée-sortie et de commande industrielle achetés comme rebuts.",
        intro: [
          "Les cartes d’extension sont des cartes électroniques munies de connecteurs plaqués or, et on en trouve dans chaque renouvellement d’ordinateurs et de serveurs. Suntech Recycle achète les cartes d’extension admissibles comme rebuts, dont les cartes graphiques, les cartes réseau, les contrôleurs RAID et de stockage, les cartes d’entrée-sortie et les cartes de commande industrielle.",
          "Les cartes sont classées, séparées du métal et des ventilateurs qui y sont fixés, puis acheminées vers la récupération des matières selon notre processus certifié R2v3. Nous achetons les cartes comme rebuts, pas des cartes fonctionnelles destinées à la revente.",
        ],
        types: [
          "Cartes graphiques",
          "Cartes GPU",
          "Cartes réseau (NIC)",
          "Cartes contrôleurs RAID",
          "Cartes contrôleurs de stockage",
          "Cartes de commande industrielle",
          "Cartes d’entrée-sortie",
          "Autres cartes d’extension",
        ],
        condition:
          "Les cartes n’ont pas besoin de fonctionner. Les cartes non testées ou défectueuses sont acceptées comme rebuts. Les cartes sont classées avec ou sans leur refroidisseur et leur support; précisez ce qu’il en est pour votre lot.",
        preparation: [
          "Gardez les cartes graphiques à part des petites cartes comme les cartes réseau et les contrôleurs",
          "Retirer les carénages en plastique et les ventilateurs des cartes graphiques améliore généralement la catégorie",
          "Retirez les batteries des modules de cache des contrôleurs RAID",
          "Emballez les cartes à plat dans des boîtes pour ne pas abîmer les connecteurs",
        ],
        suppliers: [
          "Les ateliers de réparation et les assembleurs d’ordinateurs",
          "Les entreprises TI et les centres de données",
          "Les grossistes en électronique",
          "Les équipes d’entretien industriel",
        ],
        valuation:
          "Les cartes sont généralement classées selon leur type et la proportion de carte par rapport au métal et au plastique fixés. Les cartes graphiques à gros refroidisseur contiennent beaucoup d’aluminium et de cuivre en plus de la carte elle-même; les cartes réseau et les contrôleurs sont surtout constitués de carte. Votre lot est classé à l’inspection.",
        logistics:
          "Livrez les petites quantités à notre usine de Longueuil après en avoir convenu avec nous, ou incluez les cartes dans une collecte dans le Grand Montréal. Les lots importants des autres provinces peuvent être expédiés par transporteur.",
        faqs: [
          { q: "Achetez-vous les cartes graphiques comme rebuts?", a: "Oui. Nous achetons les cartes graphiques et les cartes GPU admissibles comme rebuts. Précisez si les refroidisseurs sont encore en place, puisque cela influe sur le classement." },
          { q: "Acceptez-vous les cartes réseau et les contrôleurs RAID?", a: "Oui. Les cartes réseau, les contrôleurs RAID et de stockage et les cartes d’entrée-sortie sont acceptés comme rebuts." },
          { q: "Les cartes doivent-elles fonctionner?", a: "Non. Les cartes d’extension sont achetées comme rebuts : les cartes non testées ou défectueuses sont acceptées." },
          { q: "Dois-je retirer le ventilateur et le dissipateur des cartes graphiques?", a: "Ce n’est pas obligatoire, mais retirer les carénages en plastique et les ventilateurs améliore généralement la catégorie. Les refroidisseurs métalliques lourds peuvent être vendus avec les cartes ou à part; dites-le-nous." },
          { q: "Puis-je vendre les cartes avec les cartes mères?", a: "Oui, mais garder les cartes à part des cartes mères donne généralement une soumission plus claire pour les deux." },
          { q: "Achetez-vous des cartes graphiques fonctionnelles pour la revente?", a: "Non. Suntech achète les cartes d’extension comme rebuts en vue de la récupération des matières et n’achète pas de cartes fonctionnelles pour la revente." },
        ],
        seo: {
          title: "Rebuts de cartes graphiques et d’extension | Suntech Recycle",
          description: "Vendez vos cartes graphiques, cartes GPU, cartes réseau, contrôleurs RAID et de stockage et cartes d’entrée-sortie comme rebuts. Soumission par lot.",
        },
        keywords: {
          primary: "achat cartes graphiques rebuts",
          secondary: ["rebuts de cartes d’extension", "vendre cartes graphiques usagées rebuts", "rebuts contrôleurs RAID"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos cartes",
      },
    },
  },

  /* ── CPUs ──────────────────────────────────────────────────────────── */
  {
    slug: "scrap-cpus",
    relatedMaterials: ["scrap-ram", "scrap-motherboards", "server-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "bulk-electronic-scrap-collection"],
    copy: {
      en: {
        h1: "Scrap CPU buyers: ceramic, gold-cap and server processors",
        summary: "Ceramic, gold-cap, fiber, pin-type, contact-type and server processors bought as scrap.",
        intro: [
          "Processors are small, but they are among the most sought-after electronic scrap. Suntech Recycle buys scrap CPUs from repair shops, IT companies, data centres and wholesalers, from older ceramic and gold-cap processors to modern desktop and server CPUs.",
          "CPUs are sorted by type and sent for material recovery through our R2v3 certified process. We buy processors as scrap; we do not purchase working CPUs for resale.",
        ],
        types: [
          "Ceramic CPUs",
          "Gold-cap CPUs",
          "Fiber CPUs",
          "Pin-type processors",
          "Contact-type processors",
          "Server CPUs",
          "Mixed CPU scrap",
        ],
        condition:
          "Processors are bought as scrap, so they do not need to work. Bent pins and untested CPUs are fine. CPUs with heatsinks attached, or cracked and broken processors, are assessed during grading.",
        preparation: [
          "Remove heatsinks and fans from the processors",
          "Sort ceramic and gold-cap processors apart from fiber processors",
          "Keep server CPUs separate from desktop and laptop CPUs",
          "Ship CPUs in sturdy, closed containers; do not mix them with boards or loose metal",
          "Tell us if CPUs are still installed on motherboards so the lot can be graded correctly",
        ],
        suppliers: [
          "Computer repair shops",
          "Data centres and hosting providers",
          "IT companies and ITAD providers",
          "Electronics wholesalers and collectors",
        ],
        valuation:
          "In the e-scrap market, CPUs are generally classified by package and generation. Ceramic and gold-cap processors, often older models, tend to carry more recoverable gold than fiber (organic substrate) processors. Server CPUs are usually graded on their own. Classification is confirmed when we inspect your lot.",
        logistics:
          "CPUs are compact and are often delivered to our Longueuil facility or shipped securely. Contact us first so we can confirm the quote and receiving. Larger lots can be collected in Greater Montreal.",
        faqs: [
          { q: "Does Suntech purchase scrap CPUs?", a: "Yes. We buy eligible scrap processors, including ceramic, gold-cap, fiber, pin-type, contact-type and server CPUs. Each lot is quoted individually." },
          { q: "What types of CPU scrap are accepted?", a: "Ceramic CPUs, gold-cap CPUs, fiber CPUs, pin-type and contact-type processors, server CPUs and mixed CPU lots." },
          { q: "Are ceramic and fiber processors treated differently?", a: "Yes. Ceramic and gold-cap processors are generally graded separately from fiber processors, because they usually contain more recoverable precious metals. Sorting them before sale makes grading clearer." },
          { q: "Do you accept server processor scrap?", a: "Yes. Server CPUs are accepted and are usually graded as their own category." },
          { q: "How is CPU scrap classified?", a: "Mainly by package type (ceramic, gold-cap or fiber), by contact type (pin or contact) and by family, such as server or desktop. We confirm the classification when we inspect the lot." },
          { q: "Does processor condition affect scrap valuation?", a: "Function does not matter for scrap and bent pins are fine. Attached heatsinks and cracked or broken processors can affect grading." },
          { q: "How should CPUs be prepared for collection?", a: "Remove heatsinks, sort by type, and ship in closed, sturdy containers. Keep CPUs apart from boards and loose metal." },
          { q: "Can businesses sell bulk CPU scrap?", a: "Yes. Send us an estimate of the quantity and photos of a sample. We quote the lot and confirm delivery, shipping or collection." },
        ],
        seo: {
          title: "Sell Scrap CPUs: Ceramic, Gold-Cap & Server | Suntech Recycle",
          description: "Sell scrap CPUs: ceramic, gold-cap, fiber, pin-type, contact-type and server processors. Sorted, graded and quoted per lot by Suntech Recycle in Longueuil.",
        },
        keywords: {
          primary: "scrap CPU buyers",
          secondary: ["sell scrap CPUs", "ceramic CPU scrap", "gold cap CPU scrap", "server CPU scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your scrap CPUs",
      },
      fr: {
        h1: "Achat de processeurs comme rebuts : céramiques, à capot doré et de serveurs",
        summary: "Processeurs en céramique, à capot doré, en fibre, à broches, à contacts et de serveurs achetés comme rebuts.",
        intro: [
          "Les processeurs sont petits, mais ils comptent parmi les rebuts électroniques les plus recherchés. Suntech Recycle achète les processeurs comme rebuts auprès des ateliers de réparation, des entreprises TI, des centres de données et des grossistes, des anciens processeurs en céramique et à capot doré aux processeurs récents d’ordinateurs de bureau et de serveurs.",
          "Les processeurs sont triés par type et acheminés vers la récupération des matières selon notre processus certifié R2v3. Nous achetons les processeurs comme rebuts; nous n’achetons pas de processeurs fonctionnels pour la revente.",
        ],
        types: [
          "Processeurs en céramique",
          "Processeurs à capot doré",
          "Processeurs en fibre",
          "Processeurs à broches",
          "Processeurs à contacts",
          "Processeurs de serveurs",
          "Lots mixtes de processeurs",
        ],
        condition:
          "Les processeurs sont achetés comme rebuts : ils n’ont pas besoin de fonctionner. Les broches pliées et les processeurs non testés sont acceptés. Les processeurs munis de leur dissipateur, fissurés ou brisés sont évalués lors du classement.",
        preparation: [
          "Retirez les dissipateurs et les ventilateurs des processeurs",
          "Séparez les processeurs en céramique et à capot doré des processeurs en fibre",
          "Gardez les processeurs de serveurs à part de ceux d’ordinateurs de bureau et de portables",
          "Expédiez les processeurs dans des contenants solides et fermés, sans les mélanger avec des cartes ou du métal en vrac",
          "Indiquez-nous si les processeurs sont encore installés sur les cartes mères pour que le lot soit classé correctement",
        ],
        suppliers: [
          "Les ateliers de réparation d’ordinateurs",
          "Les centres de données et les hébergeurs",
          "Les entreprises TI et les fournisseurs d’ITAD",
          "Les grossistes et les collecteurs d’électronique",
        ],
        valuation:
          "Sur le marché des rebuts électroniques, les processeurs sont généralement classés selon leur boîtier et leur génération. Les processeurs en céramique et à capot doré, souvent plus anciens, contiennent habituellement plus d’or récupérable que les processeurs en fibre (substrat organique). Les processeurs de serveurs sont généralement classés à part. Le classement est confirmé à l’inspection de votre lot.",
        logistics:
          "Les processeurs sont compacts et sont souvent livrés à notre usine de Longueuil ou expédiés de façon sécurisée. Communiquez d’abord avec nous pour confirmer la soumission et la réception. Les lots importants peuvent être collectés dans le Grand Montréal.",
        faqs: [
          { q: "Suntech achète-t-elle les processeurs comme rebuts?", a: "Oui. Nous achetons les processeurs admissibles comme rebuts, dont les processeurs en céramique, à capot doré, en fibre, à broches, à contacts et de serveurs. Chaque lot fait l’objet d’une soumission." },
          { q: "Quels types de processeurs acceptez-vous?", a: "Les processeurs en céramique, à capot doré et en fibre, les processeurs à broches et à contacts, les processeurs de serveurs et les lots mixtes." },
          { q: "Les processeurs en céramique et en fibre sont-ils traités différemment?", a: "Oui. Les processeurs en céramique et à capot doré sont généralement classés à part des processeurs en fibre, car ils contiennent habituellement plus de métaux précieux récupérables. Les trier avant la vente rend le classement plus clair." },
          { q: "Acceptez-vous les processeurs de serveurs?", a: "Oui. Les processeurs de serveurs sont acceptés et forment généralement une catégorie distincte." },
          { q: "Comment les processeurs sont-ils classés?", a: "Principalement selon le type de boîtier (céramique, capot doré ou fibre), le type de contact (broches ou contacts) et la famille, comme serveur ou ordinateur de bureau. Nous confirmons le classement à l’inspection du lot." },
          { q: "L’état du processeur influe-t-il sur sa valeur?", a: "Le fonctionnement importe peu pour des rebuts et les broches pliées sont acceptées. Un dissipateur encore fixé ou un processeur fissuré ou brisé peut influer sur le classement." },
          { q: "Comment préparer les processeurs pour la collecte?", a: "Retirez les dissipateurs, triez par type et expédiez dans des contenants solides et fermés. Gardez les processeurs à l’écart des cartes et du métal en vrac." },
          { q: "Une entreprise peut-elle vendre des processeurs en vrac?", a: "Oui. Envoyez-nous une estimation de la quantité et des photos d’un échantillon. Nous faisons une soumission pour le lot et confirmons la livraison, l’expédition ou la collecte." },
        ],
        seo: {
          title: "Achat de processeurs comme rebuts | Suntech Recycle",
          description: "Vendez vos processeurs comme rebuts : céramiques, à capot doré, en fibre, à broches, à contacts et de serveurs. Triés et soumissionnés par lot.",
        },
        keywords: {
          primary: "achat de processeurs rebuts",
          secondary: ["vendre processeurs rebuts", "processeurs céramique rebuts", "rebuts de processeurs serveurs"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos processeurs",
      },
    },
  },

  /* ── RAM ───────────────────────────────────────────────────────────── */
  {
    slug: "scrap-ram",
    relatedMaterials: ["scrap-cpus", "scrap-motherboards", "server-scrap", "laptop-electronic-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "bulk-electronic-scrap-collection"],
    copy: {
      en: {
        h1: "Scrap RAM buyers: we buy DDR3, DDR4 and DDR5 memory",
        summary: "Desktop, laptop and server memory modules of every generation bought as scrap.",
        intro: [
          "Suntech Recycle purchases eligible scrap computer memory and server RAM for responsible recycling and material recovery. Every computer, laptop and server refresh produces memory modules, and their gold-plated contacts and memory chips make them a valuable form of electronic scrap.",
          "We buy memory from every generation, from DDR and DDR2 through DDR5, in desktop, laptop and server formats. Modules are bought as scrap for material recovery, not as working memory for resale.",
        ],
        types: [
          "DDR",
          "DDR2",
          "DDR3",
          "DDR4",
          "DDR5",
          "Desktop DIMM",
          "Server RDIMM",
          "Server LRDIMM",
          "ECC memory",
          "Laptop SO-DIMM",
          "Mixed memory scrap",
        ],
        condition:
          "Memory is bought as scrap, so modules do not need to be tested or working. Modules with heat spreaders are accepted; tell us if your lot includes them, since spreaders affect grading. Broken modules are assessed during grading.",
        preparation: [
          "Sort modules by format: desktop DIMM, laptop SO-DIMM and server RDIMM/LRDIMM",
          "If possible, separate generations (DDR3, DDR4, DDR5)",
          "Keep modules with heat spreaders apart from bare modules",
          "Pack modules in boxes or anti-static trays; avoid mixing with loose metal or boards",
        ],
        suppliers: [
          "Computer repair shops",
          "Data centres and hosting providers",
          "IT companies, MSPs and ITAD providers",
          "Electronics wholesalers with obsolete stock",
        ],
        valuation:
          "Scrap memory is generally graded by module format and generation, the number of memory chips, and whether modules carry heat spreaders. Server modules are usually graded separately from desktop and laptop modules. The grade is confirmed when we inspect your lot.",
        logistics:
          "Memory is compact and easy to ship. Smaller lots can be delivered to our Longueuil facility or shipped securely after confirming with us. Larger quantities can be collected in Greater Montreal or shipped by freight.",
        faqs: [
          { q: "Does Suntech buy scrap DDR4 RAM?", a: "Yes. We buy eligible scrap DDR4 memory in desktop, laptop and server formats." },
          { q: "Do you accept DDR5 server memory?", a: "Yes. DDR5 modules, including server RDIMMs, are accepted as scrap and quoted according to their format and quantity." },
          { q: "Can I sell RDIMM and LRDIMM memory?", a: "Yes. Registered (RDIMM) and load-reduced (LRDIMM) server memory, including ECC modules, are accepted and usually graded as server memory." },
          { q: "Do you accept damaged or untested RAM?", a: "Untested and non-working modules are accepted as scrap. Physically broken modules are assessed when we grade the lot." },
          { q: "Do you purchase mixed RAM lots?", a: "Yes. Mixed lots of different generations and formats are accepted. Sorting by format usually gives a clearer quote." },
          { q: "How is scrap RAM valued?", a: "Scrap valuation depends on material type, grade, quantity, composition and current market conditions. For memory, the format, generation, chip count and heat spreaders are the main factors." },
          { q: "Should RAM modules be sorted by type?", a: "It helps. Separate desktop, laptop and server modules, and modules with heat spreaders from bare modules." },
          { q: "Do you accept bulk quantities from businesses?", a: "Yes. Data centres, IT companies and wholesalers can sell bulk memory scrap. Send us an estimate and we will quote the lot." },
          { q: "How can I request a quotation for scrap memory?", a: "Use the quote form or email us photos with the approximate quantity and formats. We reply within one business day." },
          { q: "Can I arrange collection for large quantities?", a: "Yes. Large quantities can be collected in Greater Montreal or shipped by freight from other provinces." },
        ],
        seo: {
          title: "Scrap RAM Buyers | Sell DDR3, DDR4 & DDR5 Memory | Suntech Recycle",
          description: "Sell scrap RAM: DDR to DDR5, desktop DIMM, laptop SO-DIMM and server RDIMM, LRDIMM and ECC memory. Quotes per lot from Suntech Recycle in Longueuil.",
        },
        keywords: {
          primary: "scrap RAM buyers",
          secondary: ["sell DDR4 RAM scrap", "sell DDR5 RAM scrap", "server memory scrap", "scrap memory buyers"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your scrap RAM",
      },
      fr: {
        h1: "Achat de mémoire vive comme rebuts : DDR3, DDR4 et DDR5",
        summary: "Barrettes de mémoire d’ordinateurs de bureau, de portables et de serveurs de toutes les générations achetées comme rebuts.",
        intro: [
          "Suntech Recycle achète la mémoire informatique et la mémoire de serveurs admissibles comme rebuts, en vue d’un recyclage responsable et de la récupération des matières. Chaque renouvellement d’ordinateurs, de portables et de serveurs produit des barrettes de mémoire, et leurs contacts plaqués or et leurs puces en font des rebuts électroniques de valeur.",
          "Nous achetons la mémoire de toutes les générations, de la DDR et de la DDR2 jusqu’à la DDR5, en formats pour ordinateurs de bureau, portables et serveurs. Les barrettes sont achetées comme rebuts en vue de la récupération des matières, pas comme mémoire fonctionnelle destinée à la revente.",
        ],
        types: [
          "DDR",
          "DDR2",
          "DDR3",
          "DDR4",
          "DDR5",
          "Barrettes DIMM d’ordinateurs de bureau",
          "Barrettes RDIMM de serveurs",
          "Barrettes LRDIMM de serveurs",
          "Mémoire ECC",
          "Barrettes SO-DIMM de portables",
          "Lots mixtes de mémoire",
        ],
        condition:
          "La mémoire est achetée comme rebuts : les barrettes n’ont pas besoin d’être testées ni de fonctionner. Les barrettes munies de dissipateurs sont acceptées; précisez-le, puisque les dissipateurs influent sur le classement. Les barrettes brisées sont évaluées lors du classement.",
        preparation: [
          "Triez les barrettes par format : DIMM d’ordinateurs de bureau, SO-DIMM de portables et RDIMM/LRDIMM de serveurs",
          "Si possible, séparez les générations (DDR3, DDR4, DDR5)",
          "Gardez les barrettes à dissipateur à part des barrettes nues",
          "Emballez les barrettes dans des boîtes ou des plateaux antistatiques, sans les mélanger avec du métal en vrac ou des cartes",
        ],
        suppliers: [
          "Les ateliers de réparation d’ordinateurs",
          "Les centres de données et les hébergeurs",
          "Les entreprises TI, les fournisseurs de services gérés et les fournisseurs d’ITAD",
          "Les grossistes en électronique qui ont du stock désuet",
        ],
        valuation:
          "La mémoire vendue comme rebuts est généralement classée selon le format et la génération des barrettes, le nombre de puces et la présence de dissipateurs. Les barrettes de serveurs sont habituellement classées à part de celles des ordinateurs de bureau et des portables. La catégorie est confirmée à l’inspection de votre lot.",
        logistics:
          "La mémoire est compacte et facile à expédier. Les petits lots peuvent être livrés à notre usine de Longueuil ou expédiés de façon sécurisée après en avoir convenu avec nous. Les grandes quantités peuvent être collectées dans le Grand Montréal ou expédiées par transporteur.",
        faqs: [
          { q: "Suntech achète-t-elle la mémoire DDR4 comme rebuts?", a: "Oui. Nous achetons la mémoire DDR4 admissible comme rebuts, en formats pour ordinateurs de bureau, portables et serveurs." },
          { q: "Acceptez-vous la mémoire de serveurs DDR5?", a: "Oui. Les barrettes DDR5, y compris les RDIMM de serveurs, sont acceptées comme rebuts et font l’objet d’une soumission selon le format et la quantité." },
          { q: "Puis-je vendre de la mémoire RDIMM et LRDIMM?", a: "Oui. La mémoire de serveurs à registre (RDIMM) et à charge réduite (LRDIMM), y compris les barrettes ECC, est acceptée et généralement classée comme mémoire de serveurs." },
          { q: "Acceptez-vous la mémoire endommagée ou non testée?", a: "Les barrettes non testées ou défectueuses sont acceptées comme rebuts. Les barrettes physiquement brisées sont évaluées lors du classement du lot." },
          { q: "Achetez-vous des lots mixtes de mémoire?", a: "Oui. Les lots mixtes de différentes générations et de différents formats sont acceptés. Un tri par format donne généralement une soumission plus claire." },
          { q: "Comment la mémoire vendue comme rebuts est-elle évaluée?", a: "La valeur des rebuts dépend du type de matière, de la catégorie, de la quantité, de la composition et des conditions du marché. Pour la mémoire, le format, la génération, le nombre de puces et les dissipateurs sont les principaux facteurs." },
          { q: "Faut-il trier les barrettes par type?", a: "C’est utile. Séparez les barrettes d’ordinateurs de bureau, de portables et de serveurs, ainsi que les barrettes à dissipateur des barrettes nues." },
          { q: "Acceptez-vous les grandes quantités des entreprises?", a: "Oui. Les centres de données, les entreprises TI et les grossistes peuvent vendre de la mémoire en vrac. Envoyez-nous une estimation et nous ferons une soumission pour le lot." },
          { q: "Comment demander une soumission pour de la mémoire?", a: "Utilisez le formulaire de soumission ou envoyez-nous par courriel des photos avec la quantité approximative et les formats. Nous répondons en un jour ouvrable." },
          { q: "Pouvez-vous collecter de grandes quantités?", a: "Oui. Les grandes quantités peuvent être collectées dans le Grand Montréal ou expédiées par transporteur depuis les autres provinces." },
        ],
        seo: {
          title: "Achat de mémoire vive (RAM) comme rebuts | Suntech Recycle",
          description: "Vendez votre mémoire comme rebuts : DDR à DDR5, DIMM, SO-DIMM, RDIMM, LRDIMM et ECC. Soumission par lot par Suntech Recycle, à Longueuil.",
        },
        keywords: {
          primary: "achat de mémoire vive rebuts",
          secondary: ["vendre RAM DDR4 rebuts", "rebuts de mémoire serveur", "acheteur de barrettes de mémoire"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre votre mémoire",
      },
    },
  },
];
