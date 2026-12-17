import type { ServiceEntry } from "@/content/types";

/**
 * Recycling services. Claims are limited to what Suntech has confirmed:
 * R2v3 / ISO 14001 / ISO 45001 certification, documented collection and
 * processing, data-bearing devices handled separately with documentation of
 * destruction, collection from Longueuil across Greater Montreal and arranged
 * logistics elsewhere. No prices, quantities, timelines or resale.
 */
export const RECYCLING_SERVICES: ServiceEntry[] = [
  /* ── Electronics recycling ─────────────────────────────────────────── */
  {
    slug: "electronics-recycling",
    image: "forklift-loading",
    certifications: ["r2v3", "iso14001", "iso45001"],
    relatedServices: ["computer-recycling", "server-recycling", "commercial-electronics-collection", "secure-data-destruction", "material-recovery"],
    relatedMaterials: ["computer-circuit-boards", "scrap-motherboards", "computer-cables"],
    relatedIndustries: ["businesses", "manufacturers", "government", "schools"],
    copy: {
      en: {
        h1: "Commercial electronics recycling across Canada",
        summary: "Certified recycling of computers, servers, networking gear and office electronics for businesses and institutions.",
        intro: [
          "Suntech Recycle recycles electronic equipment for businesses, institutions and public organizations. We collect retired computers, servers, networking gear, monitors, printers and other electronics, separate data-bearing devices for secure handling, and process the rest so that materials are recovered rather than landfilled.",
          "Our facility in Longueuil, Quebec is certified to SERI R2v3, ISO 14001 and ISO 45001. Businesses in Greater Montreal can request collection directly from our facility; elsewhere in Canada we arrange freight collection or secure shipping.",
        ],
        audience: [
          "Offices replacing computers, monitors and printers",
          "IT departments clearing storage rooms and retired inventory",
          "Data centres and server rooms retiring infrastructure",
          "Schools, healthcare organizations and public bodies",
          "Manufacturers and warehouses with mixed electronic equipment",
        ],
        equipmentTitle: "Electronics we recycle",
        equipment: [
          "Desktop computers, laptops and workstations",
          "Servers, storage arrays and networking equipment",
          "Monitors, displays and televisions",
          "Printers, copiers and office electronics",
          "Phones, tablets and other mobile devices",
          "Telecom equipment and circuit boards",
          "Cables, power supplies and computer components",
        ],
        process: [
          { title: "Tell us what you have", body: "Send a list or photos with approximate quantities and the location. We confirm what we can accept and how it will be handled." },
          { title: "Collection or delivery", body: "We schedule a collection in Greater Montreal or arrange freight or shipping from other regions." },
          { title: "Sorting and data security", body: "Equipment is received at our facility, data-bearing devices are separated, and items are sorted by material stream." },
          { title: "Processing and documentation", body: "Equipment is dismantled and materials are sent through qualified downstream channels. You receive documentation of what was handled." },
        ],
        benefits: [
          { title: "Independently audited", body: "Our R2v3, ISO 14001 and ISO 45001 certifications mean our processes are checked by outside auditors, not just described by us." },
          { title: "Data handled separately", body: "Hard drives and other data-bearing devices follow a separate, documented path so data does not leave our control." },
          { title: "Documented from collection to processing", body: "Every collection is recorded, so you can show internal auditors and stakeholders what happened to your equipment." },
          { title: "One partner for mixed loads", body: "Computers, servers, cabling and office electronics can go out in a single collection instead of being split between vendors." },
        ],
        availability:
          "Collection is available from our Longueuil facility for businesses across Greater Montreal, with free collection for businesses with 12 or more items. For Quebec City, Ottawa, Toronto, Calgary, Edmonton, Saskatoon, Regina, Vancouver and other markets, we coordinate scheduled freight collection or secure shipping depending on volume.",
        faqs: [
          { q: "What electronic equipment does Suntech recycle?", a: "We recycle business electronics including computers, laptops, servers, storage, networking equipment, monitors, printers, phones, telecom equipment, circuit boards, cables and power supplies. Batteries, CRT displays, lamps and mercury-containing devices are reviewed separately, so please mention them before collection." },
          { q: "Does Suntech offer commercial electronics collection?", a: "Yes. Businesses in Greater Montreal can request a collection from our Longueuil facility. In other provinces we coordinate freight collection for larger volumes and secure shipping for smaller lots. Use the collection request form or call us to plan it." },
          { q: "Where does Suntech provide services?", a: "Our only facility is in Longueuil, Quebec. We serve Greater Montreal directly and arrange service for businesses in other parts of Quebec and in Ontario, Alberta, Saskatchewan and British Columbia. We do not have offices outside Longueuil." },
          { q: "How should equipment be prepared for recycling?", a: "Group equipment by type where possible, keep hard drives and other data-bearing devices identifiable, and tell us about anything unusual such as batteries or very heavy equipment. Palletized and wrapped equipment is easier and safer to load." },
          { q: "What happens to electronics after collection?", a: "Equipment is received and recorded at our facility, data-bearing devices are separated for secure handling, and the rest is sorted and dismantled. Materials such as metals, circuit boards and plastics go to qualified downstream processors for recovery." },
          { q: "Does Suntech offer secure data destruction?", a: "Yes. Data-bearing devices are handled separately from general electronics and we provide documentation of destruction, including a certificate of destruction for hard drives. See our secure data destruction service for the options." },
          { q: "Can businesses request a recycling quotation?", a: "Yes. Send us the equipment types, approximate quantities and location. We reply within one business day with the next steps and any cost or value that applies to your lot." },
          { q: "What certifications does Suntech hold?", a: "Suntech is certified to SERI R2v3 for responsible electronics recycling, and to ISO 14001 for environmental management and ISO 45001 for occupational health and safety, both certified by Amtivo." },
        ],
        seo: {
          title: "Commercial Electronics Recycling in Canada | Suntech Recycle",
          description: "R2v3 certified electronics recycling for businesses: computers, servers, networking and office electronics, collected in Greater Montreal and across Canada.",
        },
        keywords: {
          primary: "commercial electronics recycling",
          secondary: ["electronics recycling Canada", "business electronics recycling", "e-waste recycling for business", "R2 certified electronics recycler"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique commercial partout au Canada",
        summary: "Recyclage certifié des ordinateurs, serveurs, équipements réseau et appareils de bureau des entreprises et des institutions.",
        intro: [
          "Suntech Recycle recycle l’équipement électronique des entreprises, des institutions et des organismes publics. Nous collectons ordinateurs, serveurs, équipements réseau, écrans, imprimantes et autres appareils retirés, nous isolons les supports contenant des données pour un traitement sécurisé, puis nous traitons le reste afin que les matières soient récupérées plutôt qu’enfouies.",
          "Notre usine de Longueuil, au Québec, est certifiée SERI R2v3, ISO 14001 et ISO 45001. Les entreprises du Grand Montréal peuvent demander une collecte directement à notre usine; ailleurs au Canada, nous organisons une collecte par transporteur ou une expédition sécurisée.",
        ],
        audience: [
          "Les bureaux qui remplacent leurs ordinateurs, écrans et imprimantes",
          "Les services TI qui vident leurs salles d’entreposage et leur inventaire retiré",
          "Les centres de données et salles de serveurs qui retirent de l’infrastructure",
          "Les écoles, les établissements de santé et les organismes publics",
          "Les fabricants et les entrepôts qui ont de l’équipement électronique mixte",
        ],
        equipmentTitle: "Électronique que nous recyclons",
        equipment: [
          "Ordinateurs de bureau, portables et postes de travail",
          "Serveurs, baies de stockage et équipement réseau",
          "Écrans, moniteurs et téléviseurs",
          "Imprimantes, photocopieurs et appareils de bureau",
          "Téléphones, tablettes et autres appareils mobiles",
          "Équipement de télécommunications et cartes électroniques",
          "Câbles, blocs d’alimentation et composants informatiques",
        ],
        process: [
          { title: "Dites-nous ce que vous avez", body: "Envoyez une liste ou des photos avec les quantités approximatives et l’emplacement. Nous confirmons ce que nous acceptons et comment ce sera traité." },
          { title: "Collecte ou livraison", body: "Nous planifions une collecte dans le Grand Montréal ou organisons le transport ou l’expédition depuis les autres régions." },
          { title: "Tri et sécurité des données", body: "L’équipement est reçu à notre usine, les supports contenant des données sont isolés et les articles sont triés par type de matière." },
          { title: "Traitement et documentation", body: "L’équipement est démantelé et les matières sont acheminées vers des filières qualifiées. Vous recevez la documentation de ce qui a été traité." },
        ],
        benefits: [
          { title: "Audités de façon indépendante", body: "Nos certifications R2v3, ISO 14001 et ISO 45001 signifient que nos processus sont vérifiés par des auditeurs externes, et pas seulement décrits par nous." },
          { title: "Des données traitées à part", body: "Les disques durs et autres supports contenant des données suivent un circuit distinct et documenté, pour que les données restent sous contrôle." },
          { title: "Documenté de la collecte au traitement", body: "Chaque collecte est consignée, ce qui vous permet de démontrer à vos auditeurs internes et à vos parties prenantes ce qu’il est advenu de votre équipement." },
          { title: "Un seul partenaire pour les chargements mixtes", body: "Ordinateurs, serveurs, câblage et appareils de bureau peuvent partir en une seule collecte plutôt que d’être répartis entre plusieurs fournisseurs." },
        ],
        availability:
          "Les entreprises du Grand Montréal peuvent demander une collecte depuis notre usine de Longueuil, gratuite pour les entreprises à partir de 12 articles. Pour Québec, Ottawa, Toronto, Calgary, Edmonton, Saskatoon, Regina, Vancouver et les autres marchés, nous coordonnons une collecte par transporteur ou une expédition sécurisée selon le volume.",
        faqs: [
          { q: "Quel équipement électronique Suntech recycle-t-elle?", a: "Nous recyclons l’électronique d’entreprise, notamment les ordinateurs, portables, serveurs, systèmes de stockage, équipements réseau, écrans, imprimantes, téléphones, équipements de télécommunications, cartes électroniques, câbles et blocs d’alimentation. Les piles et batteries, les écrans cathodiques, les lampes et les appareils contenant du mercure sont évalués séparément : mentionnez-les avant la collecte." },
          { q: "Suntech offre-t-elle la collecte d’électronique pour les entreprises?", a: "Oui. Les entreprises du Grand Montréal peuvent demander une collecte depuis notre usine de Longueuil. Dans les autres provinces, nous coordonnons une collecte par transporteur pour les volumes importants et l’expédition sécurisée des petits lots. Utilisez le formulaire de demande de collecte ou appelez-nous." },
          { q: "Où Suntech offre-t-elle ses services?", a: "Notre seule usine est à Longueuil, au Québec. Nous desservons directement le Grand Montréal et organisons le service pour les entreprises des autres régions du Québec ainsi que de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique. Nous n’avons pas de bureau à l’extérieur de Longueuil." },
          { q: "Comment préparer l’équipement pour le recyclage?", a: "Regroupez l’équipement par type dans la mesure du possible, gardez les disques durs et autres supports contenant des données faciles à repérer et signalez-nous tout élément particulier, comme des batteries ou de l’équipement très lourd. L’équipement mis sur palette et emballé se charge plus facilement et de façon plus sécuritaire." },
          { q: "Que devient l’électronique après la collecte?", a: "L’équipement est reçu et consigné à notre usine, les supports contenant des données sont isolés pour un traitement sécurisé et le reste est trié et démantelé. Les matières comme les métaux, les cartes électroniques et les plastiques sont acheminées vers des transformateurs qualifiés en aval." },
          { q: "Suntech offre-t-elle la destruction sécurisée des données?", a: "Oui. Les supports contenant des données sont traités séparément de l’électronique générale et nous fournissons une preuve de destruction, dont un certificat de destruction pour les disques durs. Consultez notre service de destruction sécurisée des données pour connaître les options." },
          { q: "Une entreprise peut-elle demander une soumission pour le recyclage?", a: "Oui. Indiquez-nous les types d’équipement, les quantités approximatives et l’emplacement. Nous répondons en un jour ouvrable avec les prochaines étapes et les frais ou la valeur qui s’appliquent à votre lot." },
          { q: "Quelles certifications Suntech détient-elle?", a: "Suntech est certifiée SERI R2v3 pour le recyclage responsable de l’électronique, ainsi qu’ISO 14001 pour la gestion environnementale et ISO 45001 pour la santé et la sécurité du travail, ces deux dernières par Amtivo." },
        ],
        seo: {
          title: "Recyclage électronique commercial au Canada | Suntech Recycle",
          description: "Recyclage électronique certifié R2v3 pour entreprises : ordinateurs, serveurs, réseau et appareils de bureau. Grand Montréal et partout au Canada.",
        },
        keywords: {
          primary: "recyclage électronique commercial",
          secondary: ["recyclage électronique entreprise", "recyclage de matériel informatique", "recycleur certifié R2"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Computer recycling ────────────────────────────────────────────── */
  {
    slug: "computer-recycling",
    image: "pallet-collection",
    certifications: ["r2v3", "iso14001"],
    relatedServices: ["laptop-recycling", "secure-data-destruction", "itad", "commercial-electronics-collection"],
    relatedMaterials: ["scrap-motherboards", "scrap-ram", "scrap-cpus", "hard-drive-ssd-scrap"],
    relatedIndustries: ["businesses", "schools", "healthcare", "it-companies"],
    copy: {
      en: {
        h1: "Computer recycling for businesses",
        summary: "Desktop computers, workstations and towers collected and recycled, with hard drives handled securely.",
        intro: [
          "When a business replaces its desktop computers, the old towers, all-in-ones and workstations still hold data and valuable materials. Suntech Recycle collects retired computers from offices, schools, clinics and IT departments, handles the storage drives securely and recycles the rest through certified processes.",
          "Most computer refresh projects involve dozens or hundreds of units. We plan the collection around your schedule and document what we receive, so the retirement of old equipment can be closed out cleanly in your asset records.",
        ],
        audience: [
          "Businesses completing a desktop or workstation refresh",
          "IT departments and managed service providers clearing old inventory",
          "Schools and school boards retiring computer labs",
          "Clinics and healthcare offices replacing workstations",
          "Government offices and public organizations",
        ],
        equipmentTitle: "Computers we accept",
        equipment: [
          "Desktop towers and small form factor PCs",
          "All-in-one computers",
          "Engineering and design workstations",
          "Thin clients and mini PCs",
          "Keyboards, mice, docks and peripherals",
          "Loose hard drives, SSDs, memory and components",
        ],
        process: [
          { title: "Inventory or estimate", body: "Share an asset list, or simply the number of units and where they are." },
          { title: "Collection", body: "We collect from your site in Greater Montreal, or arrange freight or shipping from other regions." },
          { title: "Drives handled securely", body: "Hard drives and SSDs are separated from the computers and handled through our data destruction process." },
          { title: "Recycling and documentation", body: "Computers are dismantled for material recovery and you receive documentation of what was processed." },
        ],
        benefits: [
          { title: "Data security first", body: "Storage is treated as the priority. Drives are separated and destroyed or wiped, with documentation of destruction." },
          { title: "Clean records", body: "Documentation helps you close out retired units in your asset register and answer audit questions later." },
          { title: "Value from components", body: "Where computers contain eligible scrap such as boards, memory and processors, that value can be reflected in our quote." },
        ],
        availability:
          "Computer recycling is available across Greater Montreal with collection from our Longueuil facility, free for businesses with 12 or more items. Organizations elsewhere in Quebec and in Ontario, Alberta, Saskatchewan and British Columbia can arrange freight collection or ship smaller quantities to us securely.",
        faqs: [
          { q: "Where can a business recycle old computers?", a: "Businesses can use a certified commercial recycler like Suntech Recycle, which collects the equipment, handles the hard drives securely and provides documentation. Residential drop-off programs are designed for households and usually do not provide the data destruction records a business needs." },
          { q: "Do I need to remove the hard drives before recycling computers?", a: "No. You can leave the drives in place and we will separate them for secure destruction. If your policy requires drives to be removed and kept on site until destruction, tell us and we will plan around it." },
          { q: "Do you recycle computers that no longer work?", a: "Yes. Computers are accepted for recycling whether they work or not. Our service is recycling and material recovery, not resale of working equipment." },
          { q: "Is there a minimum number of computers?", a: "Collection is free for businesses with 12 or more items, such as computers and monitors, wherever we collect. Smaller quantities can be dropped off at our Longueuil facility after you contact us, or shipped. We confirm the most practical option for your volume." },
          { q: "What documentation do I receive?", a: "You receive documentation of the equipment we received and processed, and a certificate of destruction for hard drives. Tell us if your organization needs specific details in that documentation." },
          { q: "Can you collect computers from several offices?", a: "Yes. Multi-site collections can be planned together. Send us the addresses and approximate quantities for each site and we will propose a schedule." },
        ],
        seo: {
          title: "Computer Recycling for Businesses | Suntech Recycle",
          description: "Business computer recycling: desktops, all-in-ones and workstations collected, hard drives destroyed, materials recovered. Greater Montreal and across Canada.",
        },
        keywords: {
          primary: "computer recycling",
          secondary: ["computer recycling for business", "desktop computer recycling", "where to recycle a computer", "computer disposal"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Recyclage d’ordinateurs pour les entreprises",
        summary: "Collecte et recyclage d’ordinateurs de bureau, de postes de travail et de tours, avec traitement sécurisé des disques durs.",
        intro: [
          "Quand une entreprise remplace ses ordinateurs de bureau, les anciennes tours, les ordinateurs tout-en-un et les postes de travail contiennent encore des données et des matières de valeur. Suntech Recycle collecte les ordinateurs retirés des bureaux, des écoles, des cliniques et des services TI, traite les disques de façon sécurisée et recycle le reste selon des processus certifiés.",
          "La plupart des renouvellements d’ordinateurs touchent des dizaines ou des centaines d’appareils. Nous planifions la collecte selon votre horaire et documentons ce que nous recevons, pour que vous puissiez fermer proprement le dossier de l’ancien équipement dans votre registre d’actifs.",
        ],
        audience: [
          "Les entreprises qui renouvellent leurs ordinateurs ou postes de travail",
          "Les services TI et les fournisseurs de services gérés qui vident leur inventaire",
          "Les écoles et les centres de services scolaires qui retirent des laboratoires informatiques",
          "Les cliniques et bureaux de santé qui remplacent leurs postes de travail",
          "Les bureaux gouvernementaux et les organismes publics",
        ],
        equipmentTitle: "Ordinateurs acceptés",
        equipment: [
          "Tours et ordinateurs à petit facteur de forme",
          "Ordinateurs tout-en-un",
          "Postes de travail d’ingénierie et de conception",
          "Clients légers et mini-ordinateurs",
          "Claviers, souris, stations d’accueil et périphériques",
          "Disques durs, SSD, mémoire et composants en vrac",
        ],
        process: [
          { title: "Inventaire ou estimation", body: "Transmettez une liste d’actifs, ou simplement le nombre d’appareils et leur emplacement." },
          { title: "Collecte", body: "Nous collectons à votre site dans le Grand Montréal, ou organisons le transport ou l’expédition depuis les autres régions." },
          { title: "Disques traités de façon sécurisée", body: "Les disques durs et SSD sont retirés des ordinateurs et suivent notre processus de destruction des données." },
          { title: "Recyclage et documentation", body: "Les ordinateurs sont démantelés en vue de la récupération des matières et vous recevez la documentation de ce qui a été traité." },
        ],
        benefits: [
          { title: "La sécurité des données d’abord", body: "Le stockage est la priorité. Les disques sont isolés, puis détruits ou effacés, avec une preuve de destruction." },
          { title: "Des registres à jour", body: "La documentation vous aide à retirer les appareils de votre registre d’actifs et à répondre plus tard aux questions des auditeurs." },
          { title: "De la valeur dans les composants", body: "Lorsque les ordinateurs contiennent des rebuts admissibles comme des cartes, de la mémoire ou des processeurs, cette valeur peut se refléter dans notre soumission." },
        ],
        availability:
          "Le recyclage d’ordinateurs est offert partout dans le Grand Montréal avec collecte depuis notre usine de Longueuil, gratuite pour les entreprises à partir de 12 articles. Les organisations des autres régions du Québec, de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique peuvent organiser une collecte par transporteur ou nous expédier les petites quantités de façon sécurisée.",
        faqs: [
          { q: "Où une entreprise peut-elle recycler ses vieux ordinateurs?", a: "Une entreprise peut faire appel à un recycleur commercial certifié comme Suntech Recycle, qui collecte l’équipement, traite les disques durs de façon sécurisée et fournit la documentation. Les points de dépôt résidentiels sont conçus pour les ménages et ne fournissent généralement pas les preuves de destruction dont une entreprise a besoin." },
          { q: "Faut-il retirer les disques durs avant de recycler les ordinateurs?", a: "Non. Vous pouvez laisser les disques en place : nous les retirerons pour la destruction sécurisée. Si votre politique exige que les disques soient retirés et conservés sur place jusqu’à leur destruction, dites-le-nous et nous planifierons en conséquence." },
          { q: "Recyclez-vous les ordinateurs qui ne fonctionnent plus?", a: "Oui. Les ordinateurs sont acceptés pour le recyclage, qu’ils fonctionnent ou non. Notre service est le recyclage et la récupération des matières, pas la revente d’équipement fonctionnel." },
          { q: "Y a-t-il un nombre minimal d’ordinateurs?", a: "La collecte est gratuite pour les entreprises à partir de 12 articles, comme des ordinateurs et des écrans, partout où nous collectons. Les plus petites quantités peuvent être déposées à notre usine de Longueuil après avoir communiqué avec nous, ou expédiées. Nous confirmons l’option la plus pratique selon votre volume." },
          { q: "Quelle documentation vais-je recevoir?", a: "Vous recevez la documentation de l’équipement reçu et traité, ainsi qu’un certificat de destruction pour les disques durs. Indiquez-nous si votre organisation a besoin de renseignements particuliers dans cette documentation." },
          { q: "Pouvez-vous collecter des ordinateurs dans plusieurs bureaux?", a: "Oui. Les collectes sur plusieurs sites peuvent être planifiées ensemble. Envoyez-nous les adresses et les quantités approximatives pour chaque site et nous vous proposerons un calendrier." },
        ],
        seo: {
          title: "Recyclage d’ordinateurs pour entreprises | Suntech Recycle",
          description: "Recyclage d’ordinateurs d’entreprise : tours, tout-en-un et postes de travail collectés, disques détruits, matières récupérées. Partout au Canada.",
        },
        keywords: {
          primary: "recyclage d’ordinateurs",
          secondary: ["recyclage ordinateur entreprise", "où recycler un ordinateur", "disposition d’ordinateurs"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── Laptop recycling ──────────────────────────────────────────────── */
  {
    slug: "laptop-recycling",
    certifications: ["r2v3"],
    relatedServices: ["computer-recycling", "secure-data-destruction", "itad"],
    relatedMaterials: ["laptop-electronic-scrap", "scrap-ram", "hard-drive-ssd-scrap"],
    relatedIndustries: ["businesses", "it-companies", "schools", "repair-shops-wholesalers"],
    copy: {
      en: {
        h1: "Laptop recycling for organizations",
        summary: "Business laptops and MacBooks recycled with their SSDs and batteries handled appropriately.",
        intro: [
          "Laptops are the most common device organizations retire, and the most likely to leave the building with data on them. Suntech Recycle recycles business laptops, including Windows notebooks, Chromebooks and MacBooks, with their storage handled through our secure data destruction process.",
          "Laptops contain soldered SSDs, lithium-ion batteries and boards with recoverable materials, so they need more care than a desktop tower. We separate the components that need specific handling and recycle the rest responsibly.",
        ],
        audience: [
          "Companies replacing employee laptops at end of lease or end of life",
          "IT teams collecting devices from departing staff",
          "Schools retiring student Chromebooks and laptop carts",
          "Managed service providers handling client devices",
          "Repair shops with laptops that cannot be repaired",
        ],
        equipmentTitle: "Laptops and devices we accept",
        equipment: [
          "Windows laptops and notebooks",
          "MacBook, MacBook Air and MacBook Pro",
          "Chromebooks and education laptops",
          "Rugged and field laptops",
          "Docking stations and power adapters",
          "Laptop batteries, when declared before collection",
        ],
        process: [
          { title: "Count and locate", body: "Tell us how many laptops you have and where they are. A list with serial numbers is helpful but not required." },
          { title: "Secure collection", body: "Laptops are collected in Greater Montreal or shipped or freighted to us from other regions." },
          { title: "Storage and batteries", body: "Storage is handled through our data destruction process and batteries are separated for appropriate handling." },
          { title: "Recycling", body: "Laptops are dismantled for material recovery and you receive documentation of what was processed." },
        ],
        benefits: [
          { title: "Built for soldered storage", body: "Many recent laptops, including MacBooks, have storage soldered to the board. We account for this in how devices are processed." },
          { title: "Batteries handled with care", body: "Lithium-ion batteries are a fire risk in transport and processing. We plan their handling separately." },
          { title: "Documentation for every batch", body: "You receive documentation of the laptops we processed, including a certificate of destruction for hard drives." },
        ],
        availability:
          "Laptop recycling is available across Greater Montreal with collection from Longueuil. For offices in Ontario, Alberta, Saskatchewan, British Columbia and other regions of Quebec, smaller batches can be shipped to us securely and larger quantities can be collected by freight.",
        faqs: [
          { q: "Where can I recycle a laptop?", a: "Households can use their provincial electronics recycling program’s drop-off points. Businesses and institutions that need secure data destruction and documentation can use a certified commercial recycler such as Suntech Recycle, which collects or receives laptops and handles their storage securely." },
          { q: "Do you recycle MacBooks?", a: "Yes. We recycle MacBook, MacBook Air and MacBook Pro laptops from organizations. Because recent MacBooks have storage soldered to the logic board, tell us how many you have so we can plan the data destruction method." },
          { q: "What happens to the battery in a laptop?", a: "Lithium-ion batteries are separated during processing and sent for appropriate handling. Please declare any swollen, damaged or loose batteries before collection so they can be packed safely." },
          { q: "Should employees sign out of accounts before laptops are recycled?", a: "Yes, where possible. Removing device management, Apple ID or Google account locks and recording serial numbers makes your own records cleaner. It does not replace data destruction, which we handle regardless." },
          { q: "Do you buy used laptops?", a: "No. Suntech recycles laptops and purchases eligible electronic scrap. We do not buy working laptops for resale. Laptop boards, memory and other components may have scrap value, which we can quote on." },
          { q: "Can you recycle Chromebooks from schools?", a: "Yes. Schools and school service centres can recycle Chromebooks and student laptops with us. Large education refreshes are usually collected; send us the quantity and locations to plan it." },
        ],
        seo: {
          title: "Business Laptop & MacBook Recycling | Suntech Recycle",
          description: "Recycle business laptops, MacBooks and Chromebooks securely. Storage destroyed with documentation, batteries handled separately. Across Canada.",
        },
        keywords: {
          primary: "laptop recycling",
          secondary: ["where to recycle a laptop", "MacBook recycling", "business laptop recycling", "Chromebook recycling"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Recyclage d’ordinateurs portables pour les organisations",
        summary: "Recyclage des portables d’entreprise et des MacBook, avec un traitement adapté des SSD et des batteries.",
        intro: [
          "Les ordinateurs portables sont les appareils que les organisations retirent le plus souvent, et ceux qui risquent le plus de quitter l’édifice avec des données. Suntech Recycle recycle les portables d’entreprise, dont les portables Windows, les Chromebook et les MacBook, et leur stockage suit notre processus de destruction sécurisée des données.",
          "Les portables contiennent des SSD soudés, des batteries au lithium-ion et des cartes riches en matières récupérables : ils exigent plus de soin qu’une tour. Nous isolons les composants qui demandent un traitement particulier et recyclons le reste de façon responsable.",
        ],
        audience: [
          "Les entreprises qui remplacent les portables de leurs employés en fin de location ou de vie",
          "Les équipes TI qui récupèrent les appareils du personnel qui quitte",
          "Les écoles qui retirent des Chromebook et des chariots de portables",
          "Les fournisseurs de services gérés qui gèrent les appareils de leurs clients",
          "Les ateliers de réparation qui ont des portables irréparables",
        ],
        equipmentTitle: "Portables et appareils acceptés",
        equipment: [
          "Portables Windows",
          "MacBook, MacBook Air et MacBook Pro",
          "Chromebook et portables scolaires",
          "Portables robustes et de terrain",
          "Stations d’accueil et adaptateurs secteur",
          "Batteries de portables, si elles sont déclarées avant la collecte",
        ],
        process: [
          { title: "Compter et localiser", body: "Indiquez-nous combien de portables vous avez et où ils se trouvent. Une liste des numéros de série est utile, mais pas obligatoire." },
          { title: "Collecte sécurisée", body: "Les portables sont collectés dans le Grand Montréal, ou expédiés ou transportés jusqu’à nous depuis les autres régions." },
          { title: "Stockage et batteries", body: "Le stockage suit notre processus de destruction des données et les batteries sont retirées pour un traitement approprié." },
          { title: "Recyclage", body: "Les portables sont démantelés en vue de la récupération des matières et vous recevez la documentation de ce qui a été traité." },
        ],
        benefits: [
          { title: "Adapté au stockage soudé", body: "Beaucoup de portables récents, dont les MacBook, ont un stockage soudé à la carte. Nous en tenons compte dans le traitement des appareils." },
          { title: "Des batteries traitées avec soin", body: "Les batteries au lithium-ion présentent un risque d’incendie pendant le transport et le traitement. Nous planifions leur manutention à part." },
          { title: "Une documentation pour chaque lot", body: "Vous recevez la documentation des portables traités, dont un certificat de destruction pour les disques durs." },
        ],
        availability:
          "Le recyclage de portables est offert partout dans le Grand Montréal, avec collecte depuis Longueuil. Pour les bureaux de l’Ontario, de l’Alberta, de la Saskatchewan, de la Colombie-Britannique et des autres régions du Québec, les petits lots peuvent nous être expédiés de façon sécurisée et les grandes quantités, collectées par transporteur.",
        faqs: [
          { q: "Où recycler un ordinateur portable?", a: "Les ménages peuvent utiliser les points de dépôt du programme provincial de recyclage des produits électroniques. Les entreprises et les institutions qui ont besoin d’une destruction sécurisée des données et d’une documentation peuvent faire appel à un recycleur commercial certifié comme Suntech Recycle, qui collecte ou reçoit les portables et traite leur stockage de façon sécurisée." },
          { q: "Recyclez-vous les MacBook?", a: "Oui. Nous recyclons les MacBook, MacBook Air et MacBook Pro des organisations. Comme les MacBook récents ont un stockage soudé à la carte mère, dites-nous combien vous en avez pour que nous planifiions la méthode de destruction des données." },
          { q: "Qu’arrive-t-il à la batterie d’un portable?", a: "Les batteries au lithium-ion sont retirées pendant le traitement et acheminées vers une gestion appropriée. Déclarez toute batterie gonflée, endommagée ou en vrac avant la collecte afin qu’elle soit emballée de façon sécuritaire." },
          { q: "Les employés doivent-ils se déconnecter de leurs comptes avant le recyclage?", a: "Oui, si possible. Retirer la gestion des appareils et les verrous Apple ou Google, et noter les numéros de série, rend vos registres plus propres. Cela ne remplace pas la destruction des données, que nous effectuons dans tous les cas." },
          { q: "Achetez-vous des portables usagés?", a: "Non. Suntech recycle les portables et achète les rebuts électroniques admissibles. Nous n’achetons pas de portables fonctionnels pour la revente. Les cartes, la mémoire et d’autres composants de portables peuvent avoir une valeur comme rebuts, et nous pouvons vous faire une soumission." },
          { q: "Pouvez-vous recycler les Chromebook des écoles?", a: "Oui. Les écoles et les centres de services scolaires peuvent recycler leurs Chromebook et portables d’élèves avec nous. Les grands renouvellements scolaires font généralement l’objet d’une collecte : envoyez-nous la quantité et les emplacements." },
        ],
        seo: {
          title: "Recyclage de portables et de MacBook | Suntech Recycle",
          description: "Recyclez de façon sécurisée les portables d’entreprise, MacBook et Chromebook. Stockage détruit avec preuve, batteries traitées à part.",
        },
        keywords: {
          primary: "recyclage d’ordinateurs portables",
          secondary: ["où recycler un portable", "recyclage MacBook", "recyclage Chromebook"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── Server recycling ──────────────────────────────────────────────── */
  {
    slug: "server-recycling",
    certifications: ["r2v3", "iso45001"],
    relatedServices: ["data-center-decommissioning", "hard-drive-shredding", "networking-equipment-recycling", "itad"],
    relatedMaterials: ["server-scrap", "scrap-cpus", "scrap-ram", "computer-power-supplies"],
    relatedIndustries: ["data-centres", "it-companies", "government", "healthcare"],
    copy: {
      en: {
        h1: "Server recycling and disposal",
        summary: "Rack and tower servers, storage arrays and their drives recycled with documented data destruction.",
        intro: [
          "Retired servers combine heavy equipment, dense storage and some of the most valuable components in electronics recycling. Suntech Recycle recycles rack and tower servers, storage arrays and blade systems for IT departments, hosting providers and data centres, with every drive accounted for.",
          "Whether you are clearing one server closet or a row of racks, we plan removal and transport around the weight and the data involved, then process the equipment at our certified facility in Longueuil.",
        ],
        audience: [
          "IT departments retiring on-premise servers after a cloud migration",
          "Data centres and colocation customers refreshing hardware",
          "Hosting providers and managed service providers",
          "Hospitals, universities and public bodies with server rooms",
          "Businesses consolidating server closets",
        ],
        equipmentTitle: "Server equipment we accept",
        equipment: [
          "Rack-mount servers (1U to 4U and larger)",
          "Tower servers and blade chassis",
          "Storage arrays, disk shelves and NAS units",
          "Server hard drives and SSDs, installed or loose",
          "Server power supplies, rails and accessories",
          "Racks, cabinets and power distribution units",
        ],
        process: [
          { title: "Scope the equipment", body: "Share the server models, quantities, racks and access details, such as loading docks and elevators." },
          { title: "Plan removal", body: "We schedule de-racking and loading, or arrange freight for sites outside Greater Montreal." },
          { title: "Drives and data", body: "Drives are removed or kept in their trays and handled through our data destruction process." },
          { title: "Processing and records", body: "Servers are dismantled for material recovery and you receive documentation of the equipment processed." },
        ],
        benefits: [
          { title: "Every drive accounted for", body: "Servers can hold dozens of drives. We handle them as data-bearing devices from the moment equipment is received." },
          { title: "Safe handling of heavy equipment", body: "Our ISO 45001 occupational health and safety system covers the handling and processing of heavy equipment like servers and racks." },
          { title: "Scrap value recognized", body: "Server boards, processors and memory are among the most valuable electronic scrap. Eligible components are reflected in our quote." },
        ],
        availability:
          "Server recycling is available across Greater Montreal with collection from our Longueuil facility. For server rooms and data centres in Ottawa, Toronto, Calgary, Edmonton, Vancouver and other markets, we coordinate freight collection based on the equipment volume.",
        faqs: [
          { q: "How do I dispose of old servers securely?", a: "Use a certified recycler that treats every server drive as a data-bearing device and documents its destruction. Suntech collects or receives servers, handles the drives through its data destruction process and recycles the rest of the equipment." },
          { q: "Should we remove drives from servers before collection?", a: "It is not required. Drives can stay in their trays and we will handle them securely. If your policy requires drives to be pulled and destroyed separately, we can plan the job that way." },
          { q: "Do you recycle storage arrays and SAN equipment?", a: "Yes. Storage arrays, disk shelves, NAS units and SAN equipment are accepted. Because they contain many drives, please share the number of shelves and drive bays when you request service." },
          { q: "Do you take server racks and cabinets?", a: "Yes, racks, cabinets, rails and power distribution units can be included with the servers. Tell us the number and size of racks so we can plan handling and transport." },
          { q: "Do servers have scrap value?", a: "Server motherboards, processors and memory are valuable forms of electronic scrap. Valuation depends on the components, their grade, quantity and current market conditions, and is confirmed in our quote." },
          { q: "Can you handle a full data centre decommissioning?", a: "Yes. For larger projects involving multiple racks, cabling and power equipment, see our data centre decommissioning service." },
          { q: "Do you buy working servers for resale?", a: "No. Suntech recycles servers and purchases eligible scrap components. We do not purchase working servers for resale." },
        ],
        seo: {
          title: "Server Recycling & Secure Server Disposal | Suntech Recycle",
          description: "Certified server recycling: rack and tower servers, storage arrays and drives handled securely with documentation. Greater Montreal and across Canada.",
        },
        keywords: {
          primary: "server recycling",
          secondary: ["server disposal", "secure server disposal", "storage array recycling", "rack server recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage et disposition de serveurs",
        summary: "Recyclage des serveurs en baie ou en tour, des baies de stockage et de leurs disques, avec destruction documentée des données.",
        intro: [
          "Les serveurs retirés réunissent de l’équipement lourd, un stockage dense et certains des composants les plus précieux du recyclage électronique. Suntech Recycle recycle les serveurs en baie et en tour, les baies de stockage et les systèmes lames des services TI, des hébergeurs et des centres de données, en tenant compte de chaque disque.",
          "Que vous vidiez un seul placard de serveurs ou une rangée de baies, nous planifions le retrait et le transport en fonction du poids et des données en jeu, puis nous traitons l’équipement à notre usine certifiée de Longueuil.",
        ],
        audience: [
          "Les services TI qui retirent leurs serveurs locaux après une migration infonuagique",
          "Les centres de données et les clients en colocation qui renouvellent leur matériel",
          "Les hébergeurs et les fournisseurs de services gérés",
          "Les hôpitaux, les universités et les organismes publics qui ont des salles de serveurs",
          "Les entreprises qui regroupent leurs placards de serveurs",
        ],
        equipmentTitle: "Équipement de serveurs accepté",
        equipment: [
          "Serveurs en baie (1U à 4U et plus)",
          "Serveurs en tour et châssis lames",
          "Baies de stockage, tiroirs de disques et unités NAS",
          "Disques durs et SSD de serveurs, installés ou en vrac",
          "Blocs d’alimentation, rails et accessoires de serveurs",
          "Baies, armoires et unités de distribution d’alimentation",
        ],
        process: [
          { title: "Définir l’équipement", body: "Indiquez les modèles et les quantités de serveurs, les baies et les accès, comme les quais de chargement et les ascenseurs." },
          { title: "Planifier le retrait", body: "Nous planifions le démontage et le chargement, ou organisons le transport pour les sites hors du Grand Montréal." },
          { title: "Disques et données", body: "Les disques sont retirés ou laissés dans leurs tiroirs et suivent notre processus de destruction des données." },
          { title: "Traitement et registres", body: "Les serveurs sont démantelés en vue de la récupération des matières et vous recevez la documentation de l’équipement traité." },
        ],
        benefits: [
          { title: "Chaque disque pris en compte", body: "Un serveur peut contenir des dizaines de disques. Nous les traitons comme des supports contenant des données dès la réception de l’équipement." },
          { title: "Manutention sécuritaire de l’équipement lourd", body: "Notre système de gestion de la santé et de la sécurité du travail ISO 45001 encadre la manutention et le traitement de l’équipement lourd comme les serveurs et les baies." },
          { title: "La valeur des rebuts reconnue", body: "Les cartes de serveurs, les processeurs et la mémoire font partie des rebuts électroniques les plus précieux. Les composants admissibles se reflètent dans notre soumission." },
        ],
        availability:
          "Le recyclage de serveurs est offert partout dans le Grand Montréal, avec collecte depuis notre usine de Longueuil. Pour les salles de serveurs et les centres de données d’Ottawa, de Toronto, de Calgary, d’Edmonton, de Vancouver et des autres marchés, nous coordonnons une collecte par transporteur selon le volume d’équipement.",
        faqs: [
          { q: "Comment se départir de vieux serveurs de façon sécurisée?", a: "Faites appel à un recycleur certifié qui traite chaque disque de serveur comme un support contenant des données et documente sa destruction. Suntech collecte ou reçoit les serveurs, fait suivre aux disques son processus de destruction des données et recycle le reste de l’équipement." },
          { q: "Faut-il retirer les disques des serveurs avant la collecte?", a: "Ce n’est pas obligatoire. Les disques peuvent rester dans leurs tiroirs et nous les traiterons de façon sécurisée. Si votre politique exige que les disques soient retirés et détruits à part, nous pouvons planifier le travail ainsi." },
          { q: "Recyclez-vous les baies de stockage et l’équipement SAN?", a: "Oui. Les baies de stockage, tiroirs de disques, unités NAS et équipements SAN sont acceptés. Comme ils contiennent de nombreux disques, indiquez le nombre de tiroirs et de baies de disques dans votre demande." },
          { q: "Prenez-vous les baies et les armoires de serveurs?", a: "Oui, les baies, armoires, rails et unités de distribution d’alimentation peuvent accompagner les serveurs. Indiquez le nombre et la taille des baies pour que nous planifiions la manutention et le transport." },
          { q: "Les serveurs ont-ils une valeur comme rebuts?", a: "Les cartes mères, les processeurs et la mémoire de serveurs sont des rebuts électroniques de valeur. La valeur dépend des composants, de leur catégorie, de la quantité et des conditions du marché; elle est confirmée dans notre soumission." },
          { q: "Pouvez-vous gérer le démantèlement complet d’un centre de données?", a: "Oui. Pour les projets plus importants comprenant plusieurs baies, du câblage et de l’équipement électrique, consultez notre service de démantèlement de centres de données." },
          { q: "Achetez-vous des serveurs fonctionnels pour la revente?", a: "Non. Suntech recycle les serveurs et achète les composants admissibles comme rebuts. Nous n’achetons pas de serveurs fonctionnels pour la revente." },
        ],
        seo: {
          title: "Recyclage et disposition sécurisée de serveurs | Suntech Recycle",
          description: "Recyclage certifié de serveurs : serveurs en baie ou en tour, baies de stockage et disques traités de façon sécurisée et documentée, partout au Canada.",
        },
        keywords: {
          primary: "recyclage de serveurs",
          secondary: ["disposition de serveurs", "recyclage baie de stockage", "destruction disques serveurs"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Networking equipment recycling ────────────────────────────────── */
  {
    slug: "networking-equipment-recycling",
    certifications: ["r2v3"],
    relatedServices: ["server-recycling", "data-center-decommissioning", "electronics-recycling"],
    relatedMaterials: ["networking-equipment-scrap", "telecom-electronic-scrap", "computer-cables"],
    relatedIndustries: ["data-centres", "it-companies", "government", "businesses"],
    copy: {
      en: {
        h1: "Networking and telecom equipment recycling",
        summary: "Switches, routers, firewalls, wireless gear and telecom equipment recycled responsibly.",
        intro: [
          "Network refreshes leave behind switches, routers, firewalls, wireless access points and racks of cabling. Suntech Recycle recycles networking and telecommunications equipment for businesses, institutions, carriers and data centres.",
          "Network devices can store configurations, credentials and logs, so we treat them as part of your security picture. Equipment is processed at our certified facility, and boards, metals and cabling are recovered through qualified channels.",
        ],
        audience: [
          "Network teams completing a switching or wireless refresh",
          "Telecom providers retiring central office and field equipment",
          "Data centres removing network infrastructure",
          "Universities, hospitals and government campuses",
          "IT companies and integrators with client equipment",
        ],
        equipmentTitle: "Networking equipment we accept",
        equipment: [
          "Network switches and routers",
          "Firewalls and security appliances",
          "Wireless access points and controllers",
          "Optical modules and SFP/SFP+ transceivers",
          "Telecom chassis, line cards and power modules",
          "Patch panels, network cabling and fibre",
        ],
        process: [
          { title: "Share the inventory", body: "Send device types, quantities and location. Racked or boxed equipment is fine." },
          { title: "Collection or freight", body: "We collect in Greater Montreal or coordinate freight or shipping from other regions." },
          { title: "Configuration data", body: "Tell us whether devices have been reset. Devices that store data are handled through our data security process." },
          { title: "Recycling and recovery", body: "Equipment is dismantled, and boards, metals and cabling are sent to qualified downstream processors." },
        ],
        benefits: [
          { title: "Security-aware handling", body: "Network devices can hold configurations and credentials. We account for that when equipment is received and processed." },
          { title: "Cabling included", body: "Copper and fibre cabling, patch panels and racks can be collected with the network equipment in one job." },
          { title: "Value in boards and modules", body: "Network boards, line cards and optical modules may have scrap value, which is reflected in our quote." },
        ],
        availability:
          "Networking equipment recycling is available across Greater Montreal with collection from Longueuil, and through freight collection or secure shipping elsewhere in Quebec and in Ontario, Alberta, Saskatchewan and British Columbia.",
        faqs: [
          { q: "How do I recycle old network switches and routers?", a: "Contact a certified electronics recycler such as Suntech. We collect or receive switches, routers and firewalls, handle any stored configuration data appropriately and recycle the equipment, recovering boards and metals." },
          { q: "Do I need to factory reset network devices first?", a: "Resetting devices is good practice and keeps your own records clean. If devices have not been reset, tell us so they can be handled with our data security process." },
          { q: "Do you accept SFP and optical transceivers?", a: "Yes. SFP, SFP+ and other optical modules are accepted for recycling and may also be purchased as electronic scrap depending on type and quantity." },
          { q: "Can you take network cabling and patch panels?", a: "Yes. Copper network cable, fibre, patch panels and cable management can be included. Bundled or boxed cable is easiest to handle." },
          { q: "Do you recycle telecom equipment from carriers?", a: "Yes. We accept telecom chassis, line cards, power modules and communication equipment boards. Share the equipment list and location so we can confirm acceptance and logistics." },
          { q: "Does networking equipment have scrap value?", a: "Some does. Boards, line cards and optical modules can carry value as electronic scrap. Valuation depends on type, grade, quantity and market conditions." },
        ],
        seo: {
          title: "Network & Telecom Equipment Recycling | Suntech Recycle",
          description: "Recycle switches, routers, firewalls, wireless gear, SFP modules and telecom equipment with a certified recycler. Greater Montreal and service across Canada.",
        },
        keywords: {
          primary: "networking equipment recycling",
          secondary: ["network switch recycling", "router recycling", "telecom equipment recycling", "SFP recycling"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage d’équipement réseau et de télécommunications",
        summary: "Recyclage responsable des commutateurs, routeurs, pare-feu, équipements sans fil et équipements de télécommunications.",
        intro: [
          "Le renouvellement d’un réseau laisse derrière lui des commutateurs, des routeurs, des pare-feu, des points d’accès sans fil et des baies de câblage. Suntech Recycle recycle l’équipement réseau et de télécommunications des entreprises, des institutions, des fournisseurs de télécommunications et des centres de données.",
          "Les appareils réseau peuvent conserver des configurations, des identifiants et des journaux : nous les considérons comme faisant partie de votre sécurité. L’équipement est traité à notre usine certifiée, et les cartes, les métaux et le câblage sont récupérés par des filières qualifiées.",
        ],
        audience: [
          "Les équipes réseau qui renouvellent leurs commutateurs ou leur sans-fil",
          "Les fournisseurs de télécommunications qui retirent de l’équipement de central ou de terrain",
          "Les centres de données qui retirent leur infrastructure réseau",
          "Les universités, les hôpitaux et les campus gouvernementaux",
          "Les entreprises TI et les intégrateurs qui gèrent l’équipement de leurs clients",
        ],
        equipmentTitle: "Équipement réseau accepté",
        equipment: [
          "Commutateurs et routeurs",
          "Pare-feu et dispositifs de sécurité",
          "Points d’accès et contrôleurs sans fil",
          "Modules optiques et émetteurs-récepteurs SFP/SFP+",
          "Châssis, cartes de ligne et modules d’alimentation de télécommunications",
          "Panneaux de brassage, câblage réseau et fibre",
        ],
        process: [
          { title: "Transmettre l’inventaire", body: "Envoyez les types d’appareils, les quantités et l’emplacement. L’équipement peut être en baie ou en boîtes." },
          { title: "Collecte ou transport", body: "Nous collectons dans le Grand Montréal ou coordonnons le transport ou l’expédition depuis les autres régions." },
          { title: "Données de configuration", body: "Indiquez-nous si les appareils ont été réinitialisés. Les appareils qui conservent des données suivent notre processus de sécurité des données." },
          { title: "Recyclage et récupération", body: "L’équipement est démantelé et les cartes, les métaux et le câblage sont acheminés vers des transformateurs qualifiés." },
        ],
        benefits: [
          { title: "Une manutention soucieuse de la sécurité", body: "Les appareils réseau peuvent conserver des configurations et des identifiants. Nous en tenons compte à la réception et au traitement." },
          { title: "Câblage compris", body: "Le câblage en cuivre et en fibre, les panneaux de brassage et les baies peuvent être collectés avec l’équipement réseau en une seule fois." },
          { title: "De la valeur dans les cartes et modules", body: "Les cartes réseau, les cartes de ligne et les modules optiques peuvent avoir une valeur comme rebuts, reflétée dans notre soumission." },
        ],
        availability:
          "Le recyclage d’équipement réseau est offert partout dans le Grand Montréal avec collecte depuis Longueuil, et par collecte par transporteur ou expédition sécurisée ailleurs au Québec, en Ontario, en Alberta, en Saskatchewan et en Colombie-Britannique.",
        faqs: [
          { q: "Comment recycler de vieux commutateurs et routeurs?", a: "Communiquez avec un recycleur d’électronique certifié comme Suntech. Nous collectons ou recevons les commutateurs, routeurs et pare-feu, traitons de façon appropriée les données de configuration et recyclons l’équipement en récupérant les cartes et les métaux." },
          { q: "Faut-il réinitialiser les appareils réseau avant?", a: "La réinitialisation est une bonne pratique et garde vos registres à jour. Si les appareils n’ont pas été réinitialisés, dites-le-nous pour qu’ils suivent notre processus de sécurité des données." },
          { q: "Acceptez-vous les émetteurs-récepteurs SFP et optiques?", a: "Oui. Les modules SFP, SFP+ et autres modules optiques sont acceptés pour le recyclage et peuvent aussi être achetés comme rebuts électroniques selon le type et la quantité." },
          { q: "Prenez-vous le câblage réseau et les panneaux de brassage?", a: "Oui. Le câble réseau en cuivre, la fibre, les panneaux de brassage et le matériel de gestion des câbles peuvent être inclus. Le câble attaché ou en boîtes est le plus simple à manipuler." },
          { q: "Recyclez-vous l’équipement des fournisseurs de télécommunications?", a: "Oui. Nous acceptons les châssis, cartes de ligne, modules d’alimentation et cartes d’équipement de communication. Transmettez la liste de l’équipement et l’emplacement pour que nous confirmions l’acceptation et la logistique." },
          { q: "L’équipement réseau a-t-il une valeur comme rebuts?", a: "Une partie, oui. Les cartes, les cartes de ligne et les modules optiques peuvent avoir une valeur comme rebuts électroniques. La valeur dépend du type, de la catégorie, de la quantité et du marché." },
        ],
        seo: {
          title: "Recyclage d’équipement réseau et télécom | Suntech Recycle",
          description: "Recyclez commutateurs, routeurs, pare-feu, équipement sans fil, modules SFP et équipement de télécommunications avec un recycleur certifié.",
        },
        keywords: {
          primary: "recyclage d’équipement réseau",
          secondary: ["recyclage commutateurs", "recyclage routeurs", "recyclage équipement télécom"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── IT equipment disposal ─────────────────────────────────────────── */
  {
    slug: "it-equipment-disposal",
    image: "team-warehouse",
    certifications: ["r2v3", "iso14001"],
    relatedServices: ["itad", "secure-data-destruction", "commercial-electronics-collection", "computer-recycling"],
    relatedMaterials: ["scrap-motherboards", "hard-drive-ssd-scrap", "computer-power-supplies"],
    relatedIndustries: ["businesses", "it-companies", "healthcare", "schools"],
    copy: {
      en: {
        h1: "IT equipment disposal for businesses",
        summary: "A straightforward way to get rid of retired IT equipment, with data security and documentation built in.",
        intro: [
          "Most organizations have a storage room full of retired IT equipment: old laptops, monitors, docking stations, printers, phones and a box of loose hard drives. Suntech Recycle gives IT managers a simple, compliant way to dispose of it.",
          "We collect or receive the equipment, handle data-bearing devices securely and recycle everything else at our certified facility. You get the space back and the documentation to show the equipment was disposed of responsibly.",
        ],
        audience: [
          "IT managers clearing storage rooms and closets",
          "Office managers handling an office move or closure",
          "Small and mid-sized businesses without a formal ITAD program",
          "Organizations disposing of equipment after a merger or downsizing",
          "Facilities teams responsible for electronic waste",
        ],
        equipmentTitle: "IT equipment we take",
        equipment: [
          "Laptops, desktops and monitors",
          "Printers, scanners and copiers",
          "Phones, tablets and desk phones",
          "Docking stations, keyboards and accessories",
          "Loose hard drives, SSDs and backup media",
          "UPS units, cables and power supplies (batteries declared in advance)",
        ],
        process: [
          { title: "Describe the equipment", body: "A rough list or a few photos of the storage room is enough to start." },
          { title: "We confirm the plan", body: "We confirm what we accept, how data devices will be handled and whether collection or shipping fits best." },
          { title: "Collection or shipment", body: "We collect in Greater Montreal, or coordinate freight or secure shipping from other regions." },
          { title: "Disposal documented", body: "Equipment is processed at our facility and you receive documentation, including a certificate of destruction for hard drives." },
        ],
        benefits: [
          { title: "No sorting required", body: "Mixed equipment is fine. We separate data-bearing devices and sort the rest at our facility." },
          { title: "Compliant disposal", body: "Equipment is processed at an R2v3 and ISO 14001 certified facility rather than landfilled or sent to unknown buyers." },
          { title: "Proof for your records", body: "Documentation lets you show management, auditors and clients that retired equipment was handled properly." },
        ],
        availability:
          "Businesses in Greater Montreal can request collection from our Longueuil facility, free for businesses with 12 or more items. Organizations elsewhere in Canada can arrange freight collection for larger quantities or ship smaller lots securely.",
        faqs: [
          { q: "How should a business dispose of old IT equipment?", a: "Use a certified recycler that handles data-bearing devices securely and provides documentation. Avoid sending equipment to landfill, leaving it at the curb or selling it with storage still inside. Suntech collects or receives the equipment and documents its disposal." },
          { q: "Is IT equipment disposal the same as ITAD?", a: "They overlap. IT equipment disposal is the practical removal and recycling of retired equipment. IT asset disposition (ITAD) adds asset-level tracking and reporting for organizations that manage equipment as formal assets. We offer both." },
          { q: "Do we need to sort equipment before you collect it?", a: "No. Sorting helps if it is easy, but mixed equipment is accepted. Please keep loose hard drives together and mention any batteries or UPS units." },
          { q: "Can you take equipment from an office move?", a: "Yes. Office moves and closures are a common reason for IT equipment disposal. Tell us the date you need the space cleared and we will plan around it." },
          { q: "What does disposal cost?", a: "Collection is free for businesses with 12 or more items, wherever we collect. Any other charges depend on the equipment, the quantity and the services requested, and equipment with scrap value can offset them. We confirm everything in writing before collection." },
          { q: "Can we keep a record of what was disposed of?", a: "Yes. You receive documentation of what we received and processed. If you send an asset list in advance, we can reference it in that documentation." },
        ],
        seo: {
          title: "IT Equipment Disposal for Businesses | Suntech Recycle",
          description: "Dispose of retired IT equipment responsibly: laptops, monitors, printers, phones and loose drives collected, data destroyed, documentation provided.",
        },
        keywords: {
          primary: "IT equipment disposal",
          secondary: ["computer disposal for business", "dispose of old IT equipment", "office electronics disposal", "IT equipment recycling"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Mise au rebut d’équipement informatique pour les entreprises",
        summary: "Une façon simple de se départir de l’équipement informatique retiré, avec sécurité des données et documentation incluses.",
        intro: [
          "La plupart des organisations ont une salle d’entreposage remplie d’équipement informatique retiré : vieux portables, écrans, stations d’accueil, imprimantes, téléphones et une boîte de disques durs en vrac. Suntech Recycle offre aux gestionnaires TI une façon simple et conforme de s’en départir.",
          "Nous collectons ou recevons l’équipement, traitons les supports contenant des données de façon sécurisée et recyclons tout le reste à notre usine certifiée. Vous récupérez l’espace et la documentation qui démontre que l’équipement a été mis au rebut de façon responsable.",
        ],
        audience: [
          "Les gestionnaires TI qui vident des salles d’entreposage et des placards",
          "Les gestionnaires de bureau qui préparent un déménagement ou une fermeture",
          "Les PME qui n’ont pas de programme formel de disposition des actifs TI",
          "Les organisations qui se départent d’équipement après une fusion ou une restructuration",
          "Les équipes des installations responsables des déchets électroniques",
        ],
        equipmentTitle: "Équipement informatique accepté",
        equipment: [
          "Portables, ordinateurs de bureau et écrans",
          "Imprimantes, numériseurs et photocopieurs",
          "Téléphones, tablettes et téléphones de bureau",
          "Stations d’accueil, claviers et accessoires",
          "Disques durs, SSD et supports de sauvegarde en vrac",
          "Onduleurs, câbles et blocs d’alimentation (batteries déclarées à l’avance)",
        ],
        process: [
          { title: "Décrivez l’équipement", body: "Une liste approximative ou quelques photos de la salle d’entreposage suffisent pour commencer." },
          { title: "Nous confirmons le plan", body: "Nous confirmons ce que nous acceptons, le traitement des supports de données et l’option la mieux adaptée : collecte ou expédition." },
          { title: "Collecte ou envoi", body: "Nous collectons dans le Grand Montréal, ou coordonnons le transport ou l’expédition sécurisée depuis les autres régions." },
          { title: "Mise au rebut documentée", body: "L’équipement est traité à notre usine et vous recevez la documentation, dont un certificat de destruction pour les disques durs." },
        ],
        benefits: [
          { title: "Aucun tri requis", body: "L’équipement mixte est accepté. Nous isolons les supports contenant des données et trions le reste à notre usine." },
          { title: "Une mise au rebut conforme", body: "L’équipement est traité dans une usine certifiée R2v3 et ISO 14001 plutôt qu’enfoui ou envoyé à des acheteurs inconnus." },
          { title: "Une preuve pour vos dossiers", body: "La documentation vous permet de démontrer à la direction, aux auditeurs et aux clients que l’équipement retiré a été traité correctement." },
        ],
        availability:
          "Les entreprises du Grand Montréal peuvent demander une collecte depuis notre usine de Longueuil, gratuite pour les entreprises à partir de 12 articles. Les organisations ailleurs au Canada peuvent organiser une collecte par transporteur pour les grandes quantités ou expédier les petits lots de façon sécurisée.",
        faqs: [
          { q: "Comment une entreprise doit-elle se départir de son vieil équipement informatique?", a: "Faites appel à un recycleur certifié qui traite les supports contenant des données de façon sécurisée et fournit une documentation. Évitez l’enfouissement, le dépôt en bordure de rue ou la vente d’appareils dont le stockage est encore en place. Suntech collecte ou reçoit l’équipement et documente sa mise au rebut." },
          { q: "La mise au rebut d’équipement informatique, est-ce la même chose que l’ITAD?", a: "Les deux se recoupent. La mise au rebut est le retrait et le recyclage concrets de l’équipement retiré. La disposition des actifs TI (ITAD) ajoute un suivi et des rapports par actif pour les organisations qui gèrent leur équipement comme des actifs. Nous offrons les deux." },
          { q: "Faut-il trier l’équipement avant la collecte?", a: "Non. Le tri aide s’il est facile à faire, mais l’équipement mixte est accepté. Gardez les disques durs en vrac ensemble et mentionnez les batteries et les onduleurs." },
          { q: "Pouvez-vous prendre l’équipement lors d’un déménagement de bureau?", a: "Oui. Les déménagements et les fermetures de bureaux sont une raison courante de mise au rebut. Indiquez-nous la date à laquelle l’espace doit être libéré et nous planifierons en conséquence." },
          { q: "Combien coûte la mise au rebut?", a: "La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Les autres frais éventuels dépendent de l’équipement, de la quantité et des services demandés, et l’équipement qui a une valeur comme rebuts peut les compenser. Nous confirmons tout par écrit avant la collecte." },
          { q: "Pouvons-nous garder une trace de ce qui a été mis au rebut?", a: "Oui. Vous recevez la documentation de ce que nous avons reçu et traité. Si vous nous envoyez une liste d’actifs à l’avance, nous pouvons y faire référence dans cette documentation." },
        ],
        seo: {
          title: "Mise au rebut d’équipement informatique | Suntech Recycle",
          description: "Départissez-vous de votre équipement informatique de façon responsable : portables, écrans, imprimantes et disques collectés, données détruites.",
        },
        keywords: {
          primary: "mise au rebut d’équipement informatique",
          secondary: ["se départir d’équipement informatique", "disposition matériel informatique entreprise", "recyclage équipement TI"],
          intent: "transactional",
        },
      },
    },
  },
];
