import type { RegionEntry } from "@/content/types";

/**
 * Country and province hub pages. Provincial program facts verified in
 * December 2026 (ARMA, EPRA, ARPE-Québec, Ontario O. Reg. 522/20 / RPRA).
 * The `program.body` text is also shown on every city page in the province,
 * under "Recycling household electronics", so it must read on its own.
 */
export const REGIONS: RegionEntry[] = [
  {
    slug: "canada",
    kind: "country",
    lat: 52,
    lng: -95,
    zoom: 3,
    copy: {
      en: {
        h1: "Electronics recycling across Canada",
        intro: [
          "Suntech Recycle serves businesses and institutions in Quebec, Ontario, Alberta, Saskatchewan and British Columbia from one facility: our R2v3, ISO 14001 and ISO 45001 certified site in Longueuil, Quebec.",
          "In Greater Montreal we collect directly. Everywhere else, we coordinate scheduled freight collection for larger volumes and secure shipping for smaller lots, so organizations with offices in several provinces can work with one certified partner.",
        ],
        program: {
          title: "Provincial electronics programs",
          body: "Each province runs its own program for household electronics: ARPE-Québec’s Recycler mes électroniques in Quebec, producer-run collection under Ontario’s Electrical and Electronic Equipment Regulation, ARMA’s Electronics Recycling Program in Alberta, and EPRA’s Recycle My Electronics programs in Saskatchewan and British Columbia. Organizations that need collection of larger volumes, documented data destruction or payment for eligible scrap work with a commercial recycler.",
        },
        serviceModel:
          "Collection is free for businesses with 12 or more items, wherever we collect. Greater Montreal: direct collection from our Longueuil facility. Rest of Quebec: collections scheduled from Longueuil. Ontario, Alberta, Saskatchewan and British Columbia: scheduled freight collection. Smaller lots can be dropped off in Longueuil or shipped securely. Suntech has no offices or facilities outside Longueuil.",
        faqs: [
          { q: "Does Suntech serve businesses across Canada?", a: "Yes. We serve organizations in Quebec, Ontario, Alberta, Saskatchewan and British Columbia, coordinating service from our facility in Longueuil, Quebec." },
          { q: "Do you have facilities outside Quebec?", a: "No. Our only facility is in Longueuil. Service in other provinces is arranged through freight collection and secure shipping." },
          { q: "Can a national company use one recycler for all its offices?", a: "Yes. Collections and shipments from several provinces can be coordinated, with consistent documentation for every location." },
          { q: "Is collection free outside Greater Montreal?", a: "Yes, for businesses with 12 or more items. Collection is free wherever we collect, including Ontario, Alberta, Saskatchewan and British Columbia, where it is arranged by freight. Smaller lots can be shipped to us." },
        ],
        seo: {
          title: "Electronics Recycling Across Canada | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing in Quebec, Ontario, Alberta, Saskatchewan and BC, coordinated from Longueuil, Quebec.",
        },
        keywords: {
          primary: "electronics recycling Canada",
          secondary: ["commercial electronics recycling Canada", "e-waste recycling Canada business", "ITAD Canada"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Recyclage électronique partout au Canada",
        intro: [
          "Suntech Recycle sert les entreprises et les institutions du Québec, de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique depuis une seule usine : notre site de Longueuil, au Québec, certifié R2v3, ISO 14001 et ISO 45001.",
          "Dans le Grand Montréal, nous collectons directement. Partout ailleurs, nous coordonnons des collectes planifiées par transporteur pour les volumes importants et l’expédition sécurisée des petits lots, pour que les organisations présentes dans plusieurs provinces puissent compter sur un seul partenaire certifié.",
        ],
        program: {
          title: "Programmes provinciaux de recyclage",
          body: "Chaque province a son propre programme pour l’électronique résidentielle : Recycler mes électroniques de l’ARPE-Québec au Québec, la collecte assurée par les producteurs en vertu du règlement ontarien sur l’équipement électrique et électronique, le programme de recyclage de l’électronique de l’ARMA en Alberta et les programmes Recycle My Electronics de l’EPRA en Saskatchewan et en Colombie-Britannique. Les organisations qui ont besoin d’une collecte de volumes importants, d’une destruction documentée des données ou d’un paiement pour leurs rebuts admissibles font appel à un recycleur commercial.",
        },
        serviceModel:
          "La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Grand Montréal : collecte directe depuis notre usine de Longueuil. Ailleurs au Québec : collectes planifiées depuis Longueuil. Ontario, Alberta, Saskatchewan et Colombie-Britannique : collecte planifiée par transporteur. Les plus petits lots peuvent être déposés à Longueuil ou expédiés de façon sécurisée. Suntech n’a ni bureau ni usine à l’extérieur de Longueuil.",
        faqs: [
          { q: "Suntech sert-elle les entreprises de partout au Canada?", a: "Oui. Nous servons les organisations du Québec, de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique, en coordonnant le service depuis notre usine de Longueuil." },
          { q: "Avez-vous des installations à l’extérieur du Québec?", a: "Non. Notre seule usine est à Longueuil. Le service dans les autres provinces est organisé par collecte par transporteur et expédition sécurisée." },
          { q: "Une entreprise nationale peut-elle faire appel à un seul recycleur pour tous ses bureaux?", a: "Oui. Les collectes et les envois de plusieurs provinces peuvent être coordonnés, avec une documentation uniforme pour chaque emplacement." },
          { q: "La collecte est-elle gratuite hors du Grand Montréal?", a: "Oui, pour les entreprises à partir de 12 articles. La collecte est gratuite partout où nous collectons, y compris en Ontario, en Alberta, en Saskatchewan et en Colombie-Britannique, où elle est organisée par transporteur. Les plus petits lots peuvent nous être expédiés." },
        ],
        seo: {
          title: "Recyclage électronique partout au Canada | Suntech Recycle",
          description: "Recyclage électronique et achat de rebuts pour les entreprises canadiennes, coordonnés depuis notre usine certifiée de Longueuil, au Québec.",
        },
        keywords: {
          primary: "recyclage électronique Canada",
          secondary: ["recyclage électronique commercial Canada", "ITAD Canada"],
          intent: "commercial",
        },
      },
    },
  },
  {
    slug: "united-states",
    kind: "country",
    lat: 39.8,
    lng: -98.6,
    zoom: 3,
    copy: {
      en: {
        h1: "Working with organizations in the United States",
        intro: [
          "Suntech Recycle is based in Longueuil, Quebec, and has no facility or office in the United States. We work with US organizations on a case-by-case basis, mainly for secure data destruction and for electronic scrap.",
          "Cross-border shipments of electronics and electronic scrap are subject to import and export requirements in both countries. We review those requirements with you before anything ships.",
        ],
        program: {
          title: "Electronics recycling rules in the US",
          body: "Electronics recycling rules in the United States vary by state, and many states run their own programs for household electronics. US organizations should check the rules that apply where their equipment is located before arranging disposal.",
        },
        serviceModel:
          "Service for US organizations is arranged individually from our Longueuil facility. Tell us what you have and where it is, and we will confirm whether and how we can help, including the cross-border requirements.",
        faqs: [
          { q: "Do you have a facility in the United States?", a: "No. Our only facility is in Longueuil, Quebec, Canada." },
          { q: "Can US organizations ship equipment to Suntech?", a: "Possibly, depending on the equipment and the cross-border requirements that apply. Contact us with the details before shipping anything." },
          { q: "Do you buy electronic scrap from the US?", a: "We review US scrap lots individually, including the import requirements. Send us the material types, quantities and location." },
        ],
        seo: {
          title: "US Organizations | Data Destruction & E-Scrap | Suntech Recycle",
          description: "Suntech Recycle works with US organizations case by case from Longueuil, Quebec, reviewing cross-border requirements before anything ships.",
        },
        keywords: {
          primary: "Canadian electronics recycler for US companies",
          secondary: ["cross-border e-scrap", "data destruction Canada US"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Travailler avec des organisations aux États-Unis",
        intro: [
          "Suntech Recycle est établie à Longueuil, au Québec, et n’a ni usine ni bureau aux États-Unis. Nous travaillons avec les organisations américaines au cas par cas, surtout pour la destruction sécurisée des données et les rebuts électroniques.",
          "Les envois transfrontaliers d’électronique et de rebuts électroniques sont soumis à des exigences d’importation et d’exportation dans les deux pays. Nous examinons ces exigences avec vous avant tout envoi.",
        ],
        program: {
          title: "Règles de recyclage de l’électronique aux États-Unis",
          body: "Les règles de recyclage de l’électronique aux États-Unis varient d’un État à l’autre, et de nombreux États ont leur propre programme pour l’électronique résidentielle. Les organisations américaines doivent vérifier les règles applicables là où se trouve leur équipement avant d’organiser sa mise au rebut.",
        },
        serviceModel:
          "Le service aux organisations américaines est organisé au cas par cas depuis notre usine de Longueuil. Dites-nous ce que vous avez et où cela se trouve, et nous confirmerons si nous pouvons vous aider et comment, y compris les exigences transfrontalières.",
        faqs: [
          { q: "Avez-vous une installation aux États-Unis?", a: "Non. Notre seule usine est à Longueuil, au Québec (Canada)." },
          { q: "Les organisations américaines peuvent-elles expédier de l’équipement à Suntech?", a: "C’est possible, selon l’équipement et les exigences transfrontalières applicables. Communiquez avec nous avec les détails avant tout envoi." },
          { q: "Achetez-vous des rebuts électroniques provenant des États-Unis?", a: "Nous examinons les lots américains au cas par cas, y compris les exigences d’importation. Envoyez-nous les types de matières, les quantités et l’emplacement." },
        ],
        seo: {
          title: "Organisations américaines | Données et rebuts | Suntech Recycle",
          description: "Suntech Recycle travaille au cas par cas avec les organisations américaines depuis Longueuil, en examinant les exigences transfrontalières avant tout envoi.",
        },
        keywords: {
          primary: "recycleur canadien pour entreprises américaines",
          secondary: ["rebuts électroniques transfrontaliers"],
          intent: "commercial",
        },
      },
    },
  },
  {
    slug: "quebec",
    kind: "province",
    province: "QC",
    lat: 46.4,
    lng: -72.8,
    zoom: 6,
    copy: {
      en: {
        h1: "Electronics recycling in Quebec",
        intro: [
          "Quebec is home to Suntech Recycle. Our certified facility in Longueuil serves Greater Montreal directly, with collections scheduled for businesses in Quebec City, Sherbrooke, Gatineau and other regions.",
          "Every page and service is available in French and English, and our team works with organizations across the province, from Montreal head offices to regional plants and institutions.",
        ],
        program: {
          title: "Recycler mes électroniques (ARPE-Québec)",
          body: "In Quebec, household electronics are covered by ARPE-Québec’s Recycler mes électroniques program, which operates around 1,000 official drop-off points under the province’s extended producer responsibility regulation. Businesses and institutions that need collection, documented data destruction or payment for eligible scrap work with a commercial recycler such as Suntech.",
        },
        serviceModel:
          "Greater Montreal, including Montreal, Laval, Longueuil, Brossard, Boucherville, Saint-Hubert, Terrebonne and the West Island, is served directly from our Longueuil facility. For Quebec City, Sherbrooke, Gatineau and other regions, we schedule collections from Longueuil. Collection is free for businesses with 12 or more items anywhere in Quebec, and smaller lots can be dropped off or shipped securely.",
        faqs: [
          { q: "Where is Suntech located in Quebec?", a: "Our facility is at 2193 Rue de la Métropole in Longueuil, on Montreal’s South Shore." },
          { q: "Do you serve businesses outside Greater Montreal?", a: "Yes. We schedule collections for businesses in Quebec City, Sherbrooke, Gatineau and other regions, and smaller lots can be shipped securely." },
          { q: "Can businesses use ARPE-Québec drop-off points?", a: "ARPE-Québec’s program is designed mainly for household electronics. Businesses with larger volumes, data destruction needs or scrap to sell generally use a commercial recycler." },
          { q: "Is your service available in French?", a: "Yes. Our website, documentation and team serve clients in French and English." },
        ],
        seo: {
          title: "Electronics Recycling in Quebec | Suntech Recycle",
          description: "Certified electronics recycling, data destruction and e-scrap purchasing in Quebec: direct collection in Greater Montreal, scheduled service elsewhere.",
        },
        keywords: {
          primary: "electronics recycling Quebec",
          secondary: ["e-waste recycling Quebec business", "ITAD Quebec"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique au Québec",
        intro: [
          "Le Québec est le port d’attache de Suntech Recycle. Notre usine certifiée de Longueuil dessert directement le Grand Montréal, et nous planifions des collectes pour les entreprises de Québec, de Sherbrooke, de Gatineau et des autres régions.",
          "Toutes nos pages et tous nos services sont offerts en français et en anglais, et notre équipe travaille avec des organisations de partout dans la province, des sièges sociaux montréalais aux usines et institutions régionales.",
        ],
        program: {
          title: "Recycler mes électroniques (ARPE-Québec)",
          body: "Au Québec, l’électronique résidentielle est couverte par le programme Recycler mes électroniques de l’ARPE-Québec, qui compte environ 1 000 points de dépôt officiels en vertu du règlement provincial sur la responsabilité élargie des producteurs. Les entreprises et les institutions qui ont besoin d’une collecte, d’une destruction documentée des données ou d’un paiement pour leurs rebuts admissibles font appel à un recycleur commercial comme Suntech.",
        },
        serviceModel:
          "Le Grand Montréal, notamment Montréal, Laval, Longueuil, Brossard, Boucherville, Saint-Hubert, Terrebonne et l’Ouest-de-l’Île, est desservi directement depuis notre usine de Longueuil. Pour Québec, Sherbrooke, Gatineau et les autres régions, nous planifions des collectes depuis Longueuil. La collecte est gratuite pour les entreprises à partir de 12 articles partout au Québec, et les plus petits lots peuvent être déposés ou expédiés de façon sécurisée.",
        faqs: [
          { q: "Où Suntech est-elle située au Québec?", a: "Notre usine est au 2193, rue de la Métropole, à Longueuil, sur la Rive-Sud de Montréal." },
          { q: "Servez-vous les entreprises à l’extérieur du Grand Montréal?", a: "Oui. Nous planifions des collectes pour les entreprises de Québec, de Sherbrooke, de Gatineau et des autres régions, et les petits lots peuvent être expédiés de façon sécurisée." },
          { q: "Les entreprises peuvent-elles utiliser les points de dépôt de l’ARPE-Québec?", a: "Le programme de l’ARPE-Québec vise surtout l’électronique résidentielle. Les entreprises qui ont de grands volumes, des besoins de destruction de données ou des rebuts à vendre font généralement appel à un recycleur commercial." },
          { q: "Votre service est-il offert en français?", a: "Oui. Notre site Web, notre documentation et notre équipe servent les clients en français et en anglais." },
        ],
        seo: {
          title: "Recyclage électronique au Québec | Suntech Recycle",
          description: "Recyclage électronique certifié, destruction de données et achat de rebuts au Québec : collecte directe dans le Grand Montréal, service planifié ailleurs.",
        },
        keywords: {
          primary: "recyclage électronique au Québec",
          secondary: ["recyclage électronique entreprise Québec", "ITAD Québec"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "ontario",
    kind: "province",
    province: "ON",
    lat: 44.2,
    lng: -79.6,
    zoom: 6,
    copy: {
      en: {
        h1: "Electronics recycling in Ontario",
        intro: [
          "Suntech Recycle serves businesses and institutions in Toronto, the Greater Toronto Area, Ottawa, Hamilton and London, coordinating service from our certified facility in Longueuil, Quebec.",
          "We arrange scheduled freight collection for larger volumes, such as office refreshes and server rooms, and secure shipping for smaller lots of data-bearing devices and scrap.",
        ],
        program: {
          title: "Ontario’s Electrical and Electronic Equipment Regulation",
          body: "In Ontario, electronics producers have been individually responsible for collecting and recycling their products since January 1, 2021, under the Electrical and Electronic Equipment Regulation (O. Reg. 522/20), which is overseen by the Resource Productivity and Recovery Authority (RPRA). Residents can use producer-funded drop-off networks and municipal depots; businesses that need collection, data destruction documentation or payment for scrap use a commercial recycler.",
        },
        serviceModel:
          "Suntech has no office in Ontario. Service is coordinated from Longueuil: scheduled freight collection for palletized or larger volumes, and secure shipping for smaller lots. Contact us to confirm logistics for your location and quantity.",
        faqs: [
          { q: "Does Suntech serve businesses in Ontario?", a: "Yes. We serve organizations in Toronto, the GTA, Ottawa, Hamilton, London and other Ontario cities through freight collection and secure shipping coordinated from Longueuil." },
          { q: "Do you have an Ontario facility?", a: "No. Our only facility is in Longueuil, Quebec." },
          { q: "Who regulates electronics recycling in Ontario?", a: "Ontario’s Electrical and Electronic Equipment Regulation, O. Reg. 522/20, makes producers responsible for their products, and the Resource Productivity and Recovery Authority (RPRA) oversees it." },
          { q: "Can Ontario businesses sell electronic scrap to Suntech?", a: "Yes. We quote on eligible scrap and arrange freight collection, which is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics Recycling in Ontario | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing for Ontario businesses in Toronto, the GTA, Ottawa, Hamilton and London.",
        },
        keywords: {
          primary: "electronics recycling Ontario",
          secondary: ["business e-waste recycling Ontario", "ITAD Ontario"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique en Ontario",
        intro: [
          "Suntech Recycle sert les entreprises et les institutions de Toronto, de la région du Grand Toronto, d’Ottawa, de Hamilton et de London, en coordonnant le service depuis son usine certifiée de Longueuil, au Québec.",
          "Nous organisons des collectes planifiées par transporteur pour les volumes importants, comme les renouvellements de bureaux et les salles de serveurs, et l’expédition sécurisée des petits lots de supports de données et de rebuts.",
        ],
        program: {
          title: "Le règlement ontarien sur l’équipement électrique et électronique",
          body: "En Ontario, les producteurs d’électronique sont individuellement responsables de la collecte et du recyclage de leurs produits depuis le 1er janvier 2021, en vertu du règlement sur l’équipement électrique et électronique (Règl. de l’Ont. 522/20), supervisé par l’Office de la productivité et de la récupération des ressources (OPRR). Les résidents peuvent utiliser les réseaux de dépôt financés par les producteurs et les dépôts municipaux; les entreprises qui ont besoin d’une collecte, d’une preuve de destruction des données ou d’un paiement pour leurs rebuts font appel à un recycleur commercial.",
        },
        serviceModel:
          "Suntech n’a pas de bureau en Ontario. Le service est coordonné depuis Longueuil : collecte planifiée par transporteur pour les volumes importants ou sur palettes, et expédition sécurisée des petits lots. Communiquez avec nous pour confirmer la logistique selon votre emplacement et votre quantité.",
        faqs: [
          { q: "Suntech sert-elle les entreprises de l’Ontario?", a: "Oui. Nous servons les organisations de Toronto, de la RGT, d’Ottawa, de Hamilton, de London et d’autres villes ontariennes par collecte par transporteur et expédition sécurisée, coordonnées depuis Longueuil." },
          { q: "Avez-vous une installation en Ontario?", a: "Non. Notre seule usine est à Longueuil, au Québec." },
          { q: "Qui encadre le recyclage de l’électronique en Ontario?", a: "Le règlement ontarien sur l’équipement électrique et électronique (Règl. de l’Ont. 522/20) rend les producteurs responsables de leurs produits, sous la supervision de l’Office de la productivité et de la récupération des ressources (OPRR)." },
          { q: "Les entreprises ontariennes peuvent-elles vendre leurs rebuts électroniques à Suntech?", a: "Oui. Nous faisons des soumissions pour les rebuts admissibles et organisons la collecte par transporteur, gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique en Ontario | Suntech Recycle",
          description: "Recyclage électronique commercial, destruction de données et achat de rebuts pour les entreprises de Toronto, de la RGT, d’Ottawa, de Hamilton et de London.",
        },
        keywords: {
          primary: "recyclage électronique Ontario",
          secondary: ["recyclage électronique entreprise Ontario"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "alberta",
    kind: "province",
    province: "AB",
    lat: 52.6,
    lng: -113.7,
    zoom: 6,
    copy: {
      en: {
        h1: "Electronics recycling in Alberta",
        intro: [
          "Suntech Recycle serves organizations in Calgary, Edmonton and communities across Alberta, from corporate offices and data centres to industrial parks such as Nisku. Service is coordinated from our certified facility in Longueuil, Quebec.",
          "Alberta businesses use Suntech when they need collection of larger volumes, documented data destruction or payment for eligible electronic scrap.",
        ],
        program: {
          title: "ARMA Electronics Recycling Program",
          body: "In Alberta, the Alberta Recycling Management Authority (ARMA) runs the provincial Electronics Recycling Program, launched in 2004 as the first of its kind in Canada. Residents can drop off electronics at ARMA depots across the province, and ARMA also offers a corporate and institutional program. Organizations that need collection of larger volumes, documented data destruction or payment for eligible scrap can work with a certified commercial recycler such as Suntech.",
        },
        serviceModel:
          "Suntech has no office in Alberta. For larger volumes we arrange scheduled freight collection; smaller lots, including data-bearing devices, can be shipped securely. Contact us to confirm logistics for your location and quantity.",
        faqs: [
          { q: "Does Suntech serve Alberta businesses?", a: "Yes. We serve organizations in Calgary, Edmonton, Red Deer, Lethbridge and surrounding communities through freight collection and secure shipping coordinated from Longueuil." },
          { q: "What is ARMA?", a: "The Alberta Recycling Management Authority manages Alberta’s regulated recycling programs, including the Electronics Recycling Program launched in 2004." },
          { q: "Why would an Alberta business use Suntech instead of a depot?", a: "Businesses with larger volumes, data destruction documentation requirements or eligible scrap to sell often need collection logistics, certificates and quotes that drop-off depots do not provide." },
          { q: "Do you serve industrial parks such as Nisku?", a: "Yes. We arrange freight collection from industrial sites in Nisku, Leduc and other parts of the Edmonton region." },
        ],
        seo: {
          title: "Electronics Recycling in Alberta | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing for Alberta businesses in Calgary, Edmonton, Red Deer, Lethbridge and Nisku.",
        },
        keywords: {
          primary: "electronics recycling Alberta",
          secondary: ["e-waste recycling Alberta business", "ITAD Alberta"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique en Alberta",
        intro: [
          "Suntech Recycle sert les organisations de Calgary, d’Edmonton et des collectivités de toute l’Alberta, des bureaux d’entreprise et centres de données aux parcs industriels comme Nisku. Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec.",
          "Les entreprises albertaines font appel à Suntech lorsqu’elles ont besoin d’une collecte de volumes importants, d’une destruction documentée des données ou d’un paiement pour leurs rebuts électroniques admissibles.",
        ],
        program: {
          title: "Le programme de recyclage de l’électronique de l’ARMA",
          body: "En Alberta, l’Alberta Recycling Management Authority (ARMA) gère le programme provincial de recyclage de l’électronique, lancé en 2004 et le premier du genre au Canada. Les résidents peuvent déposer leur électronique dans les dépôts de l’ARMA partout dans la province, et l’ARMA offre aussi un programme pour les entreprises et les institutions. Les organisations qui ont besoin d’une collecte de volumes importants, d’une destruction documentée des données ou d’un paiement pour leurs rebuts admissibles peuvent faire appel à un recycleur commercial certifié comme Suntech.",
        },
        serviceModel:
          "Suntech n’a pas de bureau en Alberta. Pour les volumes importants, nous organisons une collecte planifiée par transporteur; les petits lots, y compris les supports contenant des données, peuvent être expédiés de façon sécurisée. Communiquez avec nous pour confirmer la logistique selon votre emplacement et votre quantité.",
        faqs: [
          { q: "Suntech sert-elle les entreprises de l’Alberta?", a: "Oui. Nous servons les organisations de Calgary, d’Edmonton, de Red Deer, de Lethbridge et des environs par collecte par transporteur et expédition sécurisée, coordonnées depuis Longueuil." },
          { q: "Qu’est-ce que l’ARMA?", a: "L’Alberta Recycling Management Authority gère les programmes de recyclage réglementés de l’Alberta, dont le programme de recyclage de l’électronique lancé en 2004." },
          { q: "Pourquoi une entreprise albertaine ferait-elle appel à Suntech plutôt qu’à un dépôt?", a: "Les entreprises qui ont de grands volumes, des exigences de preuve de destruction des données ou des rebuts admissibles à vendre ont souvent besoin d’une logistique de collecte, de certificats et de soumissions que les dépôts n’offrent pas." },
          { q: "Servez-vous les parcs industriels comme Nisku?", a: "Oui. Nous organisons des collectes par transporteur sur les sites industriels de Nisku, de Leduc et d’autres secteurs de la région d’Edmonton." },
        ],
        seo: {
          title: "Recyclage électronique en Alberta | Suntech Recycle",
          description: "Recyclage électronique commercial, destruction de données et achat de rebuts pour les entreprises de Calgary, d’Edmonton, de Red Deer et de Nisku.",
        },
        keywords: {
          primary: "recyclage électronique Alberta",
          secondary: ["recyclage électronique entreprise Alberta"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "saskatchewan",
    kind: "province",
    province: "SK",
    lat: 51.6,
    lng: -105.9,
    zoom: 6,
    copy: {
      en: {
        h1: "Electronics recycling in Saskatchewan",
        intro: [
          "Suntech Recycle serves businesses, institutions and public bodies in Saskatoon, Regina, Moose Jaw and Prince Albert, coordinating service from our certified facility in Longueuil, Quebec.",
          "Organizations in Saskatchewan use Suntech for documented data destruction, for larger volumes that call for freight collection, and to sell eligible electronic scrap.",
        ],
        program: {
          title: "Recycle My Electronics (EPRA Saskatchewan)",
          body: "In Saskatchewan, the Electronic Products Recycling Association (EPRA) runs the Recycle My Electronics program, with free drop-off for residents and businesses at SARCAN depots and participating retailers. Organizations that need collection of larger volumes, documented data destruction or payment for eligible scrap can work with a certified commercial recycler such as Suntech.",
        },
        serviceModel:
          "Suntech has no office in Saskatchewan. For larger volumes we arrange scheduled freight collection; smaller lots, including data-bearing devices, can be shipped securely. Contact us to confirm logistics for your location and quantity.",
        faqs: [
          { q: "Does Suntech serve Saskatchewan?", a: "Yes. We serve organizations in Saskatoon, Regina, Moose Jaw, Prince Albert and surrounding communities through freight collection and secure shipping coordinated from Longueuil." },
          { q: "Can Saskatchewan businesses use SARCAN depots for electronics?", a: "Yes, EPRA Saskatchewan’s Recycle My Electronics program accepts electronics from residents and businesses at SARCAN depots and participating retailers. Businesses that need data destruction documentation, collection of larger volumes or payment for scrap use a commercial recycler." },
          { q: "Do you buy electronic scrap from Saskatchewan?", a: "Yes. We quote on eligible scrap and arrange freight for larger lots." },
          { q: "Do you have a location in Saskatchewan?", a: "No. Our only facility is in Longueuil, Quebec." },
        ],
        seo: {
          title: "Electronics Recycling in Saskatchewan | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing for Saskatchewan organizations in Saskatoon, Regina, Moose Jaw and Prince Albert.",
        },
        keywords: {
          primary: "electronics recycling Saskatchewan",
          secondary: ["e-waste recycling Saskatchewan business", "ITAD Saskatchewan"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique en Saskatchewan",
        intro: [
          "Suntech Recycle sert les entreprises, les institutions et les organismes publics de Saskatoon, de Regina, de Moose Jaw et de Prince Albert, en coordonnant le service depuis son usine certifiée de Longueuil, au Québec.",
          "Les organisations de la Saskatchewan font appel à Suntech pour une destruction documentée des données, pour les volumes importants qui demandent une collecte par transporteur et pour vendre leurs rebuts électroniques admissibles.",
        ],
        program: {
          title: "Recycle My Electronics (EPRA Saskatchewan)",
          body: "En Saskatchewan, l’Electronic Products Recycling Association (EPRA) gère le programme Recycle My Electronics, qui permet aux résidents et aux entreprises de déposer gratuitement leur électronique dans les dépôts SARCAN et chez les détaillants participants. Les organisations qui ont besoin d’une collecte de volumes importants, d’une destruction documentée des données ou d’un paiement pour leurs rebuts admissibles peuvent faire appel à un recycleur commercial certifié comme Suntech.",
        },
        serviceModel:
          "Suntech n’a pas de bureau en Saskatchewan. Pour les volumes importants, nous organisons une collecte planifiée par transporteur; les petits lots, y compris les supports contenant des données, peuvent être expédiés de façon sécurisée. Communiquez avec nous pour confirmer la logistique selon votre emplacement et votre quantité.",
        faqs: [
          { q: "Suntech sert-elle la Saskatchewan?", a: "Oui. Nous servons les organisations de Saskatoon, de Regina, de Moose Jaw, de Prince Albert et des environs par collecte par transporteur et expédition sécurisée, coordonnées depuis Longueuil." },
          { q: "Les entreprises de la Saskatchewan peuvent-elles utiliser les dépôts SARCAN?", a: "Oui, le programme Recycle My Electronics de l’EPRA Saskatchewan accepte l’électronique des résidents et des entreprises dans les dépôts SARCAN et chez les détaillants participants. Les entreprises qui ont besoin d’une preuve de destruction des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts font appel à un recycleur commercial." },
          { q: "Achetez-vous des rebuts électroniques de la Saskatchewan?", a: "Oui. Nous faisons des soumissions pour les rebuts admissibles et organisons le transport des lots importants." },
          { q: "Avez-vous un emplacement en Saskatchewan?", a: "Non. Notre seule usine est à Longueuil, au Québec." },
        ],
        seo: {
          title: "Recyclage électronique en Saskatchewan | Suntech Recycle",
          description: "Recyclage électronique commercial, destruction de données et achat de rebuts pour les organisations de Saskatoon, de Regina, de Moose Jaw et de Prince Albert.",
        },
        keywords: {
          primary: "recyclage électronique Saskatchewan",
          secondary: ["recyclage électronique entreprise Saskatchewan"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "british-columbia",
    kind: "province",
    province: "BC",
    lat: 49.6,
    lng: -123.0,
    zoom: 7,
    copy: {
      en: {
        h1: "Electronics recycling in British Columbia",
        intro: [
          "Suntech Recycle serves businesses and institutions in Vancouver, across Metro Vancouver and the Fraser Valley, and in Victoria, coordinating service from our certified facility in Longueuil, Quebec.",
          "BC organizations use Suntech when they need documented data destruction, collection of larger volumes such as office or server refreshes, or a buyer for eligible electronic scrap.",
        ],
        program: {
          title: "Return-It Electronics (EPRA BC)",
          body: "In British Columbia, EPRA BC’s Return-It Electronics program collects household and business electronics at collection sites across the province. Organizations that need collection of larger volumes, documented data destruction or payment for eligible scrap can work with a certified commercial recycler such as Suntech.",
        },
        serviceModel:
          "Suntech has no office in British Columbia. For larger volumes we arrange scheduled freight collection; smaller lots, including data-bearing devices, can be shipped securely. Contact us to confirm logistics for your location and quantity.",
        faqs: [
          { q: "Does Suntech serve British Columbia?", a: "Yes. We serve organizations in Vancouver, Surrey, Burnaby, Richmond, the Tri-Cities, the Fraser Valley and Victoria through freight collection and secure shipping coordinated from Longueuil." },
          { q: "What is Return-It Electronics?", a: "Return-It Electronics is the collection program operated for EPRA BC, with collection sites across British Columbia for unwanted electronics." },
          { q: "Do you serve Vancouver Island?", a: "Yes. For Victoria and other Vancouver Island locations, freight planning includes the crossing to the mainland. Smaller lots can be shipped securely." },
          { q: "Do you have a BC facility?", a: "No. Our only facility is in Longueuil, Quebec." },
        ],
        seo: {
          title: "Electronics Recycling in British Columbia | Suntech Recycle",
          description: "Commercial electronics recycling, data destruction and e-scrap purchasing for BC organizations in Vancouver, Surrey, Burnaby, the Fraser Valley and Victoria.",
        },
        keywords: {
          primary: "electronics recycling BC",
          secondary: ["e-waste recycling British Columbia business", "ITAD Vancouver"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique en Colombie-Britannique",
        intro: [
          "Suntech Recycle sert les entreprises et les institutions de Vancouver, du Grand Vancouver, de la vallée du Fraser et de Victoria, en coordonnant le service depuis son usine certifiée de Longueuil, au Québec.",
          "Les organisations de la Colombie-Britannique font appel à Suntech lorsqu’elles ont besoin d’une destruction documentée des données, d’une collecte de volumes importants, comme un renouvellement de bureaux ou de serveurs, ou d’un acheteur pour leurs rebuts électroniques admissibles.",
        ],
        program: {
          title: "Return-It Electronics (EPRA BC)",
          body: "En Colombie-Britannique, le programme Return-It Electronics de l’EPRA BC recueille l’électronique résidentielle et commerciale dans des sites de collecte partout dans la province. Les organisations qui ont besoin d’une collecte de volumes importants, d’une destruction documentée des données ou d’un paiement pour leurs rebuts admissibles peuvent faire appel à un recycleur commercial certifié comme Suntech.",
        },
        serviceModel:
          "Suntech n’a pas de bureau en Colombie-Britannique. Pour les volumes importants, nous organisons une collecte planifiée par transporteur; les petits lots, y compris les supports contenant des données, peuvent être expédiés de façon sécurisée. Communiquez avec nous pour confirmer la logistique selon votre emplacement et votre quantité.",
        faqs: [
          { q: "Suntech sert-elle la Colombie-Britannique?", a: "Oui. Nous servons les organisations de Vancouver, de Surrey, de Burnaby, de Richmond, des Tri-Cities, de la vallée du Fraser et de Victoria par collecte par transporteur et expédition sécurisée, coordonnées depuis Longueuil." },
          { q: "Qu’est-ce que Return-It Electronics?", a: "Return-It Electronics est le programme de collecte exploité pour l’EPRA BC, avec des sites de collecte partout en Colombie-Britannique pour l’électronique dont on veut se départir." },
          { q: "Servez-vous l’île de Vancouver?", a: "Oui. Pour Victoria et les autres emplacements de l’île de Vancouver, la planification du transport inclut la traversée vers le continent. Les petits lots peuvent être expédiés de façon sécurisée." },
          { q: "Avez-vous une installation en Colombie-Britannique?", a: "Non. Notre seule usine est à Longueuil, au Québec." },
        ],
        seo: {
          title: "Recyclage électronique en Colombie-Britannique | Suntech Recycle",
          description: "Recyclage électronique commercial, destruction de données et achat de rebuts pour les organisations de Vancouver, Surrey, Burnaby et Victoria.",
        },
        keywords: {
          primary: "recyclage électronique Colombie-Britannique",
          secondary: ["recyclage électronique entreprise Vancouver"],
          intent: "local",
        },
      },
    },
  },
];
