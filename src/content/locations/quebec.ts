import type { CityEntry } from "@/content/types";

/**
 * Quebec cities. Greater Montreal pages (tier "local") are served directly
 * from the Longueuil facility. The previous fabricated "reviews" were removed.
 */
export const QUEBEC_CITIES: CityEntry[] = [
  {
    slug: "montreal",
    province: "QC",
    tier: "local",
    lat: 45.5019,
    lng: -73.5674,
    nearby: ["laval", "longueuil", "pointe-claire", "brossard", "boucherville", "terrebonne"],
    communities: ["Ville-Marie", "Saint-Laurent", "Anjou", "Lachine", "LaSalle", "Verdun", "Mile End", "Rosemont", "Mercier–Hochelaga-Maisonneuve", "Ahuntsic-Cartierville", "Côte-des-Neiges–Notre-Dame-de-Grâce", "Westmount", "Mount Royal"],
    copy: {
      en: {
        h1: "Electronics recycling in Montreal",
        intro: [
          "Suntech Recycle provides commercial electronics recycling, IT asset disposition, secure data destruction and electronic scrap purchasing for businesses and institutions across the island of Montreal, from downtown offices to the industrial sectors of Saint-Laurent, Anjou and Lachine.",
          "Our certified facility is in Longueuil, a short drive across the river, so Montreal collections are run directly by our team. Collection is free for businesses with 12 or more items.",
        ],
        context: {
          title: "Serving Montreal’s business community",
          body: "Montreal concentrates head offices, financial services, aerospace, technology and life sciences companies, along with universities, hospitals and a growing number of data centres. That mix produces everything from office refreshes and lab equipment to server rooms and component scrap. We plan collections around downtown loading docks and building rules as well as industrial sites with direct truck access.",
        },
        faqs: [
          { q: "Where can I recycle a computer in Montreal?", a: "Residents can bring household electronics to official Recycler mes électroniques drop-off points, including many of the city’s ecocentres. Businesses and institutions that need collection, data destruction documentation or payment for scrap can request a collection from Suntech." },
          { q: "Does Suntech collect electronics from Montreal businesses?", a: "Yes. Our team collects across the island of Montreal from our facility in Longueuil. Collection is free for businesses with 12 or more items; we confirm the details when you send us your list." },
          { q: "Can you collect from a downtown office tower?", a: "Yes. Tell us about loading dock reservations, freight elevator access and any building requirements, and we will plan the collection around them." },
          { q: "Do you offer server recycling in Montreal?", a: "Yes. Servers, storage and networking equipment are collected and recycled, with drives handled through our data destruction process. Larger server room projects are covered by our data centre decommissioning service." },
          { q: "Do you buy electronic scrap in Montreal?", a: "Yes. Repair shops, IT companies and businesses can sell eligible scrap such as boards, memory and processors. Small lots can be delivered to our Longueuil facility; larger lots can be collected." },
          { q: "Can I get a certificate of destruction for hard drives?", a: "Yes. A certificate of destruction for hard drives is provided at no charge." },
        ],
        seo: {
          title: "Electronics Recycling in Montreal | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing in Montreal. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Montreal",
          secondary: ["computer recycling Montreal", "where to recycle a computer in Montreal", "laptop recycling Montreal", "server recycling Montreal"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Montréal",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, la disposition des actifs TI, la destruction sécurisée des données et l’achat de rebuts électroniques aux entreprises et aux institutions de toute l’île de Montréal, des bureaux du centre-ville aux secteurs industriels de Saint-Laurent, d’Anjou et de Lachine.",
          "Notre usine certifiée est à Longueuil, juste de l’autre côté du fleuve : les collectes à Montréal sont donc réalisées directement par notre équipe. La collecte est gratuite pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Au service de la communauté d’affaires de Montréal",
          body: "Montréal concentre des sièges sociaux, des services financiers, des entreprises d’aérospatiale, de technologie et des sciences de la vie, ainsi que des universités, des hôpitaux et un nombre croissant de centres de données. Ce mélange produit de tout : renouvellements de bureaux, équipement de laboratoire, salles de serveurs et rebuts de composants. Nous planifions les collectes en tenant compte des quais de chargement et des règles des immeubles du centre-ville comme des sites industriels accessibles par camion.",
        },
        faqs: [
          { q: "Où recycler un ordinateur à Montréal?", a: "Les résidents peuvent apporter leur électronique aux points de dépôt officiels de Recycler mes électroniques, dont plusieurs écocentres de la ville. Les entreprises et les institutions qui ont besoin d’une collecte, d’une preuve de destruction des données ou d’un paiement pour leurs rebuts peuvent demander une collecte à Suntech." },
          { q: "Suntech collecte-t-elle l’électronique des entreprises montréalaises?", a: "Oui. Notre équipe collecte partout sur l’île de Montréal depuis notre usine de Longueuil. La collecte est gratuite pour les entreprises à partir de 12 articles; nous confirmons les détails à la réception de votre liste." },
          { q: "Pouvez-vous collecter dans une tour de bureaux du centre-ville?", a: "Oui. Indiquez-nous les réservations de quai, l’accès au monte-charge et les exigences de l’immeuble, et nous planifierons la collecte en conséquence." },
          { q: "Offrez-vous le recyclage de serveurs à Montréal?", a: "Oui. Les serveurs, le stockage et l’équipement réseau sont collectés et recyclés, et les disques suivent notre processus de destruction des données. Les projets de salles de serveurs plus importants relèvent de notre service de démantèlement de centres de données." },
          { q: "Achetez-vous des rebuts électroniques à Montréal?", a: "Oui. Les ateliers de réparation, les entreprises TI et les entreprises peuvent vendre leurs rebuts admissibles comme les cartes, la mémoire et les processeurs. Les petits lots peuvent être livrés à notre usine de Longueuil; les lots importants peuvent être collectés." },
          { q: "Puis-je obtenir un certificat de destruction pour les disques durs?", a: "Oui. Un certificat de destruction pour les disques durs est fourni gratuitement." },
        ],
        seo: {
          title: "Recyclage électronique à Montréal | Suntech Recycle",
          description: "Recyclage électronique commercial, destruction de données et achat de rebuts partout à Montréal. Collecte gratuite pour les entreprises dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Montréal",
          secondary: ["recyclage ordinateur Montréal", "où recycler un ordinateur à Montréal", "recyclage portable Montréal", "recyclage serveurs Montréal"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "longueuil",
    province: "QC",
    tier: "local",
    lat: 45.5312,
    lng: -73.5185,
    nearby: ["saint-hubert", "brossard", "boucherville", "montreal"],
    communities: ["Vieux-Longueuil", "Greenfield Park", "LeMoyne", "Saint-Lambert", "Saint-Bruno-de-Montarville", "Chambly"],
    copy: {
      en: {
        h1: "Electronics recycling in Longueuil, at our facility",
        intro: [
          "Longueuil is where Suntech Recycle operates. Our R2v3, ISO 14001 and ISO 45001 certified facility at 2193 Rue de la Métropole receives, sorts and processes the electronics we collect across Canada.",
          "Businesses in Longueuil and the rest of the South Shore can request a collection, free for businesses with 12 or more items, or deliver equipment and scrap directly to the facility after confirming with us.",
        ],
        context: {
          title: "A South Shore base",
          body: "Longueuil’s industrial sectors, aerospace manufacturers, offices and public institutions sit minutes from our facility, which makes collection and delivery straightforward. Being local also means suppliers of electronic scrap can bring material in during business hours, Monday to Friday, once the lot has been confirmed.",
        },
        faqs: [
          { q: "Where is Suntech’s facility?", a: "Our facility is at 2193 Rue de la Métropole, Longueuil, QC J4G 1S5. It is open Monday to Friday, 8 a.m. to 5 p.m." },
          { q: "Can I drop off electronics at your Longueuil facility?", a: "Businesses and scrap suppliers can deliver equipment after contacting us, so we can confirm acceptance and receiving. Household drop-off is best handled through official Recycler mes électroniques points." },
          { q: "Do you collect from businesses in Longueuil?", a: "Yes. Collections across Longueuil and the South Shore are run from our facility and are free for businesses with 12 or more items." },
          { q: "Can I see where my equipment is processed?", a: "Contact us if your organization would like to discuss a visit as part of your vendor review." },
        ],
        seo: {
          title: "Electronics Recycling in Longueuil | Suntech Recycle Facility",
          description: "Suntech Recycle’s certified facility in Longueuil: commercial electronics recycling, data destruction and e-scrap purchasing for the South Shore and beyond.",
        },
        keywords: {
          primary: "electronics recycling Longueuil",
          secondary: ["recycling facility Longueuil", "computer recycling South Shore Montreal"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Longueuil, à notre usine",
        intro: [
          "C’est à Longueuil que Suntech Recycle exerce ses activités. Notre usine certifiée R2v3, ISO 14001 et ISO 45001, au 2193, rue de la Métropole, reçoit, trie et traite l’électronique que nous collectons partout au Canada.",
          "Les entreprises de Longueuil et du reste de la Rive-Sud peuvent demander une collecte, gratuite pour les entreprises à partir de 12 articles, ou livrer leur équipement et leurs rebuts directement à l’usine après en avoir convenu avec nous.",
        ],
        context: {
          title: "Une base sur la Rive-Sud",
          body: "Les secteurs industriels, les fabricants de l’aérospatiale, les bureaux et les institutions publiques de Longueuil se trouvent à quelques minutes de notre usine, ce qui simplifie la collecte et la livraison. La proximité permet aussi aux fournisseurs de rebuts électroniques d’apporter leurs matières pendant les heures d’ouverture, du lundi au vendredi, une fois le lot confirmé.",
        },
        faqs: [
          { q: "Où se trouve l’usine de Suntech?", a: "Notre usine est au 2193, rue de la Métropole, Longueuil (Québec) J4G 1S5. Elle est ouverte du lundi au vendredi, de 8 h à 17 h." },
          { q: "Puis-je déposer de l’électronique à votre usine de Longueuil?", a: "Les entreprises et les fournisseurs de rebuts peuvent livrer leur équipement après avoir communiqué avec nous pour confirmer l’acceptation et la réception. Pour l’électronique résidentielle, les points de dépôt officiels de Recycler mes électroniques sont la meilleure option." },
          { q: "Collectez-vous chez les entreprises de Longueuil?", a: "Oui. Les collectes à Longueuil et sur la Rive-Sud partent de notre usine et sont gratuites pour les entreprises à partir de 12 articles." },
          { q: "Puis-je voir où mon équipement est traité?", a: "Communiquez avec nous si votre organisation souhaite discuter d’une visite dans le cadre de l’évaluation de ses fournisseurs." },
        ],
        seo: {
          title: "Recyclage électronique à Longueuil | Usine Suntech Recycle",
          description: "L’usine certifiée de Suntech Recycle à Longueuil : recyclage électronique commercial, destruction de données et achat de rebuts pour la Rive-Sud et au-delà.",
        },
        keywords: {
          primary: "recyclage électronique Longueuil",
          secondary: ["usine de recyclage Longueuil", "recyclage ordinateur Rive-Sud"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "laval",
    province: "QC",
    tier: "local",
    lat: 45.6066,
    lng: -73.7124,
    nearby: ["montreal", "terrebonne"],
    communities: ["Chomedey", "Sainte-Dorothée", "Vimont", "Laval-des-Rapides", "Sainte-Rose", "Fabreville", "Duvernay", "Blainville", "Boisbriand", "Sainte-Thérèse"],
    copy: {
      en: {
        h1: "Electronics recycling in Laval",
        intro: [
          "Suntech Recycle collects and recycles retired electronics for businesses, clinics, schools and public organizations across Laval, with secure handling of data-bearing devices and documentation for every collection.",
          "Laval is part of our Greater Montreal service area, so collections are run directly from our Longueuil facility and are free for businesses with 12 or more items.",
        ],
        context: {
          title: "Laval’s offices, labs and industrial parks",
          body: "Laval combines office districts around Chomedey and the city centre with industrial parks and the Cité de la Biotech research cluster. Biotech and pharmaceutical organizations often retire laboratory computers and instruments alongside office IT, and we handle the data on both.",
        },
        faqs: [
          { q: "Does Suntech collect electronics in Laval?", a: "Yes. Laval is served directly from our Longueuil facility, and collection is free for businesses with 12 or more items." },
          { q: "Can you take computers from laboratories?", a: "Yes. Laboratory computers and workstations are accepted, with their storage handled securely. Describe any instruments in advance so we can confirm acceptance." },
          { q: "Do you serve the North Shore beyond Laval?", a: "Yes. We also collect in Terrebonne and can plan collections for businesses in nearby North Shore communities." },
          { q: "How do I recycle household electronics in Laval?", a: "Residents can use official Recycler mes électroniques drop-off points. Our service is designed for businesses and institutions." },
        ],
        seo: {
          title: "Electronics Recycling in Laval | Suntech Recycle",
          description: "Commercial electronics recycling and secure data destruction for Laval businesses, labs and institutions. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Laval",
          secondary: ["computer recycling Laval", "IT recycling Laval business"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Laval",
        intro: [
          "Suntech Recycle collecte et recycle l’électronique retirée des entreprises, des cliniques, des écoles et des organismes publics de tout Laval, avec un traitement sécurisé des supports contenant des données et une documentation pour chaque collecte.",
          "Laval fait partie de notre territoire du Grand Montréal : les collectes partent directement de notre usine de Longueuil et sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Les bureaux, laboratoires et parcs industriels de Laval",
          body: "Laval combine des quartiers de bureaux autour de Chomedey et du centre-ville avec des parcs industriels et la grappe de recherche de la Cité de la Biotech. Les organisations des secteurs biotechnologique et pharmaceutique retirent souvent des ordinateurs et des instruments de laboratoire en même temps que leur informatique de bureau, et nous traitons les données des deux.",
        },
        faqs: [
          { q: "Suntech collecte-t-elle l’électronique à Laval?", a: "Oui. Laval est desservie directement depuis notre usine de Longueuil, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Prenez-vous les ordinateurs de laboratoires?", a: "Oui. Les ordinateurs et postes de travail de laboratoire sont acceptés, et leur stockage est traité de façon sécurisée. Décrivez les instruments à l’avance pour que nous confirmions leur acceptation." },
          { q: "Servez-vous la Rive-Nord au-delà de Laval?", a: "Oui. Nous collectons aussi à Terrebonne et pouvons planifier des collectes pour les entreprises des communautés voisines de la Rive-Nord." },
          { q: "Comment recycler l’électronique résidentielle à Laval?", a: "Les résidents peuvent utiliser les points de dépôt officiels de Recycler mes électroniques. Notre service est conçu pour les entreprises et les institutions." },
        ],
        seo: {
          title: "Recyclage électronique à Laval | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les entreprises, laboratoires et institutions de Laval. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Laval",
          secondary: ["recyclage ordinateur Laval", "recyclage informatique entreprise Laval"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "brossard",
    province: "QC",
    tier: "local",
    lat: 45.4509,
    lng: -73.466,
    nearby: ["longueuil", "saint-hubert", "montreal"],
    communities: ["Quartier DIX30", "La Prairie", "Candiac", "Saint-Lambert", "Delson", "Saint-Constant"],
    copy: {
      en: {
        h1: "Electronics recycling in Brossard",
        intro: [
          "Businesses, professional offices, clinics and retailers in Brossard can recycle retired computers, phones, point-of-sale equipment and IT gear with Suntech Recycle, with data-bearing devices handled securely.",
          "Brossard is next door to our Longueuil facility, and collections here are free for businesses with 12 or more items.",
        ],
        context: {
          title: "Offices and retail around Quartier DIX30",
          body: "Brossard’s commercial activity is concentrated around Quartier DIX30 and the Taschereau corridor, with professional offices, healthcare clinics and retail chains replacing computers, terminals and network equipment on regular cycles. Its REM light rail station has also brought new office development to the area.",
        },
        faqs: [
          { q: "Do you collect electronics from retailers in Brossard?", a: "Yes. Retail and point-of-sale equipment, back-office computers and network gear can be collected. Payment terminals and devices that store data are handled through our data destruction process." },
          { q: "Is collection free in Brossard?", a: "Yes, for businesses with 12 or more items. Smaller lots can be dropped off at our facility in Longueuil, next door." },
          { q: "Do you serve La Prairie and Candiac?", a: "Yes. Businesses in La Prairie, Candiac and nearby South Shore communities can request a collection from our Longueuil facility." },
          { q: "Can dental and medical clinics recycle with you?", a: "Yes. Clinics can recycle computers, servers and drives, with a certificate of destruction for hard drives." },
        ],
        seo: {
          title: "Electronics Recycling in Brossard | Suntech Recycle",
          description: "Electronics recycling and data destruction for Brossard offices, clinics and retailers around Quartier DIX30. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Brossard",
          secondary: ["computer recycling Brossard", "e-waste pickup Brossard business"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Brossard",
        intro: [
          "Les entreprises, les bureaux de professionnels, les cliniques et les commerces de Brossard peuvent recycler avec Suntech Recycle leurs ordinateurs, téléphones, terminaux de point de vente et équipement informatique retirés, avec un traitement sécurisé des supports contenant des données.",
          "Brossard est voisine de notre usine de Longueuil, et les collectes y sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Bureaux et commerces autour du Quartier DIX30",
          body: "L’activité commerciale de Brossard se concentre autour du Quartier DIX30 et du boulevard Taschereau, où les bureaux de professionnels, les cliniques de santé et les chaînes de commerce de détail renouvellent régulièrement leurs ordinateurs, leurs terminaux et leur équipement réseau. La station du REM a aussi favorisé de nouveaux projets de bureaux dans le secteur.",
        },
        faqs: [
          { q: "Collectez-vous l’électronique des commerces de Brossard?", a: "Oui. L’équipement de commerce et de point de vente, les ordinateurs de bureau et l’équipement réseau peuvent être collectés. Les terminaux de paiement et les appareils qui conservent des données suivent notre processus de destruction des données." },
          { q: "La collecte est-elle gratuite à Brossard?", a: "Oui, pour les entreprises à partir de 12 articles. Les plus petits lots peuvent être déposés à notre usine de Longueuil, juste à côté." },
          { q: "Servez-vous La Prairie et Candiac?", a: "Oui. Les entreprises de La Prairie, de Candiac et des communautés voisines de la Rive-Sud peuvent demander une collecte depuis notre usine de Longueuil." },
          { q: "Les cliniques dentaires et médicales peuvent-elles recycler avec vous?", a: "Oui. Les cliniques peuvent recycler leurs ordinateurs, serveurs et disques, avec un certificat de destruction pour les disques durs." },
        ],
        seo: {
          title: "Recyclage électronique à Brossard | Suntech Recycle",
          description: "Recyclage électronique et destruction de données pour les bureaux, cliniques et commerces de Brossard, près du DIX30. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Brossard",
          secondary: ["recyclage ordinateur Brossard", "collecte électronique Brossard entreprise"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "boucherville",
    province: "QC",
    tier: "local",
    lat: 45.5969,
    lng: -73.4364,
    nearby: ["longueuil", "saint-hubert", "montreal"],
    communities: ["Varennes", "Sainte-Julie", "Saint-Bruno-de-Montarville", "Contrecœur"],
    copy: {
      en: {
        h1: "Electronics recycling in Boucherville",
        intro: [
          "Suntech Recycle recycles electronics and buys eligible electronic scrap from businesses in Boucherville, including manufacturers, distributors and offices in the city’s industrial parks.",
          "Boucherville is minutes from our Longueuil facility. Collections are free for businesses with 12 or more items, and suppliers can also deliver scrap to us directly.",
        ],
        context: {
          title: "Industrial parks along Highway 20",
          body: "Boucherville’s industrial parks host manufacturers, logistics companies and distribution centres. Alongside office IT, these sites retire control equipment, warehouse electronics, cable and production scrap, which can often be collected in a single load and, where eligible, purchased as scrap.",
        },
        faqs: [
          { q: "Do you collect from industrial sites in Boucherville?", a: "Yes. We collect from plants, warehouses and distribution centres in Boucherville’s industrial parks, with dock access or palletized loads where available." },
          { q: "Do you buy production electronic scrap?", a: "Yes. Eligible production scrap such as circuit boards, components and cable can be purchased. Each lot is quoted individually." },
          { q: "Can you collect from Varennes and Sainte-Julie?", a: "Yes. Businesses in nearby South Shore communities can request collections from our Longueuil facility." },
          { q: "Do you take warehouse electronics and scanners?", a: "Yes. Handheld scanners, terminals, printers and network equipment are accepted. Declare any loose batteries before collection." },
        ],
        seo: {
          title: "Electronics Recycling in Boucherville | Suntech Recycle",
          description: "Electronics recycling and e-scrap purchasing for Boucherville manufacturers, warehouses and offices. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Boucherville",
          secondary: ["industrial electronics recycling Boucherville", "e-scrap Boucherville"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Boucherville",
        intro: [
          "Suntech Recycle recycle l’électronique et achète les rebuts électroniques admissibles des entreprises de Boucherville, notamment les fabricants, les distributeurs et les bureaux des parcs industriels de la ville.",
          "Boucherville est à quelques minutes de notre usine de Longueuil. Les collectes sont gratuites pour les entreprises à partir de 12 articles, et les fournisseurs peuvent aussi nous livrer leurs rebuts directement.",
        ],
        context: {
          title: "Les parcs industriels le long de l’autoroute 20",
          body: "Les parcs industriels de Boucherville accueillent des fabricants, des entreprises de logistique et des centres de distribution. En plus de l’informatique de bureau, ces sites retirent de l’équipement de commande, de l’électronique d’entrepôt, des câbles et des rebuts de production, souvent collectés en un seul chargement et, lorsqu’ils sont admissibles, achetés comme rebuts.",
        },
        faqs: [
          { q: "Collectez-vous sur les sites industriels de Boucherville?", a: "Oui. Nous collectons dans les usines, les entrepôts et les centres de distribution des parcs industriels de Boucherville, avec accès à un quai ou chargement sur palettes lorsque c’est possible." },
          { q: "Achetez-vous les rebuts électroniques de production?", a: "Oui. Les rebuts de production admissibles, comme les cartes de circuits imprimés, les composants et les câbles, peuvent être achetés. Chaque lot fait l’objet d’une soumission." },
          { q: "Pouvez-vous collecter à Varennes et à Sainte-Julie?", a: "Oui. Les entreprises des communautés voisines de la Rive-Sud peuvent demander une collecte depuis notre usine de Longueuil." },
          { q: "Prenez-vous l’électronique d’entrepôt et les lecteurs optiques?", a: "Oui. Les lecteurs portatifs, les terminaux, les imprimantes et l’équipement réseau sont acceptés. Déclarez les batteries en vrac avant la collecte." },
        ],
        seo: {
          title: "Recyclage électronique à Boucherville | Suntech Recycle",
          description: "Recyclage électronique et achat de rebuts pour les fabricants, entrepôts et bureaux de Boucherville. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Boucherville",
          secondary: ["recyclage électronique industriel Boucherville", "rebuts électroniques Boucherville"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "saint-hubert",
    province: "QC",
    tier: "local",
    lat: 45.494,
    lng: -73.4163,
    nearby: ["longueuil", "brossard", "boucherville"],
    communities: ["Carignan", "Chambly", "Saint-Bruno-de-Montarville", "Greenfield Park"],
    copy: {
      en: {
        h1: "Electronics recycling in Saint-Hubert",
        intro: [
          "Saint-Hubert, a borough of Longueuil, is close to our facility, which makes it one of the easiest areas for us to serve. We recycle electronics, destroy data and buy eligible scrap for organizations across the borough.",
          "Collections in Saint-Hubert are free for businesses with 12 or more items, and scrap suppliers can deliver directly after confirming with us.",
        ],
        context: {
          title: "Aerospace, research and industry",
          body: "Saint-Hubert is known for its airport and aerospace activity and is home to the headquarters of the Canadian Space Agency. Its industrial sectors along Chemin de Chambly and around the airport generate engineering workstations, test electronics and IT equipment that need secure, documented disposal.",
        },
        faqs: [
          { q: "Do you collect from aerospace and engineering companies in Saint-Hubert?", a: "Yes. Engineering workstations, servers and test electronics can be collected, with storage handled through our data destruction process. Describe specialized equipment in advance." },
          { q: "Is collection free in Saint-Hubert?", a: "Yes. Saint-Hubert is in our Greater Montreal service area; collection is free for businesses with 12 or more items." },
          { q: "Can I deliver scrap to your facility from Saint-Hubert?", a: "Yes. Contact us first to confirm the lot, then deliver to our Longueuil facility during business hours." },
          { q: "Do you serve Chambly and Carignan?", a: "Yes. Businesses in nearby communities can request a collection from our Longueuil facility." },
        ],
        seo: {
          title: "Electronics Recycling in Saint-Hubert | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Saint-Hubert businesses, near our Longueuil facility. Free collection from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Saint-Hubert",
          secondary: ["computer recycling Saint-Hubert", "data destruction Saint-Hubert"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Saint-Hubert",
        intro: [
          "Saint-Hubert, arrondissement de Longueuil, se trouve près de notre usine, ce qui en fait l’un des secteurs les plus simples à desservir. Nous recyclons l’électronique, détruisons les données et achetons les rebuts admissibles des organisations de tout l’arrondissement.",
          "Les collectes à Saint-Hubert sont gratuites pour les entreprises à partir de 12 articles, et les fournisseurs de rebuts peuvent livrer directement après en avoir convenu avec nous.",
        ],
        context: {
          title: "Aérospatiale, recherche et industrie",
          body: "Saint-Hubert est reconnu pour son aéroport et ses activités aérospatiales, et accueille le siège social de l’Agence spatiale canadienne. Ses secteurs industriels le long du chemin de Chambly et autour de l’aéroport produisent des postes de travail d’ingénierie, de l’électronique d’essai et de l’équipement informatique qui exigent une mise au rebut sécurisée et documentée.",
        },
        faqs: [
          { q: "Collectez-vous chez les entreprises d’aérospatiale et d’ingénierie de Saint-Hubert?", a: "Oui. Les postes de travail d’ingénierie, les serveurs et l’électronique d’essai peuvent être collectés, et le stockage suit notre processus de destruction des données. Décrivez l’équipement spécialisé à l’avance." },
          { q: "La collecte est-elle gratuite à Saint-Hubert?", a: "Oui. Saint-Hubert est dans notre territoire du Grand Montréal; la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Puis-je livrer des rebuts à votre usine depuis Saint-Hubert?", a: "Oui. Communiquez d’abord avec nous pour confirmer le lot, puis livrez à notre usine de Longueuil pendant les heures d’ouverture." },
          { q: "Servez-vous Chambly et Carignan?", a: "Oui. Les entreprises des communautés voisines peuvent demander une collecte depuis notre usine de Longueuil." },
        ],
        seo: {
          title: "Recyclage électronique à Saint-Hubert | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entreprises de Saint-Hubert, près de notre usine. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Saint-Hubert",
          secondary: ["recyclage ordinateur Saint-Hubert", "destruction de données Saint-Hubert"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "terrebonne",
    province: "QC",
    tier: "local",
    lat: 45.7,
    lng: -73.648,
    nearby: ["laval", "montreal"],
    communities: ["Lachenaie", "La Plaine", "Mascouche", "Repentigny", "Bois-des-Filion", "Blainville"],
    copy: {
      en: {
        h1: "Electronics recycling in Terrebonne",
        intro: [
          "Suntech Recycle serves businesses, schools and public organizations in Terrebonne and the surrounding Lanaudière communities with electronics recycling, data destruction and electronic scrap purchasing.",
          "Terrebonne is within our Greater Montreal service area, so collections are run from our Longueuil facility and are free for businesses with 12 or more items.",
        ],
        context: {
          title: "A growing North Shore business community",
          body: "Terrebonne’s industrial and commercial areas, from Lachenaie to La Plaine, include manufacturers, contractors, distributors and service businesses, as well as a large network of schools. Many organizations here retire equipment in smaller batches, which we can combine into scheduled collections.",
        },
        faqs: [
          { q: "Do you collect electronics in Terrebonne?", a: "Yes. Terrebonne is served directly from our Longueuil facility, and collection is free for businesses with 12 or more items." },
          { q: "Do you serve Mascouche and Repentigny?", a: "Yes. Businesses in nearby Lanaudière communities can request a collection; we can plan them together with Terrebonne collections." },
          { q: "Can small businesses in Terrebonne recycle with you?", a: "Yes. Send us a short list of what you have and we will suggest the simplest option for your quantity." },
          { q: "Do you offer data destruction for Terrebonne businesses?", a: "Yes. Data-bearing devices are handled through our data destruction process, with a certificate of destruction for hard drives." },
        ],
        seo: {
          title: "Electronics Recycling in Terrebonne | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Terrebonne and Lanaudière businesses. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling Terrebonne",
          secondary: ["computer recycling Terrebonne", "e-waste Terrebonne business"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Terrebonne",
        intro: [
          "Suntech Recycle offre le recyclage électronique, la destruction des données et l’achat de rebuts électroniques aux entreprises, aux écoles et aux organismes publics de Terrebonne et des communautés voisines de Lanaudière.",
          "Terrebonne fait partie de notre territoire du Grand Montréal : les collectes partent de notre usine de Longueuil et sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Une communauté d’affaires en croissance sur la Rive-Nord",
          body: "Les secteurs industriels et commerciaux de Terrebonne, de Lachenaie à La Plaine, regroupent des fabricants, des entrepreneurs, des distributeurs et des entreprises de services, ainsi qu’un vaste réseau d’écoles. Beaucoup d’organisations y retirent leur équipement par petits lots, que nous pouvons regrouper dans des collectes planifiées.",
        },
        faqs: [
          { q: "Collectez-vous l’électronique à Terrebonne?", a: "Oui. Terrebonne est desservie directement depuis notre usine de Longueuil, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Servez-vous Mascouche et Repentigny?", a: "Oui. Les entreprises des communautés voisines de Lanaudière peuvent demander une collecte; nous pouvons la planifier avec celles de Terrebonne." },
          { q: "Les petites entreprises de Terrebonne peuvent-elles recycler avec vous?", a: "Oui. Envoyez-nous une courte liste de ce que vous avez et nous vous proposerons l’option la plus simple selon votre quantité." },
          { q: "Offrez-vous la destruction des données aux entreprises de Terrebonne?", a: "Oui. Les supports contenant des données suivent notre processus de destruction, avec un certificat de destruction pour les disques durs." },
        ],
        seo: {
          title: "Recyclage électronique à Terrebonne | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entreprises de Terrebonne et de Lanaudière. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Terrebonne",
          secondary: ["recyclage ordinateur Terrebonne", "collecte électronique Terrebonne"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "pointe-claire",
    province: "QC",
    tier: "local",
    lat: 45.4486,
    lng: -73.816,
    nearby: ["montreal"],
    communities: ["Dorval", "Kirkland", "Beaconsfield", "Dollard-des-Ormeaux", "Pierrefonds-Roxboro", "Baie-D’Urfé", "Sainte-Anne-de-Bellevue", "Vaudreuil-Dorion"],
    copy: {
      en: {
        h1: "Electronics recycling in Pointe-Claire and the West Island",
        intro: [
          "Suntech Recycle collects and recycles retired IT and electronic equipment for businesses across Pointe-Claire and the West Island, from corporate offices to pharmaceutical, technology and distribution companies.",
          "The West Island is part of our Greater Montreal service area. Collections run from our Longueuil facility and are free for businesses with 12 or more items.",
        ],
        context: {
          title: "The Highway 40 business corridor",
          body: "Pointe-Claire, Dorval and Kirkland form one of Montreal’s main business corridors, with office parks along Highway 40, Montreal-Trudeau airport nearby, and many pharmaceutical, technology and logistics companies. These organizations often have formal IT asset processes, and we provide the documentation they need.",
        },
        faqs: [
          { q: "Do you collect in Pointe-Claire, Dorval and Kirkland?", a: "Yes. Businesses across the West Island can request collections from our Longueuil facility, free for businesses with 12 or more items." },
          { q: "Can you work with our IT asset management process?", a: "Yes. Send us your asset list and we will reconcile what we receive against it and provide documentation, including a certificate of destruction for hard drives." },
          { q: "Do you serve Vaudreuil-Dorion?", a: "Yes. Businesses off-island in Vaudreuil-Dorion can request a collection; we confirm scheduling when you send us your list." },
          { q: "Do you take laboratory and pharmaceutical IT?", a: "Yes. Lab computers and servers are accepted. Specialized instruments should be described in advance so we can confirm acceptance." },
        ],
        seo: {
          title: "Electronics Recycling in Pointe-Claire | Suntech Recycle",
          description: "Electronics recycling, ITAD and data destruction for Pointe-Claire, Dorval, Kirkland and West Island businesses. Free collection from 12 items.",
        },
        keywords: {
          primary: "electronics recycling West Island",
          secondary: ["computer recycling Pointe-Claire", "e-waste pickup Dorval", "ITAD West Island Montreal"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Pointe-Claire et dans l’Ouest-de-l’Île",
        intro: [
          "Suntech Recycle collecte et recycle l’équipement informatique et électronique retiré des entreprises de Pointe-Claire et de l’Ouest-de-l’Île, des bureaux d’entreprise aux sociétés pharmaceutiques, technologiques et de distribution.",
          "L’Ouest-de-l’Île fait partie de notre territoire du Grand Montréal. Les collectes partent de notre usine de Longueuil et sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Le corridor d’affaires de l’autoroute 40",
          body: "Pointe-Claire, Dorval et Kirkland forment l’un des principaux corridors d’affaires de Montréal, avec des parcs de bureaux le long de l’autoroute 40, l’aéroport Montréal-Trudeau à proximité et de nombreuses entreprises pharmaceutiques, technologiques et logistiques. Ces organisations ont souvent des processus formels de gestion des actifs TI, et nous leur fournissons la documentation dont elles ont besoin.",
        },
        faqs: [
          { q: "Collectez-vous à Pointe-Claire, à Dorval et à Kirkland?", a: "Oui. Les entreprises de tout l’Ouest-de-l’Île peuvent demander une collecte depuis notre usine de Longueuil, gratuite pour les entreprises à partir de 12 articles." },
          { q: "Pouvez-vous suivre notre processus de gestion des actifs TI?", a: "Oui. Envoyez-nous votre liste d’actifs : nous rapprocherons ce que nous recevons de cette liste et fournirons la documentation, dont un certificat de destruction pour les disques durs." },
          { q: "Servez-vous Vaudreuil-Dorion?", a: "Oui. Les entreprises de Vaudreuil-Dorion, hors de l’île, peuvent demander une collecte; nous confirmons l’horaire à la réception de votre liste." },
          { q: "Prenez-vous l’informatique des laboratoires et des pharmaceutiques?", a: "Oui. Les ordinateurs et serveurs de laboratoire sont acceptés. Les instruments spécialisés doivent être décrits à l’avance pour que nous confirmions leur acceptation." },
        ],
        seo: {
          title: "Recyclage électronique à Pointe-Claire | Suntech Recycle",
          description: "Recyclage électronique, ITAD et destruction de données pour les entreprises de Pointe-Claire, Dorval et l’Ouest-de-l’Île. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Ouest-de-l’Île",
          secondary: ["recyclage ordinateur Pointe-Claire", "collecte électronique Dorval"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "quebec-city",
    province: "QC",
    tier: "regional",
    lat: 46.8139,
    lng: -71.208,
    nearby: [],
    communities: ["Lévis", "Sainte-Foy", "Charlesbourg", "Beauport", "L’Ancienne-Lorette", "Saint-Augustin-de-Desmaures"],
    copy: {
      en: {
        h1: "Electronics recycling in Quebec City",
        intro: [
          "Suntech Recycle serves government bodies, insurers, technology companies, hospitals and universities in Quebec City with electronics recycling, IT asset disposition, secure data destruction and scrap purchasing.",
          "Service is scheduled from our certified facility in Longueuil. Larger volumes are collected on planned dates, and smaller lots of data-bearing devices can be shipped to us securely.",
        ],
        context: {
          title: "A capital of public administration and insurance",
          body: "As the provincial capital, Quebec City has a large public administration, along with insurance and financial services head offices, a growing technology and video game sector, Université Laval and major hospitals. These organizations often have strict documentation requirements for retired IT, and we tailor the documentation accordingly.",
        },
        faqs: [
          { q: "Does Suntech collect in Quebec City?", a: "Yes, on a scheduled basis from our Longueuil facility for larger volumes. Smaller lots can be shipped securely. Contact us to plan a date." },
          { q: "Do you have an office in Quebec City?", a: "No. Service in Quebec City is organized from our facility in Longueuil." },
          { q: "Can public bodies in Quebec City get documentation for audits?", a: "Yes. We provide documentation of equipment received and processed, and a certificate of destruction for hard drives. Tell us your requirements in advance." },
          { q: "Do you serve Lévis?", a: "Yes. Businesses in Lévis and the South Shore of Quebec City can be included in scheduled collections." },
        ],
        seo: {
          title: "Electronics Recycling in Quebec City | Suntech Recycle",
          description: "Scheduled electronics recycling, ITAD and data destruction for Quebec City government, insurance, tech and healthcare organizations, from Longueuil.",
        },
        keywords: {
          primary: "electronics recycling Quebec City",
          secondary: ["computer recycling Quebec City", "ITAD Quebec City"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Québec",
        intro: [
          "Suntech Recycle offre aux organismes publics, aux assureurs, aux entreprises technologiques, aux hôpitaux et aux universités de Québec le recyclage électronique, la disposition des actifs TI, la destruction sécurisée des données et l’achat de rebuts.",
          "Le service est planifié depuis notre usine certifiée de Longueuil. Les volumes importants sont collectés à des dates convenues, et les petits lots de supports contenant des données peuvent nous être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Une capitale de l’administration publique et de l’assurance",
          body: "Capitale nationale, Québec compte une importante administration publique, des sièges sociaux d’assurance et de services financiers, un secteur technologique et du jeu vidéo en croissance, l’Université Laval et de grands hôpitaux. Ces organisations ont souvent des exigences strictes de documentation pour l’équipement informatique retiré, et nous adaptons la documentation en conséquence.",
        },
        faqs: [
          { q: "Suntech collecte-t-elle à Québec?", a: "Oui, selon un horaire planifié depuis notre usine de Longueuil pour les volumes importants. Les petits lots peuvent être expédiés de façon sécurisée. Communiquez avec nous pour fixer une date." },
          { q: "Avez-vous un bureau à Québec?", a: "Non. Le service à Québec est organisé depuis notre usine de Longueuil." },
          { q: "Les organismes publics de Québec peuvent-ils obtenir une documentation pour leurs audits?", a: "Oui. Nous fournissons la documentation de l’équipement reçu et traité, ainsi qu’un certificat de destruction pour les disques durs. Précisez vos exigences à l’avance." },
          { q: "Servez-vous Lévis?", a: "Oui. Les entreprises de Lévis et de la Rive-Sud de Québec peuvent être incluses dans les collectes planifiées." },
        ],
        seo: {
          title: "Recyclage électronique à Québec | Suntech Recycle",
          description: "Recyclage électronique planifié, ITAD et destruction de données pour les organismes publics, assureurs, entreprises techno et établissements de santé de Québec.",
        },
        keywords: {
          primary: "recyclage électronique ville de Québec",
          secondary: ["recyclage ordinateur Québec", "ITAD ville de Québec"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "sherbrooke",
    province: "QC",
    tier: "regional",
    lat: 45.404,
    lng: -71.8929,
    nearby: [],
    communities: ["Magog", "Lennoxville", "Rock Forest", "Fleurimont", "Coaticook", "Windsor"],
    copy: {
      en: {
        h1: "Electronics recycling in Sherbrooke",
        intro: [
          "Suntech Recycle serves businesses, institutions and manufacturers in Sherbrooke and the Eastern Townships with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is scheduled from our Longueuil facility, about an hour and a half away: we plan collections for larger volumes, and smaller lots can be shipped securely.",
        ],
        context: {
          title: "Education, health and manufacturing in Estrie",
          body: "Sherbrooke’s economy is anchored by its universities, its regional health network and a strong manufacturing base across the Eastern Townships. Institutions here retire computer labs, research workstations and clinical IT, while plants produce electronic scrap that can often be purchased.",
        },
        faqs: [
          { q: "Do you collect electronics in Sherbrooke?", a: "Yes. Collections for larger volumes are scheduled from our Longueuil facility. Smaller lots can be shipped securely." },
          { q: "Can universities and colleges in Sherbrooke recycle with you?", a: "Yes. Computer labs, research workstations and servers can be collected, with data-bearing devices handled securely." },
          { q: "Do you serve Magog and the rest of the Eastern Townships?", a: "Yes. Businesses in Magog and other Eastern Townships communities can be included in scheduled collections." },
          { q: "Do you buy scrap from manufacturers in Estrie?", a: "Yes. Eligible electronic production scrap is quoted individually, and collection is planned by volume." },
        ],
        seo: {
          title: "Electronics Recycling in Sherbrooke | Suntech Recycle",
          description: "Scheduled electronics recycling, data destruction and e-scrap purchasing for Sherbrooke and Eastern Townships businesses and institutions.",
        },
        keywords: {
          primary: "electronics recycling Sherbrooke",
          secondary: ["computer recycling Sherbrooke", "e-waste Eastern Townships business"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Sherbrooke",
        intro: [
          "Suntech Recycle offre aux entreprises, aux institutions et aux fabricants de Sherbrooke et des Cantons-de-l’Est le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est planifié depuis notre usine de Longueuil, à environ une heure et demie : nous planifions des collectes pour les volumes importants, et les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Éducation, santé et fabrication en Estrie",
          body: "L’économie de Sherbrooke repose sur ses universités, son réseau régional de santé et une solide base manufacturière dans les Cantons-de-l’Est. Les institutions y retirent des laboratoires informatiques, des postes de recherche et de l’informatique clinique, tandis que les usines produisent des rebuts électroniques qui peuvent souvent être achetés.",
        },
        faqs: [
          { q: "Collectez-vous l’électronique à Sherbrooke?", a: "Oui. Les collectes pour les volumes importants sont planifiées depuis notre usine de Longueuil. Les petits lots peuvent être expédiés de façon sécurisée." },
          { q: "Les universités et les cégeps de Sherbrooke peuvent-ils recycler avec vous?", a: "Oui. Les laboratoires informatiques, les postes de recherche et les serveurs peuvent être collectés, avec un traitement sécurisé des supports contenant des données." },
          { q: "Servez-vous Magog et le reste des Cantons-de-l’Est?", a: "Oui. Les entreprises de Magog et des autres communautés des Cantons-de-l’Est peuvent être incluses dans les collectes planifiées." },
          { q: "Achetez-vous les rebuts des fabricants de l’Estrie?", a: "Oui. Les rebuts électroniques de production admissibles font l’objet d’une soumission, et la collecte est planifiée selon le volume." },
        ],
        seo: {
          title: "Recyclage électronique à Sherbrooke | Suntech Recycle",
          description: "Recyclage électronique planifié, destruction de données et achat de rebuts pour les entreprises et institutions de Sherbrooke et des Cantons-de-l’Est.",
        },
        keywords: {
          primary: "recyclage électronique Sherbrooke",
          secondary: ["recyclage ordinateur Sherbrooke", "recyclage électronique Estrie"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "gatineau",
    province: "QC",
    tier: "regional",
    lat: 45.4765,
    lng: -75.7013,
    nearby: ["ottawa"],
    communities: ["Hull", "Aylmer", "Buckingham", "Masson-Angers", "Chelsea", "Cantley"],
    copy: {
      en: {
        h1: "Electronics recycling in Gatineau",
        intro: [
          "Suntech Recycle serves federal and municipal offices, businesses and institutions in Gatineau and the Outaouais with documented electronics recycling, secure data destruction and electronic scrap purchasing.",
          "Service is scheduled from our Longueuil facility. We plan collections for larger volumes and can coordinate them with collections in Ottawa, across the river.",
        ],
        context: {
          title: "Government offices on both sides of the river",
          body: "Gatineau hosts a large share of the federal public service, alongside municipal and provincial offices, healthcare and a growing private sector. Public organizations here typically need asset reconciliation and documentation of destruction, which we provide with every collection.",
        },
        faqs: [
          { q: "Do you collect in Gatineau?", a: "Yes, on a scheduled basis from our Longueuil facility for larger volumes. Smaller lots can be shipped securely." },
          { q: "Can you coordinate collections in Gatineau and Ottawa?", a: "Yes. Organizations with sites on both sides of the river can plan collections together." },
          { q: "Can you reconcile equipment against our asset list?", a: "Yes. Send us your asset list and we will reconcile the equipment we receive and report any differences." },
          { q: "Is your documentation available in French?", a: "Yes. Documentation and communication are available in French and English." },
        ],
        seo: {
          title: "Electronics Recycling in Gatineau | Suntech Recycle",
          description: "Documented electronics recycling, asset reconciliation and data destruction for Gatineau and Outaouais offices and businesses, coordinated with Ottawa.",
        },
        keywords: {
          primary: "electronics recycling Gatineau",
          secondary: ["computer recycling Gatineau", "IT disposal Outaouais"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Gatineau",
        intro: [
          "Suntech Recycle offre aux bureaux fédéraux et municipaux, aux entreprises et aux institutions de Gatineau et de l’Outaouais un recyclage électronique documenté, la destruction sécurisée des données et l’achat de rebuts électroniques.",
          "Le service est planifié depuis notre usine de Longueuil. Nous planifions des collectes pour les volumes importants et pouvons les coordonner avec celles d’Ottawa, de l’autre côté de la rivière.",
        ],
        context: {
          title: "Des bureaux gouvernementaux des deux côtés de la rivière",
          body: "Gatineau accueille une grande partie de la fonction publique fédérale, ainsi que des bureaux municipaux et provinciaux, des établissements de santé et un secteur privé en croissance. Les organismes publics y ont généralement besoin d’un rapprochement des actifs et d’une preuve de destruction, que nous fournissons à chaque collecte.",
        },
        faqs: [
          { q: "Collectez-vous à Gatineau?", a: "Oui, selon un horaire planifié depuis notre usine de Longueuil pour les volumes importants. Les petits lots peuvent être expédiés de façon sécurisée." },
          { q: "Pouvez-vous coordonner des collectes à Gatineau et à Ottawa?", a: "Oui. Les organisations qui ont des sites des deux côtés de la rivière peuvent planifier leurs collectes ensemble." },
          { q: "Pouvez-vous rapprocher l’équipement de notre liste d’actifs?", a: "Oui. Envoyez-nous votre liste d’actifs : nous rapprocherons l’équipement reçu et signalerons les écarts." },
          { q: "Votre documentation est-elle offerte en français?", a: "Oui. La documentation et les communications sont offertes en français et en anglais." },
        ],
        seo: {
          title: "Recyclage électronique à Gatineau | Suntech Recycle",
          description: "Recyclage électronique documenté, rapprochement des actifs et destruction de données pour les bureaux et entreprises de Gatineau et de l’Outaouais.",
        },
        keywords: {
          primary: "recyclage électronique Gatineau",
          secondary: ["recyclage ordinateur Gatineau", "disposition informatique Outaouais"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "south-shore",
    province: "QC",
    tier: "local",
    lat: 45.4718,
    lng: -73.4006,
    nearby: ["longueuil", "brossard", "saint-hubert", "boucherville"],
    communities: ["Saint-Lambert", "Saint-Bruno-de-Montarville", "Candiac", "La Prairie", "Châteauguay", "Sainte-Julie", "Varennes", "Chambly"],
    copy: {
      en: {
        h1: "Electronics recycling on Montreal’s South Shore",
        intro: [
          "Businesses and institutions across Montreal’s South Shore can recycle retired computers, servers, networking equipment and other electronics with Suntech Recycle, and sell eligible electronic scrap, with data-bearing devices handled securely.",
          "Our R2v3 certified facility is on the South Shore, in Longueuil, so collections here are run directly from it and are free for businesses with 12 or more items.",
        ],
        context: {
          title: "Served from our Longueuil facility",
          body: "The South Shore stretches from Saint-Lambert and Brossard to Boucherville, Saint-Bruno-de-Montarville, Candiac, La Prairie and Châteauguay, with industrial parks, professional offices, schools and clinics. Businesses here can deliver small lots of scrap to our facility on Rue de la Métropole after contacting us, or book a collection for larger volumes.",
        },
        faqs: [
          { q: "Who buys electronic scrap on the South Shore?", a: "Suntech Recycle buys eligible electronic scrap at its facility in Longueuil, including boards, memory, processors, server and networking scrap, drives and cable. Each lot is quoted individually, and collection is free for businesses with 12 or more items." },
          { q: "Do you offer secure data destruction for South Shore businesses?", a: "Yes. Drives and other data-bearing devices collected on the South Shore are handled through our data destruction process at the Longueuil facility, and you receive a certificate of destruction for hard drives at no charge." },
        ],
        seo: {
          title: "Electronics Recycling on the South Shore | Suntech Recycle",
          description: "Electronics recycling and electronic scrap buying across Montreal’s South Shore, from our Longueuil facility. Free collection for businesses from 12 items.",
        },
        keywords: {
          primary: "electronics recycling South Shore Montreal",
          secondary: ["electronic scrap buyer South Shore", "e-waste pickup South Shore business"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique sur la Rive-Sud de Montréal",
        intro: [
          "Les entreprises et les institutions de la Rive-Sud de Montréal peuvent recycler avec Suntech Recycle leurs ordinateurs, serveurs, équipement réseau et autres appareils électroniques retirés, et vendre leurs rebuts électroniques admissibles, avec un traitement sécurisé des supports contenant des données.",
          "Notre usine certifiée R2v3 se trouve sur la Rive-Sud, à Longueuil : les collectes y sont effectuées directement depuis l’usine et sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Desservie depuis notre usine de Longueuil",
          body: "La Rive-Sud s’étend de Saint-Lambert et Brossard jusqu’à Boucherville, Saint-Bruno-de-Montarville, Candiac, La Prairie et Châteauguay, avec ses parcs industriels, ses bureaux de professionnels, ses écoles et ses cliniques. Les entreprises du secteur peuvent livrer de petits lots de rebuts à notre usine de la rue de la Métropole après avoir communiqué avec nous, ou réserver une collecte pour les volumes plus importants.",
        },
        faqs: [
          { q: "Qui achète de la ferraille électronique sur la Rive-Sud?", a: "Suntech Recycle achète la ferraille électronique admissible à son usine de Longueuil : cartes, mémoire, processeurs, rebuts de serveurs et de réseau, disques et câbles. Chaque lot fait l’objet d’une soumission individuelle, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Offrez-vous la destruction sécurisée des données aux entreprises de la Rive-Sud?", a: "Oui. Les disques et les autres supports de données collectés sur la Rive-Sud sont traités selon notre processus de destruction des données à l’usine de Longueuil, et vous recevez sans frais un certificat de destruction pour les disques durs." },
        ],
        seo: {
          title: "Recyclage électronique sur la Rive-Sud | Suntech Recycle",
          description: "Recyclage électronique et achat de ferraille électronique sur la Rive-Sud de Montréal, depuis notre usine de Longueuil. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "achat de ferraille électronique sur la Rive-Sud",
          secondary: ["recyclage électronique Rive-Sud", "collecte électronique entreprise Rive-Sud"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "north-shore",
    province: "QC",
    tier: "local",
    lat: 45.6835,
    lng: -73.7912,
    nearby: ["laval", "terrebonne"],
    communities: ["Repentigny", "Blainville", "Boisbriand", "Saint-Eustache", "Mirabel", "Mascouche", "Sainte-Thérèse", "Rosemère"],
    copy: {
      en: {
        h1: "Electronics recycling on Montreal’s North Shore",
        intro: [
          "Businesses and institutions on Montreal’s North Shore, from Terrebonne and Repentigny to Blainville, Boisbriand, Saint-Eustache and Mirabel, can recycle retired electronics with Suntech Recycle and sell eligible electronic scrap, with data-bearing devices handled securely.",
          "Collections are scheduled from our R2v3 certified facility in Longueuil and are free for businesses with 12 or more items.",
        ],
        context: {
          title: "Collections north of Laval",
          body: "The North Shore covers the suburbs north of Laval, in the Laurentides and Lanaudière regions, including Terrebonne and Mascouche, Repentigny, Blainville, Sainte-Thérèse, Boisbriand, Saint-Eustache and Mirabel, with logistics, manufacturing and commercial businesses along highways 15, 25, 40 and 640. Businesses here can book a collection or ship smaller lots.",
        },
        faqs: [
          { q: "Do you buy electronic scrap from North Shore businesses?", a: "Yes. Repair shops, IT companies, manufacturers and other businesses on the North Shore can sell eligible scrap such as boards, memory and processors. Each lot is quoted individually, and collection is free for businesses with 12 or more items." },
          { q: "Do you offer data destruction for North Shore businesses?", a: "Yes. Drives and other data-bearing devices are handled through our data destruction process, with a certificate of destruction for hard drives at no charge." },
        ],
        seo: {
          title: "Electronics Recycling on the North Shore | Suntech Recycle",
          description: "Electronics recycling and electronic scrap buying for businesses on Montreal’s North Shore, from Terrebonne to Mirabel. Free collection from 12 items.",
        },
        keywords: {
          primary: "electronics recycling North Shore Montreal",
          secondary: ["electronic scrap buyer North Shore", "e-waste pickup Terrebonne Blainville"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique sur la Rive-Nord de Montréal",
        intro: [
          "Les entreprises et les institutions de la Rive-Nord de Montréal, de Terrebonne et Repentigny jusqu’à Blainville, Boisbriand, Saint-Eustache et Mirabel, peuvent recycler leur électronique retirée avec Suntech Recycle et vendre leurs rebuts électroniques admissibles, avec un traitement sécurisé des supports contenant des données.",
          "Les collectes sont planifiées depuis notre usine certifiée R2v3 de Longueuil et sont gratuites pour les entreprises à partir de 12 articles.",
        ],
        context: {
          title: "Des collectes au nord de Laval",
          body: "La Rive-Nord regroupe les villes situées au nord de Laval, dans les Laurentides et dans Lanaudière, dont Terrebonne et Mascouche, Repentigny, Blainville, Sainte-Thérèse, Boisbriand, Saint-Eustache et Mirabel, avec des entreprises de logistique, de fabrication et de commerce le long des autoroutes 15, 25, 40 et 640. Les entreprises du secteur peuvent réserver une collecte ou expédier les plus petits lots.",
        },
        faqs: [
          { q: "Achetez-vous les rebuts électroniques des entreprises de la Rive-Nord?", a: "Oui. Les ateliers de réparation, les entreprises TI, les fabricants et les autres entreprises de la Rive-Nord peuvent vendre leurs rebuts admissibles comme les cartes, la mémoire et les processeurs. Chaque lot fait l’objet d’une soumission individuelle, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Offrez-vous la destruction des données aux entreprises de la Rive-Nord?", a: "Oui. Les disques et les autres supports de données sont traités selon notre processus de destruction des données, avec un certificat de destruction sans frais pour les disques durs." },
        ],
        seo: {
          title: "Recyclage électronique sur la Rive-Nord | Suntech Recycle",
          description: "Recyclage électronique et achat de rebuts pour les entreprises de la Rive-Nord, de Terrebonne à Mirabel. Collecte gratuite dès 12 articles.",
        },
        keywords: {
          primary: "recyclage électronique Rive-Nord",
          secondary: ["acheteur de rebuts électroniques Rive-Nord", "collecte électronique entreprise Terrebonne"],
          intent: "local",
        },
      },
    },
  },
];
