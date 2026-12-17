/** Question bank C–G and I: answers placed on the material pages they belong to. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

export const BANK_MATERIALS: FaqEntry[] = [
  /* ── Motherboards and circuit boards ─────────────────────────────── */
  bank(
    43,
    "material:scrap-motherboards",
    "boards",
    [
      "What determines the value of a scrap motherboard?",
      "Mainly the board type and its component density, which set its grade, along with quantity and current market conditions. Server boards and older boards with more gold-plated connectors tend to grade higher than modern desktop boards. Heavy steel, aluminum or plastic attachments lower the grade until they are removed, and installed processors and memory are also taken into account.",
    ],
    [
      "Qu’est-ce qui détermine la valeur d’une carte mère au rebut?",
      "Surtout le type de carte et la densité de ses composants, qui fixent sa catégorie, ainsi que la quantité et les conditions actuelles du marché. Les cartes de serveurs et les cartes plus anciennes, munies de plus de connecteurs plaqués or, se classent généralement plus haut que les cartes d’ordinateurs de bureau récentes. Les pièces lourdes en acier, en aluminium ou en plastique abaissent la catégorie tant qu’elles ne sont pas retirées, et les processeurs et la mémoire installés sont aussi pris en compte.",
    ],
  ),
  bank(
    44,
    "material:scrap-motherboards",
    "boards",
    [
      "Are server motherboards more valuable than standard computer boards?",
      "Often, but not always. Server boards tend to be larger, with more components and connectors, and they are usually graded separately from desktop boards. Their value still depends on the board itself, the components left on it, the quantity and current market conditions, so we confirm the grade when we inspect your lot.",
    ],
    [
      "Les cartes mères de serveurs valent-elles plus que les cartes d’ordinateurs ordinaires?",
      "Souvent, mais pas toujours. Les cartes de serveurs sont généralement plus grandes et comptent plus de composants et de connecteurs; elles sont habituellement classées à part des cartes d’ordinateurs de bureau. Leur valeur dépend tout de même de la carte, des composants qui y restent, de la quantité et des conditions actuelles du marché. Nous confirmons donc la catégorie à l’inspection de votre lot.",
    ],
  ),
  bank(
    49,
    "material:computer-circuit-boards",
    "boards",
    [
      "What are printed circuit boards made of?",
      "A printed circuit board is a laminate, usually fibreglass and epoxy, with copper traces and components such as chips, capacitors, resistors and connectors. Recoverable materials include copper, tin, gold on connectors and contacts, silver, and palladium in some capacitors, along with aluminum and steel parts. The amount of each metal varies widely from one type of board to another, which is why boards are graded.",
    ],
    [
      "De quoi sont faites les cartes de circuits imprimés?",
      "Une carte de circuits imprimés est un stratifié, habituellement de fibre de verre et d’époxy, qui porte des pistes de cuivre et des composants comme des puces, des condensateurs, des résistances et des connecteurs. Les matières récupérables comprennent le cuivre, l’étain, l’or des connecteurs et des contacts, l’argent et le palladium de certains condensateurs, ainsi que des pièces d’aluminium et d’acier. La quantité de chaque métal varie beaucoup d’un type de carte à l’autre; c’est pourquoi les cartes sont classées.",
    ],
  ),
  bank(
    51,
    "material:computer-circuit-boards",
    "boards",
    [
      "What is PCB recycling?",
      "PCB recycling is the recovery of materials from printed circuit boards. Boards are removed from equipment, sorted and graded, then processed by specialized refiners that separate and recover copper, gold, silver, palladium and other metals. Suntech handles the sorting and grading at its R2v3 certified facility and sends the boards to qualified downstream processors.",
    ],
    [
      "Qu’est-ce que le recyclage des circuits imprimés?",
      "Le recyclage des circuits imprimés consiste à récupérer les matières des cartes de circuits. Les cartes sont retirées de l’équipement, triées et classées, puis traitées par des affineurs spécialisés qui séparent et récupèrent le cuivre, l’or, l’argent, le palladium et les autres métaux. Suntech fait le tri et le classement à son usine certifiée R2v3 et envoie les cartes à des transformateurs qualifiés en aval.",
    ],
    { kw: { en: ["PCB recycling", "circuit board recycling"], fr: ["recyclage de circuits imprimés", "récupération de cartes de circuits imprimés"] } },
  ),

  /* ── RAM and memory ──────────────────────────────────────────────── */
  bank(
    53,
    "material:scrap-ram",
    "memory",
    [
      "Where can I sell scrap RAM in Canada?",
      "Suntech Recycle buys eligible scrap memory from businesses across Canada, including desktop, laptop and server modules. Lots from other provinces can be shipped to our facility in Longueuil, Quebec, and collection is free for businesses with 12 or more items, by freight outside Greater Montreal. Send the formats and an approximate quantity through the [request form](/collection) for a quote.",
    ],
    [
      "Où vendre de la RAM au rebut au Canada?",
      "Suntech Recycle achète la mémoire au rebut admissible auprès d’entreprises de partout au Canada, qu’il s’agisse de barrettes d’ordinateurs de bureau, de portables ou de serveurs. Les lots provenant d’autres provinces peuvent être expédiés à notre usine de Longueuil, au Québec, et la collecte est gratuite pour les entreprises à partir de 12 articles, par transport de marchandises à l’extérieur du Grand Montréal. Indiquez les formats et une quantité approximative dans le [formulaire de demande](/collection) pour obtenir une soumission.",
    ],
    {
      intent: "commercial",
      kw: { en: ["where to sell scrap RAM in Canada", "scrap RAM buyer"], fr: ["où vendre de la RAM au rebut", "achat de RAM au rebut"] },
    },
  ),
  bank(
    54,
    "material:scrap-ram",
    "memory",
    [
      "Does Suntech buy DDR3, DDR4 and DDR5 RAM scrap?",
      "Yes. We buy eligible scrap memory of every generation, from older DDR and DDR2 modules to DDR3, DDR4 and DDR5, in desktop DIMM, laptop SO-DIMM and server formats. Generations and formats are graded separately, so keeping them apart makes the quote clearer.",
    ],
    [
      "Suntech achète-t-elle la mémoire DDR3, DDR4 et DDR5 au rebut?",
      "Oui. Nous achetons la mémoire au rebut admissible de toutes les générations, des anciennes barrettes DDR et DDR2 jusqu’aux DDR3, DDR4 et DDR5, en formats DIMM d’ordinateur de bureau, SO-DIMM de portable et serveur. Les générations et les formats sont classés séparément; les garder à part rend la soumission plus claire.",
    ],
    { kw: { en: ["DDR3 DDR4 DDR5 RAM scrap"], fr: ["recyclage de mémoire RAM", "achat de RAM au rebut"] } },
  ),
  bank(
    56,
    "material:scrap-ram",
    "memory",
    [
      "Is laptop SO-DIMM memory accepted?",
      "Yes. Laptop SO-DIMM modules of every generation are accepted as scrap. They are graded separately from desktop DIMMs and server memory, so keep them in their own bag or box. Memory soldered to a laptop motherboard is sold with the board as [laptop scrap](/materials/laptop-electronic-scrap).",
    ],
    [
      "La mémoire SO-DIMM de portable est-elle acceptée?",
      "Oui. Les barrettes SO-DIMM de portables de toutes les générations sont acceptées comme rebuts. Elles sont classées à part des barrettes DIMM d’ordinateurs de bureau et de la mémoire de serveurs : gardez-les dans leur propre sac ou leur propre boîte. La mémoire soudée à une carte mère de portable est vendue avec la carte comme [rebuts de portables](/materials/laptop-electronic-scrap).",
    ],
  ),
  bank(
    60,
    "material:scrap-ram",
    "memory",
    [
      "How should I package RAM for delivery?",
      "Pack the modules in closed, sturdy boxes or bins, sorted by format (desktop, laptop, server) and, if possible, by generation. Keep them dry and away from boards and loose metal, and add a note with the approximate count or weight. Contact us before shipping or delivering so we can confirm receiving.",
    ],
    [
      "Comment emballer la RAM pour la livraison?",
      "Emballez les barrettes dans des boîtes ou des bacs fermés et solides, triées par format (bureau, portable, serveur) et, si possible, par génération. Gardez-les au sec et à l’écart des cartes et du métal en vrac, et ajoutez une note indiquant le nombre ou le poids approximatif. Communiquez avec nous avant l’expédition ou la livraison afin que nous confirmions la réception.",
    ],
  ),
  bank(
    61,
    "material:scrap-ram",
    "memory",
    [
      "What makes server memory different from desktop memory?",
      "Server memory usually includes error-correcting code (ECC) and is often registered (RDIMM) or load-reduced (LRDIMM), with a register or buffer chip that lets a server run more modules reliably. Server modules often carry more memory chips than desktop DIMMs. For scrap, server memory is generally graded as its own category, so keep it separate from desktop and laptop modules.",
    ],
    [
      "En quoi la mémoire de serveur diffère-t-elle de la mémoire d’ordinateur de bureau?",
      "La mémoire de serveur comprend habituellement un code correcteur d’erreurs (ECC) et elle est souvent de type enregistré (RDIMM) ou à charge réduite (LRDIMM), avec une puce de registre ou de tampon qui permet à un serveur d’utiliser plus de barrettes de façon fiable. Les barrettes de serveur portent souvent plus de puces que les barrettes DIMM de bureau. Pour les rebuts, la mémoire de serveur forme généralement sa propre catégorie : gardez-la à part des barrettes de bureau et de portable.",
    ],
  ),

  /* ── CPUs and processors ─────────────────────────────────────────── */
  bank(
    69,
    "material:scrap-cpus",
    "processors",
    [
      "Should CPUs be removed from motherboards before delivery?",
      "It is not required. Boards with processors installed are accepted and graded with the CPUs on them. Removing socketed CPUs and selling them separately usually gives a clearer quote for both the processors and the boards. Processors soldered to the board, as in most laptops, stay on the board. If you leave CPUs installed, say so when you request a quote.",
    ],
    [
      "Faut-il retirer les processeurs des cartes mères avant la livraison?",
      "Ce n’est pas obligatoire. Les cartes avec processeurs installés sont acceptées et classées avec leurs processeurs. Retirer les processeurs amovibles pour les vendre à part donne habituellement une soumission plus claire, autant pour les processeurs que pour les cartes. Les processeurs soudés à la carte, comme dans la plupart des portables, restent sur la carte. Si vous laissez les processeurs installés, précisez-le dans votre demande de soumission.",
    ],
  ),
  bank(
    71,
    "material:scrap-cpus",
    "processors",
    [
      "Can I sell mixed generations and types of CPUs?",
      "Yes. Mixed CPU lots are accepted. Ceramic and gold-cap, fiber, server and desktop processors fall into different grading categories, so a mixed lot is sorted when we inspect it. Sorting by package type before you sell makes grading clearer and usually gives a better quote.",
    ],
    [
      "Puis-je vendre des processeurs de générations et de types différents ensemble?",
      "Oui. Les lots de processeurs mélangés sont acceptés. Les processeurs en céramique et à capot doré, en fibre, de serveurs et de bureau appartiennent à des catégories différentes; un lot mélangé est donc trié à l’inspection. Trier par type de boîtier avant la vente rend le classement plus clair et donne habituellement une meilleure soumission.",
    ],
  ),
  bank(
    72,
    "material:scrap-cpus",
    "processors",
    [
      "How do processors get recycled?",
      "Processors are sorted by package type and sent to specialized refiners, who recover the gold, silver, copper and other metals in their pins, contacts, substrates and internal bonding wires. Ceramic and gold-cap processors are processed separately from fiber processors because their composition differs. Suntech sorts and grades the processors and sends them to qualified downstream processors.",
    ],
    [
      "Comment les processeurs sont-ils recyclés?",
      "Les processeurs sont triés par type de boîtier et envoyés à des affineurs spécialisés qui récupèrent l’or, l’argent, le cuivre et les autres métaux de leurs broches, de leurs contacts, de leurs substrats et de leurs fils de connexion internes. Les processeurs en céramique et à capot doré sont traités à part des processeurs en fibre, puisque leur composition diffère. Suntech trie et classe les processeurs, puis les envoie à des transformateurs qualifiés en aval.",
    ],
    { kw: { en: ["how processors are recycled"], fr: ["recyclage de processeurs"] } },
  ),

  /* ── Servers ─────────────────────────────────────────────────────── */
  bank(
    75,
    "material:server-scrap",
    "servers",
    [
      "Can I sell scrap server RAM, CPUs, boards and power supplies?",
      "Yes. Server memory, processors, motherboards, backplanes, controller boards, expansion cards and server power supplies are bought as scrap when eligible. Selling them as separate components usually gives a clearer quote than complete servers. Drives removed from servers are destroyed securely before their materials are recovered.",
    ],
    [
      "Puis-je vendre la RAM, les processeurs, les cartes et les blocs d’alimentation de serveurs au rebut?",
      "Oui. La mémoire, les processeurs, les cartes mères, les fonds de panier, les cartes contrôleurs, les cartes d’extension et les blocs d’alimentation de serveurs sont achetés comme rebuts lorsqu’ils sont admissibles. Les vendre en composants séparés donne habituellement une soumission plus claire que des serveurs complets. Les disques retirés des serveurs sont détruits de façon sécuritaire avant la récupération de leurs matières.",
    ],
  ),

  /* ── Networking ──────────────────────────────────────────────────── */
  bank(
    92,
    "material:networking-equipment-scrap",
    "networking",
    [
      "How should networking scrap be sorted before delivery?",
      "Separate complete devices from stripped boards, keep optical transceivers such as SFP and SFP+ modules in their own container, and set aside power supplies, fans and loose metal. Remove any batteries and declare UPS units. Reset or wipe devices first if your policy requires it, since switches, routers and firewalls can store configuration data.",
    ],
    [
      "Comment trier les rebuts de réseau avant la livraison?",
      "Séparez les appareils complets des cartes démontées, gardez les émetteurs-récepteurs optiques comme les modules SFP et SFP+ dans leur propre contenant, et mettez de côté les blocs d’alimentation, les ventilateurs et le métal en vrac. Retirez les batteries et déclarez les onduleurs (UPS). Réinitialisez ou effacez les appareils au préalable si votre politique l’exige, puisque les commutateurs, les routeurs et les pare-feu peuvent conserver des données de configuration.",
    ],
  ),

  /* ── Cables and power ────────────────────────────────────────────── */
  bank(
    [108, 109],
    "material:computer-cables",
    "cables",
    [
      "Can I sell mixed electronic wiring, connectors and wiring harnesses?",
      "Yes. Mixed wiring, electronic connectors and wiring harnesses are accepted as scrap and recycled for their copper and other metals. They are graded mainly on copper content, so separating high-copper items such as power cables and harnesses from data cables and connectors usually gives a clearer quote. Keep fibre optic cable apart, because it contains no copper.",
    ],
    [
      "Puis-je vendre du filage, des connecteurs et des faisceaux de câbles mélangés?",
      "Oui. Le filage mélangé, les connecteurs électroniques et les faisceaux de câbles sont acceptés comme rebuts et recyclés pour leur cuivre et leurs autres métaux. Leur classement repose surtout sur la teneur en cuivre; séparer les articles riches en cuivre, comme les câbles d’alimentation et les faisceaux, des câbles de données et des connecteurs donne habituellement une soumission plus claire. Gardez la fibre optique à part, car elle ne contient pas de cuivre.",
    ],
  ),
  bank(
    111,
    "material:computer-power-supplies",
    "cables",
    [
      "Are server power supplies and electronic power modules accepted?",
      "Yes. Server power supplies, industrial power supplies, electronic power modules and power distribution components are accepted as scrap. Server and industrial units are usually graded separately from ATX power supplies, so keep them apart. Declare UPS units and any batteries before shipping.",
    ],
    [
      "Les blocs d’alimentation de serveurs et les modules d’alimentation électroniques sont-ils acceptés?",
      "Oui. Les blocs d’alimentation de serveurs et industriels, les modules d’alimentation électroniques et les composants de distribution électrique sont acceptés comme rebuts. Les unités de serveurs et industrielles sont habituellement classées à part des blocs ATX : gardez-les séparées. Déclarez les onduleurs (UPS) et les batteries avant l’expédition.",
    ],
  ),
];
