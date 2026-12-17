import type { ServiceEntry } from "@/content/types";

/**
 * Collection, e-scrap purchasing and material recovery.
 * Suntech buys electronic SCRAP for downstream material recovery. It does not
 * buy working equipment for resale. Never publish prices, payment terms,
 * minimum quantities, recovery rates or precious-metal yields.
 */
export const SCRAP_SERVICES: ServiceEntry[] = [
  /* ── Commercial electronics collection ─────────────────────────────── */
  {
    slug: "commercial-electronics-collection",
    image: "pallet-collection",
    certifications: ["r2v3", "iso45001"],
    relatedServices: ["electronics-recycling", "it-equipment-disposal", "bulk-electronic-scrap-collection", "secure-data-destruction"],
    relatedMaterials: ["computer-cables", "computer-circuit-boards"],
    relatedIndustries: ["businesses", "schools", "healthcare", "government", "manufacturers"],
    copy: {
      en: {
        h1: "Commercial electronics collection",
        summary: "Scheduled collection of retired electronics from offices, institutions and industrial sites.",
        intro: [
          "Suntech Recycle collects retired electronics from businesses, institutions and public organizations. In Greater Montreal, collections are run from our facility in Longueuil and are free for businesses with 12 or more items. In other regions, we organize freight collection for larger volumes.",
          "Collections are documented from the moment equipment leaves your site, and data-bearing devices are kept identifiable so they can be handled through our data destruction process.",
        ],
        audience: [
          "Offices and corporate headquarters",
          "Schools, colleges and universities",
          "Hospitals, clinics and healthcare networks",
          "Municipalities and government buildings",
          "Warehouses, plants and industrial sites",
        ],
        equipmentTitle: "What we collect",
        equipment: [
          "Computers, laptops and monitors",
          "Servers, storage and networking equipment",
          "Printers, copiers and office electronics",
          "Phones, tablets and telecom equipment",
          "Cables, power supplies and components",
          "Mixed electronic equipment on pallets or in bins",
        ],
        process: [
          { title: "Request a collection", body: "Use the form or call us with the equipment, approximate quantity and the site address." },
          { title: "We confirm the details", body: "We confirm eligibility, the date and anything we need on site, such as dock access or packaging." },
          { title: "Collection", body: "Equipment is loaded and transported to our Longueuil facility, by our team or by arranged freight." },
          { title: "Processing and documentation", body: "Equipment is recorded, data-bearing devices are separated and you receive documentation of what was collected." },
        ],
        benefits: [
          { title: "Free from 12 items", body: "Collection is free for businesses with 12 or more items, wherever we collect. Smaller lots can be dropped off at our Longueuil facility or shipped to us." },
          { title: "Documented from your dock", body: "Each collection is recorded, so you know what left your site and what happened to it." },
          { title: "Safe loading", body: "Collections are carried out under our ISO 45001 occupational health and safety management system." },
        ],
        availability:
          "Direct collection is available across Greater Montreal, including Montreal, Laval, Longueuil, Brossard, Boucherville, Terrebonne and the West Island. For businesses in Quebec City, Sherbrooke, Gatineau and in Ontario, Alberta, Saskatchewan and British Columbia, we arrange freight collection for larger volumes.",
        faqs: [
          { q: "Is electronics collection free for businesses?", a: "Yes, for businesses with 12 or more items. Collection is free wherever we collect: across Greater Montreal, elsewhere in Quebec and in the other provinces we serve. Smaller lots can be dropped off at our Longueuil facility or shipped to us, and we suggest the most practical option when you send your list." },
          { q: "How do I arrange an electronics collection?", a: "Fill in the collection request form with the equipment type, approximate quantity, location and any site details, or call us. We reply within one business day to confirm the plan." },
          { q: "Does equipment need to be palletized?", a: "It is not required for smaller collections, but palletized and wrapped equipment is faster and safer to load. For freight collections outside Greater Montreal, palletized loads are usually required by carriers." },
          { q: "Do you collect from multiple sites?", a: "Yes. Collections from several offices, schools or branches can be planned together. Send us the addresses and quantities for each location." },
          { q: "What happens to data-bearing devices in a collection?", a: "Hard drives, laptops, phones and other data-bearing devices are kept identifiable and handled through our data destruction process. You receive documentation, including a certificate of destruction for hard drives." },
          { q: "Do you collect batteries and CRT monitors?", a: "Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately. Please mention them in your request so we can confirm whether and how they can be included." },
        ],
        seo: {
          title: "Commercial Electronics Collection & Pickup | Suntech Recycle",
          description: "Scheduled electronics collection for offices, schools, healthcare and industrial sites. Free for businesses with 12 or more items, wherever we collect.",
        },
        keywords: {
          primary: "commercial electronics collection",
          secondary: ["business electronics pickup", "corporate e-waste collection", "electronics pickup Montreal", "office electronics collection"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Collecte d’électronique pour les entreprises",
        summary: "Collecte planifiée de l’électronique retirée des bureaux, des institutions et des sites industriels.",
        intro: [
          "Suntech Recycle collecte l’électronique retirée des entreprises, des institutions et des organismes publics. Dans le Grand Montréal, les collectes partent de notre usine de Longueuil et sont gratuites pour les entreprises à partir de 12 articles. Dans les autres régions, nous organisons une collecte par transporteur pour les volumes importants.",
          "Les collectes sont documentées dès que l’équipement quitte votre site, et les supports contenant des données restent faciles à repérer pour suivre notre processus de destruction des données.",
        ],
        audience: [
          "Les bureaux et les sièges sociaux",
          "Les écoles, les cégeps et les universités",
          "Les hôpitaux, les cliniques et les réseaux de santé",
          "Les municipalités et les édifices gouvernementaux",
          "Les entrepôts, les usines et les sites industriels",
        ],
        equipmentTitle: "Ce que nous collectons",
        equipment: [
          "Ordinateurs, portables et écrans",
          "Serveurs, stockage et équipement réseau",
          "Imprimantes, photocopieurs et appareils de bureau",
          "Téléphones, tablettes et équipement de télécommunications",
          "Câbles, blocs d’alimentation et composants",
          "Équipement électronique mixte sur palettes ou en bacs",
        ],
        process: [
          { title: "Demandez une collecte", body: "Utilisez le formulaire ou appelez-nous en précisant l’équipement, la quantité approximative et l’adresse du site." },
          { title: "Nous confirmons les détails", body: "Nous confirmons l’admissibilité, la date et ce dont nous avons besoin sur place, comme l’accès au quai ou l’emballage." },
          { title: "Collecte", body: "L’équipement est chargé et transporté jusqu’à notre usine de Longueuil, par notre équipe ou par un transporteur." },
          { title: "Traitement et documentation", body: "L’équipement est consigné, les supports contenant des données sont isolés et vous recevez la documentation de ce qui a été collecté." },
        ],
        benefits: [
          { title: "Gratuite dès 12 articles", body: "La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les plus petits lots peuvent être déposés à notre usine de Longueuil ou nous être expédiés." },
          { title: "Documentée dès votre quai", body: "Chaque collecte est consignée : vous savez ce qui a quitté votre site et ce qu’il en est advenu." },
          { title: "Un chargement sécuritaire", body: "Les collectes sont réalisées selon notre système de gestion de la santé et de la sécurité du travail ISO 45001." },
        ],
        availability:
          "La collecte directe est offerte partout dans le Grand Montréal, notamment à Montréal, à Laval, à Longueuil, à Brossard, à Boucherville, à Terrebonne et dans l’Ouest-de-l’Île. Pour les entreprises de Québec, de Sherbrooke, de Gatineau et de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique, nous organisons une collecte par transporteur pour les volumes importants.",
        faqs: [
          { q: "La collecte d’électronique est-elle gratuite pour les entreprises?", a: "Oui, pour les entreprises à partir de 12 articles. La collecte est gratuite partout où nous collectons : dans le Grand Montréal, ailleurs au Québec et dans les autres provinces que nous desservons. Les plus petits lots peuvent être déposés à notre usine de Longueuil ou nous être expédiés; nous proposons l’option la plus pratique à la réception de votre liste." },
          { q: "Comment organiser une collecte d’électronique?", a: "Remplissez le formulaire de demande de collecte en précisant le type d’équipement, la quantité approximative, l’emplacement et les détails du site, ou appelez-nous. Nous répondons en un jour ouvrable pour confirmer le plan." },
          { q: "L’équipement doit-il être mis sur palettes?", a: "Ce n’est pas obligatoire pour les petites collectes, mais l’équipement mis sur palettes et emballé se charge plus vite et de façon plus sécuritaire. Pour les collectes par transporteur hors du Grand Montréal, les transporteurs exigent généralement des palettes." },
          { q: "Collectez-vous sur plusieurs sites?", a: "Oui. Les collectes dans plusieurs bureaux, écoles ou succursales peuvent être planifiées ensemble. Envoyez-nous les adresses et les quantités pour chaque emplacement." },
          { q: "Que deviennent les supports contenant des données lors d’une collecte?", a: "Les disques durs, portables, téléphones et autres supports contenant des données restent identifiables et suivent notre processus de destruction des données. Vous recevez une preuve, dont un certificat de destruction pour les disques durs." },
          { q: "Collectez-vous les batteries et les écrans cathodiques?", a: "Les piles et batteries, les écrans cathodiques, les lampes et les appareils contenant du mercure sont évalués séparément. Mentionnez-les dans votre demande pour que nous confirmions s’ils peuvent être inclus, et comment." },
        ],
        seo: {
          title: "Collecte d’électronique pour entreprises | Suntech Recycle",
          description: "Collecte planifiée d’électronique pour bureaux, écoles, établissements de santé et usines. Gratuite pour les entreprises dès 12 articles.",
        },
        keywords: {
          primary: "collecte d’électronique pour entreprises",
          secondary: ["collecte de matériel informatique", "cueillette électronique entreprise", "collecte e-déchets Montréal"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── Bulk electronic scrap collection ──────────────────────────────── */
  {
    slug: "bulk-electronic-scrap-collection",
    image: "forklift-loading",
    certifications: ["r2v3", "iso45001"],
    relatedServices: ["electronic-scrap-buying", "material-recovery", "commercial-electronics-collection"],
    relatedMaterials: ["computer-circuit-boards", "scrap-motherboards", "server-scrap", "computer-cables"],
    relatedIndustries: ["repair-shops-wholesalers", "it-companies", "manufacturers", "data-centres"],
    copy: {
      en: {
        h1: "Bulk electronic scrap collection",
        summary: "Collection and freight for large volumes of electronic scrap: pallets, gaylord boxes and truckloads.",
        intro: [
          "Suppliers with steady or large volumes of electronic scrap need dependable logistics as much as a fair quote. Suntech Recycle collects bulk e-scrap, from a few pallets of boards to full truckloads of mixed electronic scrap, for processing and material recovery at our facility in Longueuil.",
          "Bulk collection is usually combined with our electronic scrap purchasing: we review the material, quote on the lot, then plan the collection or freight that suits the volume and location.",
        ],
        audience: [
          "Repair shops and refurbishers with non-repairable scrap",
          "Wholesalers and distributors with damaged or obsolete stock",
          "IT companies and ITAD providers with processed scrap",
          "Manufacturers with electronic production scrap",
          "Data centres with recurring component scrap",
        ],
        equipmentTitle: "Bulk material we collect",
        equipment: [
          "Circuit boards and motherboards in bulk",
          "Server and networking scrap",
          "Mixed computer components (RAM, CPUs, cards)",
          "Power supplies and cable lots",
          "Hard drives and SSDs for destruction",
          "Mixed electronic scrap in gaylords",
        ],
        process: [
          { title: "Describe the volume", body: "Tell us the material types, approximate weight or number of pallets, packaging and location. Photos help us grade." },
          { title: "Quote and plan", body: "We quote on the lot and agree on collection or freight, packaging and frequency." },
          { title: "Collection or freight", body: "Loads are collected in Greater Montreal or shipped by freight from other regions." },
          { title: "Receiving and settlement", body: "Material is weighed and checked on receipt and settled on the basis agreed in the quote." },
        ],
        benefits: [
          { title: "Built for volume", body: "Pallets, gaylords and truckloads are planned as logistics, not as one-off pickups." },
          { title: "Recurring collections", body: "Suppliers with steady volumes can plan regular collections instead of booking each load." },
          { title: "Certified destination", body: "Material is received and processed at an R2v3 certified facility with qualified downstream channels." },
        ],
        availability:
          "Bulk collection is available across Greater Montreal from our Longueuil facility. For suppliers elsewhere in Quebec and in Ontario, Alberta, Saskatchewan and British Columbia, we arrange freight for palletized loads.",
        faqs: [
          { q: "What counts as bulk electronic scrap?", a: "Typically palletized or boxed loads of scrap such as circuit boards, server components, mixed computer parts, power supplies and cable. If you are unsure whether your volume qualifies, send us a description and photos." },
          { q: "Do you buy bulk e-scrap or just collect it?", a: "Both. Bulk collection is usually combined with our electronic scrap purchasing. We quote on eligible material, then plan the logistics." },
          { q: "How should bulk scrap be packed?", a: "Pallets should be stretch-wrapped and stable, and gaylord boxes closed or covered. Keeping material types separate, for example boards apart from cable, usually improves grading." },
          { q: "Can you set up recurring collections?", a: "Yes. Suppliers with steady volumes can plan regular collections. Tell us the expected frequency and volume." },
          { q: "How is bulk material checked when it arrives?", a: "Each load is checked and graded when it is received at our facility, and the grade is confirmed against the description used for your quote. We walk you through the process before the first load." },
          { q: "Do you collect bulk scrap outside Quebec?", a: "Yes, by freight. We coordinate collection of palletized loads from other provinces, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Bulk Electronic Scrap Collection | Suntech Recycle",
          description: "Collection and freight for bulk e-scrap: boards, server scrap, components and cable by the pallet, gaylord or truckload. Quoted from Longueuil, Quebec.",
        },
        keywords: {
          primary: "bulk electronic scrap collection",
          secondary: ["bulk e-scrap", "bulk electronic scrap buyers", "e-scrap freight", "electronic scrap pickup"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Collecte de rebuts électroniques en vrac",
        summary: "Collecte et transport de grands volumes de rebuts électroniques : palettes, boîtes gaylord et chargements complets.",
        intro: [
          "Les fournisseurs qui ont des volumes réguliers ou importants de rebuts électroniques ont besoin d’une logistique fiable autant que d’une soumission juste. Suntech Recycle collecte les rebuts électroniques en vrac, de quelques palettes de cartes à des chargements complets de rebuts mixtes, en vue de leur traitement et de la récupération des matières à notre usine de Longueuil.",
          "La collecte en vrac va généralement de pair avec notre achat de rebuts électroniques : nous examinons la matière, faisons une soumission pour le lot, puis planifions la collecte ou le transport adaptés au volume et à l’emplacement.",
        ],
        audience: [
          "Les ateliers de réparation et de remise en état qui ont des rebuts irréparables",
          "Les grossistes et les distributeurs qui ont du stock endommagé ou désuet",
          "Les entreprises TI et les fournisseurs d’ITAD qui ont des rebuts traités",
          "Les fabricants qui ont des rebuts électroniques de production",
          "Les centres de données qui ont des rebuts de composants récurrents",
        ],
        equipmentTitle: "Matières en vrac que nous collectons",
        equipment: [
          "Cartes de circuits imprimés et cartes mères en vrac",
          "Rebuts de serveurs et d’équipement réseau",
          "Composants informatiques mixtes (mémoire, processeurs, cartes)",
          "Lots de blocs d’alimentation et de câbles",
          "Disques durs et SSD à détruire",
          "Rebuts électroniques mixtes en boîtes gaylord",
        ],
        process: [
          { title: "Décrivez le volume", body: "Indiquez les types de matières, le poids approximatif ou le nombre de palettes, l’emballage et l’emplacement. Des photos nous aident à évaluer." },
          { title: "Soumission et plan", body: "Nous faisons une soumission pour le lot et convenons de la collecte ou du transport, de l’emballage et de la fréquence." },
          { title: "Collecte ou transport", body: "Les chargements sont collectés dans le Grand Montréal ou expédiés par transporteur depuis les autres régions." },
          { title: "Réception et règlement", body: "Les matières sont pesées et vérifiées à la réception, puis réglées selon les modalités convenues dans la soumission." },
        ],
        benefits: [
          { title: "Conçu pour le volume", body: "Les palettes, les boîtes gaylord et les chargements complets sont planifiés comme de la logistique, pas comme des collectes ponctuelles." },
          { title: "Des collectes récurrentes", body: "Les fournisseurs qui ont des volumes réguliers peuvent planifier des collectes périodiques plutôt que de réserver chaque chargement." },
          { title: "Une destination certifiée", body: "Les matières sont reçues et traitées dans une usine certifiée R2v3 qui s’appuie sur des filières qualifiées en aval." },
        ],
        availability:
          "La collecte en vrac est offerte partout dans le Grand Montréal depuis notre usine de Longueuil. Pour les fournisseurs des autres régions du Québec et de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique, nous organisons le transport des chargements sur palettes.",
        faqs: [
          { q: "Qu’entend-on par rebuts électroniques en vrac?", a: "Généralement des chargements sur palettes ou en boîtes de rebuts comme des cartes de circuits imprimés, des composants de serveurs, des pièces informatiques mixtes, des blocs d’alimentation et des câbles. En cas de doute sur votre volume, envoyez-nous une description et des photos." },
          { q: "Achetez-vous les rebuts en vrac ou les collectez-vous seulement?", a: "Les deux. La collecte en vrac va généralement de pair avec notre achat de rebuts électroniques. Nous faisons une soumission pour les matières admissibles, puis nous planifions la logistique." },
          { q: "Comment emballer les rebuts en vrac?", a: "Les palettes doivent être stables et pellicule-emballées, et les boîtes gaylord fermées ou couvertes. Garder les types de matières séparés, par exemple les cartes à part des câbles, améliore généralement le classement." },
          { q: "Pouvez-vous organiser des collectes récurrentes?", a: "Oui. Les fournisseurs qui ont des volumes réguliers peuvent planifier des collectes périodiques. Indiquez-nous la fréquence et le volume prévus." },
          { q: "Comment les matières en vrac sont-elles vérifiées à leur arrivée?", a: "Chaque chargement est vérifié et classé à sa réception à notre usine, et la catégorie est confirmée par rapport à la description utilisée pour votre soumission. Nous vous expliquons le processus avant le premier chargement." },
          { q: "Collectez-vous les rebuts en vrac à l’extérieur du Québec?", a: "Oui, par transporteur. Nous coordonnons la collecte des chargements sur palettes depuis les autres provinces, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Collecte de rebuts électroniques en vrac | Suntech Recycle",
          description: "Collecte et transport de rebuts électroniques en vrac : cartes, rebuts de serveurs, composants et câbles à la palette, en boîte gaylord ou par camion.",
        },
        keywords: {
          primary: "collecte de rebuts électroniques en vrac",
          secondary: ["rebuts électroniques en vrac", "acheteur de rebuts électroniques", "transport de rebuts électroniques"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── Electronic scrap purchasing ───────────────────────────────────── */
  {
    slug: "electronic-scrap-buying",
    certifications: ["r2v3", "iso14001"],
    relatedServices: ["bulk-electronic-scrap-collection", "material-recovery", "itad"],
    relatedMaterials: ["scrap-motherboards", "scrap-ram", "scrap-cpus", "computer-circuit-boards", "server-scrap", "telecom-electronic-scrap"],
    relatedIndustries: ["repair-shops-wholesalers", "it-companies", "data-centres", "manufacturers"],
    copy: {
      en: {
        h1: "We buy electronic scrap",
        summary: "Suntech purchases eligible electronic scrap, from circuit boards and processors to server and telecom scrap.",
        intro: [
          "Suntech Recycle buys eligible electronic scrap from businesses, IT companies, repair shops, wholesalers and data centres across Canada. Motherboards, memory, processors, circuit boards, server and telecom scrap, drives and cable all contain recoverable materials, and we pay for eligible material based on what it is and how much there is.",
          "We purchase scrap for downstream material recovery through our R2v3 certified process. We do not buy working computers or equipment for resale or refurbishment.",
        ],
        audience: [
          "Computer and phone repair shops",
          "Electronics wholesalers and distributors",
          "IT companies, MSPs and ITAD providers",
          "Data centres and hosting providers",
          "Manufacturers with electronic production scrap",
        ],
        equipmentTitle: "Scrap we purchase",
        equipment: [
          "Motherboards and computer circuit boards",
          "RAM and memory modules",
          "CPUs and processors",
          "Expansion cards and graphics cards",
          "Server, networking and telecom scrap",
          "Hard drives and SSDs (destroyed securely)",
          "Power supplies and computer cables",
        ],
        process: [
          { title: "Send details and photos", body: "Tell us the material types, approximate quantities and location." },
          { title: "Grading and quote", body: "We confirm what we accept and quote based on type, grade, quantity and market conditions." },
          { title: "Delivery or collection", body: "Deliver to our Longueuil facility or plan a collection or freight, depending on volume." },
          { title: "Receiving and settlement", body: "Material is checked on receipt and settled according to the quote." },
        ],
        benefits: [
          { title: "Value for eligible scrap", body: "Boards, memory, processors and other eligible scrap are bought, not just taken away." },
          { title: "Transparent grading", body: "We explain how your material is graded so you understand the quote and can sort future lots for better value." },
          { title: "Responsible end destination", body: "Purchased scrap is processed for material recovery under our R2v3 and ISO 14001 certified management systems." },
        ],
        availability:
          "Suppliers can deliver to our facility in Longueuil or request a collection. Collection is free for businesses with 12 or more items, including freight collection of larger lots from other provinces.",
        faqs: [
          { q: "What electronic scrap does Suntech buy?", a: "We buy eligible scrap such as motherboards, circuit boards, RAM, CPUs, expansion cards, server and networking boards, telecom scrap, hard drives and SSDs, power supplies and computer cables. See the scrap catalogue for each category." },
          { q: "How is electronic scrap priced?", a: "Scrap valuation depends on material type, grade, quantity, composition and current market conditions. We do not publish fixed prices; every lot is quoted individually." },
          { q: "Do you buy working computers or laptops?", a: "No. Suntech buys electronic scrap for material recovery. We do not buy working equipment for resale or refurbishment." },
          { q: "Is there a minimum quantity?", a: "For collection, the threshold is 12 items: collection is free for businesses with 12 or more items, wherever we collect. Smaller lots can be delivered to our Longueuil facility after you contact us, or shipped. Tell us what you have and we confirm the most practical option." },
          { q: "Should I sort my scrap before selling?", a: "Sorting by type, for example RAM separate from CPUs and high-grade boards separate from low-grade boards, usually makes grading clearer and can improve your quote." },
          { q: "What happens to hard drives in a scrap lot?", a: "Hard drives and SSDs are treated as data-bearing devices and destroyed securely before their materials are recovered. A certificate of destruction for hard drives is available." },
          { q: "Can I sell electronic scrap from outside Quebec?", a: "Yes. We buy from suppliers across Canada. Collection is free for businesses with 12 or more items, including freight collection from other provinces, and smaller lots can be shipped to us." },
        ],
        seo: {
          title: "Electronic Scrap Purchasing for Businesses | Suntech Recycle",
          description: "Sell eligible electronic scrap to Suntech: motherboards, RAM, CPUs, circuit boards, server and telecom scrap. Quoted per lot, delivered or collected.",
        },
        keywords: {
          primary: "electronic scrap buyers",
          secondary: ["we buy electronic scrap", "electronic scrap buyers Canada", "sell electronic scrap", "e-scrap buyers"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Nous achetons vos rebuts électroniques",
        summary: "Suntech achète les rebuts électroniques admissibles, des cartes de circuits imprimés et processeurs aux rebuts de serveurs et de télécommunications.",
        intro: [
          "Suntech Recycle achète les rebuts électroniques admissibles des entreprises, des entreprises TI, des ateliers de réparation, des grossistes et des centres de données de partout au Canada. Les cartes mères, la mémoire, les processeurs, les cartes de circuits imprimés, les rebuts de serveurs et de télécommunications, les disques et les câbles contiennent des matières récupérables, et nous payons les matières admissibles selon leur nature et leur quantité.",
          "Nous achetons les rebuts en vue de la récupération des matières en aval, selon notre processus certifié R2v3. Nous n’achetons pas d’ordinateurs ni d’équipement fonctionnels pour la revente ou la remise à neuf.",
        ],
        audience: [
          "Les ateliers de réparation d’ordinateurs et de téléphones",
          "Les grossistes et les distributeurs d’électronique",
          "Les entreprises TI, les fournisseurs de services gérés et les fournisseurs d’ITAD",
          "Les centres de données et les hébergeurs",
          "Les fabricants qui ont des rebuts électroniques de production",
        ],
        equipmentTitle: "Rebuts que nous achetons",
        equipment: [
          "Cartes mères et cartes de circuits imprimés",
          "Mémoire vive et modules de mémoire",
          "Processeurs",
          "Cartes d’extension et cartes graphiques",
          "Rebuts de serveurs, de réseau et de télécommunications",
          "Disques durs et SSD (détruits de façon sécurisée)",
          "Blocs d’alimentation et câbles informatiques",
        ],
        process: [
          { title: "Envoyez les détails et des photos", body: "Indiquez les types de matières, les quantités approximatives et l’emplacement." },
          { title: "Classement et soumission", body: "Nous confirmons ce que nous acceptons et faisons une soumission selon le type, la catégorie, la quantité et le marché." },
          { title: "Livraison ou collecte", body: "Livrez à notre usine de Longueuil ou planifiez une collecte ou un transport, selon le volume." },
          { title: "Réception et règlement", body: "Les matières sont vérifiées à la réception et réglées selon la soumission." },
        ],
        benefits: [
          { title: "De la valeur pour vos rebuts admissibles", body: "Les cartes, la mémoire, les processeurs et les autres rebuts admissibles sont achetés, pas simplement ramassés." },
          { title: "Un classement transparent", body: "Nous expliquons comment vos matières sont classées pour que vous compreniez la soumission et puissiez trier vos prochains lots pour en tirer plus de valeur." },
          { title: "Une destination responsable", body: "Les rebuts achetés sont traités en vue de la récupération des matières, selon nos systèmes de gestion certifiés R2v3 et ISO 14001." },
        ],
        availability:
          "Les fournisseurs peuvent livrer à notre usine de Longueuil ou demander une collecte. La collecte est gratuite pour les entreprises à partir de 12 articles, y compris la collecte par transporteur des lots importants des autres provinces.",
        faqs: [
          { q: "Quels rebuts électroniques Suntech achète-t-elle?", a: "Nous achetons les rebuts admissibles comme les cartes mères, les cartes de circuits imprimés, la mémoire vive, les processeurs, les cartes d’extension, les cartes de serveurs et de réseau, les rebuts de télécommunications, les disques durs et SSD, les blocs d’alimentation et les câbles informatiques. Consultez le catalogue des rebuts pour chaque catégorie." },
          { q: "Comment les rebuts électroniques sont-ils évalués?", a: "La valeur des rebuts dépend du type de matière, de la catégorie, de la quantité, de la composition et des conditions du marché. Nous ne publions pas de prix fixes : chaque lot fait l’objet d’une soumission." },
          { q: "Achetez-vous des ordinateurs ou des portables fonctionnels?", a: "Non. Suntech achète des rebuts électroniques en vue de la récupération des matières. Nous n’achetons pas d’équipement fonctionnel pour la revente ou la remise à neuf." },
          { q: "Y a-t-il une quantité minimale?", a: "Pour la collecte, le seuil est de 12 articles : la collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les plus petits lots peuvent être livrés à notre usine de Longueuil après avoir communiqué avec nous, ou expédiés. Dites-nous ce que vous avez et nous confirmons l’option la plus pratique." },
          { q: "Dois-je trier mes rebuts avant de les vendre?", a: "Trier par type, par exemple la mémoire à part des processeurs et les cartes de haute catégorie à part des cartes de basse catégorie, rend généralement le classement plus clair et peut améliorer votre soumission." },
          { q: "Que deviennent les disques durs d’un lot de rebuts?", a: "Les disques durs et SSD sont traités comme des supports contenant des données et détruits de façon sécurisée avant la récupération de leurs matières. Un certificat de destruction pour les disques durs est offert." },
          { q: "Puis-je vendre des rebuts électroniques de l’extérieur du Québec?", a: "Oui. Nous achetons auprès de fournisseurs de partout au Canada. La collecte est gratuite pour les entreprises à partir de 12 articles, y compris la collecte par transporteur dans les autres provinces, et les plus petits lots peuvent nous être expédiés." },
        ],
        seo: {
          title: "Achat de rebuts électroniques pour entreprises | Suntech Recycle",
          description: "Vendez vos rebuts électroniques admissibles à Suntech : cartes mères, mémoire, processeurs, circuits imprimés, rebuts de serveurs. Soumission par lot.",
        },
        keywords: {
          primary: "achat de rebuts électroniques",
          secondary: ["acheteur de rebuts électroniques", "vendre rebuts électroniques", "nous achetons vos rebuts électroniques"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── Material recovery ─────────────────────────────────────────────── */
  {
    slug: "material-recovery",
    certifications: ["r2v3", "iso14001"],
    relatedServices: ["electronic-scrap-buying", "electronics-recycling", "bulk-electronic-scrap-collection"],
    relatedMaterials: ["computer-circuit-boards", "computer-cables", "computer-power-supplies", "scrap-motherboards"],
    relatedIndustries: ["manufacturers", "repair-shops-wholesalers", "businesses"],
    copy: {
      en: {
        h1: "Electronic material recovery",
        summary: "Electronics separated into material streams so metals, boards and plastics can be recovered.",
        intro: [
          "Material recovery is what turns retired electronics back into resources. At Suntech Recycle, equipment that reaches the end of its life is dismantled and separated into material streams such as circuit boards, copper-bearing cable and components, aluminum, steel and plastics.",
          "Each stream is sent to qualified downstream processors, with the downstream due diligence required by the R2v3 standard, so the materials are recovered and the chain remains accountable.",
        ],
        audience: [
          "Organizations that want retired electronics recycled, not landfilled",
          "Sustainability and ESG teams documenting end-of-life outcomes",
          "Manufacturers with electronic production scrap",
          "Suppliers selling electronic scrap",
          "Facilities teams handling mixed electronic waste",
        ],
        equipmentTitle: "Material streams",
        equipment: [
          "Printed circuit boards, sorted by grade",
          "Copper-bearing cable, wire and components",
          "Aluminum and steel from chassis and enclosures",
          "Hard drive materials after destruction",
          "Plastics from housings and casings",
          "Power supply and transformer components",
        ],
        process: [
          { title: "Receiving", body: "Equipment and scrap are received, recorded and checked for data-bearing devices and regulated items." },
          { title: "Dismantling", body: "Equipment is dismantled and separated by material type." },
          { title: "Sorting and grading", body: "Boards, metals, cable and plastics are sorted and graded for their downstream destination." },
          { title: "Downstream recovery", body: "Each stream goes to qualified downstream processors for recovery, under R2v3 downstream accountability requirements." },
        ],
        benefits: [
          { title: "Accountable downstream chain", body: "R2v3 requires due diligence on downstream vendors, so materials are not simply handed off." },
          { title: "Managed environmental performance", body: "Our ISO 14001 environmental management system covers how materials are handled and how performance improves over time." },
          { title: "Value in the materials", body: "Separating streams properly is what allows eligible scrap to carry value." },
        ],
        availability:
          "Material recovery happens at our facility in Longueuil, Quebec. Equipment and scrap reach us through collection in Greater Montreal, delivery, or freight from other regions of Canada.",
        faqs: [
          { q: "What is electronic material recovery?", a: "It is the process of dismantling electronics and separating them into material streams, such as circuit boards, metals, cable and plastics, so each can be recovered by a specialized downstream processor instead of being landfilled." },
          { q: "What materials are recovered from electronics?", a: "Common streams include printed circuit boards, copper from cable and components, aluminum and steel from enclosures, and plastics from housings. Circuit boards also contain precious metals that specialized refiners recover." },
          { q: "Does Suntech refine precious metals?", a: "No. We dismantle, sort and grade materials at our facility and send them to qualified downstream processors and refiners for final recovery." },
          { q: "How is the downstream chain controlled?", a: "R2v3 requires certified facilities to perform due diligence on the downstream vendors that receive their materials. Our certification is maintained through regular independent audits." },
          { q: "Can material recovery support our sustainability reporting?", a: "Documentation of what was collected and processed can support your reporting. Contact us about the information your sustainability team needs." },
          { q: "Do you recover materials from batteries?", a: "Batteries are reviewed separately and are not processed with general electronics. Please declare them before collection." },
        ],
        seo: {
          title: "Electronic Material Recovery | Suntech Recycle",
          description: "Electronics dismantled and separated into boards, metals, cable and plastics, then sent to qualified downstream processors under R2v3. Longueuil, Quebec.",
        },
        keywords: {
          primary: "electronic material recovery",
          secondary: ["e-waste material recovery", "electronics materials recycling", "copper recovery from electronics", "circuit board recovery"],
          intent: "informational",
        },
      },
      fr: {
        h1: "Récupération des matières électroniques",
        summary: "L’électronique séparée en flux de matières pour récupérer les métaux, les cartes et les plastiques.",
        intro: [
          "La récupération des matières transforme l’électronique retirée en ressources. Chez Suntech Recycle, l’équipement en fin de vie est démantelé et séparé en flux de matières comme les cartes de circuits imprimés, les câbles et composants contenant du cuivre, l’aluminium, l’acier et les plastiques.",
          "Chaque flux est acheminé vers des transformateurs qualifiés en aval, avec la vérification diligente exigée par la norme R2v3, pour que les matières soient récupérées et que la chaîne demeure responsable.",
        ],
        audience: [
          "Les organisations qui veulent que leur électronique soit recyclée, pas enfouie",
          "Les équipes de développement durable et ESG qui documentent la fin de vie",
          "Les fabricants qui ont des rebuts électroniques de production",
          "Les fournisseurs qui vendent des rebuts électroniques",
          "Les équipes des installations qui gèrent des déchets électroniques mixtes",
        ],
        equipmentTitle: "Flux de matières",
        equipment: [
          "Cartes de circuits imprimés, classées par catégorie",
          "Câbles, fils et composants contenant du cuivre",
          "Aluminium et acier des châssis et boîtiers",
          "Matières des disques durs après destruction",
          "Plastiques des boîtiers",
          "Composants de blocs d’alimentation et de transformateurs",
        ],
        process: [
          { title: "Réception", body: "L’équipement et les rebuts sont reçus, consignés et vérifiés pour repérer les supports de données et les articles réglementés." },
          { title: "Démantèlement", body: "L’équipement est démantelé et séparé par type de matière." },
          { title: "Tri et classement", body: "Les cartes, les métaux, les câbles et les plastiques sont triés et classés selon leur destination en aval." },
          { title: "Récupération en aval", body: "Chaque flux est acheminé vers des transformateurs qualifiés, selon les exigences de responsabilité en aval de la norme R2v3." },
        ],
        benefits: [
          { title: "Une chaîne en aval responsable", body: "La norme R2v3 exige une vérification diligente des fournisseurs en aval : les matières ne sont pas simplement refilées." },
          { title: "Une performance environnementale gérée", body: "Notre système de gestion environnementale ISO 14001 encadre la manutention des matières et l’amélioration de notre performance." },
          { title: "De la valeur dans les matières", body: "C’est la séparation adéquate des flux qui permet aux rebuts admissibles d’avoir une valeur." },
        ],
        availability:
          "La récupération des matières se fait à notre usine de Longueuil, au Québec. L’équipement et les rebuts nous parviennent par collecte dans le Grand Montréal, par livraison ou par transporteur depuis les autres régions du Canada.",
        faqs: [
          { q: "Qu’est-ce que la récupération des matières électroniques?", a: "C’est le processus qui consiste à démanteler l’électronique et à la séparer en flux de matières, comme les cartes de circuits imprimés, les métaux, les câbles et les plastiques, pour que chacun soit récupéré par un transformateur spécialisé plutôt qu’enfoui." },
          { q: "Quelles matières récupère-t-on dans l’électronique?", a: "Les flux courants comprennent les cartes de circuits imprimés, le cuivre des câbles et des composants, l’aluminium et l’acier des boîtiers ainsi que les plastiques. Les cartes contiennent aussi des métaux précieux que des affineurs spécialisés récupèrent." },
          { q: "Suntech affine-t-elle les métaux précieux?", a: "Non. Nous démantelons, trions et classons les matières à notre usine, puis nous les acheminons vers des transformateurs et des affineurs qualifiés pour la récupération finale." },
          { q: "Comment la chaîne en aval est-elle contrôlée?", a: "La norme R2v3 exige des installations certifiées qu’elles vérifient avec diligence les fournisseurs en aval qui reçoivent leurs matières. Notre certification est maintenue par des audits indépendants réguliers." },
          { q: "La récupération des matières peut-elle soutenir nos rapports de développement durable?", a: "La documentation de ce qui a été collecté et traité peut appuyer vos rapports. Communiquez avec nous au sujet de l’information dont votre équipe a besoin." },
          { q: "Récupérez-vous les matières des batteries?", a: "Les batteries sont évaluées séparément et ne sont pas traitées avec l’électronique générale. Déclarez-les avant la collecte." },
        ],
        seo: {
          title: "Récupération des matières électroniques | Suntech Recycle",
          description: "Électronique démantelée et triée en cartes, métaux, câbles et plastiques, puis acheminée vers des transformateurs qualifiés selon la norme R2v3.",
        },
        keywords: {
          primary: "récupération des matières électroniques",
          secondary: ["valorisation des déchets électroniques", "récupération du cuivre électronique", "recyclage cartes électroniques"],
          intent: "informational",
        },
      },
    },
  },
];
