import type { ServiceEntry } from "@/content/types";

/**
 * Data security and ITAD services.
 *
 * Do NOT add: NIST 800-88 claims (R2v3 no longer references it), degaussing,
 * on-site or witnessed destruction, mobile shredding, particle sizes, serial-
 * level certificates, remarketing/resale of equipment, turnaround times.
 * Confirmed by Suntech: data wiping and physical destruction (project brief),
 * certificate of destruction for hard drives (company vehicle signage),
 * dismantling, documented chain of custody.
 * NOTE: logical data wiping at an R2 facility requires R2v3 Appendix B. Keep
 * wiping wording generic until the certificate's appendices are confirmed.
 */
export const SECURITY_SERVICES: ServiceEntry[] = [
  /* ── Secure data destruction ───────────────────────────────────────── */
  {
    slug: "secure-data-destruction",
    certifications: ["r2v3"],
    relatedServices: ["hard-drive-shredding", "itad", "data-center-decommissioning", "computer-recycling"],
    relatedMaterials: ["hard-drive-ssd-scrap", "server-scrap"],
    relatedIndustries: ["healthcare", "government", "businesses", "data-centres"],
    copy: {
      en: {
        h1: "Secure data destruction for organizations",
        summary: "Hard drives, SSDs and other data-bearing devices destroyed or wiped, with documentation of destruction.",
        intro: [
          "Retired hard drives, SSDs, phones and backup media still hold client records, employee files and business data. Suntech Recycle destroys that data before the devices are recycled, and gives you the documentation to prove it.",
          "Data-bearing devices are separated from other electronics as soon as they are received and handled through a documented process at our R2v3 certified facility. Depending on the device and your requirements, data is removed by physical destruction or by wiping.",
        ],
        audience: [
          "Organizations subject to privacy obligations, such as Quebec’s Law 25 or PIPEDA",
          "Healthcare providers, clinics and pharmacies",
          "Financial services, insurance and legal firms",
          "Government departments and public bodies",
          "IT departments retiring storage at scale",
        ],
        equipmentTitle: "Data-bearing devices we handle",
        equipment: [
          "Hard disk drives (HDDs) from computers and servers",
          "Solid-state drives (SSDs), including M.2 and NVMe",
          "Laptops with soldered storage",
          "Phones and tablets",
          "Backup tapes and removable media",
          "USB drives and memory cards",
        ],
        process: [
          { title: "Separation on arrival", body: "Data-bearing devices are identified and separated from other equipment as soon as they are received." },
          { title: "Choice of method", body: "We agree on physical destruction or wiping based on the device type and your requirements." },
          { title: "Destruction", body: "Devices are destroyed or wiped under our documented data security process." },
          { title: "Documentation", body: "You receive documentation of destruction, including a certificate of destruction for hard drives." },
        ],
        benefits: [
          { title: "Under an audited standard", body: "R2v3 requires every certified facility to secure data-bearing devices from the moment they are received. Our process is audited against it." },
          { title: "Proof you can file", body: "Documentation of destruction supports your records retention, audit and privacy obligations." },
          { title: "Part of the same collection", body: "Drives and devices travel with the rest of your retired electronics, so you do not need a separate vendor for data destruction." },
        ],
        availability:
          "Data destruction is available for businesses across Greater Montreal with collection from our Longueuil facility. Organizations in other provinces can ship data-bearing devices to us securely or include them in a freight collection.",
        faqs: [
          { q: "What is secure data destruction?", a: "Secure data destruction is the process of making data on storage devices unrecoverable before the devices are reused or recycled. It is done either by physically destroying the storage media or by overwriting it with verified software, and it should be documented." },
          { q: "What is the difference between data wiping and physical destruction?", a: "Wiping overwrites the storage with software so the data cannot be recovered, leaving the device physically intact. Physical destruction, such as shredding, destroys the storage medium itself. The right choice depends on the device type and your organization’s policy." },
          { q: "Can hard drives be physically shredded?", a: "Yes. Physical shredding of hard drives and SSDs is one of the destruction methods we discuss with clients. See our hard drive shredding service for details." },
          { q: "How should businesses prepare devices for destruction?", a: "Keep data-bearing devices together and identifiable, record serial numbers if your policy requires it, and tell us the approximate count. You do not need to remove drives from computers or servers first." },
          { q: "What happens to destroyed storage devices?", a: "After destruction, the remaining material is recycled through qualified downstream channels as part of our R2v3 certified process." },
          { q: "Is data destruction included with every recycling collection?", a: "Data-bearing devices in any collection are handled through our data security process. Tell us which documentation you need when you request the collection." },
          { q: "Does Suntech provide documentation or certificates?", a: "Yes. We provide documentation of destruction, including a certificate of destruction for hard drives at no charge. Tell us in advance if your organization needs particular details on it." },
          { q: "What data-bearing devices can be accepted?", a: "Hard drives, SSDs, laptops, phones, tablets, backup tapes, USB drives and memory cards, as well as servers and storage arrays containing drives." },
        ],
        seo: {
          title: "Secure Data Destruction & Hard Drive Destruction | Suntech Recycle",
          description: "Hard drives, SSDs, phones and media destroyed or wiped at an R2v3 certified facility, with a certificate of destruction for hard drives. Across Canada.",
        },
        keywords: {
          primary: "secure data destruction",
          secondary: ["data destruction services", "hard drive destruction", "certificate of destruction", "SSD destruction"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Destruction sécurisée des données pour les organisations",
        summary: "Disques durs, SSD et autres supports contenant des données détruits ou effacés, avec preuve de destruction.",
        intro: [
          "Les disques durs, SSD, téléphones et supports de sauvegarde retirés contiennent encore des dossiers de clients, des fichiers d’employés et des données d’entreprise. Suntech Recycle détruit ces données avant que les appareils soient recyclés et vous remet la documentation qui le prouve.",
          "Les supports contenant des données sont isolés de l’autre équipement dès leur réception et suivent un processus documenté à notre usine certifiée R2v3. Selon l’appareil et vos exigences, les données sont éliminées par destruction physique ou par effacement.",
        ],
        audience: [
          "Les organisations soumises à des obligations en matière de vie privée, comme la Loi 25 au Québec ou la LPRPDE",
          "Les fournisseurs de soins de santé, les cliniques et les pharmacies",
          "Les services financiers, les assureurs et les cabinets juridiques",
          "Les ministères et les organismes publics",
          "Les services TI qui retirent du stockage à grande échelle",
        ],
        equipmentTitle: "Supports contenant des données que nous traitons",
        equipment: [
          "Disques durs (HDD) d’ordinateurs et de serveurs",
          "Disques SSD, y compris M.2 et NVMe",
          "Portables à stockage soudé",
          "Téléphones et tablettes",
          "Bandes de sauvegarde et supports amovibles",
          "Clés USB et cartes mémoire",
        ],
        process: [
          { title: "Isolement à l’arrivée", body: "Les supports contenant des données sont repérés et séparés de l’autre équipement dès leur réception." },
          { title: "Choix de la méthode", body: "Nous convenons de la destruction physique ou de l’effacement selon le type d’appareil et vos exigences." },
          { title: "Destruction", body: "Les appareils sont détruits ou effacés selon notre processus documenté de sécurité des données." },
          { title: "Documentation", body: "Vous recevez une preuve de destruction, dont un certificat de destruction pour les disques durs." },
        ],
        benefits: [
          { title: "Selon une norme auditée", body: "La norme R2v3 exige que chaque installation certifiée sécurise les supports contenant des données dès leur réception. Notre processus est audité selon cette norme." },
          { title: "Une preuve à conserver", body: "La preuve de destruction soutient vos obligations de conservation des documents, d’audit et de protection des renseignements personnels." },
          { title: "Dans la même collecte", body: "Les disques et les appareils voyagent avec le reste de votre électronique retirée : pas besoin d’un fournisseur distinct pour la destruction des données." },
        ],
        availability:
          "La destruction des données est offerte aux entreprises de tout le Grand Montréal, avec collecte depuis notre usine de Longueuil. Les organisations des autres provinces peuvent nous expédier leurs supports contenant des données de façon sécurisée ou les inclure dans une collecte par transporteur.",
        faqs: [
          { q: "Qu’est-ce que la destruction sécurisée des données?", a: "C’est le processus qui rend irrécupérables les données des supports de stockage avant leur réemploi ou leur recyclage. Elle se fait par la destruction physique du support ou par un effacement logiciel vérifié, et elle doit être documentée." },
          { q: "Quelle est la différence entre l’effacement et la destruction physique?", a: "L’effacement réécrit le stockage au moyen d’un logiciel pour que les données soient irrécupérables, sans abîmer l’appareil. La destruction physique, comme le déchiquetage, détruit le support lui-même. Le bon choix dépend du type d’appareil et de la politique de votre organisation." },
          { q: "Les disques durs peuvent-ils être déchiquetés?", a: "Oui. Le déchiquetage physique des disques durs et des SSD est l’une des méthodes de destruction dont nous discutons avec nos clients. Consultez notre service de déchiquetage de disques durs pour en savoir plus." },
          { q: "Comment une entreprise doit-elle préparer ses appareils pour la destruction?", a: "Gardez les supports contenant des données ensemble et faciles à repérer, notez les numéros de série si votre politique l’exige et indiquez-nous le nombre approximatif. Il n’est pas nécessaire de retirer les disques des ordinateurs ou des serveurs." },
          { q: "Que deviennent les supports détruits?", a: "Après la destruction, les matières restantes sont recyclées par des filières qualifiées en aval, dans le cadre de notre processus certifié R2v3." },
          { q: "La destruction des données est-elle incluse dans chaque collecte?", a: "Les supports contenant des données de toute collecte suivent notre processus de sécurité des données. Précisez la documentation dont vous avez besoin au moment de votre demande." },
          { q: "Suntech fournit-elle une documentation ou des certificats?", a: "Oui. Nous fournissons une preuve de destruction, dont un certificat de destruction gratuit pour les disques durs. Indiquez-nous à l’avance si votre organisation a besoin de renseignements particuliers." },
          { q: "Quels supports contenant des données acceptez-vous?", a: "Les disques durs, SSD, portables, téléphones, tablettes, bandes de sauvegarde, clés USB et cartes mémoire, ainsi que les serveurs et les baies de stockage qui contiennent des disques." },
        ],
        seo: {
          title: "Destruction sécurisée des données | Suntech Recycle",
          description: "Disques durs, SSD, téléphones et supports détruits ou effacés dans une usine certifiée R2v3, avec certificat de destruction pour les disques durs.",
        },
        keywords: {
          primary: "destruction sécurisée des données",
          secondary: ["destruction de disques durs", "certificat de destruction", "destruction SSD"],
          intent: "commercial",
        },
      },
    },
  },

  /* ── Hard drive shredding ──────────────────────────────────────────── */
  {
    slug: "hard-drive-shredding",
    certifications: ["r2v3"],
    relatedServices: ["secure-data-destruction", "server-recycling", "itad"],
    relatedMaterials: ["hard-drive-ssd-scrap"],
    relatedIndustries: ["healthcare", "government", "data-centres", "businesses"],
    copy: {
      en: {
        h1: "Hard drive shredding and physical destruction",
        summary: "Physical destruction of hard drives and SSDs by shredding, with a certificate of destruction.",
        intro: [
          "For many organizations, physical destruction is the only acceptable end for a drive that held sensitive data. Suntech Recycle provides hard drive shredding for HDDs and SSDs from computers, laptops, servers and storage systems.",
          "Shredding destroys the storage medium itself. The shredded material is then recycled through qualified channels, and you receive a certificate of destruction for your hard drives.",
        ],
        audience: [
          "Organizations whose policy requires physical destruction of drives",
          "Healthcare, financial and legal organizations",
          "Data centres retiring large quantities of drives",
          "Government and public sector organizations",
          "IT teams with boxes of loose drives from past refreshes",
        ],
        equipmentTitle: "Media we shred",
        equipment: [
          "3.5-inch and 2.5-inch hard disk drives",
          "SATA and SAS server drives",
          "SSDs, including M.2 and NVMe modules",
          "Drives still installed in caddies or trays",
          "Loose drives in bulk",
        ],
        process: [
          { title: "Count the drives", body: "Tell us how many drives you have and whether they are loose or still installed in equipment." },
          { title: "Secure transfer", body: "Drives are collected in Greater Montreal or shipped or freighted to us from other regions." },
          { title: "Shredding", body: "Drives are physically destroyed by shredding under our documented data security process." },
          { title: "Certificate and recycling", body: "You receive a certificate of destruction, and the shredded material is recycled." },
        ],
        benefits: [
          { title: "Nothing left to recover", body: "Shredding destroys the platters and memory chips, so data cannot be read from the device again." },
          { title: "Certificate included", body: "A certificate of destruction for hard drives is provided at no charge." },
          { title: "Works for failed drives", body: "Drives that no longer spin up cannot be wiped reliably. Physical destruction works whatever the drive’s condition." },
        ],
        availability:
          "Hard drive shredding is available for businesses in Greater Montreal with collection from Longueuil. Organizations elsewhere in Canada can ship drives securely or include them in a freight collection.",
        faqs: [
          { q: "Is shredding better than wiping a hard drive?", a: "Neither is better in every case. Shredding destroys the drive completely and works on failed drives. Wiping leaves the device intact. Many organizations require physical destruction for drives that held sensitive data." },
          { q: "Can SSDs be shredded?", a: "Yes. SSDs, including M.2 and NVMe modules, can be physically destroyed. Because SSDs store data on small memory chips, physical destruction is a common requirement for them." },
          { q: "Do I need to remove drives from computers before shredding?", a: "No. We can remove drives from computers, laptops and servers when equipment arrives. If your policy requires removal on your premises first, you can send us the loose drives." },
          { q: "Will I receive a certificate of destruction?", a: "Yes. A certificate of destruction for hard drives is provided at no charge. Tell us if you need particular information on it, such as a reference to your asset list." },
          { q: "What happens to shredded hard drives?", a: "The shredded material contains aluminum, steel and other recoverable materials. It is recycled through qualified downstream channels." },
          { q: "How many drives can you handle?", a: "From a single box of drives to large quantities from data centres. Send us an estimate and we will confirm logistics." },
        ],
        seo: {
          title: "Hard Drive Shredding & SSD Destruction | Suntech Recycle",
          description: "Physical hard drive and SSD shredding for businesses, with a certificate of destruction. Loose or installed drives, Greater Montreal and across Canada.",
        },
        keywords: {
          primary: "hard drive shredding",
          secondary: ["hard drive destruction", "SSD shredding", "physical data destruction", "drive shredding service"],
          intent: "transactional",
        },
      },
      fr: {
        h1: "Déchiquetage et destruction physique de disques durs",
        summary: "Destruction physique des disques durs et des SSD par déchiquetage, avec certificat de destruction.",
        intro: [
          "Pour bien des organisations, la destruction physique est la seule fin acceptable pour un disque qui a contenu des données sensibles. Suntech Recycle offre le déchiquetage des disques durs et des SSD provenant d’ordinateurs, de portables, de serveurs et de systèmes de stockage.",
          "Le déchiquetage détruit le support de stockage lui-même. Les matières déchiquetées sont ensuite recyclées par des filières qualifiées, et vous recevez un certificat de destruction pour vos disques durs.",
        ],
        audience: [
          "Les organisations dont la politique exige la destruction physique des disques",
          "Les organisations des secteurs de la santé, de la finance et du droit",
          "Les centres de données qui retirent de grandes quantités de disques",
          "Les organisations gouvernementales et du secteur public",
          "Les équipes TI qui ont des boîtes de disques en vrac issus d’anciens renouvellements",
        ],
        equipmentTitle: "Supports que nous déchiquetons",
        equipment: [
          "Disques durs de 3,5 et de 2,5 pouces",
          "Disques de serveurs SATA et SAS",
          "SSD, y compris les modules M.2 et NVMe",
          "Disques encore installés dans leurs tiroirs",
          "Disques en vrac, en grande quantité",
        ],
        process: [
          { title: "Compter les disques", body: "Indiquez-nous combien de disques vous avez et s’ils sont en vrac ou encore installés dans l’équipement." },
          { title: "Transfert sécurisé", body: "Les disques sont collectés dans le Grand Montréal, ou expédiés ou transportés jusqu’à nous depuis les autres régions." },
          { title: "Déchiquetage", body: "Les disques sont détruits physiquement par déchiquetage selon notre processus documenté de sécurité des données." },
          { title: "Certificat et recyclage", body: "Vous recevez un certificat de destruction, et les matières déchiquetées sont recyclées." },
        ],
        benefits: [
          { title: "Plus rien à récupérer", body: "Le déchiquetage détruit les plateaux et les puces de mémoire : les données ne peuvent plus être lues." },
          { title: "Certificat inclus", body: "Un certificat de destruction pour les disques durs est fourni gratuitement." },
          { title: "Efficace sur les disques défectueux", body: "Un disque qui ne démarre plus ne peut pas être effacé de façon fiable. La destruction physique fonctionne quel que soit l’état du disque." },
        ],
        availability:
          "Le déchiquetage de disques durs est offert aux entreprises du Grand Montréal avec collecte depuis Longueuil. Les organisations ailleurs au Canada peuvent expédier leurs disques de façon sécurisée ou les inclure dans une collecte par transporteur.",
        faqs: [
          { q: "Le déchiquetage est-il préférable à l’effacement d’un disque dur?", a: "Ni l’un ni l’autre n’est préférable dans tous les cas. Le déchiquetage détruit complètement le disque et fonctionne sur les disques défectueux. L’effacement laisse l’appareil intact. Beaucoup d’organisations exigent la destruction physique des disques qui ont contenu des données sensibles." },
          { q: "Les SSD peuvent-ils être déchiquetés?", a: "Oui. Les SSD, y compris les modules M.2 et NVMe, peuvent être détruits physiquement. Comme ils stockent les données sur de petites puces de mémoire, la destruction physique est une exigence courante pour ces supports." },
          { q: "Faut-il retirer les disques des ordinateurs avant le déchiquetage?", a: "Non. Nous pouvons retirer les disques des ordinateurs, portables et serveurs à leur arrivée. Si votre politique exige un retrait dans vos locaux, vous pouvez nous envoyer les disques en vrac." },
          { q: "Vais-je recevoir un certificat de destruction?", a: "Oui. Un certificat de destruction pour les disques durs est fourni gratuitement. Indiquez-nous si vous avez besoin de renseignements particuliers, comme une référence à votre liste d’actifs." },
          { q: "Que deviennent les disques durs déchiquetés?", a: "Les matières déchiquetées contiennent de l’aluminium, de l’acier et d’autres matières récupérables. Elles sont recyclées par des filières qualifiées en aval." },
          { q: "Combien de disques pouvez-vous traiter?", a: "D’une seule boîte de disques aux grandes quantités des centres de données. Envoyez-nous une estimation et nous confirmerons la logistique." },
        ],
        seo: {
          title: "Déchiquetage de disques durs et de SSD | Suntech Recycle",
          description: "Déchiquetage physique de disques durs et de SSD pour les entreprises, avec certificat de destruction. Disques en vrac ou installés, partout au Canada.",
        },
        keywords: {
          primary: "déchiquetage de disques durs",
          secondary: ["destruction de disques durs", "destruction SSD", "destruction physique des données"],
          intent: "transactional",
        },
      },
    },
  },

  /* ── ITAD ──────────────────────────────────────────────────────────── */
  {
    slug: "itad",
    image: "team-workstation",
    certifications: ["r2v3", "iso14001", "iso45001"],
    relatedServices: ["secure-data-destruction", "data-center-decommissioning", "it-equipment-disposal", "electronic-scrap-buying"],
    relatedMaterials: ["server-scrap", "scrap-motherboards", "hard-drive-ssd-scrap"],
    relatedIndustries: ["businesses", "data-centres", "healthcare", "government", "it-companies"],
    copy: {
      en: {
        h1: "IT asset disposition (ITAD) services",
        summary: "A documented process for retiring IT assets: inventory, data security, recycling and scrap value recovery.",
        intro: [
          "IT asset disposition (ITAD) is the managed retirement of IT equipment: accounting for each asset, protecting the data on it and making sure it ends up in the right place. Suntech Recycle provides ITAD for organizations that need more than a pickup.",
          "We reconcile what we receive against your records, destroy data on storage devices, recycle equipment at our R2v3 certified facility and recover value from eligible electronic scrap. Our ITAD service is based on recycling and material recovery; we do not resell retired equipment.",
        ],
        audience: [
          "Enterprises with formal IT asset management",
          "Organizations with privacy, audit or regulatory requirements",
          "IT departments managing refresh cycles across sites",
          "Data centres and colocation customers",
          "Managed service providers retiring client assets",
        ],
        equipmentTitle: "Assets covered",
        equipment: [
          "Laptops, desktops and workstations",
          "Servers, storage and networking equipment",
          "Phones, tablets and mobile devices",
          "Loose drives and backup media",
          "Peripherals, docks and monitors",
          "Data centre infrastructure",
        ],
        process: [
          { title: "Asset list", body: "You share your inventory, or we work from quantities and locations if no list exists." },
          { title: "Secure logistics", body: "Assets are collected in Greater Montreal or shipped or freighted to our facility from other regions." },
          { title: "Reconciliation and data destruction", body: "Assets are checked against your list and data-bearing devices are destroyed or wiped." },
          { title: "Recycling, value and reporting", body: "Equipment is recycled, eligible scrap is valued, and you receive documentation to close out the assets." },
        ],
        benefits: [
          { title: "Assets accounted for", body: "Reconciling received equipment against your list helps you close out assets cleanly and spot anything missing." },
          { title: "Data security built in", body: "Every data-bearing device follows our documented data security process, with a certificate of destruction for hard drives." },
          { title: "Value from scrap", body: "Boards, processors, memory and other eligible scrap are valued and can offset the cost of disposition." },
          { title: "Certified processing", body: "Retired assets are processed at a facility certified to R2v3, ISO 14001 and ISO 45001." },
        ],
        availability:
          "ITAD is available for organizations across Greater Montreal, with collection from our Longueuil facility, and for organizations elsewhere in Quebec and in Ontario, Alberta, Saskatchewan and British Columbia through freight collection or secure shipping.",
        faqs: [
          { q: "What is IT asset disposition (ITAD)?", a: "ITAD is the process of retiring IT equipment in a controlled, documented way: tracking each asset, destroying data on storage devices and recycling or otherwise managing the equipment responsibly. It gives organizations a record of what happened to every retired asset." },
          { q: "How is ITAD different from electronics recycling?", a: "Electronics recycling focuses on processing the equipment. ITAD adds asset-level accountability: reconciliation against your records, data destruction documentation and reporting for finance, IT and compliance teams." },
          { q: "Do you resell or refurbish retired equipment?", a: "No. Our ITAD service is based on secure data destruction, recycling and material recovery. Value comes from purchasing eligible electronic scrap, not from reselling equipment." },
          { q: "What documentation will we receive?", a: "You receive documentation of the assets received and processed and a certificate of destruction for hard drives. If you provide an asset list, we reconcile against it and report any differences." },
          { q: "Can ITAD cover multiple locations?", a: "Yes. Collections from several sites can be coordinated. In Greater Montreal we collect from our facility; elsewhere we arrange freight or shipping." },
          { q: "Is our equipment worth anything?", a: "Retired IT equipment often contains eligible scrap such as circuit boards, processors and memory. Valuation depends on type, grade, quantity and market conditions and is set out in our quote." },
          { q: "Is Suntech certified for ITAD?", a: "Suntech is certified to SERI R2v3, a standard for responsible electronics recycling and ITAD, as well as ISO 14001 and ISO 45001." },
        ],
        seo: {
          title: "IT Asset Disposition (ITAD) Services in Canada | Suntech Recycle",
          description: "Certified ITAD: asset reconciliation, secure data destruction, recycling and scrap value recovery, with documentation to close out retired assets.",
        },
        keywords: {
          primary: "IT asset disposition",
          secondary: ["ITAD services", "ITAD Canada", "IT asset disposal", "certified ITAD provider"],
          intent: "commercial",
        },
        imageAlt: "Suntech technicians at a workstation",
      },
      fr: {
        h1: "Services de disposition des actifs TI (ITAD)",
        summary: "Un processus documenté pour retirer les actifs TI : inventaire, sécurité des données, recyclage et valorisation des rebuts.",
        intro: [
          "La disposition des actifs TI (ITAD) est le retrait encadré de l’équipement informatique : comptabiliser chaque actif, protéger les données qu’il contient et s’assurer qu’il aboutit au bon endroit. Suntech Recycle offre l’ITAD aux organisations qui ont besoin de plus qu’une simple collecte.",
          "Nous rapprochons ce que nous recevons de vos registres, détruisons les données des supports de stockage, recyclons l’équipement à notre usine certifiée R2v3 et tirons la valeur des rebuts électroniques admissibles. Notre service d’ITAD repose sur le recyclage et la récupération des matières : nous ne revendons pas l’équipement retiré.",
        ],
        audience: [
          "Les grandes entreprises dotées d’une gestion formelle des actifs TI",
          "Les organisations soumises à des exigences de vie privée, d’audit ou réglementaires",
          "Les services TI qui gèrent des cycles de renouvellement sur plusieurs sites",
          "Les centres de données et les clients en colocation",
          "Les fournisseurs de services gérés qui retirent les actifs de leurs clients",
        ],
        equipmentTitle: "Actifs visés",
        equipment: [
          "Portables, ordinateurs de bureau et postes de travail",
          "Serveurs, stockage et équipement réseau",
          "Téléphones, tablettes et appareils mobiles",
          "Disques et supports de sauvegarde en vrac",
          "Périphériques, stations d’accueil et écrans",
          "Infrastructure de centres de données",
        ],
        process: [
          { title: "Liste d’actifs", body: "Vous nous transmettez votre inventaire, ou nous travaillons à partir des quantités et des emplacements s’il n’y a pas de liste." },
          { title: "Logistique sécurisée", body: "Les actifs sont collectés dans le Grand Montréal, ou expédiés ou transportés jusqu’à notre usine depuis les autres régions." },
          { title: "Rapprochement et destruction des données", body: "Les actifs sont comparés à votre liste et les supports contenant des données sont détruits ou effacés." },
          { title: "Recyclage, valeur et rapport", body: "L’équipement est recyclé, les rebuts admissibles sont évalués et vous recevez la documentation pour fermer le dossier des actifs." },
        ],
        benefits: [
          { title: "Des actifs comptabilisés", body: "Le rapprochement de l’équipement reçu avec votre liste vous aide à fermer proprement le dossier des actifs et à repérer ce qui manque." },
          { title: "Sécurité des données intégrée", body: "Chaque support contenant des données suit notre processus documenté de sécurité des données, avec un certificat de destruction pour les disques durs." },
          { title: "De la valeur tirée des rebuts", body: "Les cartes, processeurs, la mémoire et les autres rebuts admissibles sont évalués et peuvent compenser le coût de la disposition." },
          { title: "Un traitement certifié", body: "Les actifs retirés sont traités dans une usine certifiée R2v3, ISO 14001 et ISO 45001." },
        ],
        availability:
          "L’ITAD est offert aux organisations du Grand Montréal, avec collecte depuis notre usine de Longueuil, et aux organisations des autres régions du Québec ainsi que de l’Ontario, de l’Alberta, de la Saskatchewan et de la Colombie-Britannique par collecte par transporteur ou expédition sécurisée.",
        faqs: [
          { q: "Qu’est-ce que la disposition des actifs TI (ITAD)?", a: "L’ITAD est le processus qui permet de retirer l’équipement informatique de façon contrôlée et documentée : suivre chaque actif, détruire les données des supports de stockage et recycler ou gérer l’équipement de façon responsable. L’organisation obtient ainsi une trace de ce qui est arrivé à chaque actif retiré." },
          { q: "En quoi l’ITAD diffère-t-il du recyclage électronique?", a: "Le recyclage électronique porte sur le traitement de l’équipement. L’ITAD y ajoute la responsabilité par actif : rapprochement avec vos registres, preuve de destruction des données et rapports pour les équipes des finances, des TI et de la conformité." },
          { q: "Revendez-vous ou remettez-vous à neuf l’équipement retiré?", a: "Non. Notre service d’ITAD repose sur la destruction sécurisée des données, le recyclage et la récupération des matières. La valeur provient de l’achat de rebuts électroniques admissibles, pas de la revente d’équipement." },
          { q: "Quelle documentation recevrons-nous?", a: "Vous recevez la documentation des actifs reçus et traités ainsi qu’un certificat de destruction pour les disques durs. Si vous fournissez une liste d’actifs, nous effectuons le rapprochement et signalons les écarts." },
          { q: "L’ITAD peut-il couvrir plusieurs emplacements?", a: "Oui. Les collectes sur plusieurs sites peuvent être coordonnées. Dans le Grand Montréal, nous collectons depuis notre usine; ailleurs, nous organisons le transport ou l’expédition." },
          { q: "Notre équipement a-t-il une valeur?", a: "L’équipement informatique retiré contient souvent des rebuts admissibles comme des cartes électroniques, des processeurs et de la mémoire. La valeur dépend du type, de la catégorie, de la quantité et du marché; elle est précisée dans notre soumission." },
          { q: "Suntech est-elle certifiée pour l’ITAD?", a: "Suntech est certifiée SERI R2v3, une norme de recyclage responsable de l’électronique et d’ITAD, ainsi qu’ISO 14001 et ISO 45001." },
        ],
        seo: {
          title: "Disposition des actifs TI (ITAD) au Canada | Suntech Recycle",
          description: "ITAD certifié : rapprochement des actifs, destruction des données, recyclage et valorisation des rebuts, avec documentation pour fermer le dossier.",
        },
        keywords: {
          primary: "disposition des actifs TI",
          secondary: ["ITAD Québec", "services ITAD", "disposition de matériel informatique"],
          intent: "commercial",
        },
        imageAlt: "Techniciens de Suntech à un poste de travail",
      },
    },
  },

  /* ── Data centre decommissioning ───────────────────────────────────── */
  {
    slug: "data-center-decommissioning",
    certifications: ["r2v3", "iso45001"],
    relatedServices: ["server-recycling", "networking-equipment-recycling", "hard-drive-shredding", "itad"],
    relatedMaterials: ["server-scrap", "networking-equipment-scrap", "computer-cables", "computer-power-supplies"],
    relatedIndustries: ["data-centres", "it-companies", "government"],
    copy: {
      en: {
        h1: "Data centre decommissioning",
        summary: "Removal and recycling of servers, storage, networking, cabling and power equipment from data centres and server rooms.",
        intro: [
          "Decommissioning a data centre, a cage or a server room means retiring servers, storage, networking gear, cabling and power equipment, often on a deadline and with data security requirements. Suntech Recycle plans and carries out the removal and recycling of that equipment.",
          "We work from your inventory and site conditions, keep data-bearing equipment under documented control, and process everything at our R2v3 certified facility in Longueuil, with value recovered from eligible server and networking scrap.",
        ],
        audience: [
          "Enterprises closing or consolidating on-premise data centres",
          "Colocation customers vacating cages and suites",
          "Hosting and cloud providers refreshing infrastructure",
          "Public sector organizations consolidating server rooms",
          "Hospitals and universities retiring legacy infrastructure",
        ],
        equipmentTitle: "Equipment included",
        equipment: [
          "Rack, tower and blade servers",
          "Storage arrays, disk shelves and tape libraries",
          "Switches, routers, firewalls and optics",
          "Copper and fibre cabling, patch panels",
          "PDUs and power equipment (UPS batteries declared in advance)",
          "Racks, cabinets and rails",
        ],
        process: [
          { title: "Site and inventory review", body: "We review your equipment list, rack layout, access, loading dock and the deadline for vacating the space." },
          { title: "Removal plan", body: "We agree on sequencing, how data-bearing equipment is handled and the documentation you need." },
          { title: "De-installation and transport", body: "Equipment is removed and transported to our facility, by our team in Greater Montreal or by arranged freight elsewhere." },
          { title: "Processing and close-out", body: "Drives are destroyed, equipment is recycled, eligible scrap is valued and you receive documentation for project close-out." },
        ],
        benefits: [
          { title: "Planned around your deadline", body: "Lease ends and migration dates drive decommissioning. We plan the removal sequence around them." },
          { title: "Data under control", body: "Servers and storage are treated as data-bearing equipment from removal to destruction." },
          { title: "Safety-managed handling", body: "Heavy and bulky equipment is handled under our ISO 45001 occupational health and safety management system." },
          { title: "Scrap value recovered", body: "Server boards, processors, memory and networking scrap are valued and can offset project costs." },
        ],
        availability:
          "Decommissioning projects in Greater Montreal are handled from our Longueuil facility. For data centres in Ottawa, Toronto, Calgary, Edmonton, Vancouver and other markets, we plan transport by freight and coordinate on-site requirements with you.",
        faqs: [
          { q: "What does data centre decommissioning include?", a: "It typically includes inventory of the equipment, de-racking and removal of servers, storage and networking gear, removal of cabling and power equipment, secure handling of data-bearing devices, transport, recycling and final documentation." },
          { q: "How do you handle drives during a decommissioning?", a: "Servers and storage are treated as data-bearing equipment from the moment they are removed. Drives are destroyed or wiped through our documented process and you receive documentation of destruction." },
          { q: "Can you work around a lease end date?", a: "Yes. Tell us the date the space must be vacated and any access restrictions, and we will plan the removal sequence around them." },
          { q: "Do you remove cabling and racks?", a: "Yes. Copper and fibre cabling, patch panels, racks and cabinets can be included. Under-floor and overhead cabling should be described in advance so we can plan safely." },
          { q: "What about UPS units and batteries?", a: "UPS units can be included, but batteries must be declared before the project so they can be packed and transported according to the regulations that apply." },
          { q: "Can decommissioned equipment offset the project cost?", a: "Often, yes. Server motherboards, processors, memory and networking boards are valuable electronic scrap. Valuation depends on the equipment, grade, quantity and market conditions." },
          { q: "Do you handle decommissioning outside Quebec?", a: "Yes, by arrangement. We coordinate freight transport from data centres in other provinces and plan on-site requirements with you. We do not have local offices outside Longueuil." },
        ],
        seo: {
          title: "Data Centre Decommissioning & Server Removal | Suntech Recycle",
          description: "Data centre and server room decommissioning: servers, storage, networking, cabling and power equipment removed, drives destroyed, equipment recycled.",
        },
        keywords: {
          primary: "data centre decommissioning",
          secondary: ["data center decommissioning", "server room decommissioning", "data centre equipment removal", "colocation decommissioning"],
          intent: "commercial",
        },
      },
      fr: {
        h1: "Démantèlement de centres de données",
        summary: "Retrait et recyclage des serveurs, du stockage, de l’équipement réseau, du câblage et de l’équipement électrique des centres de données et salles de serveurs.",
        intro: [
          "Démanteler un centre de données, une cage ou une salle de serveurs, c’est retirer serveurs, stockage, équipement réseau, câblage et équipement électrique, souvent dans un délai serré et avec des exigences de sécurité des données. Suntech Recycle planifie et réalise le retrait et le recyclage de cet équipement.",
          "Nous travaillons à partir de votre inventaire et des conditions du site, gardons l’équipement contenant des données sous contrôle documenté et traitons le tout à notre usine certifiée R2v3 de Longueuil, en tirant la valeur des rebuts de serveurs et de réseau admissibles.",
        ],
        audience: [
          "Les entreprises qui ferment ou regroupent leurs centres de données",
          "Les clients en colocation qui libèrent des cages et des suites",
          "Les hébergeurs et fournisseurs infonuagiques qui renouvellent leur infrastructure",
          "Les organismes publics qui regroupent leurs salles de serveurs",
          "Les hôpitaux et les universités qui retirent leur infrastructure désuète",
        ],
        equipmentTitle: "Équipement visé",
        equipment: [
          "Serveurs en baie, en tour et lames",
          "Baies de stockage, tiroirs de disques et bibliothèques de bandes",
          "Commutateurs, routeurs, pare-feu et modules optiques",
          "Câblage en cuivre et en fibre, panneaux de brassage",
          "Unités de distribution d’alimentation et équipement électrique (batteries d’onduleurs déclarées à l’avance)",
          "Baies, armoires et rails",
        ],
        process: [
          { title: "Revue du site et de l’inventaire", body: "Nous examinons votre liste d’équipement, la disposition des baies, les accès, le quai de chargement et la date limite pour libérer l’espace." },
          { title: "Plan de retrait", body: "Nous convenons de la séquence, du traitement de l’équipement contenant des données et de la documentation requise." },
          { title: "Désinstallation et transport", body: "L’équipement est retiré et transporté à notre usine, par notre équipe dans le Grand Montréal ou par un transporteur ailleurs." },
          { title: "Traitement et clôture", body: "Les disques sont détruits, l’équipement est recyclé, les rebuts admissibles sont évalués et vous recevez la documentation de clôture du projet." },
        ],
        benefits: [
          { title: "Planifié selon votre échéance", body: "Les fins de bail et les dates de migration dictent le démantèlement. Nous planifions la séquence de retrait en conséquence." },
          { title: "Des données sous contrôle", body: "Les serveurs et le stockage sont traités comme de l’équipement contenant des données, du retrait jusqu’à la destruction." },
          { title: "Une manutention encadrée", body: "L’équipement lourd et encombrant est manipulé selon notre système de gestion de la santé et de la sécurité du travail ISO 45001." },
          { title: "La valeur des rebuts récupérée", body: "Les cartes de serveurs, processeurs, la mémoire et les rebuts réseau sont évalués et peuvent compenser les coûts du projet." },
        ],
        availability:
          "Les projets de démantèlement dans le Grand Montréal sont réalisés depuis notre usine de Longueuil. Pour les centres de données d’Ottawa, de Toronto, de Calgary, d’Edmonton, de Vancouver et des autres marchés, nous planifions le transport par transporteur et coordonnons avec vous les exigences sur place.",
        faqs: [
          { q: "Que comprend le démantèlement d’un centre de données?", a: "Il comprend généralement l’inventaire de l’équipement, le démontage et le retrait des serveurs, du stockage et de l’équipement réseau, le retrait du câblage et de l’équipement électrique, le traitement sécurisé des supports contenant des données, le transport, le recyclage et la documentation finale." },
          { q: "Comment traitez-vous les disques lors d’un démantèlement?", a: "Les serveurs et le stockage sont traités comme de l’équipement contenant des données dès leur retrait. Les disques sont détruits ou effacés selon notre processus documenté et vous recevez une preuve de destruction." },
          { q: "Pouvez-vous respecter une date de fin de bail?", a: "Oui. Indiquez-nous la date à laquelle l’espace doit être libéré et les restrictions d’accès, et nous planifierons la séquence de retrait en conséquence." },
          { q: "Retirez-vous le câblage et les baies?", a: "Oui. Le câblage en cuivre et en fibre, les panneaux de brassage, les baies et les armoires peuvent être inclus. Décrivez à l’avance le câblage sous le plancher et au plafond pour que nous planifiions le travail de façon sécuritaire." },
          { q: "Qu’en est-il des onduleurs et des batteries?", a: "Les onduleurs peuvent être inclus, mais les batteries doivent être déclarées avant le projet afin d’être emballées et transportées selon la réglementation applicable." },
          { q: "L’équipement démantelé peut-il compenser le coût du projet?", a: "Souvent, oui. Les cartes mères de serveurs, les processeurs, la mémoire et les cartes réseau sont des rebuts électroniques de valeur. La valeur dépend de l’équipement, de la catégorie, de la quantité et du marché." },
          { q: "Faites-vous des démantèlements à l’extérieur du Québec?", a: "Oui, sur entente. Nous coordonnons le transport par transporteur depuis les centres de données des autres provinces et planifions avec vous les exigences sur place. Nous n’avons pas de bureau à l’extérieur de Longueuil." },
        ],
        seo: {
          title: "Démantèlement de centres de données | Suntech Recycle",
          description: "Démantèlement de centres de données et de salles de serveurs : serveurs, stockage, réseau et câblage retirés, disques détruits, équipement recyclé.",
        },
        keywords: {
          primary: "démantèlement de centre de données",
          secondary: ["démantèlement salle de serveurs", "retrait équipement centre de données", "recyclage serveurs centre de données"],
          intent: "commercial",
        },
      },
    },
  },
];
