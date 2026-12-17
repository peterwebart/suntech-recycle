import type { CityEntry } from "@/content/types";

/** Ontario. Service coordinated from Longueuil. */
export const ONTARIO_CITIES: CityEntry[] = [
  {
    slug: "toronto",
    province: "ON",
    tier: "national",
    lat: 43.6532,
    lng: -79.3832,
    nearby: ["mississauga", "markham", "vaughan", "brampton", "hamilton"],
    communities: ["North York", "Scarborough", "Etobicoke", "Richmond Hill", "Pickering"],
    copy: {
      en: {
        h1: "Electronics recycling in Toronto, Ontario",
        intro: [
          "Suntech Recycle provides commercial electronics recycling, computer and laptop recycling, phone recycling for businesses, secure data destruction and electronic scrap purchasing for organizations in Toronto and the Greater Toronto Area.",
          "We do not have an office in Ontario. Service is coordinated from our certified facility in Longueuil, Quebec: larger volumes are collected by scheduled freight, and smaller lots can be shipped securely.",
        ],
        context: {
          title: "Canada’s financial and corporate centre",
          body: "Toronto hosts Canada’s largest concentration of banks, insurers, professional firms and corporate head offices, along with hospitals, universities and data centres. Office consolidations in the financial district, device refreshes and server room retirements all need documented data destruction, often for compliance teams.",
        },
        faqs: [
          { q: "Where can I recycle electronics in Toronto?", a: "Residents can use the City of Toronto’s drop-off options and producer-funded programs that operate under Ontario’s Electrical and Electronic Equipment Regulation. Businesses that need documented data destruction, collection of larger volumes or payment for scrap can work with Suntech." },
          { q: "Does Suntech recycle phones for Toronto businesses?", a: "Yes. Business phones, smartphones and tablets are accepted, with their storage handled through our data destruction process." },
          { q: "Do you have a Toronto office?", a: "No. Suntech has one facility, in Longueuil, Quebec. We coordinate logistics for Toronto organizations from there." },
          { q: "Can you work with buildings in the financial district?", a: "Yes. Tell us about loading dock bookings, elevator access and building rules, and we will plan the freight collection accordingly." },
          { q: "Do you serve the rest of the GTA?", a: "Yes. Mississauga, Brampton, Markham, Vaughan and other GTA locations can be served, and multi-site collections can be planned together." },
          { q: "Do you buy electronic scrap from Toronto?", a: "Yes. Eligible scrap is quoted per lot, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics & Computer Recycling in Toronto | Suntech Recycle",
          description: "Commercial electronics, computer, laptop and phone recycling with secure data destruction for Toronto and GTA organizations. Freight and shipping.",
        },
        keywords: {
          primary: "electronics recycling Toronto",
          secondary: ["computer recycling Toronto", "laptop recycling Toronto", "phone recycling Toronto", "IT disposal GTA"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Toronto, en Ontario",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs et de portables, le recyclage de téléphones d’entreprise, la destruction sécurisée des données et l’achat de rebuts électroniques aux organisations de Toronto et de la région du Grand Toronto.",
          "Nous n’avons pas de bureau en Ontario. Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec : les volumes importants sont collectés par transporteur à des dates planifiées, et les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Le centre financier et des affaires du Canada",
          body: "Toronto accueille la plus forte concentration de banques, d’assureurs, de cabinets professionnels et de sièges sociaux au Canada, ainsi que des hôpitaux, des universités et des centres de données. Les regroupements de bureaux dans le quartier financier, les renouvellements d’appareils et le retrait de salles de serveurs exigent tous une destruction documentée des données, souvent pour les équipes de conformité.",
        },
        faqs: [
          { q: "Où recycler l’électronique à Toronto?", a: "Les résidents peuvent utiliser les options de dépôt de la Ville de Toronto et les programmes financés par les producteurs en vertu du règlement ontarien sur l’équipement électrique et électronique. Les entreprises qui ont besoin d’une destruction documentée des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts peuvent faire appel à Suntech." },
          { q: "Suntech recycle-t-elle les téléphones des entreprises de Toronto?", a: "Oui. Les téléphones d’affaires, les téléphones intelligents et les tablettes sont acceptés, et leur stockage suit notre processus de destruction des données." },
          { q: "Avez-vous un bureau à Toronto?", a: "Non. Suntech exploite une seule usine, à Longueuil, au Québec. C’est de là que nous coordonnons la logistique pour les organisations de Toronto." },
          { q: "Pouvez-vous travailler dans les immeubles du quartier financier?", a: "Oui. Indiquez-nous les réservations de quai, l’accès aux ascenseurs et les règles de l’immeuble, et nous planifierons la collecte par transporteur en conséquence." },
          { q: "Servez-vous le reste de la RGT?", a: "Oui. Mississauga, Brampton, Markham, Vaughan et les autres emplacements de la RGT peuvent être servis, et les collectes sur plusieurs sites peuvent être planifiées ensemble." },
          { q: "Achetez-vous des rebuts électroniques de Toronto?", a: "Oui. Les rebuts admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique et informatique à Toronto | Suntech Recycle",
          description: "Recyclage d’électronique, d’ordinateurs, de portables et de téléphones avec destruction sécurisée des données pour les organisations de Toronto et de la RGT.",
        },
        keywords: {
          primary: "recyclage électronique Toronto",
          secondary: ["recyclage ordinateur Toronto", "recyclage téléphones Toronto"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "mississauga",
    province: "ON",
    tier: "national",
    lat: 43.589,
    lng: -79.6441,
    nearby: ["toronto", "brampton", "hamilton"],
    communities: ["Oakville", "Milton", "Etobicoke", "Port Credit"],
    copy: {
      en: {
        h1: "Electronics recycling in Mississauga",
        intro: [
          "Suntech Recycle serves corporate offices, pharmaceutical companies, manufacturers and logistics businesses in Mississauga with electronics recycling, IT asset disposition and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility, through freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Corporate offices and the Pearson airport area",
          body: "Mississauga hosts the Canadian head offices of many multinational companies and Toronto Pearson International Airport, with large office parks, pharmaceutical operations and logistics centres around it. These organizations often run formal IT asset processes and need asset reconciliation as well as recycling.",
        },
        faqs: [
          { q: "Does Suntech serve Mississauga?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Mississauga." },
          { q: "Can you reconcile equipment against our asset register?", a: "Yes. Send us your asset list and we will reconcile the equipment we receive and report differences, with a certificate of destruction for hard drives." },
          { q: "Do you collect from logistics centres near Pearson?", a: "Yes. Palletized loads from warehouses and logistics centres can be collected by freight." },
          { q: "Where can Mississauga residents recycle electronics?", a: "Through Region of Peel and producer-funded drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling & ITAD in Mississauga | Suntech Recycle",
          description: "Electronics recycling, ITAD and data destruction for Mississauga corporate offices, pharmaceutical, manufacturing and logistics businesses.",
        },
        keywords: { primary: "electronics recycling Mississauga", secondary: ["ITAD Mississauga", "computer recycling Mississauga"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Mississauga",
        intro: [
          "Suntech Recycle offre aux bureaux d’entreprise, aux sociétés pharmaceutiques, aux fabricants et aux entreprises de logistique de Mississauga le recyclage électronique, la disposition des actifs TI et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les volumes importants et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "Bureaux d’entreprise et secteur de l’aéroport Pearson",
          body: "Mississauga accueille le siège social canadien de nombreuses multinationales et l’aéroport international Pearson de Toronto, entouré de grands parcs de bureaux, d’activités pharmaceutiques et de centres logistiques. Ces organisations ont souvent des processus formels de gestion des actifs TI et ont besoin d’un rapprochement des actifs en plus du recyclage.",
        },
        faqs: [
          { q: "Suntech sert-elle Mississauga?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Mississauga." },
          { q: "Pouvez-vous rapprocher l’équipement de notre registre d’actifs?", a: "Oui. Envoyez-nous votre liste d’actifs : nous rapprocherons l’équipement reçu, signalerons les écarts et fournirons un certificat de destruction pour les disques durs." },
          { q: "Collectez-vous dans les centres logistiques près de Pearson?", a: "Oui. Les chargements sur palettes des entrepôts et des centres logistiques peuvent être collectés par transporteur." },
          { q: "Où les résidents de Mississauga peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la région de Peel et des programmes financés par les producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique et ITAD à Mississauga | Suntech Recycle",
          description: "Recyclage électronique, ITAD et destruction de données pour les bureaux et les entreprises pharmaceutiques, manufacturières et logistiques de Mississauga.",
        },
        keywords: { primary: "recyclage électronique Mississauga", secondary: ["ITAD Mississauga"], intent: "local" },
      },
    },
  },
  {
    slug: "brampton",
    province: "ON",
    tier: "national",
    lat: 43.7315,
    lng: -79.7624,
    nearby: ["mississauga", "vaughan", "toronto"],
    communities: ["Caledon", "Bolton", "Georgetown"],
    copy: {
      en: {
        h1: "Electronics recycling in Brampton",
        intro: [
          "Suntech Recycle serves manufacturers, distribution centres and businesses in Brampton with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec. Palletized loads are collected by freight, and smaller lots can be shipped securely.",
        ],
        context: {
          title: "Manufacturing and distribution",
          body: "Brampton is one of the GTA’s main manufacturing and distribution centres, with large warehouses and plants along its highway corridors. These sites retire scanners, terminals, label printers, control electronics and cable in volumes well suited to freight collection.",
        },
        faqs: [
          { q: "Does Suntech serve Brampton?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Brampton." },
          { q: "Do you recycle warehouse electronics?", a: "Yes. Scanners, terminals, label printers and network equipment are accepted. Declare loose batteries before collection." },
          { q: "Do you buy production scrap from Brampton manufacturers?", a: "Eligible boards, components and cable are quoted per lot, with freight considered." },
          { q: "Where can Brampton residents recycle electronics?", a: "Through Region of Peel and producer-funded drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Brampton | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Brampton manufacturers, distribution centres and businesses, coordinated from Longueuil.",
        },
        keywords: { primary: "electronics recycling Brampton", secondary: ["warehouse electronics recycling Brampton", "e-scrap Brampton"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Brampton",
        intro: [
          "Suntech Recycle offre aux fabricants, aux centres de distribution et aux entreprises de Brampton le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Les chargements sur palettes sont collectés par transporteur, et les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Fabrication et distribution",
          body: "Brampton est l’un des principaux centres de fabrication et de distribution de la RGT, avec de grands entrepôts et des usines le long de ses corridors autoroutiers. Ces sites retirent des lecteurs, des terminaux, des imprimantes d’étiquettes, de l’électronique de commande et des câbles en volumes bien adaptés à la collecte par transporteur.",
        },
        faqs: [
          { q: "Suntech sert-elle Brampton?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Brampton." },
          { q: "Recyclez-vous l’électronique d’entrepôt?", a: "Oui. Les lecteurs, les terminaux, les imprimantes d’étiquettes et l’équipement réseau sont acceptés. Déclarez les batteries en vrac avant la collecte." },
          { q: "Achetez-vous les rebuts de production des fabricants de Brampton?", a: "Les cartes, les composants et les câbles admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Où les résidents de Brampton peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la région de Peel et des programmes financés par les producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Brampton | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les fabricants, centres de distribution et entreprises de Brampton.",
        },
        keywords: { primary: "recyclage électronique Brampton", secondary: ["rebuts électroniques Brampton"], intent: "local" },
      },
    },
  },
  {
    slug: "markham",
    province: "ON",
    tier: "national",
    lat: 43.8561,
    lng: -79.337,
    nearby: ["toronto", "vaughan"],
    communities: ["Richmond Hill", "Stouffville", "Unionville", "Pickering"],
    copy: {
      en: {
        h1: "Electronics recycling in Markham",
        intro: [
          "Suntech Recycle serves technology companies, life sciences firms and corporate offices in Markham with IT equipment recycling, secure data destruction and electronic scrap purchasing.",
          "Service is coordinated from our Longueuil, Quebec facility, with freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "A technology and life sciences centre",
          body: "Markham is known for its concentration of technology and life sciences companies, from multinational campuses to start-ups. Engineering labs, test environments and corporate IT retire servers, workstations, prototypes and component scrap that call for documented data destruction.",
        },
        faqs: [
          { q: "Does Suntech serve Markham?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Markham." },
          { q: "Can technology companies recycle lab and test equipment?", a: "Servers, workstations and test electronics are accepted. Prototype boards are processed for material recovery, not resold." },
          { q: "Do you buy component scrap from tech companies?", a: "Yes. Eligible boards, memory, processors and other scrap are quoted per lot." },
          { q: "Where can Markham residents recycle electronics?", a: "Through York Region and producer-funded drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics & IT Recycling in Markham | Suntech Recycle",
          description: "IT equipment recycling, data destruction and e-scrap purchasing for Markham technology, life sciences and corporate organizations.",
        },
        keywords: { primary: "electronics recycling Markham", secondary: ["IT recycling Markham", "computer recycling Markham"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Markham",
        intro: [
          "Suntech Recycle offre aux entreprises technologiques, aux sociétés des sciences de la vie et aux bureaux d’entreprise de Markham le recyclage d’équipement informatique, la destruction sécurisée des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, avec collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Un centre de technologie et de sciences de la vie",
          body: "Markham est reconnue pour sa concentration d’entreprises technologiques et des sciences de la vie, des campus de multinationales aux jeunes pousses. Les laboratoires d’ingénierie, les environnements d’essai et l’informatique d’entreprise y retirent des serveurs, des postes de travail, des prototypes et des rebuts de composants qui exigent une destruction documentée des données.",
        },
        faqs: [
          { q: "Suntech sert-elle Markham?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Markham." },
          { q: "Les entreprises technologiques peuvent-elles recycler leur équipement de laboratoire et d’essai?", a: "Les serveurs, les postes de travail et l’électronique d’essai sont acceptés. Les cartes prototypes sont traitées en vue de la récupération des matières, pas revendues." },
          { q: "Achetez-vous les rebuts de composants des entreprises technologiques?", a: "Oui. Les cartes, la mémoire, les processeurs et les autres rebuts admissibles font l’objet d’une soumission par lot." },
          { q: "Où les résidents de Markham peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la région de York et des programmes financés par les producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique et informatique à Markham | Suntech Recycle",
          description: "Recyclage d’équipement informatique, destruction de données et achat de rebuts pour les entreprises technologiques et des sciences de la vie de Markham.",
        },
        keywords: { primary: "recyclage électronique Markham", secondary: ["recyclage informatique Markham"], intent: "local" },
      },
    },
  },
  {
    slug: "vaughan",
    province: "ON",
    tier: "national",
    lat: 43.8361,
    lng: -79.4983,
    nearby: ["toronto", "markham", "brampton"],
    communities: ["Woodbridge", "Concord", "Maple", "Richmond Hill", "King City"],
    copy: {
      en: {
        h1: "Electronics recycling in Vaughan",
        intro: [
          "Suntech Recycle serves manufacturers, construction and logistics companies and corporate offices in Vaughan with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for palletized loads and secure shipping for smaller lots.",
        ],
        context: {
          title: "Industry along Highways 400 and 407",
          body: "Vaughan is a major industrial and logistics hub north of Toronto, with business parks in Concord and Woodbridge and new office development around the Vaughan Metropolitan Centre. Industrial sites and offices here retire mixed electronics that can be combined into single freight loads.",
        },
        faqs: [
          { q: "Does Suntech serve Vaughan?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Vaughan." },
          { q: "Can you collect from industrial sites in Concord and Woodbridge?", a: "Yes. Palletized loads of electronics and eligible scrap can be collected by freight." },
          { q: "Can Vaughan collections be combined with Toronto or Markham?", a: "Yes, when timing and volumes allow." },
          { q: "Where can Vaughan residents recycle electronics?", a: "Through York Region and producer-funded drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Vaughan | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Vaughan manufacturers, construction and logistics companies and offices.",
        },
        keywords: { primary: "electronics recycling Vaughan", secondary: ["computer recycling Vaughan", "industrial e-waste Concord"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Vaughan",
        intro: [
          "Suntech Recycle offre aux fabricants, aux entreprises de construction et de logistique et aux bureaux d’entreprise de Vaughan le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les chargements sur palettes et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "L’industrie le long des autoroutes 400 et 407",
          body: "Vaughan est un grand pôle industriel et logistique au nord de Toronto, avec des parcs d’affaires à Concord et à Woodbridge et de nouveaux bureaux autour du Vaughan Metropolitan Centre. Les sites industriels et les bureaux y retirent de l’électronique mixte qui peut être regroupée en un seul chargement.",
        },
        faqs: [
          { q: "Suntech sert-elle Vaughan?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Vaughan." },
          { q: "Pouvez-vous collecter sur les sites industriels de Concord et de Woodbridge?", a: "Oui. Les chargements sur palettes d’électronique et de rebuts admissibles peuvent être collectés par transporteur." },
          { q: "Les collectes à Vaughan peuvent-elles être jumelées à Toronto ou à Markham?", a: "Oui, lorsque le calendrier et les volumes le permettent." },
          { q: "Où les résidents de Vaughan peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la région de York et des programmes financés par les producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Vaughan | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les fabricants, entreprises de construction et de logistique et bureaux de Vaughan.",
        },
        keywords: { primary: "recyclage électronique Vaughan", secondary: ["recyclage ordinateur Vaughan"], intent: "local" },
      },
    },
  },
  {
    slug: "ottawa",
    province: "ON",
    tier: "national",
    lat: 45.4215,
    lng: -75.6972,
    nearby: ["gatineau"],
    communities: ["Kanata", "Nepean", "Orléans", "Barrhaven", "Gloucester"],
    copy: {
      en: {
        h1: "Electronics recycling in Ottawa",
        intro: [
          "Suntech Recycle serves federal departments, technology companies, hospitals, universities and businesses in Ottawa with documented electronics recycling, IT asset disposition and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility, about two hours away. Larger volumes are collected by scheduled freight and can be coordinated with collections in Gatineau.",
        ],
        context: {
          title: "Government and technology in the capital",
          body: "Ottawa combines the federal public service with a large technology sector centred in Kanata, plus hospitals and universities. These organizations generally require asset reconciliation, documentation of destruction and clear procurement information.",
        },
        faqs: [
          { q: "Does Suntech serve Ottawa?", a: "Yes. We coordinate freight collection and secure shipping from our facility in Longueuil, Quebec. We have no office in Ottawa." },
          { q: "Can you coordinate collections in Ottawa and Gatineau?", a: "Yes. Organizations with sites on both sides of the river can plan collections together." },
          { q: "Do you serve technology companies in Kanata?", a: "Yes. Servers, labs and corporate IT from Kanata technology companies can be collected by freight, with drives handled securely." },
          { q: "Where can Ottawa residents recycle electronics?", a: "Through the City of Ottawa’s and producers’ drop-off options under Ontario’s Electrical and Electronic Equipment Regulation. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling & ITAD in Ottawa | Suntech Recycle",
          description: "Documented electronics recycling, ITAD and data destruction for Ottawa government, technology, healthcare and education organizations.",
        },
        keywords: { primary: "electronics recycling Ottawa", secondary: ["computer recycling Ottawa", "ITAD Ottawa", "data destruction Ottawa"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Ottawa",
        intro: [
          "Suntech Recycle offre aux ministères fédéraux, aux entreprises technologiques, aux hôpitaux, aux universités et aux entreprises d’Ottawa un recyclage électronique documenté, la disposition des actifs TI et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, à environ deux heures de route. Les volumes importants sont collectés par transporteur à des dates planifiées et peuvent être coordonnés avec les collectes à Gatineau.",
        ],
        context: {
          title: "Gouvernement et technologie dans la capitale",
          body: "Ottawa réunit la fonction publique fédérale et un important secteur technologique centré à Kanata, ainsi que des hôpitaux et des universités. Ces organisations exigent généralement un rapprochement des actifs, une preuve de destruction et des renseignements clairs pour l’approvisionnement.",
        },
        faqs: [
          { q: "Suntech sert-elle Ottawa?", a: "Oui. Nous coordonnons la collecte par transporteur et l’expédition sécurisée depuis notre usine de Longueuil, au Québec. Nous n’avons pas de bureau à Ottawa." },
          { q: "Pouvez-vous coordonner des collectes à Ottawa et à Gatineau?", a: "Oui. Les organisations qui ont des sites des deux côtés de la rivière peuvent planifier leurs collectes ensemble." },
          { q: "Servez-vous les entreprises technologiques de Kanata?", a: "Oui. Les serveurs, les laboratoires et l’informatique d’entreprise des sociétés technologiques de Kanata peuvent être collectés par transporteur, avec un traitement sécurisé des disques." },
          { q: "Où les résidents d’Ottawa peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la Ville d’Ottawa et des producteurs, en vertu du règlement ontarien sur l’équipement électrique et électronique. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique et ITAD à Ottawa | Suntech Recycle",
          description: "Recyclage électronique documenté, ITAD et destruction de données pour les organisations gouvernementales, technologiques, de santé et d’éducation d’Ottawa.",
        },
        keywords: { primary: "recyclage électronique Ottawa", secondary: ["recyclage ordinateur Ottawa", "ITAD Ottawa"], intent: "local" },
      },
    },
  },
  {
    slug: "hamilton",
    province: "ON",
    tier: "national",
    lat: 43.2557,
    lng: -79.8711,
    nearby: ["toronto", "mississauga"],
    communities: ["Burlington", "Stoney Creek", "Ancaster", "Dundas", "Grimsby"],
    copy: {
      en: {
        h1: "Electronics recycling in Hamilton",
        intro: [
          "Suntech Recycle serves manufacturers, hospitals, educational institutions and businesses in Hamilton with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, with freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Steel, manufacturing, health and education",
          body: "Hamilton’s economy combines steel and advanced manufacturing with a large health sector and a major university. Plants retire control electronics and production scrap, while hospitals and campuses retire clinical and research IT that needs documented data destruction.",
        },
        faqs: [
          { q: "Does Suntech serve Hamilton?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Hamilton." },
          { q: "Do you take industrial electronics from Hamilton plants?", a: "Yes. Control electronics, cable and production scrap are accepted, and eligible scrap can be purchased. Describe specialized equipment in advance." },
          { q: "Can hospitals in Hamilton get documentation of data destruction?", a: "Yes, including a certificate of destruction for hard drives." },
          { q: "Where can Hamilton residents recycle electronics?", a: "Through the City of Hamilton’s and producers’ drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Hamilton, Ontario | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Hamilton manufacturers, hospitals, institutions and businesses.",
        },
        keywords: { primary: "electronics recycling Hamilton", secondary: ["computer recycling Hamilton", "industrial electronics recycling Hamilton"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Hamilton",
        intro: [
          "Suntech Recycle offre aux fabricants, aux hôpitaux, aux établissements d’enseignement et aux entreprises de Hamilton le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, avec collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Acier, fabrication, santé et éducation",
          body: "L’économie de Hamilton combine l’acier et la fabrication de pointe avec un important secteur de la santé et une grande université. Les usines y retirent de l’électronique de commande et des rebuts de production, tandis que les hôpitaux et les campus retirent de l’informatique clinique et de recherche qui exige une destruction documentée des données.",
        },
        faqs: [
          { q: "Suntech sert-elle Hamilton?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Hamilton." },
          { q: "Prenez-vous l’électronique industrielle des usines de Hamilton?", a: "Oui. L’électronique de commande, les câbles et les rebuts de production sont acceptés, et les rebuts admissibles peuvent être achetés. Décrivez l’équipement spécialisé à l’avance." },
          { q: "Les hôpitaux de Hamilton peuvent-ils obtenir une preuve de destruction des données?", a: "Oui, y compris un certificat de destruction pour les disques durs." },
          { q: "Où les résidents de Hamilton peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la Ville de Hamilton et des producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Hamilton (Ontario) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les fabricants, hôpitaux, établissements et entreprises de Hamilton.",
        },
        keywords: { primary: "recyclage électronique Hamilton", secondary: ["recyclage ordinateur Hamilton"], intent: "local" },
      },
    },
  },
  {
    slug: "london-ontario",
    province: "ON",
    tier: "national",
    lat: 42.9849,
    lng: -81.2453,
    nearby: [],
    communities: ["St. Thomas", "Strathroy", "Woodstock", "Ingersoll"],
    copy: {
      en: {
        h1: "Electronics recycling in London, Ontario",
        intro: [
          "Suntech Recycle serves hospitals, universities, insurers, manufacturers and businesses in London, Ontario with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our Longueuil, Quebec facility. Larger volumes are collected by scheduled freight, and smaller lots can be shipped securely.",
        ],
        context: {
          title: "Health, education and manufacturing in southwestern Ontario",
          body: "London is southwestern Ontario’s largest city, with a major health sciences network, a university and a college, insurance and financial services, and manufacturing across the region. Clinical, research and corporate IT here all need documented data destruction at end of life.",
        },
        faqs: [
          { q: "Does Suntech serve London, Ontario?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in London." },
          { q: "Can hospitals and universities in London recycle with you?", a: "Yes. Clinical and research workstations, servers and drives are accepted, with documentation of destruction." },
          { q: "Do you serve St. Thomas and Woodstock?", a: "Yes. Businesses in nearby communities can arrange service; tell us the location and volume." },
          { q: "Where can London residents recycle electronics?", a: "Through the City of London’s and producers’ drop-off options in Ontario. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in London, Ontario | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for London, Ontario hospitals, universities, insurers, manufacturers and businesses.",
        },
        keywords: { primary: "electronics recycling London Ontario", secondary: ["computer recycling London Ontario"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à London (Ontario)",
        intro: [
          "Suntech Recycle offre aux hôpitaux, aux universités, aux assureurs, aux fabricants et aux entreprises de London, en Ontario, le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Les volumes importants sont collectés par transporteur à des dates planifiées, et les petits lots peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Santé, éducation et fabrication dans le sud-ouest de l’Ontario",
          body: "London est la plus grande ville du sud-ouest de l’Ontario, avec un important réseau de sciences de la santé, une université et un collège, des services d’assurance et financiers, ainsi que des fabricants dans toute la région. L’informatique clinique, de recherche et d’entreprise y exige une destruction documentée des données en fin de vie.",
        },
        faqs: [
          { q: "Suntech sert-elle London, en Ontario?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à London." },
          { q: "Les hôpitaux et les universités de London peuvent-ils recycler avec vous?", a: "Oui. Les postes de travail cliniques et de recherche, les serveurs et les disques sont acceptés, avec une preuve de destruction." },
          { q: "Servez-vous St. Thomas et Woodstock?", a: "Oui. Les entreprises des communautés voisines peuvent organiser le service; indiquez-nous l’emplacement et le volume." },
          { q: "Où les résidents de London peuvent-ils recycler leur électronique?", a: "Par les options de dépôt de la Ville de London et des producteurs en Ontario. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à London (Ontario) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les hôpitaux, universités, assureurs, fabricants et entreprises de London, en Ontario.",
        },
        keywords: { primary: "recyclage électronique London Ontario", secondary: ["recyclage ordinateur London"], intent: "local" },
      },
    },
  },
];
