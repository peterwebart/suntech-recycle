import type { CityEntry } from "@/content/types";

/** Saskatchewan (brief 1 phase 6 priority). Service coordinated from Longueuil. */
export const SASKATCHEWAN_CITIES: CityEntry[] = [
  {
    slug: "saskatoon",
    province: "SK",
    tier: "national",
    lat: 52.1332,
    lng: -106.67,
    nearby: ["prince-albert", "regina"],
    communities: ["Warman", "Martensville", "Osler", "Dalmeny", "Clavet"],
    copy: {
      en: {
        h1: "Electronics recycling in Saskatoon, Saskatchewan",
        intro: [
          "Suntech Recycle provides commercial electronics recycling, computer and laptop recycling, secure data destruction and electronic scrap purchasing for businesses, institutions and research organizations in Saskatoon.",
          "We do not have a location in Saskatoon. Service is coordinated from our certified facility in Longueuil, Quebec: freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Resources, research and education",
          body: "Saskatoon is Saskatchewan’s largest city and the headquarters of major mining and agricultural companies, with the University of Saskatchewan and its research park at the centre of a strong research community. Corporate offices, labs and campuses all retire IT equipment that holds sensitive information.",
        },
        faqs: [
          { q: "Where can I recycle electronics in Saskatoon?", a: "Residents and businesses can drop off electronics free of charge at SARCAN depots and participating retailers under EPRA Saskatchewan’s Recycle My Electronics program. Organizations that need documented data destruction, collection of larger volumes or payment for scrap can work with Suntech." },
          { q: "Does Suntech offer computer recycling in Saskatoon?", a: "Yes. We coordinate freight collection for larger quantities and secure shipping for smaller lots from our facility in Longueuil." },
          { q: "Can research labs in Saskatoon get documented data destruction?", a: "Yes. Lab and research workstations and servers are accepted, with documentation of destruction and a certificate for hard drives." },
          { q: "Do you have a drop-off location in Saskatoon?", a: "No. Suntech has one facility, in Longueuil, Quebec." },
          { q: "Do you serve Warman and Martensville?", a: "Yes. Businesses near Saskatoon can arrange service; collections can be planned together when the timing works." },
          { q: "Do you buy electronic scrap from Saskatoon?", a: "Yes. Eligible scrap is quoted per lot, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics & Computer Recycling in Saskatoon | Suntech Recycle",
          description: "Commercial electronics, computer and laptop recycling with secure data destruction for Saskatoon organizations. Freight collection and shipping from Longueuil.",
        },
        keywords: {
          primary: "electronics recycling Saskatoon",
          secondary: ["computer recycling Saskatoon", "laptop recycling Saskatoon", "data destruction Saskatoon"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Saskatoon, en Saskatchewan",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs et de portables, la destruction sécurisée des données et l’achat de rebuts électroniques aux entreprises, aux institutions et aux organismes de recherche de Saskatoon.",
          "Nous n’avons pas d’emplacement à Saskatoon. Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec : collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Ressources, recherche et éducation",
          body: "Saskatoon est la plus grande ville de la Saskatchewan et le siège de grandes entreprises minières et agricoles, avec l’Université de la Saskatchewan et son parc de recherche au cœur d’une solide communauté scientifique. Les bureaux d’entreprise, les laboratoires et les campus y retirent tous de l’équipement informatique qui contient des renseignements sensibles.",
        },
        faqs: [
          { q: "Où recycler l’électronique à Saskatoon?", a: "Les résidents et les entreprises peuvent déposer gratuitement leur électronique dans les dépôts SARCAN et chez les détaillants participants, dans le cadre du programme Recycle My Electronics de l’EPRA Saskatchewan. Les organisations qui ont besoin d’une destruction documentée des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts peuvent faire appel à Suntech." },
          { q: "Suntech offre-t-elle le recyclage d’ordinateurs à Saskatoon?", a: "Oui. Nous coordonnons la collecte par transporteur pour les grandes quantités et l’expédition sécurisée des petits lots depuis notre usine de Longueuil." },
          { q: "Les laboratoires de recherche de Saskatoon peuvent-ils obtenir une destruction documentée des données?", a: "Oui. Les postes de travail et les serveurs de laboratoire et de recherche sont acceptés, avec une preuve de destruction et un certificat pour les disques durs." },
          { q: "Avez-vous un point de dépôt à Saskatoon?", a: "Non. Suntech exploite une seule usine, à Longueuil, au Québec." },
          { q: "Servez-vous Warman et Martensville?", a: "Oui. Les entreprises des environs de Saskatoon peuvent organiser le service; les collectes peuvent être planifiées ensemble lorsque le calendrier le permet." },
          { q: "Achetez-vous des rebuts électroniques de Saskatoon?", a: "Oui. Les rebuts admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique à Saskatoon | Suntech Recycle",
          description: "Recyclage commercial d’électronique, d’ordinateurs et de portables avec destruction sécurisée des données pour les organisations de Saskatoon.",
        },
        keywords: {
          primary: "recyclage électronique Saskatoon",
          secondary: ["recyclage ordinateur Saskatoon", "destruction de données Saskatoon"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "regina",
    province: "SK",
    tier: "national",
    lat: 50.4452,
    lng: -104.6189,
    nearby: ["moose-jaw", "saskatoon"],
    communities: ["White City", "Pilot Butte", "Emerald Park", "Lumsden", "Balgonie"],
    copy: {
      en: {
        h1: "Electronics recycling in Regina, Saskatchewan",
        intro: [
          "Suntech Recycle offers commercial electronics recycling, computer recycling, secure data destruction and electronic scrap purchasing for government bodies, Crown corporations, insurers and businesses in Regina.",
          "Service is coordinated from our certified facility in Longueuil, Quebec. Larger volumes are collected by scheduled freight, and smaller lots can be shipped securely; we do not have an office in Regina.",
        ],
        context: {
          title: "Saskatchewan’s capital",
          body: "Regina is home to the provincial government, several Crown corporations, insurance and agricultural companies and the University of Regina. Public-sector and regulated organizations here typically need asset reconciliation and documentation of data destruction when they retire IT equipment.",
        },
        faqs: [
          { q: "Where can I recycle a computer in Regina?", a: "Residents and businesses can drop off electronics free of charge at SARCAN depots and participating retailers under EPRA Saskatchewan’s Recycle My Electronics program. Organizations that need documented data destruction, collection of larger volumes or payment for scrap can work with Suntech." },
          { q: "Does Suntech serve government and Crown corporations in Regina?", a: "Yes. We provide asset reconciliation, documentation of destruction and a certificate for hard drives, with logistics coordinated from our Longueuil facility." },
          { q: "Do you have an office in Regina?", a: "No. Suntech has one facility, in Longueuil, Quebec." },
          { q: "Can Regina collections include Moose Jaw?", a: "Yes. Collections in Regina and Moose Jaw can be planned together when volumes and timing allow." },
          { q: "What can Regina organizations recycle?", a: "Computers, laptops, servers, networking equipment, phones, printers, cables and power supplies. Batteries and CRT displays are reviewed separately." },
          { q: "Do you buy electronic scrap from Regina?", a: "Yes. We quote on eligible scrap such as boards, memory and processors, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics & Computer Recycling in Regina | Suntech Recycle",
          description: "Commercial electronics and computer recycling with documented data destruction for Regina government, Crown, insurance and business organizations.",
        },
        keywords: {
          primary: "electronics recycling Regina",
          secondary: ["computer recycling Regina", "where to recycle a computer in Regina", "data destruction Regina"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Regina, en Saskatchewan",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs, la destruction sécurisée des données et l’achat de rebuts électroniques aux organismes gouvernementaux, aux sociétés d’État, aux assureurs et aux entreprises de Regina.",
          "Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec. Les volumes importants sont collectés par transporteur à des dates planifiées, et les petits lots peuvent être expédiés de façon sécurisée; nous n’avons pas de bureau à Regina.",
        ],
        context: {
          title: "La capitale de la Saskatchewan",
          body: "Regina accueille le gouvernement provincial, plusieurs sociétés d’État, des entreprises d’assurance et d’agriculture ainsi que l’Université de Regina. Les organisations publiques et réglementées y ont généralement besoin d’un rapprochement des actifs et d’une preuve de destruction des données lorsqu’elles retirent de l’équipement informatique.",
        },
        faqs: [
          { q: "Où recycler un ordinateur à Regina?", a: "Les résidents et les entreprises peuvent déposer gratuitement leur électronique dans les dépôts SARCAN et chez les détaillants participants, dans le cadre du programme Recycle My Electronics de l’EPRA Saskatchewan. Les organisations qui ont besoin d’une destruction documentée des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts peuvent faire appel à Suntech." },
          { q: "Suntech sert-elle le gouvernement et les sociétés d’État à Regina?", a: "Oui. Nous offrons le rapprochement des actifs, une preuve de destruction et un certificat pour les disques durs, avec une logistique coordonnée depuis notre usine de Longueuil." },
          { q: "Avez-vous un bureau à Regina?", a: "Non. Suntech exploite une seule usine, à Longueuil, au Québec." },
          { q: "Les collectes à Regina peuvent-elles inclure Moose Jaw?", a: "Oui. Les collectes à Regina et à Moose Jaw peuvent être planifiées ensemble lorsque les volumes et le calendrier le permettent." },
          { q: "Que peuvent recycler les organisations de Regina?", a: "Les ordinateurs, portables, serveurs, équipements réseau, téléphones, imprimantes, câbles et blocs d’alimentation. Les batteries et les écrans cathodiques sont évalués séparément." },
          { q: "Achetez-vous des rebuts électroniques de Regina?", a: "Oui. Nous faisons des soumissions pour les rebuts admissibles comme les cartes, la mémoire et les processeurs, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique et informatique à Regina | Suntech Recycle",
          description: "Recyclage d’électronique et d’ordinateurs avec destruction documentée des données pour les organismes publics, sociétés d’État et entreprises de Regina.",
        },
        keywords: {
          primary: "recyclage électronique Regina",
          secondary: ["recyclage ordinateur Regina", "où recycler un ordinateur à Regina"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "moose-jaw",
    province: "SK",
    tier: "national",
    lat: 50.3934,
    lng: -105.5519,
    nearby: ["regina"],
    communities: ["Pense", "Caronport", "Mortlach", "Belle Plaine"],
    copy: {
      en: {
        h1: "Electronics recycling in Moose Jaw",
        intro: [
          "Suntech Recycle serves businesses, public organizations and institutions in Moose Jaw and south-central Saskatchewan with electronics recycling and secure data destruction.",
          "Service is coordinated from our Longueuil, Quebec facility, often together with collections in Regina, 70 kilometres to the east.",
        ],
        context: {
          title: "South-central Saskatchewan",
          body: "Moose Jaw is home to 15 Wing Moose Jaw, a regional hospital, a polytechnic campus and businesses in agriculture, manufacturing and transportation. Most organizations here retire IT equipment in modest volumes, which can be combined with Regina-area collections.",
        },
        faqs: [
          { q: "Does Suntech serve Moose Jaw?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Moose Jaw." },
          { q: "Can Moose Jaw be included in a Regina collection?", a: "Yes, when volumes and timing allow." },
          { q: "Do you provide documentation for destroyed drives?", a: "Yes. A certificate of destruction for hard drives is provided at no charge." },
          { q: "Where can Moose Jaw residents recycle electronics?", a: "At SARCAN depots and participating retailers through EPRA Saskatchewan’s Recycle My Electronics program." },
        ],
        seo: {
          title: "Electronics Recycling in Moose Jaw, Saskatchewan | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for Moose Jaw organizations, coordinated from Longueuil and often combined with Regina collections.",
        },
        keywords: { primary: "electronics recycling Moose Jaw", secondary: ["computer recycling Moose Jaw"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Moose Jaw",
        intro: [
          "Suntech Recycle offre aux entreprises, aux organismes publics et aux institutions de Moose Jaw et du centre-sud de la Saskatchewan le recyclage électronique et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, souvent avec des collectes à Regina, à 70 kilomètres à l’est.",
        ],
        context: {
          title: "Le centre-sud de la Saskatchewan",
          body: "Moose Jaw accueille la 15e Escadre Moose Jaw, un hôpital régional, un campus polytechnique et des entreprises des secteurs de l’agriculture, de la fabrication et du transport. La plupart des organisations y retirent de l’équipement informatique en volumes modestes, qui peuvent être jumelés aux collectes de la région de Regina.",
        },
        faqs: [
          { q: "Suntech sert-elle Moose Jaw?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Moose Jaw." },
          { q: "Moose Jaw peut-elle être incluse dans une collecte à Regina?", a: "Oui, lorsque les volumes et le calendrier le permettent." },
          { q: "Fournissez-vous une documentation pour les disques détruits?", a: "Oui. Un certificat de destruction pour les disques durs est fourni gratuitement." },
          { q: "Où les résidents de Moose Jaw peuvent-ils recycler leur électronique?", a: "Dans les dépôts SARCAN et chez les détaillants participants, dans le cadre du programme Recycle My Electronics de l’EPRA Saskatchewan." },
        ],
        seo: {
          title: "Recyclage électronique à Moose Jaw | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les organisations de Moose Jaw, coordonnés depuis Longueuil et souvent jumelés à Regina.",
        },
        keywords: { primary: "recyclage électronique Moose Jaw", secondary: ["recyclage ordinateur Moose Jaw"], intent: "local" },
      },
    },
  },
  {
    slug: "prince-albert",
    province: "SK",
    tier: "national",
    lat: 53.2033,
    lng: -105.7531,
    nearby: ["saskatoon"],
    communities: ["Shellbrook", "Birch Hills", "Wakaw", "Rosthern"],
    copy: {
      en: {
        h1: "Electronics recycling in Prince Albert",
        intro: [
          "Suntech Recycle serves businesses, health and education organizations and public bodies in Prince Albert and northern Saskatchewan with electronics recycling and secure data destruction.",
          "Service is coordinated from our facility in Longueuil, Quebec. Smaller lots are usually shipped securely, and larger volumes can be collected by freight, sometimes together with Saskatoon collections.",
        ],
        context: {
          title: "Gateway to northern Saskatchewan",
          body: "Prince Albert is a regional service centre for northern Saskatchewan, with health care, education, forestry and public administration. Organizations serving the north often consolidate retired IT equipment in Prince Albert before disposal, which makes a planned freight collection practical.",
        },
        faqs: [
          { q: "Does Suntech serve Prince Albert?", a: "Yes, through secure shipping and freight collection coordinated from our Longueuil facility. We have no office in Prince Albert." },
          { q: "Can organizations serving northern communities consolidate equipment here?", a: "Yes. Equipment consolidated in Prince Albert can be collected in one planned freight shipment." },
          { q: "Do you provide data destruction documentation?", a: "Yes, including a certificate of destruction for hard drives." },
          { q: "Where can residents recycle electronics in Prince Albert?", a: "At SARCAN depots and participating retailers through EPRA Saskatchewan’s Recycle My Electronics program." },
        ],
        seo: {
          title: "Electronics Recycling in Prince Albert, SK | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for Prince Albert and northern Saskatchewan organizations, coordinated from Longueuil, Quebec.",
        },
        keywords: { primary: "electronics recycling Prince Albert", secondary: ["computer recycling Prince Albert"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Prince Albert",
        intro: [
          "Suntech Recycle offre aux entreprises, aux organisations de santé et d’éducation et aux organismes publics de Prince Albert et du nord de la Saskatchewan le recyclage électronique et la destruction sécurisée des données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec. Les petits lots sont généralement expédiés de façon sécurisée, et les volumes importants peuvent être collectés par transporteur, parfois avec des collectes à Saskatoon.",
        ],
        context: {
          title: "La porte d’entrée du nord de la Saskatchewan",
          body: "Prince Albert est un centre de services régional pour le nord de la Saskatchewan, avec des services de santé, d’éducation, de foresterie et d’administration publique. Les organisations qui desservent le Nord y regroupent souvent leur équipement informatique retiré avant sa mise au rebut, ce qui rend une collecte planifiée par transporteur pratique.",
        },
        faqs: [
          { q: "Suntech sert-elle Prince Albert?", a: "Oui, par expédition sécurisée et collecte par transporteur coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Prince Albert." },
          { q: "Les organisations qui desservent les communautés du Nord peuvent-elles regrouper leur équipement ici?", a: "Oui. L’équipement regroupé à Prince Albert peut être collecté en un seul envoi planifié par transporteur." },
          { q: "Fournissez-vous une documentation de destruction des données?", a: "Oui, y compris un certificat de destruction pour les disques durs." },
          { q: "Où les résidents peuvent-ils recycler leur électronique à Prince Albert?", a: "Dans les dépôts SARCAN et chez les détaillants participants, dans le cadre du programme Recycle My Electronics de l’EPRA Saskatchewan." },
        ],
        seo: {
          title: "Recyclage électronique à Prince Albert | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les organisations de Prince Albert et du nord de la Saskatchewan, coordonnés depuis Longueuil.",
        },
        keywords: { primary: "recyclage électronique Prince Albert", secondary: ["recyclage ordinateur Prince Albert"], intent: "local" },
      },
    },
  },
];
