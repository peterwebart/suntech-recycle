import type { MaterialEntry } from "@/content/types";

/** Server, networking, telecom and storage scrap (brief 2 categories F, G, I). */
export const MATERIALS_SYSTEMS: MaterialEntry[] = [
  /* ── Server & data centre scrap ────────────────────────────────────── */
  {
    slug: "server-scrap",
    relatedMaterials: ["scrap-motherboards", "scrap-cpus", "scrap-ram", "computer-power-supplies", "hard-drive-ssd-scrap"],
    relatedServices: ["server-recycling", "data-center-decommissioning", "electronic-scrap-buying"],
    copy: {
      en: {
        h1: "Server and data centre scrap buyers",
        summary: "Server boards, CPUs, memory, backplanes, controllers, cards and power supplies bought as scrap.",
        intro: [
          "Servers contain some of the most valuable components in electronic scrap. Suntech Recycle buys eligible server and data centre scrap, either as complete scrap servers or as sorted components such as motherboards, processors, memory, backplanes, controller boards, expansion cards and power supplies.",
          "Drives found in server scrap are treated as data-bearing devices and destroyed securely. All material is processed for downstream recovery through our R2v3 certified process; we do not buy working servers for resale.",
        ],
        types: [
          "Server motherboards",
          "Server memory",
          "Server CPUs",
          "Backplanes",
          "Controller boards",
          "Server expansion cards",
          "Server power supplies",
          "Data centre electronic scrap",
        ],
        condition:
          "Server scrap does not need to be working. Complete servers, partially stripped servers and loose components are all accepted, and are graded according to what they contain.",
        preparation: [
          "Tell us whether servers are complete or stripped, and which components were removed",
          "Keep sorted components in separate boxes: boards, CPUs, memory, power supplies",
          "Leave drives in their trays or box them separately; they will be destroyed securely",
          "Declare any batteries, including RAID controller cache batteries",
          "Palletize and wrap complete servers for transport",
        ],
        suppliers: [
          "Data centres and colocation providers",
          "Hosting and cloud providers",
          "IT companies and ITAD providers",
          "Enterprises retiring on-premise servers",
        ],
        valuation:
          "Complete servers are graded on the boards, processors, memory and power supplies they contain, along with the steel chassis. Sorted components are graded individually, which usually gives a clearer view of value. Valuation is confirmed when we inspect the lot.",
        logistics:
          "Server scrap is usually heavy and palletized. We collect in Greater Montreal and arrange freight from data centres and businesses in other provinces.",
        faqs: [
          { q: "Do you buy complete scrap servers or only components?", a: "Both. Complete servers, partially stripped servers and loose server components are accepted and graded according to what they contain." },
          { q: "What happens to the drives in server scrap?", a: "Drives are treated as data-bearing devices and destroyed securely before their materials are recovered. A certificate of destruction for hard drives is available." },
          { q: "Is it better to strip servers before selling?", a: "Stripping and sorting components usually makes grading clearer, but it takes time. Many suppliers sell complete servers; we can quote either way." },
          { q: "Do you buy server backplanes and controller boards?", a: "Yes. Backplanes, RAID and storage controllers and other server boards are accepted as scrap." },
          { q: "Can you collect server scrap from a data centre?", a: "Yes. In Greater Montreal we collect directly; elsewhere we arrange freight for palletized loads. For full decommissioning projects, see our data centre decommissioning service." },
          { q: "Do you buy working servers?", a: "No. Suntech buys server scrap for material recovery. We do not buy working servers for resale." },
        ],
        seo: {
          title: "Server Scrap Buyers | Sell Data Centre Scrap | Suntech Recycle",
          description: "Sell server scrap: motherboards, CPUs, memory, backplanes, controllers, cards and power supplies. Drives destroyed securely. Freight across Canada.",
        },
        keywords: {
          primary: "server scrap buyers",
          secondary: ["server scrap recycling", "data centre scrap", "sell server scrap", "server board scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your server scrap",
      },
      fr: {
        h1: "Achat de rebuts de serveurs et de centres de données",
        summary: "Cartes de serveurs, processeurs, mémoire, fonds de panier, contrôleurs, cartes et blocs d’alimentation achetés comme rebuts.",
        intro: [
          "Les serveurs contiennent certains des composants les plus précieux des rebuts électroniques. Suntech Recycle achète les rebuts admissibles de serveurs et de centres de données, sous forme de serveurs complets ou de composants triés comme les cartes mères, les processeurs, la mémoire, les fonds de panier, les cartes contrôleurs, les cartes d’extension et les blocs d’alimentation.",
          "Les disques trouvés dans les rebuts de serveurs sont traités comme des supports contenant des données et détruits de façon sécurisée. Toutes les matières sont traitées en vue de leur récupération en aval selon notre processus certifié R2v3; nous n’achetons pas de serveurs fonctionnels pour la revente.",
        ],
        types: [
          "Cartes mères de serveurs",
          "Mémoire de serveurs",
          "Processeurs de serveurs",
          "Fonds de panier",
          "Cartes contrôleurs",
          "Cartes d’extension de serveurs",
          "Blocs d’alimentation de serveurs",
          "Rebuts électroniques de centres de données",
        ],
        condition:
          "Les rebuts de serveurs n’ont pas besoin de fonctionner. Les serveurs complets, les serveurs partiellement démontés et les composants en vrac sont acceptés et classés selon ce qu’ils contiennent.",
        preparation: [
          "Précisez si les serveurs sont complets ou démontés, et quels composants ont été retirés",
          "Gardez les composants triés dans des boîtes distinctes : cartes, processeurs, mémoire, blocs d’alimentation",
          "Laissez les disques dans leurs tiroirs ou mettez-les en boîte à part; ils seront détruits de façon sécurisée",
          "Déclarez toutes les batteries, y compris celles des caches de contrôleurs RAID",
          "Mettez les serveurs complets sur palettes et emballez-les pour le transport",
        ],
        suppliers: [
          "Les centres de données et les fournisseurs de colocation",
          "Les hébergeurs et les fournisseurs infonuagiques",
          "Les entreprises TI et les fournisseurs d’ITAD",
          "Les entreprises qui retirent leurs serveurs locaux",
        ],
        valuation:
          "Les serveurs complets sont classés selon les cartes, les processeurs, la mémoire et les blocs d’alimentation qu’ils contiennent, ainsi que leur châssis en acier. Les composants triés sont classés individuellement, ce qui donne généralement une idée plus claire de la valeur. La valeur est confirmée à l’inspection du lot.",
        logistics:
          "Les rebuts de serveurs sont généralement lourds et sur palettes. Nous collectons dans le Grand Montréal et organisons le transport depuis les centres de données et les entreprises des autres provinces.",
        faqs: [
          { q: "Achetez-vous des serveurs complets ou seulement des composants?", a: "Les deux. Les serveurs complets, les serveurs partiellement démontés et les composants en vrac sont acceptés et classés selon ce qu’ils contiennent." },
          { q: "Que deviennent les disques des rebuts de serveurs?", a: "Les disques sont traités comme des supports contenant des données et détruits de façon sécurisée avant la récupération de leurs matières. Un certificat de destruction pour les disques durs est offert." },
          { q: "Vaut-il mieux démonter les serveurs avant de les vendre?", a: "Démonter et trier les composants rend généralement le classement plus clair, mais cela prend du temps. Beaucoup de fournisseurs vendent des serveurs complets; nous pouvons faire une soumission dans les deux cas." },
          { q: "Achetez-vous les fonds de panier et les cartes contrôleurs de serveurs?", a: "Oui. Les fonds de panier, les contrôleurs RAID et de stockage et les autres cartes de serveurs sont acceptés comme rebuts." },
          { q: "Pouvez-vous collecter des rebuts de serveurs dans un centre de données?", a: "Oui. Dans le Grand Montréal, nous collectons directement; ailleurs, nous organisons le transport des chargements sur palettes. Pour les projets complets, consultez notre service de démantèlement de centres de données." },
          { q: "Achetez-vous des serveurs fonctionnels?", a: "Non. Suntech achète des rebuts de serveurs en vue de la récupération des matières. Nous n’achetons pas de serveurs fonctionnels pour la revente." },
        ],
        seo: {
          title: "Achat de rebuts de serveurs | Suntech Recycle",
          description: "Vendez vos rebuts de serveurs : cartes mères, processeurs, mémoire, fonds de panier, contrôleurs et blocs d’alimentation. Disques détruits.",
        },
        keywords: {
          primary: "achat de rebuts de serveurs",
          secondary: ["recyclage rebuts serveurs", "rebuts centre de données", "vendre rebuts serveurs"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts de serveurs",
      },
    },
  },

  /* ── Networking scrap ──────────────────────────────────────────────── */
  {
    slug: "networking-equipment-scrap",
    relatedMaterials: ["telecom-electronic-scrap", "computer-circuit-boards", "server-scrap", "computer-cables"],
    relatedServices: ["networking-equipment-recycling", "electronic-scrap-buying", "data-center-decommissioning"],
    copy: {
      en: {
        h1: "Networking equipment scrap buyers",
        summary: "Router, switch and firewall boards, optical modules, SFP transceivers and network cards bought as scrap.",
        intro: [
          "Network refreshes produce boards, line cards and optical modules with recoverable materials. Suntech Recycle buys eligible networking scrap from data centres, carriers, integrators, IT companies and businesses, whether as complete devices or as sorted boards and modules.",
          "Networking scrap is processed for material recovery through our R2v3 certified process. We buy scrap, not working network equipment for resale.",
        ],
        types: [
          "Router boards",
          "Network switch boards",
          "Firewall boards",
          "Optical networking modules",
          "SFP and SFP+ transceivers",
          "Network interface cards",
          "Communication equipment boards",
        ],
        condition:
          "Networking scrap does not need to be working. Complete devices and stripped boards are both accepted and graded according to their content.",
        preparation: [
          "Keep optical modules and transceivers separate from boards and chassis",
          "Indicate whether devices are complete or stripped to boards",
          "Reset devices where possible, and tell us if they still hold configurations",
          "Box modules and cards; palletize chassis",
        ],
        suppliers: [
          "Data centres and colocation customers",
          "Network integrators and IT companies",
          "Internet and telecom service providers",
          "Universities and enterprises refreshing networks",
        ],
        valuation:
          "Networking scrap is generally graded by the type and density of the boards and modules. Line cards and boards from enterprise and carrier equipment are graded differently from small office devices, and optical modules are usually graded on their own. Valuation is confirmed on inspection.",
        logistics:
          "Modules and boards can be delivered to our Longueuil facility or shipped securely after confirming with us. Larger lots of chassis and equipment can be collected in Greater Montreal or shipped by freight.",
        faqs: [
          { q: "Do you buy SFP and SFP+ transceivers as scrap?", a: "Yes. SFP, SFP+ and other optical transceivers are accepted as scrap and are usually graded separately from boards." },
          { q: "Do you buy complete switches and routers?", a: "Yes. Complete devices and stripped boards are both accepted. Stripped boards usually give a clearer view of value." },
          { q: "Do network devices need to be reset first?", a: "Resetting is recommended. If devices have not been reset, tell us so they are handled through our data security process." },
          { q: "Do you accept firewall and security appliance boards?", a: "Yes. Firewall boards and security appliance scrap are accepted." },
          { q: "How is networking scrap valued?", a: "Valuation depends on the type and grade of boards and modules, quantity, composition and current market conditions. We quote every lot individually." },
          { q: "Do you buy working network equipment for resale?", a: "No. We buy networking scrap for material recovery only." },
        ],
        seo: {
          title: "Sell Networking Scrap: Switches, Routers & SFP | Suntech Recycle",
          description: "Sell networking scrap: router, switch and firewall boards, optical modules, SFP/SFP+ transceivers and NICs. Quotes per lot, collection or freight across Canada.",
        },
        keywords: {
          primary: "networking equipment scrap",
          secondary: ["sell SFP transceivers scrap", "network switch scrap", "router board scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your networking scrap",
      },
      fr: {
        h1: "Achat de rebuts d’équipement réseau",
        summary: "Cartes de routeurs, de commutateurs et de pare-feu, modules optiques, émetteurs-récepteurs SFP et cartes réseau achetés comme rebuts.",
        intro: [
          "Le renouvellement d’un réseau produit des cartes, des cartes de ligne et des modules optiques qui contiennent des matières récupérables. Suntech Recycle achète les rebuts réseau admissibles des centres de données, des fournisseurs de télécommunications, des intégrateurs, des entreprises TI et des entreprises, sous forme d’appareils complets ou de cartes et modules triés.",
          "Les rebuts réseau sont traités en vue de la récupération des matières selon notre processus certifié R2v3. Nous achetons des rebuts, pas de l’équipement réseau fonctionnel destiné à la revente.",
        ],
        types: [
          "Cartes de routeurs",
          "Cartes de commutateurs",
          "Cartes de pare-feu",
          "Modules de réseau optique",
          "Émetteurs-récepteurs SFP et SFP+",
          "Cartes réseau",
          "Cartes d’équipement de communication",
        ],
        condition:
          "Les rebuts réseau n’ont pas besoin de fonctionner. Les appareils complets et les cartes démontées sont acceptés et classés selon leur contenu.",
        preparation: [
          "Gardez les modules optiques et les émetteurs-récepteurs à part des cartes et des châssis",
          "Précisez si les appareils sont complets ou démontés jusqu’aux cartes",
          "Réinitialisez les appareils si possible et indiquez-nous s’ils contiennent encore des configurations",
          "Mettez les modules et les cartes en boîtes; les châssis sur palettes",
        ],
        suppliers: [
          "Les centres de données et les clients en colocation",
          "Les intégrateurs réseau et les entreprises TI",
          "Les fournisseurs de services Internet et de télécommunications",
          "Les universités et les entreprises qui renouvellent leur réseau",
        ],
        valuation:
          "Les rebuts réseau sont généralement classés selon le type et la densité des cartes et des modules. Les cartes de ligne et les cartes d’équipement d’entreprise ou de fournisseur sont classées différemment des petits appareils de bureau, et les modules optiques forment habituellement une catégorie à part. La valeur est confirmée à l’inspection.",
        logistics:
          "Les modules et les cartes peuvent être livrés à notre usine de Longueuil ou expédiés de façon sécurisée après en avoir convenu avec nous. Les lots importants de châssis et d’équipement peuvent être collectés dans le Grand Montréal ou expédiés par transporteur.",
        faqs: [
          { q: "Achetez-vous les émetteurs-récepteurs SFP et SFP+ comme rebuts?", a: "Oui. Les émetteurs-récepteurs SFP, SFP+ et autres modules optiques sont acceptés comme rebuts et sont généralement classés à part des cartes." },
          { q: "Achetez-vous des commutateurs et des routeurs complets?", a: "Oui. Les appareils complets et les cartes démontées sont acceptés. Les cartes démontées donnent généralement une idée plus claire de la valeur." },
          { q: "Les appareils réseau doivent-ils être réinitialisés?", a: "La réinitialisation est recommandée. Si les appareils n’ont pas été réinitialisés, dites-le-nous pour qu’ils suivent notre processus de sécurité des données." },
          { q: "Acceptez-vous les cartes de pare-feu et de dispositifs de sécurité?", a: "Oui. Les cartes de pare-feu et les rebuts de dispositifs de sécurité sont acceptés." },
          { q: "Comment les rebuts réseau sont-ils évalués?", a: "La valeur dépend du type et de la catégorie des cartes et des modules, de la quantité, de la composition et des conditions du marché. Chaque lot fait l’objet d’une soumission." },
          { q: "Achetez-vous de l’équipement réseau fonctionnel pour la revente?", a: "Non. Nous achetons les rebuts réseau uniquement en vue de la récupération des matières." },
        ],
        seo: {
          title: "Achat de rebuts d’équipement réseau | Suntech Recycle",
          description: "Vendez vos rebuts réseau : cartes de routeurs, de commutateurs et de pare-feu, modules optiques et émetteurs-récepteurs SFP. Soumission par lot.",
        },
        keywords: {
          primary: "rebuts d’équipement réseau",
          secondary: ["vendre modules SFP rebuts", "rebuts commutateurs", "rebuts cartes routeurs"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts réseau",
      },
    },
  },

  /* ── Telecom scrap ─────────────────────────────────────────────────── */
  {
    slug: "telecom-electronic-scrap",
    relatedMaterials: ["networking-equipment-scrap", "computer-circuit-boards", "computer-cables", "computer-power-supplies"],
    relatedServices: ["networking-equipment-recycling", "electronic-scrap-buying", "bulk-electronic-scrap-collection"],
    copy: {
      en: {
        h1: "Telecom scrap buyers: telecom boards and equipment",
        summary: "Telecom circuit boards, line cards, communication equipment boards and telecom power modules bought as scrap.",
        intro: [
          "Telecommunications equipment is built around dense circuit boards, many of them with gold-plated connectors. Suntech Recycle buys eligible telecom scrap from carriers, contractors, integrators and enterprises, including telecom circuit boards, line cards, communication equipment boards and telecom power modules.",
          "Material is processed for downstream recovery through our R2v3 certified process. Large or recurring volumes can be planned as bulk collections.",
        ],
        types: [
          "Telecom circuit boards",
          "Line cards and shelf cards",
          "Communication equipment boards",
          "Optical networking modules",
          "Telecom power modules",
          "Telecom chassis and shelves",
        ],
        condition:
          "Telecom scrap does not need to be working. Boards, cards and complete shelves are accepted and graded by content.",
        preparation: [
          "Separate cards and boards from empty chassis and shelves",
          "Keep power modules and rectifiers apart from circuit boards",
          "Declare batteries from telecom power systems; they are reviewed separately",
          "Palletize and wrap equipment for transport",
        ],
        suppliers: [
          "Telecom carriers and their contractors",
          "Network installation and maintenance companies",
          "Enterprises retiring phone systems",
          "Electronics recyclers with telecom streams",
        ],
        valuation:
          "Telecom boards are generally graded by board type and connector content; cards from carrier equipment are graded differently from enterprise phone system boards. Power modules and empty chassis are graded on their metal content. Valuation is confirmed on inspection.",
        logistics:
          "Telecom scrap is often palletized. We collect in Greater Montreal and arrange freight from other provinces, including recurring bulk collections.",
        faqs: [
          { q: "What telecom scrap does Suntech buy?", a: "Telecom circuit boards, line cards, communication equipment boards, optical modules, telecom power modules and telecom chassis." },
          { q: "Do you take complete telecom shelves?", a: "Yes. Complete shelves are accepted, but separating cards from empty chassis usually makes grading clearer." },
          { q: "Do you accept telecom batteries?", a: "Batteries from telecom power systems are reviewed separately and must be declared before shipment." },
          { q: "Can you handle recurring telecom scrap volumes?", a: "Yes. Contractors and carriers with recurring volumes can plan regular bulk collections." },
          { q: "How is telecom scrap valued?", a: "By board type, grade, quantity, composition and current market conditions. We quote each lot individually." },
        ],
        seo: {
          title: "Telecom Scrap Buyers | Sell Telecom Boards | Suntech Recycle",
          description: "Sell telecom scrap: telecom circuit boards, line cards, communication boards, optical and power modules. Bulk and recurring collections across Canada.",
        },
        keywords: {
          primary: "telecom scrap buyers",
          secondary: ["telecom board scrap", "telecom electronic scrap", "line card scrap"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your telecom scrap",
      },
      fr: {
        h1: "Achat de rebuts de télécommunications : cartes et équipement",
        summary: "Cartes de circuits imprimés de télécommunications, cartes de ligne, cartes d’équipement de communication et modules d’alimentation achetés comme rebuts.",
        intro: [
          "L’équipement de télécommunications est conçu autour de cartes denses, dont beaucoup ont des connecteurs plaqués or. Suntech Recycle achète les rebuts de télécommunications admissibles des fournisseurs, des entrepreneurs, des intégrateurs et des entreprises, notamment les cartes de circuits imprimés de télécommunications, les cartes de ligne, les cartes d’équipement de communication et les modules d’alimentation.",
          "Les matières sont traitées en vue de leur récupération en aval selon notre processus certifié R2v3. Les volumes importants ou récurrents peuvent faire l’objet de collectes en vrac planifiées.",
        ],
        types: [
          "Cartes de circuits imprimés de télécommunications",
          "Cartes de ligne et cartes de tiroir",
          "Cartes d’équipement de communication",
          "Modules de réseau optique",
          "Modules d’alimentation de télécommunications",
          "Châssis et tiroirs de télécommunications",
        ],
        condition:
          "Les rebuts de télécommunications n’ont pas besoin de fonctionner. Les cartes et les tiroirs complets sont acceptés et classés selon leur contenu.",
        preparation: [
          "Séparez les cartes des châssis et des tiroirs vides",
          "Gardez les modules d’alimentation et les redresseurs à part des cartes électroniques",
          "Déclarez les batteries des systèmes d’alimentation; elles sont évaluées séparément",
          "Mettez l’équipement sur palettes et emballez-le pour le transport",
        ],
        suppliers: [
          "Les fournisseurs de télécommunications et leurs entrepreneurs",
          "Les entreprises d’installation et d’entretien de réseaux",
          "Les entreprises qui retirent leurs systèmes téléphoniques",
          "Les recycleurs d’électronique qui ont des flux de télécommunications",
        ],
        valuation:
          "Les cartes de télécommunications sont généralement classées selon le type de carte et la quantité de connecteurs; les cartes d’équipement de fournisseur sont classées différemment des cartes de systèmes téléphoniques d’entreprise. Les modules d’alimentation et les châssis vides sont classés selon leur teneur en métal. La valeur est confirmée à l’inspection.",
        logistics:
          "Les rebuts de télécommunications sont souvent sur palettes. Nous collectons dans le Grand Montréal et organisons le transport depuis les autres provinces, y compris des collectes en vrac récurrentes.",
        faqs: [
          { q: "Quels rebuts de télécommunications Suntech achète-t-elle?", a: "Les cartes de circuits imprimés de télécommunications, les cartes de ligne, les cartes d’équipement de communication, les modules optiques, les modules d’alimentation et les châssis de télécommunications." },
          { q: "Prenez-vous les tiroirs de télécommunications complets?", a: "Oui. Les tiroirs complets sont acceptés, mais séparer les cartes des châssis vides rend généralement le classement plus clair." },
          { q: "Acceptez-vous les batteries de télécommunications?", a: "Les batteries des systèmes d’alimentation de télécommunications sont évaluées séparément et doivent être déclarées avant l’envoi." },
          { q: "Pouvez-vous gérer des volumes récurrents de rebuts de télécommunications?", a: "Oui. Les entrepreneurs et les fournisseurs qui ont des volumes récurrents peuvent planifier des collectes en vrac régulières." },
          { q: "Comment les rebuts de télécommunications sont-ils évalués?", a: "Selon le type de carte, la catégorie, la quantité, la composition et les conditions du marché. Chaque lot fait l’objet d’une soumission." },
        ],
        seo: {
          title: "Achat de rebuts de télécommunications | Suntech Recycle",
          description: "Vendez vos rebuts de télécommunications : cartes de circuits, cartes de ligne, modules optiques et d’alimentation. Collecte en vrac.",
        },
        keywords: {
          primary: "rebuts de télécommunications",
          secondary: ["achat cartes télécom rebuts", "rebuts électroniques télécommunications"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts de télécommunications",
      },
    },
  },

  /* ── Hard drive & SSD scrap ────────────────────────────────────────── */
  {
    slug: "hard-drive-ssd-scrap",
    relatedMaterials: ["server-scrap", "laptop-electronic-scrap", "scrap-motherboards"],
    relatedServices: ["hard-drive-shredding", "secure-data-destruction", "electronic-scrap-buying"],
    copy: {
      en: {
        h1: "Hard drive and SSD scrap, with secure destruction",
        summary: "Hard drives, SSDs, enterprise storage components, optical and tape drive parts bought as scrap and destroyed securely.",
        intro: [
          "Drives are scrap with a data problem attached. Suntech Recycle accepts hard drives, SSDs and other storage scrap from repair shops, IT companies, data centres and businesses, destroys them securely, and recovers their materials through our R2v3 certified process.",
          "Eligible storage scrap can carry value. Because every drive is treated as a data-bearing device, a certificate of destruction for hard drives is available with each lot.",
        ],
        types: [
          "Hard disk drives (HDD)",
          "Solid-state drives (SSD)",
          "Enterprise storage components",
          "RAID controllers",
          "Storage backplanes",
          "Storage system boards",
          "Optical drives",
          "Tape drive components",
        ],
        condition:
          "Drives do not need to work. Failed, untested and damaged drives are accepted. All drives are destroyed securely before their materials are recovered.",
        preparation: [
          "Keep drives separate from other scrap and count them if possible",
          "Separate HDDs from SSDs",
          "Drives can stay in caddies and trays; tell us if they do",
          "Ship drives in closed, sealed boxes",
        ],
        suppliers: [
          "Computer repair shops",
          "Data centres and hosting providers",
          "IT companies and ITAD providers",
          "Businesses with boxes of loose drives",
        ],
        valuation:
          "Storage scrap is generally graded by drive type: hard drives contain aluminum, magnets and a circuit board, while SSDs are mostly circuit board and memory chips. Caddies, trays and enterprise storage components are graded on their own content. The cost of secure destruction is reflected in our quote.",
        logistics:
          "Drives can be delivered to our Longueuil facility in sealed boxes, shipped securely after confirming with us, or collected with other equipment in Greater Montreal.",
        faqs: [
          { q: "Do you buy used hard drives?", a: "We buy hard drives as scrap for material recovery, not for reuse. Every drive is destroyed securely before its materials are recovered." },
          { q: "Will I get a certificate of destruction for the drives I sell?", a: "Yes. A certificate of destruction for hard drives is available with each lot." },
          { q: "Do you accept SSDs?", a: "Yes. SSDs, including M.2 and NVMe modules, are accepted and destroyed securely." },
          { q: "Do you accept failed or damaged drives?", a: "Yes. Drive condition does not matter, because all drives are destroyed." },
          { q: "Do you buy enterprise storage components?", a: "Yes. Storage backplanes, controller boards, RAID controllers and storage system boards are accepted as scrap." },
          { q: "How should drives be shipped?", a: "In closed, sealed boxes, separated from other scrap, with an approximate count. Contact us before shipping so we can confirm receiving." },
        ],
        seo: {
          title: "Hard Drive & SSD Scrap with Secure Destruction | Suntech Recycle",
          description: "Sell hard drive and SSD scrap with secure destruction and a certificate for hard drives. Enterprise storage components, optical and tape drive parts accepted.",
        },
        keywords: {
          primary: "hard drive scrap",
          secondary: ["sell hard drive scrap", "SSD scrap", "hard drive recycling with certificate"],
          intent: "transactional",
        },
        ctaPrimary: "Sell your drive scrap",
      },
      fr: {
        h1: "Rebuts de disques durs et de SSD, avec destruction sécurisée",
        summary: "Disques durs, SSD, composants de stockage d’entreprise, pièces de lecteurs optiques et de bandes achetés comme rebuts et détruits de façon sécurisée.",
        intro: [
          "Les disques sont des rebuts accompagnés d’un enjeu de données. Suntech Recycle accepte les disques durs, les SSD et les autres rebuts de stockage des ateliers de réparation, des entreprises TI, des centres de données et des entreprises, les détruit de façon sécurisée et récupère leurs matières selon notre processus certifié R2v3.",
          "Les rebuts de stockage admissibles peuvent avoir une valeur. Comme chaque disque est traité comme un support contenant des données, un certificat de destruction pour les disques durs est offert avec chaque lot.",
        ],
        types: [
          "Disques durs (HDD)",
          "Disques SSD",
          "Composants de stockage d’entreprise",
          "Contrôleurs RAID",
          "Fonds de panier de stockage",
          "Cartes de systèmes de stockage",
          "Lecteurs optiques",
          "Composants de lecteurs de bandes",
        ],
        condition:
          "Les disques n’ont pas besoin de fonctionner. Les disques défectueux, non testés ou endommagés sont acceptés. Tous les disques sont détruits de façon sécurisée avant la récupération de leurs matières.",
        preparation: [
          "Gardez les disques à part des autres rebuts et comptez-les si possible",
          "Séparez les disques durs des SSD",
          "Les disques peuvent rester dans leurs supports et tiroirs; précisez-le",
          "Expédiez les disques dans des boîtes fermées et scellées",
        ],
        suppliers: [
          "Les ateliers de réparation d’ordinateurs",
          "Les centres de données et les hébergeurs",
          "Les entreprises TI et les fournisseurs d’ITAD",
          "Les entreprises qui ont des boîtes de disques en vrac",
        ],
        valuation:
          "Les rebuts de stockage sont généralement classés selon le type de disque : les disques durs contiennent de l’aluminium, des aimants et une carte électronique, tandis que les SSD sont surtout composés d’une carte et de puces de mémoire. Les supports, tiroirs et composants de stockage d’entreprise sont classés selon leur propre contenu. Le coût de la destruction sécurisée se reflète dans notre soumission.",
        logistics:
          "Les disques peuvent être livrés à notre usine de Longueuil dans des boîtes scellées, expédiés de façon sécurisée après en avoir convenu avec nous, ou collectés avec d’autre équipement dans le Grand Montréal.",
        faqs: [
          { q: "Achetez-vous des disques durs usagés?", a: "Nous achetons les disques durs comme rebuts en vue de la récupération des matières, pas pour leur réemploi. Chaque disque est détruit de façon sécurisée avant la récupération de ses matières." },
          { q: "Vais-je recevoir un certificat de destruction pour les disques que je vends?", a: "Oui. Un certificat de destruction pour les disques durs est offert avec chaque lot." },
          { q: "Acceptez-vous les SSD?", a: "Oui. Les SSD, y compris les modules M.2 et NVMe, sont acceptés et détruits de façon sécurisée." },
          { q: "Acceptez-vous les disques défectueux ou endommagés?", a: "Oui. L’état du disque importe peu, puisque tous les disques sont détruits." },
          { q: "Achetez-vous les composants de stockage d’entreprise?", a: "Oui. Les fonds de panier, les cartes contrôleurs, les contrôleurs RAID et les cartes de systèmes de stockage sont acceptés comme rebuts." },
          { q: "Comment expédier les disques?", a: "Dans des boîtes fermées et scellées, à part des autres rebuts, avec un compte approximatif. Communiquez avec nous avant l’envoi pour que nous confirmions la réception." },
        ],
        seo: {
          title: "Rebuts de disques durs et de SSD | Suntech Recycle",
          description: "Vendez vos rebuts de disques durs et de SSD, avec destruction sécurisée et certificat pour les disques durs. Lecteurs optiques et de bandes acceptés.",
        },
        keywords: {
          primary: "rebuts de disques durs",
          secondary: ["vendre disques durs rebuts", "rebuts SSD", "recyclage disques durs certificat"],
          intent: "transactional",
        },
        ctaPrimary: "Vendre vos rebuts de disques",
      },
    },
  },
];
