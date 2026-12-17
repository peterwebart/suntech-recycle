import type { IndustryEntry } from "@/content/types";

/** Industry pages (brief 2 §3). Same accuracy rules as service pages. */
export const INDUSTRY_ENTRIES: IndustryEntry[] = [
  /* ── Businesses & offices ──────────────────────────────────────────── */
  {
    slug: "businesses",
    relatedServices: ["commercial-electronics-collection", "it-equipment-disposal", "computer-recycling", "secure-data-destruction"],
    relatedMaterials: ["scrap-motherboards", "computer-cables"],
    copy: {
      en: {
        h1: "Electronics recycling for businesses",
        summary: "Business electronics recycling for offices of every size: computers, phones, printers and IT equipment.",
        intro: [
          "Every business eventually needs to get rid of old computers, monitors, phones, printers and network equipment. Suntech Recycle gives offices of every size a certified, documented way to recycle business electronics, with the data on retired devices handled securely.",
          "In Greater Montreal we collect directly from your office, free for businesses with 12 or more items. In other provinces we arrange freight collection or secure shipping, so national businesses can use one recycling partner for several locations.",
        ],
        challenges: [
          { title: "Data on retired devices", body: "Laptops, desktops, phones and copiers store client and employee data. Disposal needs to protect it and prove it." },
          { title: "Limited time and space", body: "Office managers and IT staff need retired equipment gone quickly, without sorting it themselves." },
          { title: "Responsible disposal", body: "Electronics should not end up in landfill or with unknown buyers. Certification shows where they went." },
          { title: "Several locations", body: "Businesses with branches need a consistent process across offices, not a different vendor in every city." },
        ],
        equipment: [
          "Desktop computers, laptops and monitors",
          "Desk phones, mobile phones and tablets",
          "Printers, scanners and copiers",
          "Network switches, routers and Wi-Fi access points",
          "Small server closets and storage",
          "Cables, chargers and accessories",
        ],
        approach: [
          { title: "Send a quick list", body: "Equipment types, rough quantities and the address are enough to start." },
          { title: "We plan the pickup", body: "Collection in Greater Montreal, freight or shipping elsewhere, scheduled around your office." },
          { title: "Data handled securely", body: "Data-bearing devices are separated and destroyed or wiped, with a certificate of destruction for hard drives." },
          { title: "Documentation for your records", body: "You receive documentation of what was collected and processed." },
        ],
        faqs: [
          { q: "How can a business recycle old electronics?", a: "Use a certified commercial electronics recycler. Suntech collects or receives business electronics, handles data-bearing devices securely, recycles the rest at its R2v3 certified facility and documents the process." },
          { q: "Is electronics recycling free for businesses?", a: "Collection is free for businesses with 12 or more items, wherever we collect. Smaller lots can be dropped off at our Longueuil facility or shipped to us, and equipment with scrap value can offset any other charges." },
          { q: "Do we need to wipe computers before recycling them?", a: "No. We separate and handle data-bearing devices ourselves and provide documentation of destruction. If your policy requires wiping before equipment leaves, you can still do so." },
          { q: "Can you handle an office move or closure?", a: "Yes. Office moves and closures are a common reason for business electronics recycling. Tell us the date you need the space cleared." },
          { q: "Do you work with businesses outside Quebec?", a: "Yes. We serve businesses in Ontario, Alberta, Saskatchewan and British Columbia through freight collection and secure shipping, coordinated from Longueuil." },
          { q: "Can small businesses use your service?", a: "Yes. Small offices can request a collection in Greater Montreal or ship smaller quantities to us. Tell us what you have and we will suggest the simplest option." },
        ],
        seo: {
          title: "Business Electronics Recycling for Offices | Suntech Recycle",
          description: "Certified electronics recycling for businesses: computers, phones, printers and IT equipment collected, data destroyed, documentation provided. Across Canada.",
        },
        keywords: {
          primary: "business electronics recycling",
          secondary: ["office electronics recycling", "electronics recycling for businesses", "corporate e-waste recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les entreprises",
        summary: "Recyclage de l’électronique de bureau pour les entreprises de toutes tailles : ordinateurs, téléphones, imprimantes et équipement informatique.",
        intro: [
          "Toute entreprise doit un jour se départir de vieux ordinateurs, écrans, téléphones, imprimantes et équipements réseau. Suntech Recycle offre aux bureaux de toutes tailles une façon certifiée et documentée de recycler leur électronique, avec un traitement sécurisé des données des appareils retirés.",
          "Dans le Grand Montréal, nous collectons directement à votre bureau, gratuitement pour les entreprises à partir de 12 articles. Dans les autres provinces, nous organisons une collecte par transporteur ou une expédition sécurisée, pour que les entreprises présentes à l’échelle nationale puissent compter sur un seul partenaire pour plusieurs emplacements.",
        ],
        challenges: [
          { title: "Les données des appareils retirés", body: "Les portables, ordinateurs, téléphones et photocopieurs conservent des données sur les clients et les employés. La mise au rebut doit les protéger, et le prouver." },
          { title: "Peu de temps et d’espace", body: "Les gestionnaires de bureau et le personnel TI veulent que l’équipement retiré parte vite, sans avoir à le trier eux-mêmes." },
          { title: "Une mise au rebut responsable", body: "L’électronique ne doit pas finir à l’enfouissement ni entre les mains d’acheteurs inconnus. La certification montre où elle est allée." },
          { title: "Plusieurs emplacements", body: "Les entreprises qui ont des succursales ont besoin d’un processus uniforme d’un bureau à l’autre, et non d’un fournisseur différent dans chaque ville." },
        ],
        equipment: [
          "Ordinateurs de bureau, portables et écrans",
          "Téléphones de bureau, cellulaires et tablettes",
          "Imprimantes, numériseurs et photocopieurs",
          "Commutateurs, routeurs et points d’accès Wi-Fi",
          "Petits placards de serveurs et stockage",
          "Câbles, chargeurs et accessoires",
        ],
        approach: [
          { title: "Envoyez une liste rapide", body: "Les types d’équipement, les quantités approximatives et l’adresse suffisent pour commencer." },
          { title: "Nous planifions la collecte", body: "Collecte dans le Grand Montréal, transport ou expédition ailleurs, selon l’horaire de votre bureau." },
          { title: "Des données traitées de façon sécurisée", body: "Les supports contenant des données sont isolés et détruits ou effacés, avec un certificat de destruction pour les disques durs." },
          { title: "Une documentation pour vos dossiers", body: "Vous recevez la documentation de ce qui a été collecté et traité." },
        ],
        faqs: [
          { q: "Comment une entreprise peut-elle recycler son électronique?", a: "En faisant appel à un recycleur d’électronique commercial certifié. Suntech collecte ou reçoit l’électronique de l’entreprise, traite les supports contenant des données de façon sécurisée, recycle le reste à son usine certifiée R2v3 et documente le processus." },
          { q: "Le recyclage électronique est-il gratuit pour les entreprises?", a: "La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les plus petits lots peuvent être déposés à notre usine de Longueuil ou nous être expédiés, et l’équipement qui a une valeur comme rebuts peut compenser les autres frais éventuels." },
          { q: "Faut-il effacer les ordinateurs avant de les recycler?", a: "Non. Nous isolons et traitons nous-mêmes les supports contenant des données et fournissons une preuve de destruction. Si votre politique exige un effacement avant le départ de l’équipement, vous pouvez quand même le faire." },
          { q: "Pouvez-vous gérer un déménagement ou une fermeture de bureau?", a: "Oui. Les déménagements et les fermetures de bureaux sont une raison courante de recyclage. Indiquez-nous la date à laquelle l’espace doit être libéré." },
          { q: "Travaillez-vous avec des entreprises à l’extérieur du Québec?", a: "Oui. Nous servons les entreprises de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique par collecte par transporteur et expédition sécurisée, coordonnées depuis Longueuil." },
          { q: "Les petites entreprises peuvent-elles utiliser votre service?", a: "Oui. Les petits bureaux peuvent demander une collecte dans le Grand Montréal ou nous expédier de petites quantités. Dites-nous ce que vous avez et nous vous proposerons l’option la plus simple." },
        ],
        seo: {
          title: "Recyclage électronique pour entreprises | Suntech Recycle",
          description: "Recyclage électronique certifié pour les entreprises : ordinateurs, téléphones, imprimantes et équipement TI collectés, données détruites.",
        },
        keywords: {
          primary: "recyclage électronique entreprise",
          secondary: ["recyclage électronique de bureau", "recyclage d’équipement informatique pour entreprises"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Data centres ──────────────────────────────────────────────────── */
  {
    slug: "data-centres",
    relatedServices: ["data-center-decommissioning", "server-recycling", "hard-drive-shredding", "networking-equipment-recycling"],
    relatedMaterials: ["server-scrap", "scrap-cpus", "scrap-ram", "networking-equipment-scrap", "hard-drive-ssd-scrap"],
    copy: {
      en: {
        h1: "Electronics recycling for data centres",
        summary: "Ongoing recycling of servers, storage, drives, networking and component scrap from data centre operations.",
        intro: [
          "Data centres retire hardware continuously: failed drives, replaced memory and processors, refreshed servers and network gear, and the occasional full row of racks. Suntech Recycle provides data centre operators and colocation customers with a certified outlet for all of it.",
          "Drives are handled as data-bearing devices from the moment they leave the floor, components with scrap value are purchased, and everything is processed at our R2v3 certified facility. For full room or site exits, see our data centre decommissioning service.",
        ],
        challenges: [
          { title: "Constant flow of drives", body: "Failed and retired drives accumulate in secure cages and need documented destruction on a regular basis." },
          { title: "Component scrap with value", body: "Memory, processors, boards and optics have value as scrap and should not be thrown in with general waste." },
          { title: "Heavy, bulky equipment", body: "Servers, storage shelves and racks need safe handling and proper transport." },
        ],
        equipment: [
          "Failed and retired HDDs and SSDs",
          "Servers, blades and storage shelves",
          "Memory modules and processors",
          "Switches, routers and optical transceivers",
          "Power supplies and PDUs",
          "Racks, rails and cabling",
        ],
        approach: [
          { title: "Set up a routine", body: "We agree on how drives and component scrap are stored, counted and handed over." },
          { title: "Regular collections", body: "Recurring collections in Greater Montreal, or freight for data centres in other provinces." },
          { title: "Destruction and grading", body: "Drives are destroyed with documentation; components are graded and valued." },
          { title: "Reporting", body: "You receive documentation of what was destroyed, recycled and purchased." },
        ],
        faqs: [
          { q: "Can you collect failed drives from our data centre regularly?", a: "Yes. We can plan recurring collections of failed and retired drives, with documentation of destruction for each batch." },
          { q: "Do you buy memory, CPUs and boards from data centres?", a: "Yes. Server memory, processors, boards and optical modules are purchased as scrap when eligible. Valuation depends on type, grade, quantity and market conditions." },
          { q: "What is the difference between this and data centre decommissioning?", a: "This page covers ongoing recycling from data centre operations. Decommissioning is a project to remove all equipment from a room, cage or site, usually on a deadline." },
          { q: "Do you serve data centres outside Montreal?", a: "Yes. We coordinate freight collection from data centres in Ottawa, Toronto, Calgary, Edmonton, Vancouver and other markets. We have no local offices outside Longueuil." },
          { q: "How are drives handled during transport?", a: "Drives are kept in closed containers and handled as data-bearing devices under our documented data security process, from pickup to destruction." },
        ],
        seo: {
          title: "Electronics Recycling for Data Centres | Suntech Recycle",
          description: "Recurring drive destruction and recycling of servers, storage, networking and component scrap for data centres and colocation customers across Canada.",
        },
        keywords: {
          primary: "data centre recycling",
          secondary: ["data center e-waste recycling", "data centre drive destruction", "data centre hardware recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les centres de données",
        summary: "Recyclage continu des serveurs, du stockage, des disques, de l’équipement réseau et des rebuts de composants issus de l’exploitation des centres de données.",
        intro: [
          "Les centres de données retirent du matériel en continu : disques défectueux, mémoire et processeurs remplacés, serveurs et équipement réseau renouvelés, et parfois une rangée complète de baies. Suntech Recycle offre aux exploitants de centres de données et aux clients en colocation un débouché certifié pour tout cela.",
          "Les disques sont traités comme des supports contenant des données dès qu’ils quittent la salle, les composants qui ont une valeur comme rebuts sont achetés, et le tout est traité à notre usine certifiée R2v3. Pour la fermeture complète d’une salle ou d’un site, consultez notre service de démantèlement de centres de données.",
        ],
        challenges: [
          { title: "Un flux constant de disques", body: "Les disques défectueux et retirés s’accumulent dans des cages sécurisées et doivent être détruits régulièrement, preuves à l’appui." },
          { title: "Des rebuts de composants qui ont de la valeur", body: "La mémoire, les processeurs, les cartes et les modules optiques ont une valeur comme rebuts et ne doivent pas être jetés avec les déchets." },
          { title: "De l’équipement lourd et encombrant", body: "Les serveurs, les tiroirs de stockage et les baies exigent une manutention sécuritaire et un transport adéquat." },
        ],
        equipment: [
          "Disques durs et SSD défectueux ou retirés",
          "Serveurs, lames et tiroirs de stockage",
          "Barrettes de mémoire et processeurs",
          "Commutateurs, routeurs et émetteurs-récepteurs optiques",
          "Blocs d’alimentation et unités de distribution d’alimentation",
          "Baies, rails et câblage",
        ],
        approach: [
          { title: "Établir une routine", body: "Nous convenons de la façon dont les disques et les rebuts de composants sont entreposés, comptés et remis." },
          { title: "Des collectes régulières", body: "Des collectes récurrentes dans le Grand Montréal, ou par transporteur pour les centres de données des autres provinces." },
          { title: "Destruction et classement", body: "Les disques sont détruits, preuves à l’appui; les composants sont classés et évalués." },
          { title: "Rapports", body: "Vous recevez la documentation de ce qui a été détruit, recyclé et acheté." },
        ],
        faqs: [
          { q: "Pouvez-vous collecter régulièrement les disques défectueux de notre centre de données?", a: "Oui. Nous pouvons planifier des collectes récurrentes de disques défectueux et retirés, avec une preuve de destruction pour chaque lot." },
          { q: "Achetez-vous la mémoire, les processeurs et les cartes des centres de données?", a: "Oui. La mémoire, les processeurs, les cartes et les modules optiques de serveurs admissibles sont achetés comme rebuts. La valeur dépend du type, de la catégorie, de la quantité et du marché." },
          { q: "Quelle est la différence avec le démantèlement d’un centre de données?", a: "Cette page porte sur le recyclage continu lié à l’exploitation. Le démantèlement est un projet visant à retirer tout l’équipement d’une salle, d’une cage ou d’un site, généralement avec une échéance." },
          { q: "Servez-vous les centres de données à l’extérieur de Montréal?", a: "Oui. Nous coordonnons la collecte par transporteur depuis les centres de données d’Ottawa, de Toronto, de Calgary, d’Edmonton, de Vancouver et d’autres marchés. Nous n’avons pas de bureau à l’extérieur de Longueuil." },
          { q: "Comment les disques sont-ils traités pendant le transport?", a: "Les disques sont gardés dans des contenants fermés et traités comme des supports contenant des données selon notre processus documenté de sécurité des données, de la collecte jusqu’à la destruction." },
        ],
        seo: {
          title: "Recyclage électronique pour centres de données | Suntech Recycle",
          description: "Destruction récurrente de disques et recyclage des serveurs, du stockage, du réseau et des rebuts de composants pour les centres de données partout au Canada.",
        },
        keywords: {
          primary: "recyclage centre de données",
          secondary: ["destruction disques centre de données", "recyclage matériel centre de données"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Manufacturers ─────────────────────────────────────────────────── */
  {
    slug: "manufacturers",
    relatedServices: ["electronics-recycling", "bulk-electronic-scrap-collection", "material-recovery", "electronic-scrap-buying"],
    relatedMaterials: ["computer-circuit-boards", "computer-power-supplies", "computer-cables"],
    copy: {
      en: {
        h1: "Electronics recycling for manufacturers",
        summary: "Recycling of production electronic scrap, obsolete boards, control equipment and plant IT.",
        intro: [
          "Manufacturing plants generate electronic scrap from several places at once: rejected or obsolete circuit boards, retired control equipment, test equipment, cable offcuts and the plant’s own IT. Suntech Recycle offers manufacturers one certified outlet for all of it.",
          "Eligible production scrap such as boards and cable can be purchased, and everything is processed for material recovery at our facility in Longueuil, under ISO 14001 environmental management.",
        ],
        challenges: [
          { title: "Production scrap", body: "Rejected boards, obsolete components and cable offcuts need a reliable outlet that recognizes their value." },
          { title: "Confidential designs", body: "Prototype and rejected boards can reveal product designs. They should be processed, not resold." },
          { title: "Environmental reporting", body: "Many plants track waste diversion and need documentation of where electronic scrap went." },
        ],
        equipment: [
          "Rejected and obsolete circuit boards",
          "Industrial control boards and PLC components",
          "Test and measurement electronics",
          "Cable and wire offcuts, wiring harnesses",
          "Power supplies and power modules",
          "Plant computers, monitors and network equipment",
        ],
        approach: [
          { title: "Review your scrap streams", body: "We look at what each area of the plant produces and how it is stored." },
          { title: "Quote and logistics", body: "Eligible material is quoted, and collections are planned by volume, from occasional pallets to recurring pickups." },
          { title: "Processing", body: "Boards and components are processed for material recovery, not resold." },
          { title: "Documentation", body: "You receive documentation for your environmental and waste records." },
        ],
        faqs: [
          { q: "Do you buy production electronic scrap?", a: "Yes. Eligible production scrap such as rejected circuit boards, components and cable can be purchased. Valuation depends on type, grade, quantity and market conditions." },
          { q: "Will our rejected boards be resold?", a: "No. Suntech processes boards for material recovery. We do not resell boards or components as working parts." },
          { q: "Can you set up recurring collections for our plant?", a: "Yes. Plants with steady volumes can plan recurring collections in Greater Montreal or freight from other provinces." },
          { q: "Do you take industrial control equipment?", a: "Industrial control boards and electronic control components are accepted. Large or unusual equipment should be described in advance so we can confirm acceptance." },
          { q: "Can your documentation support our environmental reporting?", a: "Yes. You receive documentation of what was collected and processed, which can support your waste diversion records." },
        ],
        seo: {
          title: "Electronics Recycling for Manufacturers | Suntech Recycle",
          description: "Recycling and purchase of production electronic scrap, obsolete boards, control equipment, cable and plant IT for manufacturers, with documentation.",
        },
        keywords: {
          primary: "electronics recycling for manufacturers",
          secondary: ["production electronic scrap", "industrial electronics recycling", "manufacturing e-waste"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les fabricants",
        summary: "Recyclage des rebuts électroniques de production, des cartes désuètes, de l’équipement de commande et de l’informatique d’usine.",
        intro: [
          "Les usines produisent des rebuts électroniques à plusieurs endroits à la fois : cartes de circuits imprimés rejetées ou désuètes, équipement de commande retiré, équipement d’essai, retailles de câbles et l’informatique de l’usine elle-même. Suntech Recycle offre aux fabricants un seul débouché certifié pour tout cela.",
          "Les rebuts de production admissibles, comme les cartes et les câbles, peuvent être achetés, et le tout est traité en vue de la récupération des matières à notre usine de Longueuil, selon notre système de gestion environnementale ISO 14001.",
        ],
        challenges: [
          { title: "Les rebuts de production", body: "Les cartes rejetées, les composants désuets et les retailles de câbles ont besoin d’un débouché fiable qui reconnaît leur valeur." },
          { title: "Des conceptions confidentielles", body: "Les prototypes et les cartes rejetées peuvent révéler la conception d’un produit. Ils doivent être traités, pas revendus." },
          { title: "Les rapports environnementaux", body: "Beaucoup d’usines suivent leur taux de détournement et ont besoin d’une documentation sur la destination de leurs rebuts électroniques." },
        ],
        equipment: [
          "Cartes de circuits imprimés rejetées et désuètes",
          "Cartes de commande industrielle et composants d’automates",
          "Électronique d’essai et de mesure",
          "Retailles de câbles et de fils, faisceaux de câbles",
          "Blocs et modules d’alimentation",
          "Ordinateurs, écrans et équipement réseau de l’usine",
        ],
        approach: [
          { title: "Examiner vos flux de rebuts", body: "Nous regardons ce que produit chaque secteur de l’usine et comment c’est entreposé." },
          { title: "Soumission et logistique", body: "Les matières admissibles font l’objet d’une soumission, et les collectes sont planifiées selon le volume, des palettes occasionnelles aux collectes récurrentes." },
          { title: "Traitement", body: "Les cartes et les composants sont traités en vue de la récupération des matières, pas revendus." },
          { title: "Documentation", body: "Vous recevez une documentation pour vos registres environnementaux et de gestion des matières résiduelles." },
        ],
        faqs: [
          { q: "Achetez-vous les rebuts électroniques de production?", a: "Oui. Les rebuts de production admissibles, comme les cartes de circuits imprimés rejetées, les composants et les câbles, peuvent être achetés. La valeur dépend du type, de la catégorie, de la quantité et du marché." },
          { q: "Nos cartes rejetées seront-elles revendues?", a: "Non. Suntech traite les cartes en vue de la récupération des matières. Nous ne revendons ni cartes ni composants comme pièces fonctionnelles." },
          { q: "Pouvez-vous organiser des collectes récurrentes pour notre usine?", a: "Oui. Les usines qui ont des volumes réguliers peuvent planifier des collectes récurrentes dans le Grand Montréal ou un transport depuis les autres provinces." },
          { q: "Prenez-vous l’équipement de commande industrielle?", a: "Les cartes de commande industrielle et les composants de commande électronique sont acceptés. L’équipement volumineux ou inhabituel doit être décrit à l’avance pour que nous confirmions son acceptation." },
          { q: "Votre documentation peut-elle soutenir nos rapports environnementaux?", a: "Oui. Vous recevez la documentation de ce qui a été collecté et traité, qui peut appuyer vos registres de détournement." },
        ],
        seo: {
          title: "Recyclage électronique pour fabricants | Suntech Recycle",
          description: "Recyclage et achat de rebuts électroniques de production, de cartes désuètes, d’équipement de commande, de câbles et d’informatique d’usine, avec documentation.",
        },
        keywords: {
          primary: "recyclage électronique fabricants",
          secondary: ["rebuts électroniques de production", "recyclage électronique industriel"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Schools ───────────────────────────────────────────────────────── */
  {
    slug: "schools",
    relatedServices: ["computer-recycling", "laptop-recycling", "commercial-electronics-collection", "secure-data-destruction"],
    relatedMaterials: ["scrap-motherboards", "laptop-electronic-scrap"],
    copy: {
      en: {
        h1: "Electronics recycling for schools",
        summary: "Recycling of computer labs, Chromebooks, laptops, projectors and school IT, with student data protected.",
        intro: [
          "Schools, school service centres, colleges and universities retire technology on a regular cycle: computer labs, Chromebook carts, staff laptops, projectors and network equipment. Suntech Recycle helps education institutions recycle it responsibly and protect the student and staff data stored on it.",
          "Collections are planned around the school calendar, and equipment is processed at our R2v3 certified facility in Longueuil with documentation of destruction for data-bearing devices.",
        ],
        challenges: [
          { title: "Student and staff data", body: "Devices hold personal information about students, families and staff, which must be protected at disposal." },
          { title: "Planning around the calendar", body: "Refreshes often happen in summer or between terms, when access and staff availability are limited." },
          { title: "Several buildings", body: "School networks need consistent collections across many sites." },
        ],
        equipment: [
          "Chromebooks and student laptops",
          "Computer lab desktops and monitors",
          "Staff laptops and tablets",
          "Projectors and interactive display electronics",
          "Network switches and Wi-Fi equipment",
          "Printers and office electronics",
        ],
        approach: [
          { title: "Inventory by site", body: "Tell us the equipment and quantities for each building." },
          { title: "Scheduled collections", body: "We plan collections around the school calendar, building by building." },
          { title: "Data protection", body: "Data-bearing devices are destroyed or wiped, with a certificate of destruction for hard drives." },
          { title: "Documentation", body: "You receive documentation for each collection." },
        ],
        faqs: [
          { q: "Can schools recycle Chromebooks with Suntech?", a: "Yes. Chromebooks, student laptops and computer lab equipment are accepted. Device management should be removed where possible, and we handle the storage through our data destruction process." },
          { q: "Can you collect during the summer break?", a: "Yes. Many schools prefer summer or between-term collections. Tell us your dates and building access details early so we can plan." },
          { q: "Do you collect from multiple schools?", a: "Yes. Collections across several buildings can be planned together for school service centres, school boards and colleges." },
          { q: "How is student data protected?", a: "Data-bearing devices are separated and destroyed or wiped under our documented data security process, and you receive documentation of destruction." },
          { q: "Is collection free for schools?", a: "Collection is free for schools and other organizations with 12 or more items. Outside Greater Montreal, logistics costs depend on volume and distance." },
        ],
        seo: {
          title: "Electronics Recycling for Schools & Colleges | Suntech Recycle",
          description: "Recycle school computer labs, Chromebooks, laptops, projectors and IT with student data protected. Collections planned around the school calendar.",
        },
        keywords: {
          primary: "school electronics recycling",
          secondary: ["Chromebook recycling for schools", "school computer recycling", "education IT recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les établissements scolaires",
        summary: "Recyclage des laboratoires informatiques, des Chromebook, des portables, des projecteurs et de l’informatique scolaire, en protégeant les données des élèves.",
        intro: [
          "Les écoles, les centres de services scolaires, les cégeps et les universités renouvellent leur technologie selon un cycle régulier : laboratoires informatiques, chariots de Chromebook, portables du personnel, projecteurs et équipement réseau. Suntech Recycle aide les établissements d’enseignement à recycler cet équipement de façon responsable et à protéger les données des élèves et du personnel qu’il contient.",
          "Les collectes sont planifiées en fonction du calendrier scolaire, et l’équipement est traité à notre usine certifiée R2v3 de Longueuil, avec une preuve de destruction pour les supports contenant des données.",
        ],
        challenges: [
          { title: "Les données des élèves et du personnel", body: "Les appareils contiennent des renseignements personnels sur les élèves, les familles et le personnel, qui doivent être protégés lors de la mise au rebut." },
          { title: "Planifier selon le calendrier", body: "Les renouvellements ont souvent lieu l’été ou entre deux sessions, quand l’accès et la disponibilité du personnel sont limités." },
          { title: "Plusieurs bâtiments", body: "Les réseaux scolaires ont besoin de collectes uniformes sur de nombreux sites." },
        ],
        equipment: [
          "Chromebook et portables d’élèves",
          "Ordinateurs et écrans de laboratoires informatiques",
          "Portables et tablettes du personnel",
          "Projecteurs et électronique de tableaux interactifs",
          "Commutateurs et équipement Wi-Fi",
          "Imprimantes et appareils de bureau",
        ],
        approach: [
          { title: "Inventaire par site", body: "Indiquez-nous l’équipement et les quantités pour chaque bâtiment." },
          { title: "Des collectes planifiées", body: "Nous planifions les collectes selon le calendrier scolaire, bâtiment par bâtiment." },
          { title: "Protection des données", body: "Les supports contenant des données sont détruits ou effacés, avec un certificat de destruction pour les disques durs." },
          { title: "Documentation", body: "Vous recevez une documentation pour chaque collecte." },
        ],
        faqs: [
          { q: "Les écoles peuvent-elles recycler leurs Chromebook avec Suntech?", a: "Oui. Les Chromebook, les portables d’élèves et l’équipement des laboratoires informatiques sont acceptés. La gestion des appareils devrait être retirée si possible, et nous traitons le stockage selon notre processus de destruction des données." },
          { q: "Pouvez-vous collecter pendant les vacances d’été?", a: "Oui. Beaucoup d’écoles préfèrent une collecte l’été ou entre deux sessions. Indiquez-nous tôt vos dates et les modalités d’accès aux bâtiments pour que nous puissions planifier." },
          { q: "Collectez-vous dans plusieurs écoles?", a: "Oui. Les collectes dans plusieurs bâtiments peuvent être planifiées ensemble pour les centres de services scolaires, les commissions scolaires et les cégeps." },
          { q: "Comment les données des élèves sont-elles protégées?", a: "Les supports contenant des données sont isolés et détruits ou effacés selon notre processus documenté de sécurité des données, et vous recevez une preuve de destruction." },
          { q: "La collecte est-elle gratuite pour les écoles?", a: "La collecte est gratuite pour les écoles et les autres organisations à partir de 12 articles. Hors du Grand Montréal, les frais de logistique dépendent du volume et de la distance." },
        ],
        seo: {
          title: "Recyclage électronique pour écoles et cégeps | Suntech Recycle",
          description: "Recyclez les laboratoires informatiques, Chromebook, portables, projecteurs et l’informatique scolaire en protégeant les données des élèves.",
        },
        keywords: {
          primary: "recyclage électronique écoles",
          secondary: ["recyclage Chromebook écoles", "recyclage ordinateurs scolaires"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Healthcare ────────────────────────────────────────────────────── */
  {
    slug: "healthcare",
    relatedServices: ["secure-data-destruction", "hard-drive-shredding", "itad", "computer-recycling"],
    relatedMaterials: ["hard-drive-ssd-scrap", "scrap-motherboards"],
    copy: {
      en: {
        h1: "Electronics recycling for healthcare organizations",
        summary: "Secure recycling of computers, drives and IT equipment from hospitals, clinics and health networks.",
        intro: [
          "Hospitals, clinics, pharmacies, laboratories and long-term care facilities store personal health information on computers, servers, copiers and drives. When that equipment is retired, the information has to be destroyed in a way you can document.",
          "Suntech Recycle handles healthcare IT retirement with data destruction at its core: data-bearing devices are separated on arrival, destroyed or wiped, and documented, and the rest of the equipment is recycled at our R2v3 certified facility.",
        ],
        challenges: [
          { title: "Personal health information", body: "Health privacy laws, such as Quebec’s Law 25, Ontario’s PHIPA or Alberta’s Health Information Act, make secure disposal essential." },
          { title: "Proof of destruction", body: "Privacy officers and auditors need documentation showing that data on retired devices was destroyed." },
          { title: "Busy clinical environments", body: "Collections must fit around clinical operations and restricted areas." },
        ],
        equipment: [
          "Workstations, laptops and tablets",
          "Servers and storage holding patient records",
          "Hard drives and SSDs, loose or installed",
          "Copiers and multifunction printers with internal storage",
          "Phones and mobile devices",
          "Network and office electronics",
        ],
        approach: [
          { title: "Identify data-bearing equipment", body: "We help you list devices that hold data, including copiers and printers with internal drives." },
          { title: "Plan the collection", body: "Collections are scheduled around clinical activity and access restrictions." },
          { title: "Destroy and document", body: "Data-bearing devices are destroyed or wiped, with a certificate of destruction for hard drives." },
          { title: "Recycle the rest", body: "Remaining equipment is recycled at our certified facility." },
        ],
        faqs: [
          { q: "How should healthcare organizations dispose of computers?", a: "Treat every device that held patient data as sensitive: use a certified recycler that separates data-bearing devices, destroys the data and documents it. Suntech provides that process along with recycling of the equipment." },
          { q: "Do copiers and printers need data destruction?", a: "Many multifunction printers and copiers have internal storage. Tell us about them so their storage can be handled as data-bearing." },
          { q: "Can you help us meet privacy obligations?", a: "Our documentation of destruction supports your records under privacy laws such as Law 25, PHIPA or Alberta’s Health Information Act. Your organization remains responsible for its own compliance assessment." },
          { q: "Do you serve clinics and pharmacies, not just hospitals?", a: "Yes. Clinics, pharmacies, dental offices and laboratories can request collections in Greater Montreal or ship smaller quantities securely." },
          { q: "Do you accept medical devices?", a: "Medical equipment varies widely and may contain regulated components. Describe the equipment in advance so we can confirm whether it can be accepted." },
        ],
        seo: {
          title: "Healthcare Electronics Recycling | Suntech Recycle",
          description: "Secure recycling of computers, servers, drives and copiers for hospitals, clinics and pharmacies, with documented data destruction. Across Canada.",
        },
        keywords: {
          primary: "healthcare electronics recycling",
          secondary: ["hospital computer disposal", "medical data destruction", "clinic IT recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les établissements de santé",
        summary: "Recyclage sécurisé des ordinateurs, disques et équipement informatique des hôpitaux, cliniques et réseaux de santé.",
        intro: [
          "Les hôpitaux, les cliniques, les pharmacies, les laboratoires et les établissements de soins de longue durée conservent des renseignements de santé sur des ordinateurs, des serveurs, des photocopieurs et des disques. Quand cet équipement est retiré, ces renseignements doivent être détruits d’une façon que vous pouvez documenter.",
          "Suntech Recycle place la destruction des données au cœur du retrait de l’équipement informatique de santé : les supports contenant des données sont isolés à leur arrivée, détruits ou effacés et documentés, et le reste de l’équipement est recyclé à notre usine certifiée R2v3.",
        ],
        challenges: [
          { title: "Les renseignements de santé", body: "Les lois sur la protection des renseignements de santé, comme la Loi 25 au Québec, la PHIPA en Ontario ou la Health Information Act de l’Alberta, rendent la mise au rebut sécurisée essentielle." },
          { title: "La preuve de destruction", body: "Les responsables de la protection des renseignements personnels et les auditeurs ont besoin d’une documentation qui démontre la destruction des données." },
          { title: "Des milieux cliniques achalandés", body: "Les collectes doivent s’adapter aux activités cliniques et aux zones à accès restreint." },
        ],
        equipment: [
          "Postes de travail, portables et tablettes",
          "Serveurs et stockage contenant des dossiers de patients",
          "Disques durs et SSD, en vrac ou installés",
          "Photocopieurs et imprimantes multifonctions dotés d’un stockage interne",
          "Téléphones et appareils mobiles",
          "Équipement réseau et appareils de bureau",
        ],
        approach: [
          { title: "Repérer l’équipement contenant des données", body: "Nous vous aidons à dresser la liste des appareils qui contiennent des données, y compris les photocopieurs et imprimantes à disque interne." },
          { title: "Planifier la collecte", body: "Les collectes sont planifiées en fonction des activités cliniques et des restrictions d’accès." },
          { title: "Détruire et documenter", body: "Les supports contenant des données sont détruits ou effacés, avec un certificat de destruction pour les disques durs." },
          { title: "Recycler le reste", body: "Le reste de l’équipement est recyclé à notre usine certifiée." },
        ],
        faqs: [
          { q: "Comment un établissement de santé doit-il se départir de ses ordinateurs?", a: "Chaque appareil qui a contenu des données de patients doit être considéré comme sensible : faites appel à un recycleur certifié qui isole les supports contenant des données, détruit les données et le documente. Suntech offre ce processus, en plus du recyclage de l’équipement." },
          { q: "Les photocopieurs et les imprimantes ont-ils besoin d’une destruction des données?", a: "Beaucoup d’imprimantes multifonctions et de photocopieurs ont un stockage interne. Mentionnez-les pour que ce stockage soit traité comme un support de données." },
          { q: "Pouvez-vous nous aider à respecter nos obligations en matière de vie privée?", a: "Notre preuve de destruction appuie vos dossiers en vertu de lois comme la Loi 25, la PHIPA ou la Health Information Act de l’Alberta. Votre organisation demeure responsable de sa propre évaluation de conformité." },
          { q: "Servez-vous les cliniques et les pharmacies, pas seulement les hôpitaux?", a: "Oui. Les cliniques, les pharmacies, les cabinets dentaires et les laboratoires peuvent demander une collecte dans le Grand Montréal ou expédier de petites quantités de façon sécurisée." },
          { q: "Acceptez-vous les appareils médicaux?", a: "L’équipement médical varie beaucoup et peut contenir des composants réglementés. Décrivez-le à l’avance pour que nous confirmions s’il peut être accepté." },
        ],
        seo: {
          title: "Recyclage électronique en santé | Suntech Recycle",
          description: "Recyclage sécurisé des ordinateurs, serveurs, disques et photocopieurs des hôpitaux, cliniques et pharmacies, avec destruction documentée des données.",
        },
        keywords: {
          primary: "recyclage électronique santé",
          secondary: ["disposition ordinateurs hôpital", "destruction données médicales"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Government ────────────────────────────────────────────────────── */
  {
    slug: "government",
    relatedServices: ["itad", "secure-data-destruction", "commercial-electronics-collection", "data-center-decommissioning"],
    relatedMaterials: ["server-scrap", "hard-drive-ssd-scrap"],
    copy: {
      en: {
        h1: "Electronics recycling for government organizations",
        summary: "Documented recycling and data destruction for municipalities, public bodies and government departments.",
        intro: [
          "Municipalities, government departments, Crown corporations and public agencies retire large volumes of IT equipment and need to show that it was handled responsibly and that the data on it was destroyed. Suntech Recycle provides documented electronics recycling and data destruction for public sector organizations.",
          "Our facility is independently audited to SERI R2v3, ISO 14001 and ISO 45001, which gives procurement and audit teams verifiable criteria rather than vendor promises.",
        ],
        challenges: [
          { title: "Accountability for public assets", body: "Retired equipment must be accounted for and its disposal documented." },
          { title: "Sensitive information", body: "Citizen and operational data on retired devices must be destroyed, with proof." },
          { title: "Procurement requirements", body: "Purchasing teams often require certifications and documentation as part of the selection process." },
        ],
        equipment: [
          "Desktops, laptops and monitors",
          "Servers, storage and networking equipment",
          "Phones, radios and mobile devices",
          "Hard drives and removable media",
          "Printers, copiers and office electronics",
          "Data centre and server room equipment",
        ],
        approach: [
          { title: "Requirements review", body: "We review your documentation, security and logistics requirements." },
          { title: "Asset reconciliation", body: "Equipment received is reconciled against your list where one is provided." },
          { title: "Data destruction", body: "Data-bearing devices are destroyed or wiped with documentation of destruction." },
          { title: "Recycling and reporting", body: "Equipment is recycled at our certified facility and documented for close-out." },
        ],
        faqs: [
          { q: "Can Suntech provide documentation for public sector audits?", a: "Yes. We provide documentation of equipment received and processed and a certificate of destruction for hard drives. Tell us what your audit or procurement process requires." },
          { q: "What certifications does Suntech hold?", a: "SERI R2v3 for responsible electronics recycling, and ISO 14001 and ISO 45001, certified by Amtivo." },
          { q: "Do you work with municipalities outside Quebec?", a: "Yes, through freight collection or secure shipping coordinated from Longueuil. We have no offices outside Longueuil." },
          { q: "Can you reconcile equipment against our asset list?", a: "Yes. If you send your asset list, we reconcile the equipment we receive against it and report differences." },
          { q: "Do you handle radios and specialized equipment?", a: "Many radios and specialized electronics are accepted. Describe unusual or regulated equipment in advance so we can confirm." },
        ],
        seo: {
          title: "Government Electronics Recycling | Suntech Recycle",
          description: "Documented electronics recycling, asset reconciliation and data destruction for municipalities, public bodies and government departments across Canada.",
        },
        keywords: {
          primary: "government electronics recycling",
          secondary: ["municipal e-waste recycling", "public sector IT disposal", "government data destruction"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les organismes gouvernementaux",
        summary: "Recyclage et destruction des données documentés pour les municipalités, les organismes publics et les ministères.",
        intro: [
          "Les municipalités, les ministères, les sociétés d’État et les organismes publics retirent de grands volumes d’équipement informatique et doivent démontrer qu’il a été traité de façon responsable et que les données qu’il contenait ont été détruites. Suntech Recycle offre au secteur public un recyclage électronique et une destruction des données documentés.",
          "Notre usine est auditée de façon indépendante selon les normes SERI R2v3, ISO 14001 et ISO 45001, ce qui fournit aux équipes d’approvisionnement et d’audit des critères vérifiables plutôt que des promesses de fournisseur.",
        ],
        challenges: [
          { title: "La responsabilité envers les biens publics", body: "L’équipement retiré doit être comptabilisé et sa mise au rebut documentée." },
          { title: "Des renseignements sensibles", body: "Les données des citoyens et les données opérationnelles des appareils retirés doivent être détruites, preuves à l’appui." },
          { title: "Les exigences d’approvisionnement", body: "Les équipes d’approvisionnement exigent souvent des certifications et de la documentation dans le processus de sélection." },
        ],
        equipment: [
          "Ordinateurs de bureau, portables et écrans",
          "Serveurs, stockage et équipement réseau",
          "Téléphones, radios et appareils mobiles",
          "Disques durs et supports amovibles",
          "Imprimantes, photocopieurs et appareils de bureau",
          "Équipement de centres de données et de salles de serveurs",
        ],
        approach: [
          { title: "Revue des exigences", body: "Nous examinons vos exigences en matière de documentation, de sécurité et de logistique." },
          { title: "Rapprochement des actifs", body: "L’équipement reçu est rapproché de votre liste lorsque vous en fournissez une." },
          { title: "Destruction des données", body: "Les supports contenant des données sont détruits ou effacés, avec une preuve de destruction." },
          { title: "Recyclage et rapport", body: "L’équipement est recyclé à notre usine certifiée et documenté pour la clôture du dossier." },
        ],
        faqs: [
          { q: "Suntech peut-elle fournir une documentation pour les audits du secteur public?", a: "Oui. Nous fournissons la documentation de l’équipement reçu et traité ainsi qu’un certificat de destruction pour les disques durs. Indiquez-nous ce qu’exige votre processus d’audit ou d’approvisionnement." },
          { q: "Quelles certifications Suntech détient-elle?", a: "SERI R2v3 pour le recyclage responsable de l’électronique, ainsi qu’ISO 14001 et ISO 45001, par Amtivo." },
          { q: "Travaillez-vous avec des municipalités à l’extérieur du Québec?", a: "Oui, par collecte par transporteur ou expédition sécurisée coordonnées depuis Longueuil. Nous n’avons pas de bureau à l’extérieur de Longueuil." },
          { q: "Pouvez-vous rapprocher l’équipement de notre liste d’actifs?", a: "Oui. Si vous nous envoyez votre liste d’actifs, nous rapprochons l’équipement reçu de cette liste et signalons les écarts." },
          { q: "Prenez-vous les radios et l’équipement spécialisé?", a: "Beaucoup de radios et d’appareils spécialisés sont acceptés. Décrivez à l’avance l’équipement inhabituel ou réglementé pour que nous confirmions." },
        ],
        seo: {
          title: "Recyclage électronique pour le secteur public | Suntech Recycle",
          description: "Recyclage électronique documenté, rapprochement des actifs et destruction des données pour les municipalités, organismes publics et ministères.",
        },
        keywords: {
          primary: "recyclage électronique gouvernement",
          secondary: ["recyclage électronique municipalités", "destruction données secteur public"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── IT companies & MSPs ───────────────────────────────────────────── */
  {
    slug: "it-companies",
    relatedServices: ["itad", "electronic-scrap-buying", "secure-data-destruction", "laptop-recycling"],
    relatedMaterials: ["scrap-ram", "scrap-cpus", "scrap-motherboards", "hard-drive-ssd-scrap"],
    copy: {
      en: {
        h1: "Electronics recycling for IT companies and MSPs",
        summary: "A recycling and e-scrap partner for managed service providers, integrators and IT resellers.",
        intro: [
          "Managed service providers, integrators and IT resellers handle retired equipment for many clients at once: laptops from refresh projects, servers from migrations, boxes of drives and piles of components. Suntech Recycle gives IT companies a certified place to send it all.",
          "Client devices are handled with documented data destruction, and eligible component scrap is purchased, so you can offer clients responsible disposal while recovering value from scrap.",
        ],
        challenges: [
          { title: "Client data responsibility", body: "When you take back client devices, you take on responsibility for the data on them." },
          { title: "Mixed, recurring volumes", body: "Equipment arrives in uneven batches from different clients and projects." },
          { title: "Component scrap", body: "Memory, processors, boards and drives accumulate on your shelves and have value as scrap." },
        ],
        equipment: [
          "Client laptops and desktops",
          "Servers and storage from migrations",
          "Loose drives, memory and processors",
          "Network equipment from refreshes",
          "Monitors, docks and peripherals",
          "Cables and power supplies",
        ],
        approach: [
          { title: "Agree on a process", body: "We agree on how client equipment is identified, documented and handed over." },
          { title: "Collections as needed", body: "Regular or on-demand collections in Greater Montreal, freight or shipping elsewhere." },
          { title: "Destruction and grading", body: "Data devices are destroyed with documentation; component scrap is graded and valued." },
          { title: "Documentation per client", body: "Documentation can reference your client or project so you can pass it on." },
        ],
        faqs: [
          { q: "Can documentation reference our clients?", a: "Yes. Tell us how to label each batch, by client or project, and we will reference it in the documentation so you can pass it on." },
          { q: "Do you buy component scrap from IT companies?", a: "Yes. Memory, processors, boards, drives and other eligible scrap are purchased. Valuation depends on type, grade, quantity and market conditions." },
          { q: "Can you set up regular pickups?", a: "Yes. IT companies with steady volumes can plan regular or on-demand collections." },
          { q: "Do you buy working equipment we take back from clients?", a: "No. Suntech does not purchase working equipment for resale. We recycle equipment and buy eligible scrap." },
          { q: "Do you work with MSPs outside Quebec?", a: "Yes. We coordinate freight and secure shipping for IT companies in Ontario, Alberta, Saskatchewan and British Columbia." },
        ],
        seo: {
          title: "Electronics Recycling for IT Companies & MSPs | Suntech Recycle",
          description: "A certified recycling and e-scrap partner for MSPs, integrators and IT resellers: client device data destruction, component scrap purchasing and documentation.",
        },
        keywords: {
          primary: "MSP electronics recycling",
          secondary: ["IT company recycling partner", "ITAD for MSPs", "sell IT component scrap"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique pour les entreprises TI et les fournisseurs de services gérés",
        summary: "Un partenaire de recyclage et d’achat de rebuts pour les fournisseurs de services gérés, les intégrateurs et les revendeurs TI.",
        intro: [
          "Les fournisseurs de services gérés, les intégrateurs et les revendeurs TI gèrent l’équipement retiré de nombreux clients à la fois : portables de projets de renouvellement, serveurs de migrations, boîtes de disques et piles de composants. Suntech Recycle offre aux entreprises TI un endroit certifié où tout envoyer.",
          "Les appareils des clients font l’objet d’une destruction documentée des données, et les rebuts de composants admissibles sont achetés : vous offrez à vos clients une mise au rebut responsable tout en tirant une valeur des rebuts.",
        ],
        challenges: [
          { title: "La responsabilité des données des clients", body: "En reprenant les appareils de vos clients, vous assumez la responsabilité des données qu’ils contiennent." },
          { title: "Des volumes mixtes et récurrents", body: "L’équipement arrive par lots inégaux, de différents clients et projets." },
          { title: "Les rebuts de composants", body: "La mémoire, les processeurs, les cartes et les disques s’accumulent sur vos tablettes et ont une valeur comme rebuts." },
        ],
        equipment: [
          "Portables et ordinateurs de bureau des clients",
          "Serveurs et stockage issus de migrations",
          "Disques, mémoire et processeurs en vrac",
          "Équipement réseau issu de renouvellements",
          "Écrans, stations d’accueil et périphériques",
          "Câbles et blocs d’alimentation",
        ],
        approach: [
          { title: "Convenir d’un processus", body: "Nous convenons de la façon dont l’équipement des clients est identifié, documenté et remis." },
          { title: "Des collectes au besoin", body: "Collectes régulières ou sur demande dans le Grand Montréal, transport ou expédition ailleurs." },
          { title: "Destruction et classement", body: "Les supports de données sont détruits, preuves à l’appui; les rebuts de composants sont classés et évalués." },
          { title: "Une documentation par client", body: "La documentation peut faire référence à votre client ou à votre projet pour que vous puissiez la transmettre." },
        ],
        faqs: [
          { q: "La documentation peut-elle faire référence à nos clients?", a: "Oui. Indiquez-nous comment identifier chaque lot, par client ou par projet, et nous y ferons référence dans la documentation pour que vous puissiez la transmettre." },
          { q: "Achetez-vous les rebuts de composants des entreprises TI?", a: "Oui. La mémoire, les processeurs, les cartes, les disques et les autres rebuts admissibles sont achetés. La valeur dépend du type, de la catégorie, de la quantité et du marché." },
          { q: "Pouvez-vous organiser des collectes régulières?", a: "Oui. Les entreprises TI qui ont des volumes réguliers peuvent planifier des collectes périodiques ou sur demande." },
          { q: "Achetez-vous l’équipement fonctionnel que nous reprenons de nos clients?", a: "Non. Suntech n’achète pas d’équipement fonctionnel pour la revente. Nous recyclons l’équipement et achetons les rebuts admissibles." },
          { q: "Travaillez-vous avec des fournisseurs de services gérés à l’extérieur du Québec?", a: "Oui. Nous coordonnons le transport et l’expédition sécurisée pour les entreprises TI de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique." },
        ],
        seo: {
          title: "Recyclage électronique pour entreprises TI | Suntech Recycle",
          description: "Un partenaire certifié pour les fournisseurs de services gérés, intégrateurs et revendeurs TI : recyclage, destruction des données et achat de rebuts.",
        },
        keywords: {
          primary: "recyclage électronique entreprises TI",
          secondary: ["partenaire recyclage fournisseur de services gérés", "vendre rebuts de composants informatiques"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Repair shops & wholesalers ────────────────────────────────────── */
  {
    slug: "repair-shops-wholesalers",
    relatedServices: ["electronic-scrap-buying", "bulk-electronic-scrap-collection", "laptop-recycling"],
    relatedMaterials: ["laptop-electronic-scrap", "scrap-ram", "scrap-cpus", "scrap-motherboards", "computer-circuit-boards"],
    copy: {
      en: {
        h1: "Electronic scrap collection for repair shops and wholesalers",
        summary: "Scrap purchasing and collection for computer and phone repair shops, refurbishers and electronics wholesalers.",
        intro: [
          "Repair shops, refurbishers and electronics wholesalers produce a steady stream of scrap: boards from devices that cannot be repaired, pulled memory and processors, damaged stock and obsolete inventory. Suntech Recycle buys eligible electronic scrap and offers collection for larger or recurring volumes.",
          "Scrap is graded transparently and processed for material recovery at our R2v3 certified facility, so you get value for your scrap and a responsible destination for it.",
        ],
        challenges: [
          { title: "Small, steady volumes", body: "Scrap accumulates continuously and takes up valuable shelf and storage space." },
          { title: "Knowing what it is worth", body: "Different boards and components grade very differently; sorting helps you get a fair quote." },
          { title: "Batteries and safety", body: "Loose lithium-ion batteries from phones and laptops need separate, safe handling." },
        ],
        equipment: [
          "Phone, tablet and laptop boards",
          "Desktop and server motherboards",
          "Pulled memory and processors",
          "Hard drives and SSDs (destroyed securely)",
          "Damaged or obsolete stock",
          "Cables, chargers and power supplies",
        ],
        approach: [
          { title: "Sort as you go", body: "Keep boards, memory, processors, drives and cable in separate containers." },
          { title: "Send photos for a quote", body: "We grade from photos and quantities and confirm on receipt." },
          { title: "Drop off or collection", body: "Deliver to our Longueuil facility, or plan a collection or freight for larger lots." },
          { title: "Settlement", body: "Material is checked on receipt and settled according to the quote." },
        ],
        faqs: [
          { q: "Do you buy scrap from small repair shops?", a: "Yes. Repair shops can sell eligible scrap such as boards, memory, processors and drives. Smaller lots are often easiest to deliver to our Longueuil facility after confirming with us." },
          { q: "How should a repair shop sort scrap?", a: "Separate phone and tablet boards, laptop boards, motherboards, memory, processors, drives and cable. Sorting makes grading clearer and usually improves your quote." },
          { q: "Do you accept loose phone and laptop batteries?", a: "Loose lithium-ion batteries are reviewed separately and must be declared before shipment. Do not mix them with other scrap." },
          { q: "Do wholesalers sell damaged or obsolete stock to you?", a: "Yes, as scrap. We process it for material recovery; we do not resell working products." },
          { q: "Can you collect scrap on a regular schedule?", a: "Yes. Shops and wholesalers with steady volumes can plan regular collections in Greater Montreal, or freight for larger lots from other provinces." },
        ],
        seo: {
          title: "E-Scrap Buyers for Repair Shops & Wholesalers | Suntech Recycle",
          description: "Sell electronic scrap from your repair shop or wholesale business: boards, memory, CPUs, drives and damaged stock. Transparent grading, drop-off or collection.",
        },
        keywords: {
          primary: "electronic scrap for repair shops",
          secondary: ["sell phone boards scrap", "repair shop e-scrap buyer", "wholesale electronic scrap"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Collecte de rebuts électroniques pour les ateliers de réparation et les grossistes",
        summary: "Achat et collecte de rebuts pour les ateliers de réparation d’ordinateurs et de téléphones, les entreprises de remise en état et les grossistes en électronique.",
        intro: [
          "Les ateliers de réparation, les entreprises de remise en état et les grossistes en électronique produisent un flux constant de rebuts : cartes d’appareils irréparables, mémoire et processeurs retirés, stock endommagé et inventaire désuet. Suntech Recycle achète les rebuts électroniques admissibles et offre la collecte pour les volumes importants ou récurrents.",
          "Les rebuts sont classés de façon transparente et traités en vue de la récupération des matières à notre usine certifiée R2v3 : vous obtenez une valeur pour vos rebuts et une destination responsable.",
        ],
        challenges: [
          { title: "De petits volumes constants", body: "Les rebuts s’accumulent continuellement et prennent un espace précieux sur les tablettes et dans l’entrepôt." },
          { title: "Connaître leur valeur", body: "Les cartes et les composants se classent très différemment; le tri vous aide à obtenir une soumission juste." },
          { title: "Les batteries et la sécurité", body: "Les batteries au lithium-ion en vrac des téléphones et des portables exigent une manutention distincte et sécuritaire." },
        ],
        equipment: [
          "Cartes de téléphones, de tablettes et de portables",
          "Cartes mères d’ordinateurs de bureau et de serveurs",
          "Mémoire et processeurs retirés",
          "Disques durs et SSD (détruits de façon sécurisée)",
          "Stock endommagé ou désuet",
          "Câbles, chargeurs et blocs d’alimentation",
        ],
        approach: [
          { title: "Trier au fur et à mesure", body: "Gardez les cartes, la mémoire, les processeurs, les disques et les câbles dans des contenants distincts." },
          { title: "Envoyer des photos pour une soumission", body: "Nous évaluons à partir des photos et des quantités, puis confirmons à la réception." },
          { title: "Dépôt ou collecte", body: "Livrez à notre usine de Longueuil, ou planifiez une collecte ou un transport pour les lots importants." },
          { title: "Règlement", body: "Les matières sont vérifiées à la réception et réglées selon la soumission." },
        ],
        faqs: [
          { q: "Achetez-vous les rebuts des petits ateliers de réparation?", a: "Oui. Les ateliers peuvent vendre leurs rebuts admissibles comme les cartes, la mémoire, les processeurs et les disques. Les petits lots sont souvent plus simples à livrer à notre usine de Longueuil, après en avoir convenu avec nous." },
          { q: "Comment un atelier de réparation doit-il trier ses rebuts?", a: "Séparez les cartes de téléphones et de tablettes, les cartes de portables, les cartes mères, la mémoire, les processeurs, les disques et les câbles. Le tri rend le classement plus clair et améliore généralement votre soumission." },
          { q: "Acceptez-vous les batteries de téléphones et de portables en vrac?", a: "Les batteries au lithium-ion en vrac sont évaluées séparément et doivent être déclarées avant l’envoi. Ne les mélangez pas avec les autres rebuts." },
          { q: "Les grossistes peuvent-ils vous vendre du stock endommagé ou désuet?", a: "Oui, comme rebuts. Nous le traitons en vue de la récupération des matières; nous ne revendons pas de produits fonctionnels." },
          { q: "Pouvez-vous collecter les rebuts selon un horaire régulier?", a: "Oui. Les ateliers et les grossistes qui ont des volumes réguliers peuvent planifier des collectes périodiques dans le Grand Montréal, ou un transport pour les lots importants des autres provinces." },
        ],
        seo: {
          title: "Achat de rebuts pour ateliers et grossistes | Suntech Recycle",
          description: "Vendez les rebuts électroniques de votre atelier ou entreprise de gros : cartes, mémoire, processeurs, disques et stock endommagé. Classement transparent.",
        },
        keywords: {
          primary: "rebuts électroniques ateliers de réparation",
          secondary: ["vendre cartes de téléphones rebuts", "acheteur rebuts grossiste électronique"],
          intent: "transactional",
        },
      },
    },
  },
];
