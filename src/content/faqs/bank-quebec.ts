/** Question bank L: Quebec and local search intent, placed on the location pages. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

export const BANK_QUEBEC: FaqEntry[] = [
  bank(
    149,
    "location:longueuil",
    "quebec",
    [
      "Who buys scrap electronics in Longueuil?",
      "Suntech Recycle buys eligible electronic scrap at its facility at 2193 Rue de la Métropole in Longueuil, including boards, memory, processors, server and networking scrap, drives and cable. Contact us before delivering so we can confirm acceptance and receiving; the facility is open Monday to Friday from 8 a.m. to 5 p.m. Collection is free for businesses with 12 or more items.",
    ],
    [
      "Qui achète de la ferraille électronique à Longueuil?",
      "Suntech Recycle achète la ferraille électronique admissible à son usine du 2193, rue de la Métropole, à Longueuil : cartes, mémoire, processeurs, rebuts de serveurs et de réseau, disques et câbles. Communiquez avec nous avant de livrer afin que nous confirmions l’acceptation et la réception; l’usine est ouverte du lundi au vendredi, de 8 h à 17 h. La collecte est gratuite pour les entreprises à partir de 12 articles.",
    ],
    { kw: { en: ["scrap electronics buyer Longueuil"], fr: ["acheteur de ferraille électronique à Longueuil"] } },
  ),
  bank(
    150,
    "location:montreal",
    "quebec",
    [
      "Where can I sell scrap RAM in Montreal?",
      "Suntech Recycle buys eligible scrap memory from Montreal businesses, repair shops and IT companies, including desktop, laptop and server modules of every generation. Small lots can be delivered to our facility in Longueuil, just across the river, after you contact us, and collection is free for businesses with 12 or more items. See [scrap RAM](/materials/scrap-ram) for sorting tips.",
    ],
    [
      "Où vendre de la RAM au rebut à Montréal?",
      "Suntech Recycle achète la mémoire au rebut admissible des entreprises, des ateliers de réparation et des entreprises TI de Montréal, qu’il s’agisse de barrettes d’ordinateurs de bureau, de portables ou de serveurs, de toutes les générations. Les petits lots peuvent être livrés à notre usine de Longueuil, de l’autre côté du fleuve, après avoir communiqué avec nous, et la collecte est gratuite pour les entreprises à partir de 12 articles. Voyez la page [RAM au rebut](/materials/scrap-ram) pour des conseils de tri.",
    ],
    { kw: { en: ["sell scrap RAM Montreal"], fr: ["achat de RAM au rebut à Montréal", "acheteur de déchets électroniques à Montréal"] } },
  ),
  bank(
    [151, 152],
    "location:quebec",
    "quebec",
    [
      "Where can I sell scrap CPUs and motherboards in Quebec?",
      "Suntech Recycle buys eligible scrap processors and motherboards from businesses across Quebec at its R2v3 certified facility in Longueuil. Lots can be delivered, shipped or collected, and collection is free for businesses with 12 or more items, including in Quebec City, Sherbrooke, Gatineau and other regions. See [scrap CPUs](/materials/scrap-cpus) and [scrap motherboards](/materials/scrap-motherboards) for sorting tips, then [request a quote](/collection).",
    ],
    [
      "Où vendre des processeurs et des cartes mères au rebut au Québec?",
      "Suntech Recycle achète les processeurs et les cartes mères au rebut admissibles auprès d’entreprises de partout au Québec, à son usine certifiée R2v3 de Longueuil. Les lots peuvent être livrés, expédiés ou collectés, et la collecte est gratuite pour les entreprises à partir de 12 articles, y compris à Québec, à Sherbrooke, à Gatineau et dans les autres régions. Voyez les pages [processeurs au rebut](/materials/scrap-cpus) et [cartes mères au rebut](/materials/scrap-motherboards) pour des conseils de tri, puis [demandez une soumission](/collection).",
    ],
    {
      kw: {
        en: ["sell scrap CPUs Quebec", "sell scrap motherboards Quebec"],
        fr: ["achat de processeurs informatiques", "achat de cartes mères au rebut", "recyclage de cartes mères"],
      },
    },
  ),
  bank(
    153,
    "location:montreal",
    "quebec",
    [
      "Where can businesses arrange electronic scrap collection in Greater Montreal?",
      "Suntech Recycle collects electronic scrap and retired electronics from businesses across Greater Montreal: Montreal and the West Island, Laval, Longueuil and the rest of the [South Shore](/locations/south-shore), and the [North Shore](/locations/north-shore). Collections are run from our Longueuil facility and are free for businesses with 12 or more items. [Request a collection](/collection) with your equipment list and address.",
    ],
    [
      "Où une entreprise peut-elle organiser une collecte de rebuts électroniques dans le Grand Montréal?",
      "Suntech Recycle collecte les rebuts électroniques et l’électronique retirée des entreprises de tout le Grand Montréal : Montréal et l’Ouest-de-l’Île, Laval, Longueuil et le reste de la [Rive-Sud](/locations/south-shore), ainsi que la [Rive-Nord](/locations/north-shore). Les collectes partent de notre usine de Longueuil et sont gratuites pour les entreprises à partir de 12 articles. [Demandez une collecte](/collection) en indiquant votre liste d’équipement et votre adresse.",
    ],
    { kw: { en: ["electronic scrap collection Greater Montreal"], fr: ["collecte de matériel informatique commercial", "recyclage informatique à Montréal"] } },
  ),
  bank(
    154,
    "location:south-shore",
    "quebec",
    [
      "Does Suntech serve the South Shore of Montreal?",
      "Yes. Our facility is on the South Shore, in Longueuil, and we collect from businesses across the area, including Brossard, Saint-Hubert, Boucherville, Saint-Lambert, Saint-Bruno-de-Montarville, Candiac, La Prairie and Châteauguay. Collection is free for businesses with 12 or more items, and smaller lots can be dropped off at the facility after you contact us.",
    ],
    [
      "Suntech dessert-elle la Rive-Sud de Montréal?",
      "Oui. Notre usine se trouve sur la Rive-Sud, à Longueuil, et nous effectuons des collectes auprès des entreprises de tout le secteur, notamment à Brossard, à Saint-Hubert, à Boucherville, à Saint-Lambert, à Saint-Bruno-de-Montarville, à Candiac, à La Prairie et à Châteauguay. La collecte est gratuite pour les entreprises à partir de 12 articles, et les plus petits lots peuvent être déposés à l’usine après avoir communiqué avec nous.",
    ],
    { kw: { en: ["electronics recycling South Shore Montreal"], fr: ["recyclage électronique Rive-Sud", "achat de ferraille électronique sur la Rive-Sud"] } },
  ),
  bank(
    155,
    "location:north-shore",
    "quebec",
    [
      "Does Suntech serve the North Shore of Montreal?",
      "Yes. We collect from businesses on the North Shore, including Terrebonne, Repentigny, Blainville, Boisbriand, Saint-Eustache and Mirabel, as well as in Laval, with collections scheduled from our Longueuil facility. Collection is free for businesses with 12 or more items. Send your equipment list and address to [request a collection](/collection).",
    ],
    [
      "Suntech dessert-elle la Rive-Nord de Montréal?",
      "Oui. Nous effectuons des collectes auprès des entreprises de la Rive-Nord, notamment à Terrebonne, à Repentigny, à Blainville, à Boisbriand, à Saint-Eustache et à Mirabel, ainsi qu’à Laval, depuis notre usine de Longueuil. La collecte est gratuite pour les entreprises à partir de 12 articles. Envoyez votre liste d’équipement et votre adresse pour [demander une collecte](/collection).",
    ],
    { kw: { en: ["electronics recycling North Shore Montreal"], fr: ["recyclage électronique Rive-Nord"] } },
  ),
  bank(
    156,
    "location:south-shore",
    "quebec",
    [
      "Does Suntech serve Brossard, Saint-Hubert and Boucherville?",
      "Yes. Brossard, Saint-Hubert and Boucherville are close to our Longueuil facility and are served directly, with free collection for businesses with 12 or more items. Businesses there can also deliver scrap to the facility after contacting us. See our pages for [Brossard](/locations/brossard), [Saint-Hubert](/locations/saint-hubert) and [Boucherville](/locations/boucherville).",
    ],
    [
      "Suntech dessert-elle Brossard, Saint-Hubert et Boucherville?",
      "Oui. Brossard, Saint-Hubert et Boucherville sont près de notre usine de Longueuil et sont desservies directement, avec une collecte gratuite pour les entreprises à partir de 12 articles. Les entreprises de ces villes peuvent aussi livrer leurs rebuts à l’usine après avoir communiqué avec nous. Voyez nos pages pour [Brossard](/locations/brossard), [Saint-Hubert](/locations/saint-hubert) et [Boucherville](/locations/boucherville).",
    ],
  ),
  bank(
    158,
    "location:quebec",
    "quebec",
    [
      "Does Suntech provide electronic scrap services in Sherbrooke and Gatineau?",
      "Yes. Businesses in Sherbrooke, Gatineau and their regions can sell eligible electronic scrap to Suntech and arrange electronics recycling. Collections are scheduled from our Longueuil facility, free for businesses with 12 or more items, and smaller lots can be shipped. See [Sherbrooke](/locations/sherbrooke) and [Gatineau](/locations/gatineau).",
    ],
    [
      "Suntech offre-t-elle ses services de rebuts électroniques à Sherbrooke et à Gatineau?",
      "Oui. Les entreprises de Sherbrooke, de Gatineau et de leurs régions peuvent vendre leurs rebuts électroniques admissibles à Suntech et organiser le recyclage de leur électronique. Les collectes sont planifiées depuis notre usine de Longueuil, gratuitement pour les entreprises à partir de 12 articles, et les plus petits lots peuvent être expédiés. Voyez [Sherbrooke](/locations/sherbrooke) et [Gatineau](/locations/gatineau).",
    ],
  ),
  bank(
    159,
    "location:quebec",
    "quebec",
    [
      "What is the difference between municipal electronic waste drop-off and commercial electronic scrap recycling?",
      "Municipal ecocentres and ARPE-Québec’s official drop-off points are designed mainly for residents’ household electronics, and they may restrict who can use them and how much each visit can include. Commercial recycling is designed for businesses: collection from your site, secure handling of data-bearing devices with documentation, and payment for eligible scrap. Read our guide on [municipal drop-off versus commercial recycling](/guides/municipal-drop-off-vs-commercial-recycling).",
    ],
    [
      "Quelle est la différence entre le dépôt municipal de déchets électroniques et le recyclage commercial de rebuts électroniques?",
      "Les écocentres municipaux et les points de dépôt officiels de l’ARPE-Québec sont conçus surtout pour l’électronique domestique des résidents, et ils peuvent limiter qui peut les utiliser et la quantité acceptée par visite. Le recyclage commercial est conçu pour les entreprises : collecte à votre site, traitement sécurisé et documenté des supports de données, et paiement des rebuts admissibles. Lisez notre guide sur le [dépôt municipal et le recyclage commercial](/guides/municipal-drop-off-vs-commercial-recycling).",
    ],
    { intent: "informational" },
  ),
  bank(
    160,
    "location:quebec",
    "quebec",
    [
      "Can a Quebec business sell electronic scrap instead of sending it to a municipal recycling depot?",
      "Yes. Electronic scrap with recoverable value, such as circuit boards, memory, processors and server components, can be sold to a commercial scrap buyer instead of being dropped off for disposal. Suntech buys eligible scrap from Quebec businesses and recycles the rest of the equipment at its R2v3 certified facility. Each lot is quoted individually; [request a quote](/collection).",
    ],
    [
      "Une entreprise québécoise peut-elle vendre ses rebuts électroniques au lieu de les apporter à un dépôt municipal?",
      "Oui. Les rebuts électroniques qui ont une valeur récupérable, comme les cartes de circuits, la mémoire, les processeurs et les composants de serveurs, peuvent être vendus à un acheteur commercial plutôt que déposés pour élimination. Suntech achète les rebuts admissibles des entreprises québécoises et recycle le reste de l’équipement à son usine certifiée R2v3. Chaque lot fait l’objet d’une soumission individuelle; [demandez une soumission](/collection).",
    ],
    { kw: { en: ["sell electronic scrap Quebec business"], fr: ["achat de matériel électronique au rebut", "acheteur de ferraille électronique"] } },
  ),
  bank(
    161,
    "location:montreal",
    "quebec",
    [
      "What should Montreal businesses do with obsolete IT equipment?",
      "Inventory it, set aside anything that can still be redeployed internally, and send the rest to a certified recycler that destroys the data on drives and documents the process. Suntech collects obsolete computers, servers, networking and other IT equipment from Montreal businesses, buys eligible scrap and provides a certificate of destruction for hard drives. Collection is free for businesses with 12 or more items.",
    ],
    [
      "Que doivent faire les entreprises montréalaises de leur équipement informatique désuet?",
      "Inventoriez-le, mettez de côté ce qui peut encore être redéployé à l’interne et confiez le reste à un recycleur certifié qui détruit les données des disques et documente le processus. Suntech collecte les ordinateurs, les serveurs, l’équipement réseau et les autres appareils informatiques désuets des entreprises montréalaises, achète les rebuts admissibles et fournit un certificat de destruction pour les disques durs. La collecte est gratuite pour les entreprises à partir de 12 articles.",
    ],
    { kw: { en: ["IT equipment disposal Montreal"], fr: ["recyclage informatique à Montréal", "récupération de matériel informatique commercial"] } },
  ),
  bank(
    162,
    "location:quebec",
    "quebec",
    [
      "How can Quebec companies arrange responsible electronics recycling?",
      "Choose a recycler with verifiable certifications, such as R2v3, ISO 14001 and ISO 45001, and ask for documentation of collection and data destruction. With Suntech, you send your equipment list through the [collection request form](/collection), we confirm the plan within one business day, collect or receive the equipment, and provide documentation afterward. Collection is free for businesses with 12 or more items, wherever we collect in Quebec.",
    ],
    [
      "Comment une entreprise québécoise peut-elle organiser un recyclage électronique responsable?",
      "Choisissez un recycleur dont les certifications sont vérifiables, comme R2v3, ISO 14001 et ISO 45001, et demandez une documentation de la collecte et de la destruction des données. Avec Suntech, vous envoyez votre liste d’équipement au moyen du [formulaire de demande de collecte](/collection), nous confirmons le plan en un jour ouvrable, nous collectons ou recevons l’équipement, puis nous fournissons la documentation. La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons au Québec.",
    ],
    { kw: { en: ["electronics recycling Quebec"], fr: ["recyclage électronique au Québec"] } },
  ),
];
