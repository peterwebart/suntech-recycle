import type { MaterialEntry } from "@/content/types";

/** Laptop & mobile scrap, power supplies, cables (J, E, K) and the category L draft. */
export const MATERIALS_OTHER: MaterialEntry[] = [
  /* ── Laptop & mobile scrap ─────────────────────────────────────────── */
  {
    slug: "laptop-electronic-scrap",
    relatedMaterials: ["scrap-ram", "scrap-motherboards", "hard-drive-ssd-scrap"],
    relatedServices: ["laptop-recycling", "electronic-scrap-buying", "secure-data-destruction"],
    copy: {
      en: {
        h1: "Laptop and mobile device scrap buyers",
        summary: "Laptop motherboards, memory, CPUs and boards, plus phone and tablet circuit boards, bought as scrap.",
        intro: [
          "Repair shops and IT teams build up laptop and mobile scrap quickly: boards from units that cannot be repaired, memory, processors and phone and tablet circuit boards. Suntech Recycle buys eligible laptop and mobile electronic scrap for downstream material recovery.",
          "We buy scrap components and boards. We do not buy working laptops, phones or tablets for resale.",
        ],
        types: [
          "Laptop motherboards",
          "Laptop memory",
          "Laptop CPUs",
          "Laptop expansion boards",
          "Mobile phone circuit boards",
          "Smartphone boards",
          "Tablet circuit boards",
        ],
        condition:
          "Scrap boards and components do not need to work. Batteries must be removed: loose lithium-ion batteries are reviewed separately and must be declared before shipment.",
        preparation: [
          "Remove batteries from laptops, phones and tablets before shipping",
          "Separate laptop boards from phone and tablet boards",
          "Remove screens and plastic housings if practical",
          "Keep memory and CPUs in separate containers",
        ],
        suppliers: [
          "Laptop and phone repair shops",
          "Electronics refurbishers with non-repairable units",
          "IT companies and MSPs",
          "Wholesalers with damaged stock",
        ],
        valuation:
          "Laptop and mobile boards are generally graded by board type and by how much non-board material remains attached. Phone and tablet boards are usually graded separately from laptop boards. Valuation is confirmed on inspection.",
        logistics:
          "Small lots can be delivered to our Longueuil facility or shipped securely after confirming with us. Larger lots can be collected in Greater Montreal or shipped by freight.",
        faqs: [
          { q: "Do you buy phone and tablet circuit boards?", a: "Yes. Mobile phone, smartphone and tablet boards are accepted as scrap and graded separately from laptop boards." },
          { q: "Do you buy whole laptops as scrap?", a: "Whole non-working laptops can be recycled with us, and their boards and components may carry scrap value. Batteries must be declared. We do not buy working laptops for resale." },
          { q: "What should I do with the batteries?", a: "Remove them before shipping. Loose lithium-ion batteries are reviewed separately and must be declared so they can be packed and transported safely." },
          { q: "Do laptop boards still contain data?", a: "Many recent laptops, including MacBooks, have storage soldered to the board. Tell us if your lot includes these so the boards are handled as data-bearing material." },
          { q: "How is laptop scrap valued?", a: "By board type, grade, quantity, composition and current market conditions. Each lot is quoted individually." },
        ],
        seo: {
          title: "Laptop & Phone Board Scrap Buyers | Suntech Recycle",
          description: "Sell laptop and mobile scrap: laptop motherboards, memory, CPUs and boards, phone and tablet circuit boards. Quotes per lot from Suntech Recycle, Longueuil.",
        },
        keywords: {
          primary: "laptop motherboard scrap",
          secondary: ["phone board scrap", "smartphone board scrap buyers", "laptop scrap buyers"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your laptop scrap",
      },
      fr: {
        h1: "Achat de rebuts d’ordinateurs portables et d’appareils mobiles",
        summary: "Cartes mères, mémoire, processeurs et cartes de portables, ainsi que cartes de téléphones et de tablettes, achetés comme rebuts.",
        intro: [
          "Les ateliers de réparation et les équipes TI accumulent rapidement des rebuts de portables et d’appareils mobiles : cartes d’appareils irréparables, mémoire, processeurs et cartes de téléphones et de tablettes. Suntech Recycle achète ces rebuts électroniques admissibles en vue de la récupération des matières en aval.",
          "Nous achetons des composants et des cartes comme rebuts. Nous n’achetons pas de portables, de téléphones ni de tablettes fonctionnels pour la revente.",
        ],
        types: [
          "Cartes mères de portables",
          "Mémoire de portables",
          "Processeurs de portables",
          "Cartes d’extension de portables",
          "Cartes de téléphones mobiles",
          "Cartes de téléphones intelligents",
          "Cartes de tablettes",
        ],
        condition:
          "Les cartes et les composants vendus comme rebuts n’ont pas besoin de fonctionner. Les batteries doivent être retirées : les batteries au lithium-ion en vrac sont évaluées séparément et doivent être déclarées avant l’envoi.",
        preparation: [
          "Retirez les batteries des portables, des téléphones et des tablettes avant l’envoi",
          "Séparez les cartes de portables des cartes de téléphones et de tablettes",
          "Retirez les écrans et les boîtiers en plastique si c’est pratique",
          "Gardez la mémoire et les processeurs dans des contenants distincts",
        ],
        suppliers: [
          "Les ateliers de réparation de portables et de téléphones",
          "Les entreprises de remise en état qui ont des appareils irréparables",
          "Les entreprises TI et les fournisseurs de services gérés",
          "Les grossistes qui ont du stock endommagé",
        ],
        valuation:
          "Les cartes de portables et d’appareils mobiles sont généralement classées selon le type de carte et la quantité de matière non électronique encore fixée. Les cartes de téléphones et de tablettes sont habituellement classées à part des cartes de portables. La valeur est confirmée à l’inspection.",
        logistics:
          "Les petits lots peuvent être livrés à notre usine de Longueuil ou expédiés de façon sécurisée après en avoir convenu avec nous. Les lots importants peuvent être collectés dans le Grand Montréal ou expédiés par transporteur.",
        faqs: [
          { q: "Achetez-vous les cartes de téléphones et de tablettes?", a: "Oui. Les cartes de téléphones mobiles, de téléphones intelligents et de tablettes sont acceptées comme rebuts et classées à part des cartes de portables." },
          { q: "Achetez-vous des portables entiers comme rebuts?", a: "Les portables défectueux entiers peuvent être recyclés chez nous, et leurs cartes et composants peuvent avoir une valeur comme rebuts. Les batteries doivent être déclarées. Nous n’achetons pas de portables fonctionnels pour la revente." },
          { q: "Que faire des batteries?", a: "Retirez-les avant l’envoi. Les batteries au lithium-ion en vrac sont évaluées séparément et doivent être déclarées pour être emballées et transportées de façon sécuritaire." },
          { q: "Les cartes de portables contiennent-elles encore des données?", a: "Beaucoup de portables récents, dont les MacBook, ont un stockage soudé à la carte. Indiquez-nous si votre lot en contient pour que ces cartes soient traitées comme des supports de données." },
          { q: "Comment les rebuts de portables sont-ils évalués?", a: "Selon le type de carte, la catégorie, la quantité, la composition et les conditions du marché. Chaque lot fait l’objet d’une soumission." },
        ],
        seo: {
          title: "Achat de rebuts de portables et de téléphones | Suntech Recycle",
          description: "Vendez vos rebuts de portables et d’appareils mobiles : cartes mères, mémoire, processeurs, cartes de téléphones et de tablettes. Soumission par lot.",
        },
        keywords: {
          primary: "rebuts de cartes mères de portables",
          secondary: ["rebuts cartes téléphones", "acheteur rebuts portables"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts de portables",
      },
    },
  },

  /* ── Power supplies ────────────────────────────────────────────────── */
  {
    slug: "computer-power-supplies",
    relatedMaterials: ["computer-cables", "server-scrap", "computer-circuit-boards"],
    relatedServices: ["electronic-scrap-buying", "material-recovery"],
    copy: {
      en: {
        h1: "Computer power supply scrap buyers",
        summary: "ATX, server and industrial power supplies, power modules and distribution components bought as scrap.",
        intro: [
          "Power supplies contain copper windings, aluminum heatsinks, steel housings and low-grade circuit boards. Suntech Recycle buys eligible power supply scrap, including ATX computer power supplies, server power supplies, industrial power supplies, electronic power modules and power distribution components.",
          "Power supplies are processed for material recovery through our R2v3 certified process.",
        ],
        types: [
          "ATX power supplies",
          "Server power supplies",
          "Industrial power supplies",
          "Electronic power modules",
          "Power distribution components",
        ],
        condition:
          "Power supplies do not need to work. Units with their cables attached are accepted. Large power equipment, such as UPS units, must be declared in advance; UPS batteries are reviewed separately.",
        preparation: [
          "Keep power supplies separate from circuit boards and cable",
          "Server power supplies can be boxed together; ATX units can go in gaylords",
          "Do not include batteries or UPS units without telling us first",
        ],
        suppliers: [
          "Computer repair shops and system builders",
          "Data centres and IT companies",
          "Industrial maintenance teams",
          "Electronics recyclers",
        ],
        valuation:
          "Power supplies are generally graded on their metal content and their low-grade boards. Server and industrial units are often graded separately from ATX units. Valuation is confirmed on inspection.",
        logistics:
          "Power supplies are heavy for their size; palletized lots are easiest to collect in Greater Montreal or ship by freight from other provinces.",
        faqs: [
          { q: "Do you buy computer power supplies as scrap?", a: "Yes. ATX, server and industrial power supplies are accepted as scrap and quoted per lot." },
          { q: "Do I need to cut the cables off power supplies?", a: "No. Power supplies with their cables attached are accepted." },
          { q: "Do you accept UPS units?", a: "UPS units must be declared before shipment. Their batteries are reviewed separately and packed according to the regulations that apply." },
          { q: "How are power supplies graded?", a: "Mainly on metal content and the type of boards inside. Server and industrial units are often graded separately from ATX units." },
        ],
        seo: {
          title: "Sell Scrap Power Supplies: ATX & Server PSUs | Suntech Recycle",
          description: "Sell power supply scrap: ATX, server and industrial power supplies, power modules and distribution components. Quotes per lot, collection or freight.",
        },
        keywords: {
          primary: "power supply scrap",
          secondary: ["computer power supply recycling", "server power supply scrap", "PSU scrap buyers"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your power supplies",
      },
      fr: {
        h1: "Achat de blocs d’alimentation informatiques comme rebuts",
        summary: "Blocs d’alimentation ATX, de serveurs et industriels, modules d’alimentation et composants de distribution achetés comme rebuts.",
        intro: [
          "Les blocs d’alimentation contiennent des bobinages en cuivre, des dissipateurs en aluminium, des boîtiers en acier et des cartes de basse catégorie. Suntech Recycle achète les rebuts admissibles de blocs d’alimentation, dont les blocs ATX d’ordinateurs, les blocs de serveurs, les blocs industriels, les modules d’alimentation électroniques et les composants de distribution électrique.",
          "Les blocs d’alimentation sont traités en vue de la récupération des matières selon notre processus certifié R2v3.",
        ],
        types: [
          "Blocs d’alimentation ATX",
          "Blocs d’alimentation de serveurs",
          "Blocs d’alimentation industriels",
          "Modules d’alimentation électroniques",
          "Composants de distribution électrique",
        ],
        condition:
          "Les blocs d’alimentation n’ont pas besoin de fonctionner. Les blocs avec leurs câbles sont acceptés. L’équipement électrique de grande taille, comme les onduleurs, doit être déclaré à l’avance; les batteries d’onduleurs sont évaluées séparément.",
        preparation: [
          "Gardez les blocs d’alimentation à part des cartes électroniques et des câbles",
          "Les blocs de serveurs peuvent être mis en boîtes ensemble; les blocs ATX peuvent aller en boîtes gaylord",
          "N’incluez ni batteries ni onduleurs sans nous en informer d’abord",
        ],
        suppliers: [
          "Les ateliers de réparation et les assembleurs d’ordinateurs",
          "Les centres de données et les entreprises TI",
          "Les équipes d’entretien industriel",
          "Les recycleurs d’électronique",
        ],
        valuation:
          "Les blocs d’alimentation sont généralement classés selon leur teneur en métal et leurs cartes de basse catégorie. Les blocs de serveurs et industriels sont souvent classés à part des blocs ATX. La valeur est confirmée à l’inspection.",
        logistics:
          "Les blocs d’alimentation sont lourds pour leur taille; les lots sur palettes sont les plus simples à collecter dans le Grand Montréal ou à expédier par transporteur depuis les autres provinces.",
        faqs: [
          { q: "Achetez-vous les blocs d’alimentation d’ordinateurs comme rebuts?", a: "Oui. Les blocs d’alimentation ATX, de serveurs et industriels sont acceptés comme rebuts et font l’objet d’une soumission par lot." },
          { q: "Dois-je couper les câbles des blocs d’alimentation?", a: "Non. Les blocs d’alimentation avec leurs câbles sont acceptés." },
          { q: "Acceptez-vous les onduleurs?", a: "Les onduleurs doivent être déclarés avant l’envoi. Leurs batteries sont évaluées séparément et emballées selon la réglementation applicable." },
          { q: "Comment les blocs d’alimentation sont-ils classés?", a: "Principalement selon leur teneur en métal et le type de cartes qu’ils contiennent. Les blocs de serveurs et industriels sont souvent classés à part des blocs ATX." },
        ],
        seo: {
          title: "Achat de blocs d’alimentation comme rebuts | Suntech Recycle",
          description: "Vendez vos blocs d’alimentation comme rebuts : ATX, serveurs et industriels, modules d’alimentation et composants de distribution. Soumission par lot.",
        },
        keywords: {
          primary: "rebuts de blocs d’alimentation",
          secondary: ["recyclage blocs d’alimentation", "achat blocs d’alimentation serveurs rebuts"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos blocs d’alimentation",
      },
    },
  },

  /* ── Cables ────────────────────────────────────────────────────────── */
  {
    slug: "computer-cables",
    relatedMaterials: ["computer-power-supplies", "networking-equipment-scrap", "telecom-electronic-scrap"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "data-center-decommissioning"],
    copy: {
      en: {
        h1: "Computer and copper cable scrap buyers",
        summary: "Computer, network, power and data cables, connectors, wiring harnesses and copper-bearing components bought as scrap.",
        intro: [
          "Every IT refresh and data centre project leaves bundles of cable behind. Suntech Recycle buys eligible cable scrap, including computer cables, network cables, copper cables, power cords, data cables, electronic connectors, wiring harnesses and copper-bearing electronic components.",
          "Cable is processed for copper and material recovery through our R2v3 certified process.",
        ],
        types: [
          "Computer cables",
          "Network cables",
          "Copper cables",
          "Power cables",
          "Data cables",
          "Electronic connectors",
          "Wiring harnesses",
          "Copper-bearing electronic components",
        ],
        condition:
          "Cable is accepted in any working condition. Cable with plugs and connectors attached is fine. Fibre optic cable contains no copper and is graded separately.",
        preparation: [
          "Keep cable free of boards, plastic housings and general waste",
          "Separate power cords and heavier copper cable from thin data cable where practical",
          "Keep fibre optic cable apart from copper cable",
          "Bundle or box cable on pallets, or use gaylords",
        ],
        suppliers: [
          "Data centres and IT companies",
          "Network and electrical contractors",
          "Businesses clearing offices and storage rooms",
          "Electronics recyclers",
        ],
        valuation:
          "Cable is generally graded by its copper content: heavier gauge power cable usually grades higher than thin data and network cable, and cable with large plastic or steel connectors grades lower. Valuation is confirmed on inspection.",
        logistics:
          "Cable lots can be delivered to our Longueuil facility, collected in Greater Montreal, or shipped by freight from other provinces on pallets or in gaylords.",
        faqs: [
          { q: "Do you buy network and computer cables as scrap?", a: "Yes. Network, computer, data and power cables are accepted as scrap and quoted per lot." },
          { q: "Do I need to remove plugs and connectors?", a: "No. Cable with plugs and connectors attached is accepted, though connectors affect grading." },
          { q: "Do you accept fibre optic cable?", a: "Fibre optic cable can be recycled with us, but it contains no copper, so it is graded separately from copper cable." },
          { q: "How is cable scrap valued?", a: "Mainly by copper content, which depends on cable type and gauge, and by how much plastic and connector material is attached." },
        ],
        seo: {
          title: "Computer & Copper Cable Scrap Buyers | Suntech Recycle",
          description: "Sell cable scrap: computer, network, power and data cables, connectors, wiring harnesses and copper-bearing components. Quotes per lot, collection or freight.",
        },
        keywords: {
          primary: "computer cable scrap",
          secondary: ["copper cable scrap buyers", "network cable recycling", "sell scrap cable"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your cable scrap",
      },
      fr: {
        h1: "Achat de rebuts de câbles informatiques et de cuivre",
        summary: "Câbles informatiques, réseau, d’alimentation et de données, connecteurs, faisceaux de câbles et composants contenant du cuivre achetés comme rebuts.",
        intro: [
          "Chaque renouvellement informatique et chaque projet de centre de données laisse derrière lui des paquets de câbles. Suntech Recycle achète les rebuts de câbles admissibles, dont les câbles informatiques, les câbles réseau, les câbles en cuivre, les cordons d’alimentation, les câbles de données, les connecteurs électroniques, les faisceaux de câbles et les composants électroniques contenant du cuivre.",
          "Les câbles sont traités en vue de la récupération du cuivre et des autres matières selon notre processus certifié R2v3.",
        ],
        types: [
          "Câbles informatiques",
          "Câbles réseau",
          "Câbles en cuivre",
          "Câbles d’alimentation",
          "Câbles de données",
          "Connecteurs électroniques",
          "Faisceaux de câbles",
          "Composants électroniques contenant du cuivre",
        ],
        condition:
          "Les câbles sont acceptés quel que soit leur état. Les câbles munis de leurs fiches et connecteurs sont acceptés. La fibre optique ne contient pas de cuivre et est classée à part.",
        preparation: [
          "Gardez les câbles exempts de cartes, de boîtiers en plastique et de déchets",
          "Séparez si possible les cordons d’alimentation et les câbles en cuivre plus gros des câbles de données fins",
          "Gardez la fibre optique à part des câbles en cuivre",
          "Attachez ou mettez les câbles en boîtes sur palettes, ou utilisez des boîtes gaylord",
        ],
        suppliers: [
          "Les centres de données et les entreprises TI",
          "Les entrepreneurs en réseau et en électricité",
          "Les entreprises qui vident leurs bureaux et leurs salles d’entreposage",
          "Les recycleurs d’électronique",
        ],
        valuation:
          "Les câbles sont généralement classés selon leur teneur en cuivre : les câbles d’alimentation de gros calibre se classent habituellement plus haut que les câbles de données et réseau fins, et les câbles munis de gros connecteurs en plastique ou en acier se classent plus bas. La valeur est confirmée à l’inspection.",
        logistics:
          "Les lots de câbles peuvent être livrés à notre usine de Longueuil, collectés dans le Grand Montréal ou expédiés par transporteur depuis les autres provinces, sur palettes ou en boîtes gaylord.",
        faqs: [
          { q: "Achetez-vous les câbles réseau et informatiques comme rebuts?", a: "Oui. Les câbles réseau, informatiques, de données et d’alimentation sont acceptés comme rebuts et font l’objet d’une soumission par lot." },
          { q: "Dois-je retirer les fiches et les connecteurs?", a: "Non. Les câbles munis de leurs fiches et connecteurs sont acceptés, mais les connecteurs influent sur le classement." },
          { q: "Acceptez-vous la fibre optique?", a: "La fibre optique peut être recyclée chez nous, mais elle ne contient pas de cuivre : elle est classée à part des câbles en cuivre." },
          { q: "Comment les rebuts de câbles sont-ils évalués?", a: "Principalement selon la teneur en cuivre, qui dépend du type et du calibre des câbles, et selon la quantité de plastique et de connecteurs." },
        ],
        seo: {
          title: "Rebuts de câbles informatiques et de cuivre | Suntech Recycle",
          description: "Vendez vos rebuts de câbles : câbles informatiques, réseau, d’alimentation et de données, connecteurs, faisceaux et composants en cuivre. Soumission par lot.",
        },
        keywords: {
          primary: "rebuts de câbles informatiques",
          secondary: ["achat câbles cuivre rebuts", "recyclage câbles réseau"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts de câbles",
      },
    },
  },

  /* ── Other electronic scrap (DRAFT: category L, not confirmed) ─────── */
  {
    slug: "other-electronic-scrap",
    relatedMaterials: ["computer-circuit-boards", "computer-cables"],
    relatedServices: ["electronic-scrap-buying", "electronics-recycling"],
    copy: {
      en: {
        h1: "Other electronic scrap",
        summary: "Desktop and laptop scrap, displays, printers, UPS components, industrial and consumer electronics (acceptance to be confirmed).",
        intro: [
          "DRAFT. Brief 2 lists these categories as publishable only once Suntech confirms acceptance. This page is not published and is excluded from navigation, sitemap and links until the registry status is changed to published.",
        ],
        types: [
          "Desktop computer scrap",
          "Laptop scrap",
          "Monitor and display scrap",
          "Printer and copier scrap",
          "UPS electronic components",
          "Industrial electronic scrap",
          "Electronic control units",
          "Audio and video electronics",
          "Small consumer electronics",
          "Mixed electronic waste",
        ],
        condition: "To be confirmed by Suntech.",
        preparation: ["To be confirmed by Suntech."],
        suppliers: ["To be confirmed by Suntech."],
        valuation: "To be confirmed by Suntech.",
        logistics: "To be confirmed by Suntech.",
        faqs: [],
        seo: { title: "Other Electronic Scrap | Suntech Recycle", description: "Draft page, not published." },
        keywords: { primary: "electronic scrap", secondary: [], intent: "transactional" },
        ctaPrimary: "Request a quote",
        confirmationNote:
          "Confirm which of these categories Suntech accepts and buys, in what condition, and any exclusions (CRT displays, batteries, mercury-containing devices and lamps require separate review).",
      },
      fr: {
        h1: "Autres rebuts électroniques",
        summary: "Rebuts d’ordinateurs, écrans, imprimantes, composants d’onduleurs, électronique industrielle et grand public (acceptation à confirmer).",
        intro: [
          "BROUILLON. Selon le mandat, ces catégories ne peuvent être publiées qu’après confirmation par Suntech. Cette page n’est pas publiée et n’apparaît ni dans la navigation, ni dans le plan du site, ni dans les liens.",
        ],
        types: [
          "Rebuts d’ordinateurs de bureau",
          "Rebuts de portables",
          "Rebuts d’écrans et de moniteurs",
          "Rebuts d’imprimantes et de photocopieurs",
          "Composants électroniques d’onduleurs",
          "Rebuts électroniques industriels",
          "Unités de commande électroniques",
          "Électronique audio et vidéo",
          "Petits appareils électroniques grand public",
          "Déchets électroniques mixtes",
        ],
        condition: "À confirmer par Suntech.",
        preparation: ["À confirmer par Suntech."],
        suppliers: ["À confirmer par Suntech."],
        valuation: "À confirmer par Suntech.",
        logistics: "À confirmer par Suntech.",
        faqs: [],
        seo: { title: "Autres rebuts électroniques | Suntech Recycle", description: "Page brouillon, non publiée." },
        keywords: { primary: "rebuts électroniques", secondary: [], intent: "transactional" },
        ctaPrimary: "Demander une soumission",
        confirmationNote:
          "Confirmer quelles catégories Suntech accepte et achète, dans quel état, et les exclusions (écrans cathodiques, piles et batteries, appareils contenant du mercure et lampes : évaluation distincte).",
      },
    },
  },
];
