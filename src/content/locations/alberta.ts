import type { CityEntry } from "@/content/types";

/** Alberta (brief 1 phase 6 priority). Service coordinated from Longueuil. */
export const ALBERTA_CITIES: CityEntry[] = [
  {
    slug: "calgary",
    province: "AB",
    tier: "national",
    lat: 51.0447,
    lng: -114.0719,
    nearby: ["airdrie", "red-deer", "lethbridge"],
    communities: ["Cochrane", "Okotoks", "Chestermere", "Strathmore", "High River", "Balzac"],
    copy: {
      en: {
        h1: "Electronics recycling in Calgary, Alberta",
        intro: [
          "Suntech Recycle provides commercial electronics recycling, computer and laptop recycling, IT asset disposition, secure data destruction and electronic scrap purchasing for businesses and institutions in Calgary.",
          "We do not have an office in Calgary. Service is coordinated from our certified facility in Longueuil, Quebec: larger volumes are collected by scheduled freight, and smaller lots, including hard drives, can be shipped securely.",
        ],
        context: {
          title: "Head offices, energy and a growing tech sector",
          body: "Calgary is home to many corporate head offices, particularly in energy, along with financial services, transportation and a fast-growing technology sector. Downtown office consolidations, server room retirements and laptop refreshes all produce equipment that needs documented data destruction and responsible recycling.",
        },
        faqs: [
          { q: "Where can I recycle a laptop in Calgary?", a: "Residents can drop off household electronics at Alberta Recycling Management Authority (ARMA) depots. Businesses that need documented data destruction, collection of larger volumes or payment for eligible scrap can work with Suntech, coordinated from our facility in Longueuil." },
          { q: "Does Suntech offer computer recycling for Calgary businesses?", a: "Yes. We arrange scheduled freight collection for larger quantities of computers, laptops and IT equipment, and secure shipping for smaller lots." },
          { q: "Do you have a location in Calgary?", a: "No. Suntech has one facility, in Longueuil, Quebec. We coordinate logistics for Calgary businesses from there." },
          { q: "Can Calgary companies get a certificate of destruction for hard drives?", a: "Yes. Drives are destroyed through our documented data security process, and a certificate of destruction for hard drives is provided at no charge." },
          { q: "What IT equipment can Calgary businesses recycle?", a: "Computers, laptops, servers, storage, networking equipment, phones, printers, cables and power supplies. Batteries and CRT displays are reviewed separately." },
          { q: "Do you buy electronic scrap from Calgary?", a: "Yes. We quote on eligible scrap such as boards, memory and processors, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Computer & Electronics Recycling in Calgary | Suntech Recycle",
          description: "Commercial electronics and computer recycling, ITAD and secure data destruction for Calgary businesses. Freight collection and secure shipping from Longueuil.",
        },
        keywords: {
          primary: "computer recycling Calgary",
          secondary: ["electronics recycling Calgary", "where to recycle a laptop in Calgary", "IT equipment recycling Calgary", "data destruction Calgary"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Calgary, en Alberta",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs et de portables, la disposition des actifs TI, la destruction sécurisée des données et l’achat de rebuts électroniques aux entreprises et aux institutions de Calgary.",
          "Nous n’avons pas de bureau à Calgary. Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec : les volumes importants sont collectés par transporteur à des dates planifiées, et les petits lots, y compris les disques durs, peuvent être expédiés de façon sécurisée.",
        ],
        context: {
          title: "Sièges sociaux, énergie et secteur techno en croissance",
          body: "Calgary accueille de nombreux sièges sociaux, notamment dans le secteur de l’énergie, ainsi que des services financiers, des entreprises de transport et un secteur technologique en forte croissance. Les regroupements de bureaux au centre-ville, le retrait de salles de serveurs et les renouvellements de portables produisent tous de l’équipement qui exige une destruction documentée des données et un recyclage responsable.",
        },
        faqs: [
          { q: "Où recycler un portable à Calgary?", a: "Les résidents peuvent déposer leur électronique dans les dépôts de l’Alberta Recycling Management Authority (ARMA). Les entreprises qui ont besoin d’une destruction documentée des données, d’une collecte de volumes importants ou d’un paiement pour leurs rebuts admissibles peuvent faire appel à Suntech, depuis notre usine de Longueuil." },
          { q: "Suntech offre-t-elle le recyclage d’ordinateurs aux entreprises de Calgary?", a: "Oui. Nous organisons une collecte planifiée par transporteur pour les grandes quantités d’ordinateurs, de portables et d’équipement informatique, et l’expédition sécurisée des petits lots." },
          { q: "Avez-vous un emplacement à Calgary?", a: "Non. Suntech exploite une seule usine, à Longueuil, au Québec. C’est de là que nous coordonnons la logistique pour les entreprises de Calgary." },
          { q: "Les entreprises de Calgary peuvent-elles obtenir un certificat de destruction pour leurs disques durs?", a: "Oui. Les disques sont détruits selon notre processus documenté de sécurité des données, et un certificat de destruction pour les disques durs est fourni gratuitement." },
          { q: "Quel équipement informatique les entreprises de Calgary peuvent-elles recycler?", a: "Les ordinateurs, portables, serveurs, systèmes de stockage, équipements réseau, téléphones, imprimantes, câbles et blocs d’alimentation. Les batteries et les écrans cathodiques sont évalués séparément." },
          { q: "Achetez-vous des rebuts électroniques de Calgary?", a: "Oui. Nous faisons des soumissions pour les rebuts admissibles comme les cartes, la mémoire et les processeurs, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique à Calgary | Suntech Recycle",
          description: "Recyclage électronique et informatique commercial, ITAD et destruction sécurisée des données pour les entreprises de Calgary. Collecte par transporteur.",
        },
        keywords: {
          primary: "recyclage d’ordinateurs Calgary",
          secondary: ["recyclage électronique Calgary", "où recycler un portable à Calgary"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "edmonton",
    province: "AB",
    tier: "national",
    lat: 53.5461,
    lng: -113.4938,
    nearby: ["st-albert", "sherwood-park", "leduc", "nisku", "beaumont"],
    communities: ["Spruce Grove", "Fort Saskatchewan", "Stony Plain", "Acheson", "Devon"],
    copy: {
      en: {
        h1: "Electronics recycling in Edmonton, Alberta",
        intro: [
          "Suntech Recycle offers commercial electronics recycling, computer recycling, laptop recycling, server recycling and IT equipment collection for organizations in Edmonton and surrounding communities.",
          "Service is coordinated from our certified facility in Longueuil, Quebec. We arrange scheduled freight collection for larger volumes and secure shipping for smaller lots; we do not have an office in Edmonton.",
        ],
        context: {
          title: "Government, health, education and industry",
          body: "Edmonton is Alberta’s capital, with a large public sector, major hospitals and the University of Alberta, surrounded by one of Canada’s most important industrial regions, from Nisku and Leduc to Alberta’s Industrial Heartland northeast of the city. That combination generates office IT, clinical equipment, servers and industrial electronic scrap.",
        },
        faqs: [
          { q: "Where can I recycle a MacBook in Edmonton?", a: "Households can use ARMA electronics recycling depots. Businesses with MacBooks to retire can work with Suntech: we plan the data destruction method for their soldered storage and arrange freight or secure shipping from Edmonton." },
          { q: "Does Suntech serve Edmonton businesses?", a: "Yes. We coordinate freight collection and secure shipping for Edmonton organizations from our facility in Longueuil, Quebec." },
          { q: "Do you serve St. Albert, Sherwood Park, Leduc, Nisku and Beaumont?", a: "Yes. Businesses across the Edmonton region can be served, and collections in several nearby communities can be planned together." },
          { q: "Can public organizations in Edmonton get documentation?", a: "Yes. We provide documentation of equipment received and processed, and a certificate of destruction for hard drives." },
          { q: "Do you recycle servers from Edmonton?", a: "Yes. Servers, storage and networking equipment are accepted, with drives handled through our data destruction process. Palletized loads are collected by freight." },
          { q: "Is there an Edmonton drop-off location?", a: "No. Suntech has no drop-off location in Edmonton. Equipment is collected by arranged freight or shipped to our Longueuil facility." },
        ],
        seo: {
          title: "Electronics & Computer Recycling in Edmonton | Suntech Recycle",
          description: "Commercial electronics, computer, laptop and server recycling with secure data destruction for Edmonton organizations. Freight collection from Longueuil.",
        },
        keywords: {
          primary: "electronics recycling Edmonton",
          secondary: ["computer recycling Edmonton", "laptop recycling Edmonton", "where to recycle a MacBook in Edmonton", "server recycling Edmonton"],
          intent: "local",
        },
      },
      fr: {
        h1: "Recyclage électronique à Edmonton, en Alberta",
        intro: [
          "Suntech Recycle offre le recyclage électronique commercial, le recyclage d’ordinateurs, de portables et de serveurs ainsi que la collecte d’équipement informatique aux organisations d’Edmonton et des environs.",
          "Le service est coordonné depuis notre usine certifiée de Longueuil, au Québec. Nous organisons une collecte planifiée par transporteur pour les volumes importants et l’expédition sécurisée des petits lots; nous n’avons pas de bureau à Edmonton.",
        ],
        context: {
          title: "Gouvernement, santé, éducation et industrie",
          body: "Edmonton est la capitale de l’Alberta, avec un important secteur public, de grands hôpitaux et l’Université de l’Alberta, au cœur de l’une des régions industrielles les plus importantes du Canada, de Nisku et Leduc jusqu’au cœur industriel de l’Alberta, au nord-est de la ville. Cette combinaison produit de l’informatique de bureau, de l’équipement clinique, des serveurs et des rebuts électroniques industriels.",
        },
        faqs: [
          { q: "Où recycler un MacBook à Edmonton?", a: "Les ménages peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Les entreprises qui ont des MacBook à retirer peuvent faire appel à Suntech : nous planifions la méthode de destruction des données de leur stockage soudé et organisons le transport ou l’expédition sécurisée depuis Edmonton." },
          { q: "Suntech sert-elle les entreprises d’Edmonton?", a: "Oui. Nous coordonnons la collecte par transporteur et l’expédition sécurisée pour les organisations d’Edmonton depuis notre usine de Longueuil, au Québec." },
          { q: "Servez-vous St. Albert, Sherwood Park, Leduc, Nisku et Beaumont?", a: "Oui. Les entreprises de toute la région d’Edmonton peuvent être servies, et les collectes dans plusieurs communautés voisines peuvent être planifiées ensemble." },
          { q: "Les organismes publics d’Edmonton peuvent-ils obtenir une documentation?", a: "Oui. Nous fournissons la documentation de l’équipement reçu et traité, ainsi qu’un certificat de destruction pour les disques durs." },
          { q: "Recyclez-vous les serveurs d’Edmonton?", a: "Oui. Les serveurs, le stockage et l’équipement réseau sont acceptés, et les disques suivent notre processus de destruction des données. Les chargements sur palettes sont collectés par transporteur." },
          { q: "Y a-t-il un point de dépôt à Edmonton?", a: "Non. Suntech n’a pas de point de dépôt à Edmonton. L’équipement est collecté par un transporteur ou expédié à notre usine de Longueuil." },
        ],
        seo: {
          title: "Recyclage électronique à Edmonton | Suntech Recycle",
          description: "Recyclage commercial d’électronique, d’ordinateurs, de portables et de serveurs avec destruction sécurisée des données pour les organisations d’Edmonton.",
        },
        keywords: {
          primary: "recyclage électronique Edmonton",
          secondary: ["recyclage ordinateur Edmonton", "recyclage portable Edmonton"],
          intent: "local",
        },
      },
    },
  },
  {
    slug: "red-deer",
    province: "AB",
    tier: "national",
    lat: 52.2681,
    lng: -113.8112,
    nearby: ["calgary", "edmonton"],
    communities: ["Sylvan Lake", "Lacombe", "Blackfalds", "Innisfail", "Penhold"],
    copy: {
      en: {
        h1: "Electronics recycling in Red Deer",
        intro: [
          "Suntech Recycle serves businesses, oilfield service companies, schools and healthcare organizations in Red Deer and central Alberta with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Central Alberta’s service hub",
          body: "Halfway between Calgary and Edmonton on the QEII corridor, Red Deer serves as a regional centre for energy services, agriculture, health care and education. Field offices and service companies here retire rugged laptops, tablets and radios alongside standard office IT.",
        },
        faqs: [
          { q: "Does Suntech serve Red Deer?", a: "Yes. We coordinate freight collection and secure shipping for Red Deer businesses from our Longueuil facility. We have no office in Red Deer." },
          { q: "Do you recycle rugged laptops and field tablets?", a: "Yes. Rugged laptops, tablets and field devices are accepted, with their storage handled securely. Declare any loose batteries." },
          { q: "Can collections in Red Deer be combined with Calgary or Edmonton?", a: "Often, yes. Freight from central Alberta can be planned together with nearby collections when the timing works." },
          { q: "Where can Red Deer residents recycle electronics?", a: "Residents can use ARMA electronics recycling depots. Our service is designed for organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Red Deer, Alberta | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Red Deer and central Alberta businesses, coordinated from Longueuil, Quebec.",
        },
        keywords: { primary: "electronics recycling Red Deer", secondary: ["computer recycling Red Deer", "IT disposal central Alberta"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Red Deer",
        intro: [
          "Suntech Recycle offre aux entreprises, aux sociétés de services pétroliers, aux écoles et aux établissements de santé de Red Deer et du centre de l’Alberta le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les volumes importants et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "Le pôle de services du centre de l’Alberta",
          body: "À mi-chemin entre Calgary et Edmonton, le long du corridor de la QEII, Red Deer est un centre régional pour les services énergétiques, l’agriculture, la santé et l’éducation. Les bureaux de terrain et les entreprises de services y retirent des portables robustes, des tablettes et des radios en plus de l’informatique de bureau courante.",
        },
        faqs: [
          { q: "Suntech sert-elle Red Deer?", a: "Oui. Nous coordonnons la collecte par transporteur et l’expédition sécurisée pour les entreprises de Red Deer depuis notre usine de Longueuil. Nous n’avons pas de bureau à Red Deer." },
          { q: "Recyclez-vous les portables robustes et les tablettes de terrain?", a: "Oui. Les portables robustes, les tablettes et les appareils de terrain sont acceptés, avec un traitement sécurisé de leur stockage. Déclarez les batteries en vrac." },
          { q: "Les collectes à Red Deer peuvent-elles être jumelées à celles de Calgary ou d’Edmonton?", a: "Souvent, oui. Le transport depuis le centre de l’Alberta peut être planifié avec des collectes voisines lorsque le calendrier le permet." },
          { q: "Où les résidents de Red Deer peuvent-ils recycler leur électronique?", a: "Les résidents peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Notre service s’adresse aux organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Red Deer (Alberta) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entreprises de Red Deer et du centre de l’Alberta, coordonnés depuis Longueuil.",
        },
        keywords: { primary: "recyclage électronique Red Deer", secondary: ["recyclage ordinateur Red Deer"], intent: "local" },
      },
    },
  },
  {
    slug: "lethbridge",
    province: "AB",
    tier: "national",
    lat: 49.6956,
    lng: -112.8451,
    nearby: ["calgary"],
    communities: ["Coaldale", "Taber", "Raymond", "Fort Macleod", "Picture Butte"],
    copy: {
      en: {
        h1: "Electronics recycling in Lethbridge",
        intro: [
          "Suntech Recycle helps businesses, food processors, post-secondary institutions and public organizations in Lethbridge and southern Alberta recycle retired electronics and destroy the data on them.",
          "Service is coordinated from our Longueuil, Quebec facility, with freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Agri-food and education in southern Alberta",
          body: "Lethbridge is the commercial centre of southern Alberta, with a strong agri-food processing sector, a university and a polytechnic, and a regional hospital. Plants retire control and office electronics, while campuses retire computer labs and research equipment.",
        },
        faqs: [
          { q: "Does Suntech serve Lethbridge?", a: "Yes, through freight collection and secure shipping coordinated from our facility in Longueuil. We have no office in Lethbridge." },
          { q: "Can food processing plants recycle electronics with you?", a: "Yes. Office IT, control electronics and cable from plants can be recycled, and eligible scrap can be purchased." },
          { q: "Do you serve Taber and Coaldale?", a: "Yes. Businesses across southern Alberta can arrange service; tell us the location and volume." },
          { q: "How do residents recycle electronics in Lethbridge?", a: "Residents can use ARMA electronics recycling depots. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Lethbridge, Alberta | Suntech Recycle",
          description: "Electronics recycling and data destruction for Lethbridge and southern Alberta businesses, processors and institutions, coordinated from Longueuil, Quebec.",
        },
        keywords: { primary: "electronics recycling Lethbridge", secondary: ["computer recycling Lethbridge", "e-waste southern Alberta business"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Lethbridge",
        intro: [
          "Suntech Recycle aide les entreprises, les transformateurs alimentaires, les établissements postsecondaires et les organismes publics de Lethbridge et du sud de l’Alberta à recycler leur électronique retirée et à en détruire les données.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, avec collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Agroalimentaire et éducation dans le sud de l’Alberta",
          body: "Lethbridge est le centre commercial du sud de l’Alberta, avec un solide secteur de transformation agroalimentaire, une université, une école polytechnique et un hôpital régional. Les usines y retirent de l’électronique de commande et de bureau, et les campus, des laboratoires informatiques et de l’équipement de recherche.",
        },
        faqs: [
          { q: "Suntech sert-elle Lethbridge?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Lethbridge." },
          { q: "Les usines de transformation alimentaire peuvent-elles recycler leur électronique avec vous?", a: "Oui. L’informatique de bureau, l’électronique de commande et les câbles des usines peuvent être recyclés, et les rebuts admissibles peuvent être achetés." },
          { q: "Servez-vous Taber et Coaldale?", a: "Oui. Les entreprises de tout le sud de l’Alberta peuvent organiser le service; indiquez-nous l’emplacement et le volume." },
          { q: "Comment les résidents recyclent-ils leur électronique à Lethbridge?", a: "Les résidents peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Lethbridge (Alberta) | Suntech Recycle",
          description: "Recyclage électronique et destruction de données pour les entreprises, transformateurs et institutions de Lethbridge et du sud de l’Alberta.",
        },
        keywords: { primary: "recyclage électronique Lethbridge", secondary: ["recyclage ordinateur Lethbridge"], intent: "local" },
      },
    },
  },
  {
    slug: "airdrie",
    province: "AB",
    tier: "national",
    lat: 51.2917,
    lng: -114.0144,
    nearby: ["calgary"],
    communities: ["Balzac", "Crossfield", "Carstairs", "Cochrane"],
    copy: {
      en: {
        h1: "Electronics recycling in Airdrie",
        intro: [
          "Suntech Recycle serves businesses in Airdrie, from warehouses and distribution centres to offices and schools, with electronics recycling, secure data destruction and electronic scrap purchasing.",
          "Airdrie service is coordinated from our Longueuil, Quebec facility and can often be planned together with collections in Calgary.",
        ],
        context: {
          title: "Logistics just north of Calgary",
          body: "Airdrie sits on the QEII Highway just north of Calgary and has grown quickly as a home for logistics, distribution and light industrial businesses. Warehouses retire handheld scanners, label printers, terminals and network equipment, often in large batches.",
        },
        faqs: [
          { q: "Does Suntech serve Airdrie?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Airdrie." },
          { q: "Do you recycle warehouse scanners and label printers?", a: "Yes. Handheld scanners, terminals, label printers and network gear are accepted. Declare loose batteries before collection." },
          { q: "Can Airdrie collections be combined with Calgary?", a: "Often, yes, when the timing and volumes allow." },
          { q: "Do you buy electronic scrap from Airdrie businesses?", a: "Yes. Eligible scrap is quoted per lot, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics Recycling in Airdrie, Alberta | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Airdrie warehouses, distribution centres and offices, coordinated from Longueuil.",
        },
        keywords: { primary: "electronics recycling Airdrie", secondary: ["warehouse electronics recycling Airdrie", "computer recycling Airdrie"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Airdrie",
        intro: [
          "Suntech Recycle offre aux entreprises d’Airdrie, des entrepôts et centres de distribution aux bureaux et aux écoles, le recyclage électronique, la destruction sécurisée des données et l’achat de rebuts électroniques.",
          "Le service à Airdrie est coordonné depuis notre usine de Longueuil, au Québec, et peut souvent être planifié avec des collectes à Calgary.",
        ],
        context: {
          title: "La logistique juste au nord de Calgary",
          body: "Airdrie se trouve sur l’autoroute QEII, juste au nord de Calgary, et a connu une croissance rapide comme pôle de logistique, de distribution et d’industrie légère. Les entrepôts y retirent des lecteurs portatifs, des imprimantes d’étiquettes, des terminaux et de l’équipement réseau, souvent en grands lots.",
        },
        faqs: [
          { q: "Suntech sert-elle Airdrie?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Airdrie." },
          { q: "Recyclez-vous les lecteurs d’entrepôt et les imprimantes d’étiquettes?", a: "Oui. Les lecteurs portatifs, les terminaux, les imprimantes d’étiquettes et l’équipement réseau sont acceptés. Déclarez les batteries en vrac avant la collecte." },
          { q: "Les collectes à Airdrie peuvent-elles être jumelées à celles de Calgary?", a: "Souvent, oui, lorsque le calendrier et les volumes le permettent." },
          { q: "Achetez-vous les rebuts électroniques des entreprises d’Airdrie?", a: "Oui. Les rebuts admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique à Airdrie (Alberta) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entrepôts, centres de distribution et bureaux d’Airdrie, coordonnés depuis Longueuil.",
        },
        keywords: { primary: "recyclage électronique Airdrie", secondary: ["recyclage électronique entrepôt Airdrie"], intent: "local" },
      },
    },
  },
  {
    slug: "st-albert",
    province: "AB",
    tier: "national",
    lat: 53.6305,
    lng: -113.6256,
    nearby: ["edmonton", "sherwood-park"],
    communities: ["Morinville", "Spruce Grove", "Gibbons", "Sturgeon County"],
    copy: {
      en: {
        h1: "Electronics recycling in St. Albert",
        intro: [
          "Suntech Recycle serves offices, professional practices, schools and businesses in St. Albert with electronics recycling, data destruction and electronic scrap purchasing.",
          "St. Albert is served from our Longueuil, Quebec facility as part of our Edmonton-region logistics: freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Professional offices and business parks",
          body: "Northwest of Edmonton, St. Albert combines a large residential community with business parks, professional offices, clinics and schools. Most retired equipment here comes from office refreshes and small server closets, where secure data destruction is the main concern.",
        },
        faqs: [
          { q: "Does Suntech serve St. Albert?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility, often together with other Edmonton-region collections." },
          { q: "Can professional offices get documentation of data destruction?", a: "Yes. Law, accounting and medical offices receive documentation of destruction, including a certificate of destruction for hard drives." },
          { q: "Is there a minimum quantity?", a: "Collection is free for businesses with 12 or more items and is arranged by freight. Smaller lots can be shipped to our facility in Longueuil; tell us what you have and we confirm the best option." },
          { q: "Where do St. Albert residents recycle electronics?", a: "Residents can use ARMA electronics recycling depots. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in St. Albert, Alberta | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for St. Albert offices, clinics, schools and businesses, coordinated from Longueuil, Quebec.",
        },
        keywords: { primary: "electronics recycling St. Albert", secondary: ["computer recycling St. Albert", "data destruction St. Albert"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à St. Albert",
        intro: [
          "Suntech Recycle offre aux bureaux, aux cabinets de professionnels, aux écoles et aux entreprises de St. Albert le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "St. Albert est servie depuis notre usine de Longueuil, au Québec, dans le cadre de notre logistique pour la région d’Edmonton : collecte par transporteur pour les volumes importants et expédition sécurisée des petits lots.",
        ],
        context: {
          title: "Bureaux de professionnels et parcs d’affaires",
          body: "Au nord-ouest d’Edmonton, St. Albert combine une grande communauté résidentielle avec des parcs d’affaires, des bureaux de professionnels, des cliniques et des écoles. La plupart de l’équipement retiré provient de renouvellements de bureaux et de petits placards de serveurs, où la destruction sécurisée des données est la principale préoccupation.",
        },
        faqs: [
          { q: "Suntech sert-elle St. Albert?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil, souvent avec d’autres collectes de la région d’Edmonton." },
          { q: "Les bureaux de professionnels peuvent-ils obtenir une preuve de destruction des données?", a: "Oui. Les cabinets juridiques, comptables et médicaux reçoivent une preuve de destruction, dont un certificat de destruction pour les disques durs." },
          { q: "Y a-t-il une quantité minimale?", a: "La collecte est gratuite pour les entreprises à partir de 12 articles et elle est organisée par transporteur. Les plus petits lots peuvent être expédiés à notre usine de Longueuil; dites-nous ce que vous avez et nous confirmons la meilleure option." },
          { q: "Où les résidents de St. Albert recyclent-ils leur électronique?", a: "Les résidents peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à St. Albert (Alberta) | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les bureaux, cliniques, écoles et entreprises de St. Albert, coordonnés depuis Longueuil.",
        },
        keywords: { primary: "recyclage électronique St. Albert", secondary: ["destruction de données St. Albert"], intent: "local" },
      },
    },
  },
  {
    slug: "sherwood-park",
    province: "AB",
    tier: "national",
    lat: 53.5413,
    lng: -113.2958,
    nearby: ["edmonton", "st-albert", "beaumont"],
    communities: ["Strathcona County", "Fort Saskatchewan", "Ardrossan", "Josephburg"],
    copy: {
      en: {
        h1: "Electronics recycling in Sherwood Park",
        intro: [
          "Suntech Recycle serves industrial, commercial and institutional organizations in Sherwood Park and Strathcona County with electronics recycling, secure data destruction and electronic scrap purchasing.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for larger volumes and secure shipping for smaller lots.",
        ],
        context: {
          title: "Gateway to Alberta’s Industrial Heartland",
          body: "Sherwood Park is the urban centre of Strathcona County, next to Alberta’s Industrial Heartland and its refineries and petrochemical plants. Industrial sites retire control room computers, instrumentation electronics, radios and cable, alongside the office IT of the businesses that serve them.",
        },
        faqs: [
          { q: "Does Suntech serve Sherwood Park and Strathcona County?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Sherwood Park." },
          { q: "Do you take electronics from industrial sites?", a: "Yes. Control room computers, instrumentation electronics, radios and cable are accepted. Describe specialized or regulated equipment in advance." },
          { q: "Can you collect from Fort Saskatchewan as well?", a: "Yes. Collections across the Heartland region can be planned together." },
          { q: "Do you buy industrial electronic scrap?", a: "Eligible boards, components and cable are quoted per lot, and collection is free for businesses with 12 or more items." },
        ],
        seo: {
          title: "Electronics Recycling in Sherwood Park, Alberta | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Sherwood Park, Strathcona County and Industrial Heartland organizations.",
        },
        keywords: { primary: "electronics recycling Sherwood Park", secondary: ["industrial electronics recycling Strathcona County"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Sherwood Park",
        intro: [
          "Suntech Recycle offre aux organisations industrielles, commerciales et institutionnelles de Sherwood Park et du comté de Strathcona le recyclage électronique, la destruction sécurisée des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les volumes importants et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "La porte d’entrée du cœur industriel de l’Alberta",
          body: "Sherwood Park est le centre urbain du comté de Strathcona, à côté du cœur industriel de l’Alberta, avec ses raffineries et ses usines pétrochimiques. Les sites industriels y retirent des ordinateurs de salles de commande, de l’électronique d’instrumentation, des radios et des câbles, en plus de l’informatique de bureau des entreprises qui les servent.",
        },
        faqs: [
          { q: "Suntech sert-elle Sherwood Park et le comté de Strathcona?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Sherwood Park." },
          { q: "Prenez-vous l’électronique des sites industriels?", a: "Oui. Les ordinateurs de salles de commande, l’électronique d’instrumentation, les radios et les câbles sont acceptés. Décrivez à l’avance l’équipement spécialisé ou réglementé." },
          { q: "Pouvez-vous aussi collecter à Fort Saskatchewan?", a: "Oui. Les collectes dans la région du cœur industriel peuvent être planifiées ensemble." },
          { q: "Achetez-vous les rebuts électroniques industriels?", a: "Les cartes, les composants et les câbles admissibles font l’objet d’une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
        ],
        seo: {
          title: "Recyclage électronique à Sherwood Park (Alberta) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les organisations de Sherwood Park et du comté de Strathcona, en Alberta.",
        },
        keywords: { primary: "recyclage électronique Sherwood Park", secondary: ["recyclage électronique industriel Strathcona"], intent: "local" },
      },
    },
  },
  {
    slug: "leduc",
    province: "AB",
    tier: "national",
    lat: 53.2594,
    lng: -113.5492,
    nearby: ["nisku", "beaumont", "edmonton"],
    communities: ["Leduc County", "Devon", "Calmar", "New Sarepta"],
    copy: {
      en: {
        h1: "Electronics recycling in Leduc",
        intro: [
          "Suntech Recycle serves businesses in Leduc and Leduc County, including logistics, aviation-related and industrial companies, with electronics recycling, data destruction and electronic scrap purchasing.",
          "Service is coordinated from our Longueuil, Quebec facility and is often planned together with collections in Nisku and Edmonton.",
        ],
        context: {
          title: "Airport, logistics and business parks",
          body: "Leduc sits beside Edmonton International Airport, in Leduc County, and its business parks host logistics, aviation services, manufacturing and energy companies. Their retired equipment ranges from office IT and warehouse electronics to industrial control boards and cable.",
        },
        faqs: [
          { q: "Does Suntech serve Leduc?", a: "Yes, through freight collection and secure shipping coordinated from our Longueuil facility. We have no office in Leduc." },
          { q: "Can Leduc collections be combined with Nisku?", a: "Yes. Leduc and Nisku are next to each other, and collections are often planned together." },
          { q: "Do you take electronics from logistics and aviation businesses?", a: "Yes. Office and warehouse electronics are accepted. Describe specialized avionics or regulated equipment in advance so we can confirm." },
          { q: "Where can Leduc residents recycle electronics?", a: "Residents can use ARMA electronics recycling depots. Our service is designed for organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Leduc, Alberta | Suntech Recycle",
          description: "Electronics recycling, data destruction and e-scrap purchasing for Leduc and Leduc County businesses near Edmonton International Airport.",
        },
        keywords: { primary: "electronics recycling Leduc", secondary: ["computer recycling Leduc", "IT disposal Leduc County"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Leduc",
        intro: [
          "Suntech Recycle offre aux entreprises de Leduc et du comté de Leduc, notamment des secteurs de la logistique, de l’aviation et de l’industrie, le recyclage électronique, la destruction des données et l’achat de rebuts électroniques.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, et souvent planifié avec des collectes à Nisku et à Edmonton.",
        ],
        context: {
          title: "Aéroport, logistique et parcs d’affaires",
          body: "Leduc se trouve à côté de l’aéroport international d’Edmonton, dans le comté de Leduc, et ses parcs d’affaires accueillent des entreprises de logistique, de services aéronautiques, de fabrication et d’énergie. Leur équipement retiré va de l’informatique de bureau et de l’électronique d’entrepôt aux cartes de commande industrielle et aux câbles.",
        },
        faqs: [
          { q: "Suntech sert-elle Leduc?", a: "Oui, par collecte par transporteur et expédition sécurisée coordonnées depuis notre usine de Longueuil. Nous n’avons pas de bureau à Leduc." },
          { q: "Les collectes à Leduc peuvent-elles être jumelées à celles de Nisku?", a: "Oui. Leduc et Nisku sont voisines, et les collectes sont souvent planifiées ensemble." },
          { q: "Prenez-vous l’électronique des entreprises de logistique et d’aviation?", a: "Oui. L’électronique de bureau et d’entrepôt est acceptée. Décrivez à l’avance l’avionique spécialisée ou l’équipement réglementé pour que nous confirmions." },
          { q: "Où les résidents de Leduc peuvent-ils recycler leur électronique?", a: "Les résidents peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Notre service s’adresse aux organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Leduc (Alberta) | Suntech Recycle",
          description: "Recyclage électronique, destruction de données et achat de rebuts pour les entreprises de Leduc et du comté de Leduc, près de l’aéroport d’Edmonton.",
        },
        keywords: { primary: "recyclage électronique Leduc", secondary: ["recyclage ordinateur Leduc"], intent: "local" },
      },
    },
  },
  {
    slug: "nisku",
    province: "AB",
    tier: "national",
    lat: 53.3367,
    lng: -113.53,
    nearby: ["leduc", "beaumont", "edmonton"],
    communities: ["Leduc County", "Devon", "Edmonton International Airport area"],
    copy: {
      en: {
        h1: "Electronics recycling in Nisku",
        intro: [
          "Suntech Recycle serves energy, oilfield service, manufacturing and logistics companies in the Nisku business park with electronics recycling, data destruction and the purchase of eligible industrial electronic scrap.",
          "Service is coordinated from our facility in Longueuil, Quebec, through freight collection for palletized loads and secure shipping for smaller lots.",
        ],
        context: {
          title: "One of Alberta’s major industrial parks",
          body: "Nisku’s business park in Leduc County, next to Edmonton International Airport, is a major base for energy services, fabrication, equipment manufacturing and logistics. Yards and shops here retire control electronics, instrumentation, rugged field devices, radios and large quantities of cable alongside office IT.",
        },
        faqs: [
          { q: "Do you collect electronic scrap from Nisku industrial sites?", a: "Yes. We arrange freight collection for palletized loads of electronics and eligible scrap from Nisku shops and yards. We have no office in Nisku." },
          { q: "Do you buy industrial control boards and cable?", a: "Eligible boards, components and cable are purchased as scrap, quoted per lot with freight considered." },
          { q: "Can you handle rugged field devices and radios?", a: "Yes. Field laptops, tablets and radios are accepted, with storage handled securely. Declare loose batteries before shipping." },
          { q: "Can Nisku collections include sites in Leduc and Edmonton?", a: "Yes. Collections across the Edmonton region can be planned together." },
        ],
        seo: {
          title: "Electronics & E-Scrap Recycling in Nisku | Suntech Recycle",
          description: "Electronics recycling and industrial e-scrap purchasing for Nisku energy, fabrication and logistics companies. Freight collection coordinated from Longueuil.",
        },
        keywords: { primary: "electronics recycling Nisku", secondary: ["industrial e-scrap Nisku", "oilfield electronics recycling Alberta"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Nisku",
        intro: [
          "Suntech Recycle offre aux entreprises d’énergie, de services pétroliers, de fabrication et de logistique du parc d’affaires de Nisku le recyclage électronique, la destruction des données et l’achat de rebuts électroniques industriels admissibles.",
          "Le service est coordonné depuis notre usine de Longueuil, au Québec, par collecte par transporteur pour les chargements sur palettes et par expédition sécurisée pour les petits lots.",
        ],
        context: {
          title: "L’un des grands parcs industriels de l’Alberta",
          body: "Le parc d’affaires de Nisku, dans le comté de Leduc, à côté de l’aéroport international d’Edmonton, est un grand pôle de services énergétiques, de fabrication métallique, de construction d’équipement et de logistique. Les cours et les ateliers y retirent de l’électronique de commande, de l’instrumentation, des appareils de terrain robustes, des radios et de grandes quantités de câbles, en plus de l’informatique de bureau.",
        },
        faqs: [
          { q: "Collectez-vous les rebuts électroniques des sites industriels de Nisku?", a: "Oui. Nous organisons la collecte par transporteur des chargements sur palettes d’électronique et de rebuts admissibles provenant des ateliers et des cours de Nisku. Nous n’avons pas de bureau à Nisku." },
          { q: "Achetez-vous les cartes de commande industrielle et les câbles?", a: "Les cartes, les composants et les câbles admissibles sont achetés comme rebuts, avec une soumission par lot, et la collecte est gratuite pour les entreprises à partir de 12 articles." },
          { q: "Pouvez-vous traiter les appareils de terrain robustes et les radios?", a: "Oui. Les portables, tablettes et radios de terrain sont acceptés, avec un traitement sécurisé du stockage. Déclarez les batteries en vrac avant l’envoi." },
          { q: "Les collectes à Nisku peuvent-elles inclure des sites à Leduc et à Edmonton?", a: "Oui. Les collectes de la région d’Edmonton peuvent être planifiées ensemble." },
        ],
        seo: {
          title: "Recyclage électronique à Nisku (Alberta) | Suntech Recycle",
          description: "Recyclage électronique et achat de rebuts électroniques industriels pour les entreprises d’énergie, de fabrication et de logistique de Nisku.",
        },
        keywords: { primary: "recyclage électronique Nisku", secondary: ["rebuts électroniques industriels Nisku"], intent: "local" },
      },
    },
  },
  {
    slug: "beaumont",
    province: "AB",
    tier: "national",
    lat: 53.3572,
    lng: -113.4147,
    nearby: ["leduc", "nisku", "edmonton", "sherwood-park"],
    communities: ["Leduc County", "Devon", "New Sarepta"],
    copy: {
      en: {
        h1: "Electronics recycling in Beaumont",
        intro: [
          "Suntech Recycle serves small businesses, professional offices, schools and municipal facilities in Beaumont with electronics recycling and secure data destruction.",
          "Beaumont is served from our Longueuil, Quebec facility as part of our Edmonton-region logistics. Smaller quantities are usually shipped securely, and larger ones are collected by freight together with nearby collections.",
        ],
        context: {
          title: "A growing community southeast of Edmonton",
          body: "Beaumont is a fast-growing, largely residential city between Edmonton and Nisku. Its businesses are mostly offices, retail, trades and home-based companies, for which the main need is to retire a few computers and drives at a time securely.",
        },
        faqs: [
          { q: "Does Suntech serve businesses in Beaumont?", a: "Yes. Smaller quantities can be shipped securely, and larger quantities can be collected by freight with other Edmonton-region collections." },
          { q: "Can a small office recycle just a few computers?", a: "Yes. For a few devices, secure shipping is usually simplest. Tell us what you have and we will explain the options." },
          { q: "Will I get documentation for destroyed drives?", a: "Yes. A certificate of destruction for hard drives is provided at no charge." },
          { q: "Where do Beaumont residents recycle electronics?", a: "Residents can use ARMA electronics recycling depots. Suntech serves organizations." },
        ],
        seo: {
          title: "Electronics Recycling in Beaumont, Alberta | Suntech Recycle",
          description: "Electronics recycling and secure data destruction for Beaumont businesses, offices and schools, with secure shipping or Edmonton-region freight collection.",
        },
        keywords: { primary: "electronics recycling Beaumont Alberta", secondary: ["computer recycling Beaumont"], intent: "local" },
      },
      fr: {
        h1: "Recyclage électronique à Beaumont",
        intro: [
          "Suntech Recycle offre aux petites entreprises, aux bureaux de professionnels, aux écoles et aux installations municipales de Beaumont le recyclage électronique et la destruction sécurisée des données.",
          "Beaumont est servie depuis notre usine de Longueuil, au Québec, dans le cadre de notre logistique pour la région d’Edmonton. Les petites quantités sont généralement expédiées de façon sécurisée, et les plus grandes sont collectées par transporteur avec des collectes voisines.",
        ],
        context: {
          title: "Une communauté en croissance au sud-est d’Edmonton",
          body: "Beaumont est une ville en forte croissance, surtout résidentielle, située entre Edmonton et Nisku. Ses entreprises sont surtout des bureaux, des commerces, des métiers et des entreprises à domicile, dont le principal besoin est de retirer quelques ordinateurs et disques à la fois, de façon sécurisée.",
        },
        faqs: [
          { q: "Suntech sert-elle les entreprises de Beaumont?", a: "Oui. Les petites quantités peuvent être expédiées de façon sécurisée, et les plus grandes, collectées par transporteur avec d’autres collectes de la région d’Edmonton." },
          { q: "Un petit bureau peut-il recycler seulement quelques ordinateurs?", a: "Oui. Pour quelques appareils, l’expédition sécurisée est généralement la plus simple. Dites-nous ce que vous avez et nous vous expliquerons les options." },
          { q: "Vais-je recevoir une documentation pour les disques détruits?", a: "Oui. Un certificat de destruction pour les disques durs est fourni gratuitement." },
          { q: "Où les résidents de Beaumont recyclent-ils leur électronique?", a: "Les résidents peuvent utiliser les dépôts de recyclage d’électronique de l’ARMA. Suntech sert les organisations." },
        ],
        seo: {
          title: "Recyclage électronique à Beaumont (Alberta) | Suntech Recycle",
          description: "Recyclage électronique et destruction sécurisée des données pour les entreprises, bureaux et écoles de Beaumont, par expédition ou collecte régionale.",
        },
        keywords: { primary: "recyclage électronique Beaumont Alberta", secondary: ["recyclage ordinateur Beaumont"], intent: "local" },
      },
    },
  },
];
