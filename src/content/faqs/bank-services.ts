/** Question bank F, G and J: server, networking and commercial collection answers. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

const HUB = "hub:commercial-collection";

export const BANK_SERVICES: FaqEntry[] = [
  /* ── Servers and data centres ────────────────────────────────────── */
  bank(
    73,
    "service:server-recycling",
    "servers",
    [
      "Where can I recycle old servers in Quebec?",
      "Suntech Recycle recycles servers, storage and rack equipment at its R2v3 certified facility in Longueuil and collects from businesses across Quebec. Drives are handled through our data destruction process, with a certificate of destruction for hard drives. Collection is free for businesses with 12 or more items. Send the equipment list and location to [request a collection](/collection).",
    ],
    [
      "Où recycler de vieux serveurs au Québec?",
      "Suntech Recycle recycle les serveurs, le stockage et l’équipement de baie à son usine certifiée R2v3 de Longueuil et effectue des collectes auprès d’entreprises de partout au Québec. Les disques sont traités selon notre processus de destruction des données, avec un certificat de destruction pour les disques durs. La collecte est gratuite pour les entreprises à partir de 12 articles. Envoyez la liste de l’équipement et son emplacement pour [demander une collecte](/collection).",
    ],
    {
      intent: "local",
      kw: { en: ["server recycling Quebec", "recycle old servers"], fr: ["recyclage de serveurs informatiques", "recyclage de serveurs au Québec"] },
    },
  ),
  bank(
    76,
    "service:server-recycling",
    "servers",
    [
      "What happens to servers after they are decommissioned?",
      "At our facility, servers are recorded, their drives are removed and handled through our data destruction process, and the rest is dismantled. Memory, processors, boards and power supplies are sorted and graded, and steel, aluminum, copper and plastics go to qualified downstream recyclers. You receive documentation of what was processed and a certificate of destruction for the hard drives.",
    ],
    [
      "Qu’arrive-t-il aux serveurs une fois mis hors service?",
      "À notre usine, les serveurs sont consignés, leurs disques sont retirés et traités selon notre processus de destruction des données, puis le reste est démantelé. La mémoire, les processeurs, les cartes et les blocs d’alimentation sont triés et classés, et l’acier, l’aluminium, le cuivre et les plastiques sont acheminés vers des recycleurs qualifiés en aval. Vous recevez une documentation de ce qui a été traité ainsi qu’un certificat de destruction pour les disques durs.",
    ],
  ),
  bank(
    80,
    "service:server-recycling",
    "servers",
    [
      "How should companies prepare servers for recycling?",
      "Back up and migrate what you need, then power down and disconnect the equipment. Leave the drives in place unless your policy requires removing them, and keep an inventory with serial numbers if you need to reconcile it later. Group the servers in one accessible area, tell us about racks, loading docks or elevator constraints, and declare any UPS batteries before collection.",
    ],
    [
      "Comment une entreprise doit-elle préparer ses serveurs pour le recyclage?",
      "Sauvegardez et migrez ce dont vous avez besoin, puis mettez l’équipement hors tension et débranchez-le. Laissez les disques en place à moins que votre politique n’exige de les retirer, et tenez un inventaire avec les numéros de série si vous devez faire un rapprochement plus tard. Regroupez les serveurs dans un endroit accessible, informez-nous des baies, des quais de chargement ou des contraintes d’ascenseur, et déclarez les batteries d’onduleurs avant la collecte.",
    ],
  ),
  bank(
    84,
    "service:data-center-decommissioning",
    "servers",
    [
      "What information is required for a server or data centre project?",
      "An equipment list or estimate (racks, servers, storage, networking, power equipment and cabling), the site address and access details such as loading docks and freight elevators, your deadline or lease end date, how drives must be handled and documented, and whether UPS batteries are involved. Photos of the rooms help. Send it through the [request form](/collection), choosing “Data centre decommissioning”.",
    ],
    [
      "Quels renseignements faut-il fournir pour un projet de serveurs ou de centre de données?",
      "Une liste ou une estimation de l’équipement (baies, serveurs, stockage, réseau, équipement électrique et câblage), l’adresse du site et les détails d’accès comme les quais de chargement et les monte-charges, votre échéance ou la date de fin de bail, la façon dont les disques doivent être traités et documentés, et la présence de batteries d’onduleurs. Des photos des salles sont utiles. Transmettez le tout au moyen du [formulaire de demande](/collection) en choisissant « Démantèlement de centre de données ».",
    ],
  ),

  /* ── Networking ──────────────────────────────────────────────────── */
  bank(
    93,
    "service:networking-equipment-recycling",
    "networking",
    [
      "What happens to networking equipment during electronic recycling?",
      "Devices are dismantled into boards, power supplies, fans, metal chassis and cable. Boards are graded and sent to refiners that recover copper and precious metals, optical transceivers are sorted separately, and steel and aluminum go to metal recyclers. Configuration data stored on the devices is dealt with before they are processed.",
    ],
    [
      "Qu’arrive-t-il à l’équipement réseau pendant le recyclage électronique?",
      "Les appareils sont démantelés en cartes, blocs d’alimentation, ventilateurs, châssis métalliques et câbles. Les cartes sont classées et envoyées à des affineurs qui récupèrent le cuivre et les métaux précieux, les émetteurs-récepteurs optiques sont triés à part, et l’acier et l’aluminium vont à des recycleurs de métaux. Les données de configuration conservées dans les appareils sont prises en charge avant leur traitement.",
    ],
    { kw: { en: ["networking equipment recycling"], fr: ["recyclage d’équipements réseau"] } },
  ),

  /* ── Commercial collection ───────────────────────────────────────── */
  bank(
    [83, 129],
    HUB,
    "collection",
    [
      "Can Suntech support IT infrastructure upgrades and equipment retirement?",
      "Yes. When you replace servers, networking equipment or workstations, we collect the retired equipment, handle drives through our data destruction process, recycle the rest and buy eligible scrap. Collections can be planned around your migration schedule, including several pickups for a phased project. Collection is free for businesses with 12 or more items. See [IT equipment disposal](/services/it-equipment-disposal).",
    ],
    [
      "Suntech peut-elle soutenir une mise à niveau de l’infrastructure TI et le retrait de l’équipement?",
      "Oui. Lorsque vous remplacez des serveurs, de l’équipement réseau ou des postes de travail, nous collectons l’équipement retiré, traitons les disques selon notre processus de destruction des données, recyclons le reste et achetons les rebuts admissibles. Les collectes peuvent être planifiées selon votre calendrier de migration, y compris plusieurs collectes pour un projet par étapes. La collecte est gratuite pour les entreprises à partir de 12 articles. Voyez la [mise au rebut d’équipement informatique](/services/it-equipment-disposal).",
    ],
  ),
  bank(
    120,
    HUB,
    "collection",
    [
      "What information is needed to arrange a collection?",
      "The type of equipment, an approximate quantity, the address, and site details such as loading dock, elevator or parking access, along with your preferred dates and any documentation you need. Photos or an inventory list help us plan the collection. The [collection request form](/collection) asks for all of this, and we reply within one business day.",
    ],
    [
      "Quels renseignements faut-il fournir pour organiser une collecte?",
      "Le type d’équipement, une quantité approximative, l’adresse et les détails du site comme l’accès au quai de chargement, à l’ascenseur ou au stationnement, ainsi que vos dates préférées et la documentation dont vous avez besoin. Des photos ou une liste d’inventaire nous aident à planifier la collecte. Le [formulaire de demande de collecte](/collection) demande tous ces renseignements, et nous répondons en un jour ouvrable.",
    ],
  ),
  bank(
    121,
    HUB,
    "collection",
    [
      "Do you collect from offices, warehouses and industrial facilities?",
      "Yes. We collect from offices, warehouses, schools, healthcare facilities, data centres, plants and other commercial and institutional sites. When you request a collection, tell us about access: loading docks, freight elevators, stairs, parking and any site safety requirements, so the collection can be planned accordingly.",
    ],
    [
      "Faites-vous des collectes dans les bureaux, les entrepôts et les installations industrielles?",
      "Oui. Nous effectuons des collectes dans les bureaux, les entrepôts, les écoles, les établissements de santé, les centres de données, les usines et les autres sites commerciaux et institutionnels. Dans votre demande, décrivez l’accès : quais de chargement, monte-charges, escaliers, stationnement et exigences de sécurité du site, afin que la collecte soit planifiée en conséquence.",
    ],
  ),
  bank(
    123,
    HUB,
    "collection",
    [
      "Is there a minimum quantity for collection?",
      "Collection is free for businesses with 12 or more items, wherever we collect. For fewer than 12 items, you can drop the equipment off at our Longueuil facility, Monday to Friday from 8 a.m. to 5 p.m., after contacting us, or ship it to us. If you are not sure whether your lot qualifies, send us the list and we will suggest the most practical option.",
    ],
    [
      "Y a-t-il une quantité minimale pour une collecte?",
      "La collecte est gratuite pour les entreprises à partir de 12 articles, partout où nous collectons. Pour moins de 12 articles, vous pouvez déposer l’équipement à notre usine de Longueuil, du lundi au vendredi de 8 h à 17 h, après avoir communiqué avec nous, ou nous l’expédier. Si vous ne savez pas si votre lot est admissible, envoyez-nous la liste et nous vous proposerons l’option la plus pratique.",
    ],
    { kw: { en: ["free electronics pickup for businesses"], fr: ["collecte gratuite de matériel électronique pour entreprises"] } },
  ),
  bank(
    125,
    HUB,
    "collection",
    [
      "Does Suntech provide containers, bins or pallets?",
      "For larger or recurring collections, ask us about containers when you request a collection. We can discuss boxes, bins or pallets for your site when we plan the pickup.",
    ],
    [
      "Suntech fournit-elle des contenants, des bacs ou des palettes?",
      "Pour les collectes importantes ou régulières, renseignez-vous sur les contenants lors de votre demande de collecte. Nous pouvons discuter de boîtes, de bacs ou de palettes pour votre site lors de la planification de la collecte.",
    ],
    {
      confirm: "Whether Suntech supplies containers, gaylord boxes, bins or pallets to clients, and on what terms. Answer withheld until confirmed.",
    },
  ),
  bank(
    131,
    HUB,
    "collection",
    [
      "Can Suntech work with IT service providers, wholesalers and electronics repair companies?",
      "Yes. We work with managed service providers, IT resellers, wholesalers and repair shops. We buy eligible components such as boards, memory and processors, collect from your site, and can plan recurring collections for steady volumes. See our pages for [IT companies](/industries/it-companies) and [repair shops and wholesalers](/industries/repair-shops-wholesalers).",
    ],
    [
      "Suntech travaille-t-elle avec les fournisseurs de services TI, les grossistes et les ateliers de réparation?",
      "Oui. Nous travaillons avec des fournisseurs de services gérés, des revendeurs TI, des grossistes et des ateliers de réparation. Nous achetons les composants admissibles comme les cartes, la mémoire et les processeurs, effectuons la collecte à votre site et pouvons planifier des collectes régulières pour les volumes constants. Voyez nos pages pour les [entreprises TI](/industries/it-companies) et les [ateliers de réparation et grossistes](/industries/repair-shops-wholesalers).",
    ],
  ),
];
