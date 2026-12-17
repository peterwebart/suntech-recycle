/** Question bank H: hard drives, SSDs and data-bearing equipment. */
import type { FaqEntry } from "@/content/types";
import { bank } from "./define";

const HUB = "hub:data-destruction";

export const BANK_DATA: FaqEntry[] = [
  bank(
    95,
    HUB,
    "drives",
    [
      "Can hard drives be recycled?",
      "Yes. Once the data on them has been destroyed, hard drives are recycled for their aluminum, steel, copper and circuit boards. At Suntech, every drive is treated as a data-bearing device and destroyed securely before its materials are recovered, and businesses receive a certificate of destruction for hard drives at no charge. See [hard drive and SSD scrap](/materials/hard-drive-ssd-scrap).",
    ],
    [
      "Les disques durs peuvent-ils être recyclés?",
      "Oui. Une fois leurs données détruites, les disques durs sont recyclés pour leur aluminium, leur acier, leur cuivre et leurs cartes de circuits. Chez Suntech, chaque disque est traité comme un support de données et détruit de façon sécuritaire avant la récupération de ses matières, et les entreprises reçoivent sans frais un certificat de destruction pour les disques durs. Voyez les [rebuts de disques durs et SSD](/materials/hard-drive-ssd-scrap).",
    ],
    { kw: { en: ["hard drive recycling"], fr: ["recyclage de disques durs"] } },
  ),
  bank(
    97,
    HUB,
    "drives",
    [
      "What is the difference between hard drive recycling and data destruction?",
      "Data destruction makes the information on a drive unrecoverable, by wiping it with software or physically destroying it. Recycling is what happens to the drive’s materials afterward. A responsible process does both, in that order: the data is destroyed first, then the drive is recycled. Ask for documentation that covers the destruction step, not only the recycling. See [secure data destruction](/services/secure-data-destruction).",
    ],
    [
      "Quelle est la différence entre le recyclage des disques durs et la destruction des données?",
      "La destruction des données rend l’information d’un disque irrécupérable, par effacement logiciel ou par destruction physique. Le recyclage, c’est ce qui arrive ensuite aux matières du disque. Un processus responsable fait les deux, dans cet ordre : les données sont détruites d’abord, puis le disque est recyclé. Demandez une documentation qui couvre l’étape de destruction, pas seulement le recyclage. Voyez la [destruction sécurisée des données](/services/secure-data-destruction).",
    ],
  ),
  bank(
    98,
    HUB,
    "drives",
    [
      "Is deleting files enough before recycling a hard drive?",
      "No. Deleting files or emptying the recycle bin only removes the references to the data; the data stays on the drive until it is overwritten and can often be recovered with freely available tools. A quick format leaves most of it recoverable as well. Before a drive leaves your control, it should be wiped with verified software or physically destroyed, and the destruction should be documented.",
    ],
    [
      "Supprimer les fichiers suffit-il avant de recycler un disque dur?",
      "Non. Supprimer des fichiers ou vider la corbeille ne retire que les références aux données; les données restent sur le disque jusqu’à ce qu’elles soient écrasées et peuvent souvent être récupérées avec des outils gratuits. Un formatage rapide laisse aussi la plupart des données récupérables. Avant qu’un disque quitte votre contrôle, il doit être effacé avec un logiciel vérifié ou détruit physiquement, et la destruction doit être documentée.",
    ],
  ),
  bank(
    100,
    HUB,
    "drives",
    [
      "How can businesses securely dispose of data-bearing devices?",
      "Start with an inventory of every device that can hold data: computers, servers, drives, phones, tablets, USB keys, printers and copiers, and network equipment. Keep the devices in a secure area until collection, use a certified recycler that handles them through a documented data destruction process, and keep the certificates of destruction with your inventory. See [secure data destruction](/services/secure-data-destruction).",
    ],
    [
      "Comment une entreprise peut-elle se départir de façon sécuritaire de ses supports de données?",
      "Commencez par inventorier tous les appareils qui peuvent contenir des données : ordinateurs, serveurs, disques, téléphones, tablettes, clés USB, imprimantes et photocopieurs, et équipement réseau. Gardez-les dans un endroit sécurisé jusqu’à la collecte, faites appel à un recycleur certifié qui les traite selon un processus documenté de destruction des données, et conservez les certificats de destruction avec votre inventaire. Voyez la [destruction sécurisée des données](/services/secure-data-destruction).",
    ],
    { kw: { en: ["secure disposal of data-bearing devices"], fr: ["destruction sécurisée des données"] } },
  ),
  bank(
    102,
    HUB,
    "drives",
    [
      "What is the difference between data wiping, degaussing and physical destruction?",
      "Data wiping overwrites the storage with software so the data cannot be recovered, leaving the device intact. Degaussing exposes magnetic media to a strong magnetic field, which erases it and usually makes a hard drive unusable; it does not work on SSDs or flash memory. Physical destruction, such as shredding, destroys the storage medium itself and works on any drive, including failed ones. Ask us which methods apply to your devices.",
    ],
    [
      "Quelle est la différence entre l’effacement des données, la démagnétisation et la destruction physique?",
      "L’effacement écrase les données au moyen d’un logiciel afin qu’elles soient irrécupérables, sans endommager l’appareil. La démagnétisation expose un support magnétique à un champ magnétique puissant qui l’efface et rend habituellement le disque dur inutilisable; elle ne fonctionne pas sur les SSD ni sur la mémoire flash. La destruction physique, comme le déchiquetage, détruit le support lui-même et convient à tous les disques, y compris ceux qui sont défaillants. Demandez-nous quelles méthodes conviennent à vos appareils.",
    ],
  ),
];
