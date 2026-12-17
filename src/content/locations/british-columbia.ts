import type { CityEntry } from "@/content/types";

/** British Columbia. Service coordinated from Longueuil. */
export const BC_CITIES: CityEntry[] = [
  {
    slug: "vancouver",
    province: "BC",
    tier: "national",
    lat: 49.2827,
    lng: -123.1207,
    nearby: ["burnaby", "richmond", "surrey", "coquitlam"],
    communities: ["North Vancouver", "West Vancouver", "New Westminster", "Delta", "Port Moody"],
    copy: {
      en: {
        h1: "Electronics recycling in Vancouver, British Columbia",
        intro: [
          "Suntech Recycle provides commercial electronics recycling, computer and laptop recycling, IT equipment recycling, secure data destruction and electronic scrap purchasing for organizations in Vancouver and across Metro Vancouver.",
          "We do not have an office in British Columbia. Service is coordinated from our certified facility in Longueuil, Quebec: larger volumes are collected by scheduled freight, and smaller lots can be shipped securely.",
        ],
        context: {
          title: "Technology, film, trade and head offices",
          body: "Vancouver’s economy spans technology and gaming studios, film and visual effects, Canada’s largest port, head offices, universities and hospitals. Studios and tech companies retire high-end workstations and storage on short cycles, and offices downtown and in Mount Pleasant consolidate equipment when leases change.",
        },
        faqs: [
          { q: "Where can I recycle a laptop in Vancouver?", a: "Residents can drop off electronics at Return-It Electronics collection sites, operated for EPRA BC. Businesses that need documented data destruction, collection of larger volumes or payment for scrap can work with Suntech, coordinated from our facility in Longueuil." },
          { q: "Does Suntech recycle IT equipment for Vancouver businesses?", a: "Yes. We arrange freight collection for larger quantities of computers, servers and IT equipment, and secure shipping for smaller lots." },
          { q: "Do you have a Vancouver location?", a: "No. Suntech has one facility, in Longueuil, Quebec. We coordinate logistics for Vancouver organizations from there." },
          { q: "Can studios recycle workstations and storage with you?", a: "Yes. High-end workstations, render nodes and storage arrays are accepted, with drives handled through our data destruction process." },
          { q: "Do you serve North Vancouver, Burnaby and Richmond?", a: "Yes. Organizations across Metro Vancouver can be served, and collections at several sites can be planned together." },
          { q: "Do you buy electronic scrap from Vancouver?", a: "Yes. Eligible scrap is quoted per lot, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics & Computer Recycling in Vancouver | Suntech Recycle",
          description: "Commercial electronics, computer and IT equipment recycling with secure data destruction for Vancouver organizations. Freight and secure shipping.",
        },
        keywords: {
          primary: "electronics recycling Vancouver",
          secondary: ["computer recycling Vancouver", "where to recycle a laptop in Vancouver", "IT equipment recycling Vancouver"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Vancouver, en Colombie-Britannique",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs, de portables et d’équipement informatique, la destruction sécurisée des données et l’achat de rebuts électroniques aux organisations de Vancouver et du Grand Vancouver.",
          "Nous n’avons pas de bureau en Colombie-Britannique. Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec : les volumes importants sont collectés par transporteur à des dates planifiées, et les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Technologie, cinéma, commerce et sièges sociaux",
          body: "L’économie de Vancouver englobe des studios de technologie et de jeu vidéo, le cinéma et les effets visuels, le plus grand port du Canada, des sièges sociaux, des universités et des hôpitaux. Les studios et les entreprises technologiques renouvellent souvent leurs postes de travail haut de gamme et leur stockage, et les bureaux du centre-ville et de Mount Pleasant regroupent leur équipement au gré des changements de bail.",
        },
        faqs: [
          { q: "Où recycler un portable à Vancouver?", a: "Les résidents peuvent déposer leur électronique dans les sites de collecte Return-It Electronics, exploités pour l’EPRA BC. Les entreprises qui ont besoin d’une destruction documentée des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts peuvent faire appel à Suntech, depuis notre usine de Longueuil." },
          { q: "Suntech recycle-t-elle l’équipement informatique des entreprises de Vancouver?", a: "Oui. Nous organisons une collecte par transporteur pour les grandes quantités d’ordinateurs, de serveurs et d’équipement informatique, et l’expédition sécurisée des petits lots." },
          { q: "Avez-vous un emplacement à Vancouver?", a: "Non. Suntech exploite une seule usine, à Longueuil, au Québec. C’est de là que nous coordonnons la logistique pour les organisations de Vancouver." },
          { q: "Les studios peuvent-ils recycler leurs postes de travail et leur stockage avec vous?", a: "Oui. Les postes de travail haut de gamme, les nœuds de rendu et les baies de stockage sont acceptés, et les disques suivent notre processus de destruction des données." },
          { q: "Servez-vous North Vancouver, Burnaby et Richmond?", a: "Oui. Les organisations de tout le Grand Vancouver peuvent être servies, et les collectes sur plusieurs sites peuvent être planifiées ensemble." },
          { q: "Achetez-vous des rebuts électroniques de Vancouver?", a: "Oui. Les rebuts admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique à Vancouver | Suntech Recycle",
          description: "Recyclage commercial d’électronique, d’ordinateurs et d’équipement informatique avec destruction sécurisée des données pour les organisations de Vancouver.",
        },
        keywords: {
          primary: "recyclage électronique Vancouver",
          secondary: ["recyclage ordinateur Vancouver", "où recycler un portable à Vancouver"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "surrey",
    province: "BC",
    tier: "national",
    lat: 49.1913,
    lng: -122.849,
    nearby: ["langley", "burnaby", "richmond", "vancouver"],
    communities: ["Delta", "White Rock", "Cloverdale", "New Westminster"],
    copy: {
      en: {
        h1: "Electronics recycling in Surrey",
        intro: [
          "Suntech Recycle serves manufacturers, distribution centres, healthcare organizations and offices in Surrey with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Industry and growth south of the Fraser",
          body: "Surrey is one of BC’s fastest-growing cities, with industrial areas such as Campbell Heights, a large health care presence and a growing city centre. Industrial and distribution sites here retire warehouse electronics, control equipment and cable in volumes suited to freight collection.",
        },
        faqs: [
          { q: "Does Suntech serve Surrey?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Surrey." },
          { q: "Can you collect from industrial sites in Campbell Heights?", a: "Yes. Palletized loads from industrial and distribution sites can be collected by freight." },
          { q: "Do you serve Delta and White Rock?", a: "Yes. Collections south of the Fraser can be planned together." },
          { q: "Where can Surrey residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Surrey, BC | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Surrey manufacturers, distribution centres, healthcare and offices.",
        },
        keywords: { primary: "electronics recycling Surrey BC", secondary: ["computer recycling Surrey", "industrial e-waste Surrey"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Surrey",
        intro: [
          "Suntech Recycle offre aux fabricants, aux centres de distribution, aux établissements de santé et aux bureaux de Surrey le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les volumes importants et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "Industrie et croissance au sud du Fraser",
          body: "Surrey est l’une des villes à la croissance la plus rapide de la Colombie-Britannique, avec des secteurs industriels comme Campbell Heights, une importante présence en santé et un centre-ville en développement. Les sites industriels et de distribution y retirent de l’électronique d’entrepôt, de l’équipement de commande et des câbles en volumes adaptés à la collecte par transporteur.",
        },
        faqs: [
          { q: "Suntech sert-elle Surrey?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Surrey." },
          { q: "Pouvez-vous collecter sur les sites industriels de Campbell Heights?", a: "Oui. Les chargements sur palettes des sites industriels et de distribution peuvent être collectés par transporteur." },
          { q: "Servez-vous Delta et White Rock?", a: "Oui. Les collectes au sud du Fraser peuvent être planifiées ensemble." },
          { q: "Où les résidents de Surrey peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Surrey (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les fabricants, centres de distribution, établissements de santé et bureaux de Surrey.",
        },
        keywords: { primary: "recyclage électronique Surrey", secondary: ["recyclage ordinateur Surrey"], intent: "local" },
      },
    },
  },
  {
    slug: "burnaby",
    province: "BC",
    tier: "national",
    lat: 49.2488,
    lng: -122.9805,
    nearby: ["vancouver", "coquitlam", "surrey", "richmond"],
    communities: ["New Westminster", "Port Moody", "North Vancouver", "Metrotown", "Brentwood"],
    copy: {
      en: {
        h1: "Electronics recycling in Burnaby",
        intro: [
          "Suntech Recycle serves technology companies, studios, post-secondary institutions and businesses in Burnaby with IT equipment recycling, secure data destruction and electronic scrap purchasing.",
          "Service is coordinated from our Longueuil, Quebec facility. Burnaby collections can be planned together with other Metro Vancouver sites.",
        ],
        context: {
          title: "Technology and education hub",
          body: "Burnaby is home to BCIT and Simon Fraser University’s main campus, and to many technology and gaming companies around Metrotown and Brentwood. That means frequent refreshes of workstations, laptops and servers, with sensitive data to protect at disposal.",
        },
        faqs: [
          { q: "Does Suntech serve Burnaby?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Burnaby." },
          { q: "Can technology companies in Burnaby recycle servers and workstations?", a: "Yes. Servers, storage and workstations are accepted, with drives handled through our data destruction process." },
          { q: "Do you work with post-secondary institutions?", a: "Yes. Computer labs, research workstations and servers can be recycled with documentation of destruction." },
          { q: "Where can Burnaby residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics & IT Recycling in Burnaby, BC | Suntech Recycle",
          description: "IT equipment recycling, data destruction and e-scrap purchasing for Burnaby technology companies, studios, institutions and businesses.",
        },
        keywords: { primary: "electronics recycling Burnaby", secondary: ["IT recycling Burnaby", "computer recycling Burnaby"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Burnaby",
        intro: [
          "Suntech Recycle offre aux entreprises technologiques, aux studios, aux établissements postsecondaires et aux entreprises de Burnaby le recyclage d’équipement informatique, la destruction sécurisée des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Les collectes à Burnaby peuvent être planifiées avec celles d’autres sites du Grand Vancouver.",
        ],
        context: {
          title: "Un pôle de technologie et d’éducation",
          body: "Burnaby accueille le BCIT et le campus principal de l’Université Simon Fraser, ainsi que de nombreuses entreprises technologiques et de jeu vidéo autour de Metrotown et de Brentwood. Les postes de travail, les portables et les serveurs y sont renouvelés souvent, avec des données sensibles à protéger lors de la mise au rebut.",
        },
        faqs: [
          { q: "Suntech sert-elle Burnaby?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Burnaby." },
          { q: "Les entreprises technologiques de Burnaby peuvent-elles recycler leurs serveurs et postes de travail?", a: "Oui. Les serveurs, le stockage et les postes de travail sont acceptés, et les disques suivent notre processus de destruction des données." },
          { q: "Travaillez-vous avec les établissements postsecondaires?", a: "Oui. Les laboratoires informatiques, les postes de recherche et les serveurs peuvent être recyclés avec une preuve de destruction." },
          { q: "Où les résidents de Burnaby peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Burnaby (C.-B.) | Suntech Recycle",
          description: "Recyclage d’équipement informatique, destruction de données et achat de rebuts pour les entreprises technologiques, studios et établissements de Burnaby.",
        },
        keywords: { primary: "recyclage électronique Burnaby", secondary: ["recyclage informatique Burnaby"], intent: "local" },
      },
    },
  },
  {
    slug: "richmond",
    province: "BC",
    tier: "national",
    lat: 49.1666,
    lng: -123.1336,
    nearby: ["vancouver", "burnaby", "surrey"],
    communities: ["Delta", "Tsawwassen", "Sea Island", "Steveston"],
    copy: {
      en: {
        h1: "Electronics recycling in Richmond, BC",
        intro: [
          "Suntech Recycle serves logistics companies, airport-area businesses, technology firms and offices in Richmond with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, with freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Airport, logistics and technology",
          body: "Richmond is home to Vancouver International Airport and a dense cluster of logistics, warehousing, import-export and technology companies. These businesses retire terminals, scanners, network equipment and office IT, often from several sites at once.",
        },
        faqs: [
          { q: "Does Suntech serve Richmond?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Richmond." },
          { q: "Can you collect from warehouses near the airport?", a: "Yes. Palletized loads from warehouses and distribution centres can be collected by freight." },
          { q: "Do you buy electronic scrap from import-export businesses?", a: "Eligible electronic scrap is quoted per lot. We buy scrap for material recovery, not products for resale." },
          { q: "Where can Richmond residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Richmond, BC | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Richmond logistics, airport-area, technology and office businesses.",
        },
        keywords: { primary: "electronics recycling Richmond BC", secondary: ["computer recycling Richmond", "warehouse electronics recycling Richmond"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Richmond (C.-B.)",
        intro: [
          "Suntech Recycle offre aux entreprises de logistique, aux entreprises du secteur aéroportuaire, aux entreprises technologiques et aux bureaux de Richmond le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, avec collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Aéroport, logistique et technologie",
          body: "Richmond accueille l’aéroport international de Vancouver et une forte concentration d’entreprises de logistique, d’entreposage, d’import-export et de technologie. Ces entreprises retirent des terminaux, des lecteurs, de l’équipement réseau et de l’informatique de bureau, souvent sur plusieurs sites à la fois.",
        },
        faqs: [
          { q: "Suntech sert-elle Richmond?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Richmond." },
          { q: "Pouvez-vous collecter dans les entrepôts près de l’aéroport?", a: "Oui. Les chargements sur palettes des entrepôts et des centres de distribution peuvent être collectés par transporteur." },
          { q: "Achetez-vous les rebuts électroniques des entreprises d’import-export?", a: "Les rebuts électroniques admissibles font l’objet d’une soumission par lot. Nous achetons des rebuts en vue de la récupération des matières, pas des produits destinés à la revente." },
          { q: "Où les résidents de Richmond peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Richmond (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entreprises de logistique, de technologie et de bureau de Richmond.",
        },
        keywords: { primary: "recyclage électronique Richmond", secondary: ["recyclage ordinateur Richmond"], intent: "local" },
      },
    },
  },
  {
    slug: "coquitlam",
    province: "BC",
    tier: "national",
    lat: 49.2838,
    lng: -122.7932,
    nearby: ["burnaby", "maple-ridge", "vancouver"],
    communities: ["Port Coquitlam", "Port Moody", "Pitt Meadows", "New Westminster"],
    copy: {
      en: {
        h1: "Electronics recycling in Coquitlam and the Tri-Cities",
        intro: [
          "Suntech Recycle serves businesses, schools and public organizations in Coquitlam, Port Coquitlam and Port Moody with electronics recycling and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility and can be planned together with other Metro Vancouver collections.",
        ],
        context: {
          title: "Commercial and light industrial Tri-Cities",
          body: "The Tri-Cities combine commercial centres, light industrial areas, a large school district and a college campus. Most retired equipment here comes from office and school refreshes, along with electronics from light industrial businesses in Port Coquitlam.",
        },
        faqs: [
          { q: "Does Suntech serve Coquitlam, Port Coquitlam and Port Moody?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in the Tri-Cities." },
          { q: "Can schools in the Tri-Cities recycle with you?", a: "Yes. Computer labs, Chromebooks and laptops can be recycled, with student data protected through our data destruction process." },
          { q: "Can Tri-Cities collections be combined with Burnaby or Maple Ridge?", a: "Yes, when the timing and volumes allow." },
          { q: "Where can residents recycle electronics in Coquitlam?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Coquitlam & Tri-Cities | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for businesses, schools and public organizations in Coquitlam, Port Coquitlam and Port Moody.",
        },
        keywords: { primary: "electronics recycling Coquitlam", secondary: ["computer recycling Tri-Cities", "e-waste Port Coquitlam business"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Coquitlam et dans les Tri-Cities",
        intro: [
          "Suntech Recycle offre aux entreprises, aux écoles et aux organismes publics de Coquitlam, de Port Coquitlam et de Port Moody le recyclage électronique et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, et peut être planifié avec d’autres collectes du Grand Vancouver.",
        ],
        context: {
          title: "Des Tri-Cities commerciales et d’industrie légère",
          body: "Les Tri-Cities combinent des centres commerciaux, des secteurs d’industrie légère, un grand district scolaire et un campus collégial. La plupart de l’équipement retiré y provient de renouvellements de bureaux et d’écoles, ainsi que de l’électronique des entreprises d’industrie légère de Port Coquitlam.",
        },
        faqs: [
          { q: "Suntech sert-elle Coquitlam, Port Coquitlam et Port Moody?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau dans les Tri-Cities." },
          { q: "Les écoles des Tri-Cities peuvent-elles recycler avec vous?", a: "Oui. Les laboratoires informatiques, les Chromebook et les portables peuvent être recyclés, et les données des élèves sont protégées par notre processus de destruction." },
          { q: "Les collectes dans les Tri-Cities peuvent-elles être jumelées à Burnaby ou à Maple Ridge?", a: "Oui, lorsque le calendrier et les volumes le permettent." },
          { q: "Où les résidents de Coquitlam peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Coquitlam | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les entreprises, écoles et organismes publics de Coquitlam, Port Coquitlam et Port Moody.",
        },
        keywords: { primary: "recyclage électronique Coquitlam", secondary: ["recyclage ordinateur Tri-Cities"], intent: "local" },
      },
    },
  },
  {
    slug: "maple-ridge",
    province: "BC",
    tier: "national",
    lat: 49.2194,
    lng: -122.5984,
    nearby: ["coquitlam", "langley", "abbotsford"],
    communities: ["Pitt Meadows", "Mission", "Port Coquitlam"],
    copy: {
      en: {
        h1: "Electronics recycling in Maple Ridge",
        intro: [
          "Suntech Recycle serves small and mid-sized businesses, trades, schools and municipal facilities in Maple Ridge and Pitt Meadows with electronics recycling and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility. Smaller quantities are usually shipped securely; larger ones are collected by freight, often with other Fraser Valley collections.",
        ],
        context: {
          title: "Small business and light industry",
          body: "Maple Ridge’s business community is made up mainly of small and mid-sized companies, trades and light industrial operations, along with schools and municipal services. Equipment tends to be retired a few devices at a time, where secure shipping is often the most practical option.",
        },
        faqs: [
          { q: "Does Suntech serve Maple Ridge?", a: "Yes, through secure shipping and freight collection coordinated from our Longueuil facility. We have no office in Maple Ridge." },
          { q: "Can a small business ship a few computers to you?", a: "Yes. For small quantities, secure shipping is usually simplest. Contact us before shipping so we can confirm receiving." },
          { q: "Do you serve Pitt Meadows and Mission?", a: "Yes. Businesses in nearby communities can arrange service the same way." },
          { q: "Where can Maple Ridge residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Maple Ridge, BC | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for Maple Ridge and Pitt Meadows businesses, trades, schools and municipal facilities.",
        },
        keywords: { primary: "electronics recycling Maple Ridge", secondary: ["computer recycling Maple Ridge"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Maple Ridge",
        intro: [
          "Suntech Recycle offre aux PME, aux entreprises de métiers, aux écoles et aux installations municipales de Maple Ridge et de Pitt Meadows le recyclage électronique et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Les petites quantités sont généralement expédiées de façon sécurisée; les plus grandes sont collectées par transporteur, souvent avec d’autres collectes de la vallée du Fraser.",
        ],
        context: {
          title: "Petites entreprises et industrie légère",
          body: "La communauté d’affaires de Maple Ridge est surtout composée de PME, d’entreprises de métiers et d’activités d’industrie légère, ainsi que d’écoles et de services municipaux. L’équipement y est généralement retiré quelques appareils à la fois, et l’expédition sécurisée est souvent l’option la plus pratique.",
        },
        faqs: [
          { q: "Suntech sert-elle Maple Ridge?", a: "Oui, par expédition sécurisée et collecte par transporteur coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Maple Ridge." },
          { q: "Une petite entreprise peut-elle vous expédier quelques ordinateurs?", a: "Oui. Pour de petites quantités, l’expédition sécurisée est généralement la plus simple. Communiquez avec nous avant l’envoi pour que nous confirmions la réception." },
          { q: "Servez-vous Pitt Meadows et Mission?", a: "Oui. Les entreprises des communautés voisines peuvent organiser le service de la même façon." },
          { q: "Où les résidents de Maple Ridge peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Maple Ridge (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les entreprises, métiers, écoles et installations municipales de Maple Ridge.",
        },
        keywords: { primary: "recyclage électronique Maple Ridge", secondary: ["recyclage ordinateur Maple Ridge"], intent: "local" },
      },
    },
  },
  {
    slug: "langley",
    province: "BC",
    tier: "national",
    lat: 49.1044,
    lng: -122.6603,
    nearby: ["surrey", "abbotsford", "maple-ridge"],
    communities: ["Township of Langley", "Aldergrove", "Cloverdale", "White Rock"],
    copy: {
      en: {
        h1: "Electronics recycling in Langley",
        intro: [
          "Suntech Recycle serves manufacturers, distributors, agricultural businesses and offices in the City and Township of Langley with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Manufacturing and distribution in the Fraser Valley",
          body: "Langley’s industrial areas host manufacturing, distribution and agri-business operations, alongside retail and professional offices. Plants and warehouses retire control electronics, scanners and cable together with office IT, which can be combined into palletized freight loads.",
        },
        faqs: [
          { q: "Does Suntech serve Langley?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Langley." },
          { q: "Do you collect from manufacturing and distribution sites?", a: "Yes. Palletized loads of electronics and eligible scrap can be collected by freight." },
          { q: "Can Langley be combined with Surrey or Abbotsford collections?", a: "Yes, when timing and volumes allow." },
          { q: "Where can Langley residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Langley, BC | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Langley manufacturers, distributors, agri-businesses and offices.",
        },
        keywords: { primary: "electronics recycling Langley BC", secondary: ["computer recycling Langley", "industrial e-waste Langley"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Langley",
        intro: [
          "Suntech Recycle offre aux fabricants, aux distributeurs, aux entreprises agricoles et aux bureaux de la Ville et du canton de Langley le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les volumes importants et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "Fabrication et distribution dans la vallée du Fraser",
          body: "Les secteurs industriels de Langley accueillent des activités de fabrication, de distribution et d’agroentreprise, ainsi que des commerces et des bureaux de professionnels. Les usines et les entrepôts y retirent de l’électronique de commande, des lecteurs et des câbles avec leur informatique de bureau, le tout pouvant être regroupé en chargements sur palettes.",
        },
        faqs: [
          { q: "Suntech sert-elle Langley?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Langley." },
          { q: "Collectez-vous sur les sites de fabrication et de distribution?", a: "Oui. Les chargements sur palettes d’électronique et de rebuts admissibles peuvent être collectés par transporteur." },
          { q: "Langley peut-elle être jumelée aux collectes de Surrey ou d’Abbotsford?", a: "Oui, lorsque le calendrier et les volumes le permettent." },
          { q: "Où les résidents de Langley peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Langley (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les fabricants, distributeurs, agroentreprises et bureaux de Langley.",
        },
        keywords: { primary: "recyclage électronique Langley", secondary: ["recyclage ordinateur Langley"], intent: "local" },
      },
    },
  },
  {
    slug: "abbotsford",
    province: "BC",
    tier: "national",
    lat: 49.0504,
    lng: -122.3045,
    nearby: ["langley", "maple-ridge"],
    communities: ["Mission", "Chilliwack", "Aldergrove"],
    copy: {
      en: {
        h1: "Electronics recycling in Abbotsford",
        intro: [
          "Suntech Recycle serves agricultural, aerospace, manufacturing and institutional organizations in Abbotsford and the Fraser Valley with electronics recycling and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility, with freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Agriculture, aerospace and education",
          body: "Abbotsford is the Fraser Valley’s largest city, with a major agricultural sector, aerospace and aviation businesses around its international airport, manufacturing, a regional hospital and a university. Organizations here retire both specialized and office electronics.",
        },
        faqs: [
          { q: "Does Suntech serve Abbotsford?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Abbotsford." },
          { q: "Do you accept electronics from aerospace and aviation businesses?", a: "Office and IT equipment is accepted. Describe specialized avionics or regulated equipment in advance so we can confirm." },
          { q: "Do you serve Mission and Chilliwack?", a: "Yes. Fraser Valley businesses can arrange service; collections can be planned together." },
          { q: "Where can Abbotsford residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Abbotsford, BC | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for Abbotsford and Fraser Valley agricultural, aerospace, manufacturing and institutional organizations.",
        },
        keywords: { primary: "electronics recycling Abbotsford", secondary: ["computer recycling Abbotsford", "e-waste Fraser Valley business"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Abbotsford",
        intro: [
          "Suntech Recycle offre aux organisations agricoles, aérospatiales, manufacturières et institutionnelles d’Abbotsford et de la vallée du Fraser le recyclage électronique et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, avec collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Agriculture, aérospatiale et éducation",
          body: "Abbotsford est la plus grande ville de la vallée du Fraser, avec un important secteur agricole, des entreprises aérospatiales et aéronautiques autour de son aéroport international, des fabricants, un hôpital régional et une université. Les organisations y retirent de l’électronique spécialisée comme de l’électronique de bureau.",
        },
        faqs: [
          { q: "Suntech sert-elle Abbotsford?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Abbotsford." },
          { q: "Acceptez-vous l’électronique des entreprises aérospatiales et aéronautiques?", a: "L’équipement de bureau et informatique est accepté. Décrivez à l’avance l’avionique spécialisée ou l’équipement réglementé pour que nous confirmions." },
          { q: "Servez-vous Mission et Chilliwack?", a: "Oui. Les entreprises de la vallée du Fraser peuvent organiser le service; les collectes peuvent être planifiées ensemble." },
          { q: "Où les résidents d’Abbotsford peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Abbotsford (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les organisations agricoles, aérospatiales, manufacturières et institutionnelles d’Abbotsford.",
        },
        keywords: { primary: "recyclage électronique Abbotsford", secondary: ["recyclage ordinateur Abbotsford"], intent: "local" },
      },
    },
  },
  {
    slug: "victoria",
    province: "BC",
    tier: "national",
    lat: 48.4284,
    lng: -123.3656,
    nearby: [],
    communities: ["Saanich", "Esquimalt", "Langford", "Oak Bay", "Colwood", "Sidney"],
    copy: {
      en: {
        h1: "Electronics recycling in Victoria, BC",
        intro: [
          "Suntech Recycle serves provincial government bodies, technology companies, institutions and businesses in Victoria and the Capital Region with documented electronics recycling and secure data destruction.",
          "Service is coordinated from our facility in Longueuil, Quebec. Because Victoria is on Vancouver Island, freight planning includes the crossing to the mainland; smaller lots can be shipped securely.",
        ],
        context: {
          title: "BC’s capital on Vancouver Island",
          body: "Victoria is home to the provincial government, a growing technology sector, the University of Victoria and a large naval presence at Esquimalt. Public-sector and regulated organizations here usually need asset reconciliation and documentation of data destruction.",
        },
        faqs: [
          { q: "Does Suntech serve Victoria and Vancouver Island?", a: "Yes. We coordinate freight, including the crossing to the mainland, and secure shipping for smaller lots. We have no office on Vancouver Island." },
          { q: "Can government bodies in Victoria get documentation?", a: "Yes. We provide documentation of equipment received and processed, and a certificate of destruction for hard drives." },
          { q: "Is shipping practical for small quantities from Victoria?", a: "Yes. For small quantities, especially drives and laptops, secure shipping is usually the most practical option." },
          { q: "Where can Victoria residents recycle electronics?", a: "At Return-It Electronics collection sites. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Victoria, BC | Suntech Recycle",
          description: "Documented electronics recycling and data destruction for Victoria and Capital Region government, tech and institutional organizations on Vancouver Island.",
        },
        keywords: { primary: "electronics recycling Victoria BC", secondary: ["computer recycling Victoria", "data destruction Vancouver Island"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Victoria (C.-B.)",
        intro: [
          "Suntech Recycle offre aux organismes du gouvernement provincial, aux entreprises technologiques, aux institutions et aux entreprises de Victoria et de la région de la capitale un recyclage électronique documenté et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Comme Victoria est sur l’île de Vancouver, la planification du transport inclut la traversée vers le continent; les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "La capitale de la C.-B., sur l’île de Vancouver",
          body: "Victoria accueille le gouvernement provincial, un secteur technologique en croissance, l’Université de Victoria et une importante présence navale à Esquimalt. Les organisations publiques et réglementées y ont généralement besoin d’un rapprochement des actifs et d’une preuve de destruction des données.",
        },
        faqs: [
          { q: "Suntech sert-elle Victoria et l’île de Vancouver?", a: "Oui. Nous coordonnons le transport, y compris la traversée vers le continent, et l’expédition sécurisée des petits lots. Nous n’avons pas de bureau sur l’île de Vancouver." },
          { q: "Les organismes gouvernementaux de Victoria peuvent-ils obtenir une documentation?", a: "Oui. Nous fournissons la documentation de l’équipement reçu et traité, ainsi qu’un certificat de destruction pour les disques durs." },
          { q: "L’expédition est-elle pratique pour de petites quantités depuis Victoria?", a: "Oui. Pour de petites quantités, surtout des disques et des portables, l’expédition sécurisée est généralement l’option la plus pratique." },
          { q: "Où les résidents de Victoria peuvent-ils recycler leur électronique?", a: "Dans les sites de collecte Return-It Electronics. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Victoria (C.-B.) | Suntech Recycle",
          description: "Recyclage électronique documenté et destruction de données pour les organismes publics, entreprises techno et institutions de Victoria et de l’île de Vancouver.",
        },
        keywords: { primary: "recyclage électronique Victoria", secondary: ["recyclage ordinateur Victoria"], intent: "local" },
      },
    },
  },
];
