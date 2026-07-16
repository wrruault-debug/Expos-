import { PrismaClient, ItemType } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import slugify from "slugify";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

function slug(title: string) {
  return slugify(title, { lower: true, strict: true, locale: "fr" });
}

const museums: Array<{
  title: string;
  subtitle: string;
  description: string;
  address: string;
  arrondissement: number;
  website: string;
  tags: string;
  featured?: boolean;
}> = [
  {
    title: "Musée du Louvre",
    subtitle: "Le plus grand musée d'art du monde",
    description:
      "Ancienne résidence royale devenue en 1793 le plus grand musée du monde, le Louvre conserve la Joconde, la Vénus de Milo et des collections couvrant l'Antiquité jusqu'au XIXe siècle, réparties sous la pyramide de verre de Pei et dans les ailes Sully, Denon et Richelieu.",
    address: "Rue de Rivoli, 75001 Paris",
    arrondissement: 1,
    website: "https://www.louvre.fr",
    tags: "art ancien,peinture,antiquités,incontournable",
    featured: true,
  },
  {
    title: "Musée d'Orsay",
    subtitle: "L'impressionnisme dans une ancienne gare",
    description:
      "Installé dans l'ancienne gare d'Orsay, ce musée abrite la plus riche collection au monde d'œuvres impressionnistes et post-impressionnistes : Monet, Degas, Van Gogh, Cézanne, Renoir, sous une verrière Belle Époque.",
    address: "1 Rue de la Légion d'Honneur, 75007 Paris",
    arrondissement: 7,
    website: "https://www.musee-orsay.fr",
    tags: "impressionnisme,peinture,XIXe siècle,incontournable",
    featured: true,
  },
  {
    title: "Musée de l'Orangerie",
    subtitle: "Les Nymphéas de Monet",
    description:
      "Niché dans le jardin des Tuileries, ce musée est célèbre pour ses deux salles ovales entièrement consacrées aux Nymphéas de Claude Monet, ainsi que pour la collection Walter-Guillaume (Cézanne, Renoir, Matisse, Modigliani).",
    address: "Jardin des Tuileries, 75001 Paris",
    arrondissement: 1,
    website: "https://www.musee-orangerie.fr",
    tags: "impressionnisme,Monet,peinture",
  },
  {
    title: "Musée Rodin",
    subtitle: "L'atelier du sculpteur, entre hôtel particulier et jardin",
    description:
      "Dans l'hôtel Biron et son jardin de roses, le musée Rodin présente Le Penseur, Le Baiser et la quasi-totalité de l'œuvre du sculpteur, aux côtés de pièces de Camille Claudel.",
    address: "77 Rue de Varenne, 75007 Paris",
    arrondissement: 7,
    website: "https://www.musee-rodin.fr",
    tags: "sculpture,jardin,Rodin",
  },
  {
    title: "Musée Picasso Paris",
    subtitle: "La plus grande collection publique Picasso",
    description:
      "Installé dans l'hôtel Salé au cœur du Marais, le musée conserve plus de 5000 œuvres de Pablo Picasso, données par ses héritiers en dation, retraçant l'ensemble de sa carrière.",
    address: "5 Rue de Thorigny, 75003 Paris",
    arrondissement: 3,
    website: "https://www.museepicassoparis.fr",
    tags: "Picasso,art moderne,peinture",
  },
  {
    title: "Petit Palais",
    subtitle: "Musée des Beaux-Arts de la Ville de Paris",
    description:
      "Construit pour l'Exposition universelle de 1900, le Petit Palais présente gratuitement ses collections permanentes : antiquités, art médiéval et Renaissance, peinture du XIXe siècle, autour d'un jardin intérieur.",
    address: "Av. Winston Churchill, 75008 Paris",
    arrondissement: 8,
    website: "https://www.petitpalais.paris.fr",
    tags: "beaux-arts,gratuit,XIXe siècle",
  },
  {
    title: "Grand Palais",
    subtitle: "La verrière monumentale des grandes expositions",
    description:
      "Symbole de l'architecture métallique parisienne, le Grand Palais accueille de grandes expositions temporaires d'art et des événements culturels sous sa nef de verre récemment restaurée.",
    address: "3 Av. du Général Eisenhower, 75008 Paris",
    arrondissement: 8,
    website: "https://www.grandpalais.fr",
    tags: "expositions temporaires,architecture",
  },
  {
    title: "Palais de Tokyo",
    subtitle: "Création contemporaine et expérimentation",
    description:
      "L'un des plus grands centres d'art contemporain d'Europe, sans collection permanente, dédié à la création la plus actuelle avec des expositions audacieuses et un programme continu de nouvelles productions.",
    address: "13 Av. du Président Wilson, 75116 Paris",
    arrondissement: 16,
    website: "https://palaisdetokyo.com",
    tags: "art contemporain,expositions temporaires",
  },
  {
    title: "Musée d'Art Moderne de Paris",
    subtitle: "De Matisse à l'art d'aujourd'hui",
    description:
      "Voisin du Palais de Tokyo, ce musée municipal gratuit conserve la Fée Électricité de Raoul Dufy et de riches collections d'art moderne et contemporain, du fauvisme aux pratiques actuelles.",
    address: "11 Av. du Président Wilson, 75116 Paris",
    arrondissement: 16,
    website: "https://www.mam.paris.fr",
    tags: "art moderne,gratuit,art contemporain",
  },
  {
    title: "Fondation Louis Vuitton",
    subtitle: "Architecture de Frank Gehry au Bois de Boulogne",
    description:
      "Vaisseau de verre signé Frank Gehry au cœur du Bois de Boulogne, la Fondation présente sa collection d'art moderne et contemporain ainsi que de grandes expositions monographiques.",
    address: "8 Av. du Mahatma Gandhi, 75116 Paris",
    arrondissement: 16,
    website: "https://www.fondationlouisvuitton.fr",
    tags: "art contemporain,architecture,expositions temporaires",
  },
  {
    title: "Musée du quai Branly - Jacques Chirac",
    subtitle: "Arts et civilisations d'Afrique, d'Asie, d'Océanie et des Amériques",
    description:
      "Conçu par Jean Nouvel au bord de la Seine, ce musée dédié aux arts non-occidentaux présente masques, textiles et objets rituels dans un parcours immersif entouré d'un mur végétal.",
    address: "37 Quai Branly, 75007 Paris",
    arrondissement: 7,
    website: "https://www.quaibranly.fr",
    tags: "arts premiers,anthropologie,architecture",
  },
  {
    title: "Musée de Cluny - Moyen Âge",
    subtitle: "La Dame à la licorne et les thermes gallo-romains",
    description:
      "Bâti sur d'anciens thermes gallo-romains, ce musée national consacré au Moyen Âge conserve la célèbre tapisserie de la Dame à la licorne et un exceptionnel ensemble de vitraux et d'orfèvrerie.",
    address: "28 Rue Du Sommerard, 75005 Paris",
    arrondissement: 5,
    website: "https://www.musee-moyenage.fr",
    tags: "Moyen Âge,tapisserie,antiquités",
  },
  {
    title: "Musée Carnavalet",
    subtitle: "L'histoire de Paris, gratuitement",
    description:
      "À travers deux hôtels particuliers du Marais, le musée Carnavalet raconte l'histoire de Paris depuis la préhistoire jusqu'à nos jours, enseignes, reconstitutions d'intérieurs et souvenirs révolutionnaires.",
    address: "16 Rue des Francs Bourgeois, 75003 Paris",
    arrondissement: 3,
    website: "https://www.carnavalet.paris.fr",
    tags: "histoire,gratuit,Paris",
  },
  {
    title: "Musée Marmottan Monet",
    subtitle: "La plus grande collection d'œuvres de Monet",
    description:
      "Discret hôtel particulier bordant le Bois de Boulogne, le musée Marmottan Monet conserve le plus important fonds mondial d'œuvres de Claude Monet, dont Impression, soleil levant.",
    address: "2 Rue Louis Boilly, 75016 Paris",
    arrondissement: 16,
    website: "https://www.marmottan.fr",
    tags: "impressionnisme,Monet,peinture",
  },
  {
    title: "Musée Jacquemart-André",
    subtitle: "Un hôtel particulier du XIXe siècle intact",
    description:
      "Ancienne demeure d'un couple de collectionneurs, cet hôtel particulier a conservé son décor d'origine et présente peintures italiennes, flamandes et françaises dans un cadre remarquablement préservé.",
    address: "158 Boulevard Haussmann, 75008 Paris",
    arrondissement: 8,
    website: "https://www.musee-jacquemart-andre.com",
    tags: "hôtel particulier,peinture,Renaissance",
  },
  {
    title: "Grande Galerie de l'Évolution",
    subtitle: "Le Muséum national d'Histoire naturelle",
    description:
      "Au sein du Jardin des Plantes, cette galerie met en scène l'évolution du vivant à travers une majestueuse parade d'animaux naturalisés, sous une verrière du XIXe siècle magistralement rénovée.",
    address: "36 Rue Geoffroy Saint-Hilaire, 75005 Paris",
    arrondissement: 5,
    website: "https://www.jardindesplantes.net",
    tags: "sciences naturelles,famille,jardin",
  },
  {
    title: "Cité des Sciences et de l'Industrie",
    subtitle: "Le plus grand musée scientifique d'Europe",
    description:
      "Au parc de la Villette, la Cité des Sciences propose expositions interactives, planétarium et l'Argonaute, un vrai sous-marin, pour explorer les sciences en famille.",
    address: "30 Av. Corentin Cariou, 75019 Paris",
    arrondissement: 19,
    website: "https://www.cite-sciences.fr",
    tags: "sciences,famille,interactif",
  },
  {
    title: "Musée de l'Homme",
    subtitle: "L'aventure humaine, de l'origine à nos jours",
    description:
      "Dans l'aile Passy du Palais de Chaillot, le musée de l'Homme retrace l'histoire de l'espèce humaine à travers l'anthropologie, la préhistoire et l'ethnologie, avec vue sur la tour Eiffel.",
    address: "17 Place du Trocadéro, 75016 Paris",
    arrondissement: 16,
    website: "https://www.museedelhomme.fr",
    tags: "anthropologie,préhistoire,famille",
  },
  {
    title: "Bourse de Commerce - Pinault Collection",
    subtitle: "Art contemporain sous la coupole de Tadao Ando",
    description:
      "Ancienne halle aux blés restaurée par Tadao Ando, la Bourse de Commerce présente par rotation la collection d'art contemporain de François Pinault au cœur des Halles.",
    address: "2 Rue de Viarmes, 75001 Paris",
    arrondissement: 1,
    website: "https://www.pinaultcollection.com",
    tags: "art contemporain,architecture",
  },
  {
    title: "Institut du Monde Arabe",
    subtitle: "Arts et civilisations du monde arabe",
    description:
      "Bâtiment emblématique de Jean Nouvel avec sa façade à moucharabiehs photosensibles, l'IMA présente les arts et civilisations du monde arabe à travers ses collections et ses grandes expositions.",
    address: "1 Rue des Fossés Saint-Bernard, 75005 Paris",
    arrondissement: 5,
    website: "https://www.imarabe.org",
    tags: "arts islamiques,architecture,civilisation",
  },
  {
    title: "Musée des Arts Décoratifs",
    subtitle: "Design, mode et arts décoratifs depuis le Moyen Âge",
    description:
      "Dans l'aile de Rohan du palais du Louvre, ce musée retrace l'histoire des arts décoratifs et du design du Moyen Âge à nos jours, avec un vaste département dédié à la mode et au textile.",
    address: "107 Rue de Rivoli, 75001 Paris",
    arrondissement: 1,
    website: "https://www.madparis.fr",
    tags: "arts décoratifs,mode,design",
  },
  {
    title: "Musée du Luxembourg",
    subtitle: "Expositions temporaires au cœur du jardin du Luxembourg",
    description:
      "Premier musée public de France ouvert dès 1750, le musée du Luxembourg accueille aujourd'hui de grandes expositions temporaires consacrées à l'histoire de l'art, en bordure du jardin du Luxembourg.",
    address: "19 Rue de Vaugirard, 75006 Paris",
    arrondissement: 6,
    website: "https://museeduluxembourg.fr",
    tags: "expositions temporaires,peinture",
  },
  {
    title: "Centre Pompidou",
    subtitle: "Art moderne et contemporain",
    description:
      "Avec sa structure high-tech signée Renzo Piano et Richard Rogers, le Centre Pompidou rassemble l'une des toutes premières collections d'art moderne et contemporain au monde, de Matisse à aujourd'hui.",
    address: "Place Georges-Pompidou, 75004 Paris",
    arrondissement: 4,
    website: "https://www.centrepompidou.fr",
    tags: "art moderne,art contemporain,architecture",
  },
];

const exhibitions: Array<{
  title: string;
  subtitle: string;
  description: string;
  venueName: string;
  startDate: string;
  endDate: string;
  tags: string;
  featured?: boolean;
}> = [
  {
    title: "Figures du fou. Du Moyen Âge aux Romantiques",
    subtitle: "Louvre",
    description:
      "Une traversée de sept siècles d'histoire de l'art autour de la figure du fou, du bouffon médiéval à l'insensé romantique, entre satire, marginalité et mélancolie.",
    venueName: "Musée du Louvre",
    startDate: "2026-02-12",
    endDate: "2026-06-01",
    tags: "peinture,histoire de l'art",
    featured: true,
  },
  {
    title: "Caillebotte, peindre les hommes",
    subtitle: "Musée d'Orsay",
    description:
      "Une relecture de l'œuvre de Gustave Caillebotte à travers ses représentations audacieuses de la masculinité et de la vie moderne dans le Paris haussmannien.",
    venueName: "Musée d'Orsay",
    startDate: "2025-10-07",
    endDate: "2026-01-25",
    tags: "impressionnisme,peinture",
  },
  {
    title: "Man Ray et la mode",
    subtitle: "Musée du Luxembourg",
    description:
      "Photographies de mode et portraits de Man Ray réalisés pour les plus grands magazines, révélant son regard surréaliste sur l'élégance parisienne de l'entre-deux-guerres.",
    venueName: "Petit Palais",
    startDate: "2026-03-18",
    endDate: "2026-07-19",
    tags: "photographie,mode,surréalisme",
    featured: true,
  },
  {
    title: "Arte Povera",
    subtitle: "Rétrospective d'un mouvement radical",
    description:
      "Panorama du mouvement italien Arte Povera à travers les œuvres de Kounellis, Merz, Pistoletto et Boetti, entre matériaux pauvres et gestes conceptuels.",
    venueName: "Bourse de Commerce - Pinault Collection",
    startDate: "2025-11-14",
    endDate: "2026-08-31",
    tags: "art contemporain,sculpture",
  },
  {
    title: "Mark Rothko",
    subtitle: "Rétrospective monumentale",
    description:
      "La plus vaste rétrospective consacrée à Mark Rothko depuis vingt ans, retraçant l'ensemble de sa carrière jusqu'à ses champs de couleur emblématiques.",
    venueName: "Fondation Louis Vuitton",
    startDate: "2025-10-17",
    endDate: "2026-04-02",
    tags: "art moderne,peinture",
    featured: true,
  },
  {
    title: "Nuits électriques. Paris, la ville lumière 1900-1939",
    subtitle: "",
    description:
      "Comment l'électrification a transformé la vie nocturne parisienne : cabarets, expositions universelles, publicité lumineuse et imaginaire de la fête, entre peinture, affiche et photographie.",
    venueName: "Petit Palais",
    startDate: "2026-01-20",
    endDate: "2026-05-17",
    tags: "histoire,Paris,photographie",
  },
  {
    title: "Vasarely, le partage des formes",
    subtitle: "",
    description:
      "Grande exposition consacrée au père de l'Op Art, Victor Vasarely, entre géométrie, illusion optique et utopie d'un art accessible à tous.",
    venueName: "Centre Pompidou",
    startDate: "2025-09-03",
    endDate: "2026-02-09",
    tags: "art moderne,art cinétique",
  },
  {
    title: "Les Choses. Une histoire de la nature morte",
    subtitle: "",
    description:
      "Une traversée du genre de la nature morte de l'Antiquité à l'art contemporain, entre vanités, objets du quotidien et regard sur la consommation.",
    venueName: "Musée du Louvre",
    startDate: "2025-10-12",
    endDate: "2026-01-23",
    tags: "peinture,histoire de l'art",
  },
  {
    title: "Cartier et les arts de l'Islam",
    subtitle: "Aux sources de la modernité",
    description:
      "Comment les motifs et couleurs de l'art islamique ont nourri les créations les plus emblématiques de la maison Cartier au XXe siècle, dialogue entre bijoux, dessins et arts décoratifs.",
    venueName: "Musée des Arts Décoratifs",
    startDate: "2025-10-22",
    endDate: "2026-03-08",
    tags: "arts décoratifs,arts islamiques,bijoux",
  },
  {
    title: "Océans, une plongée immersive",
    subtitle: "",
    description:
      "Exposition immersive et interactive sur la biodiversité marine et les enjeux de préservation des océans, entre installations vidéo et dispositifs pédagogiques pour toute la famille.",
    venueName: "Cité des Sciences et de l'Industrie",
    startDate: "2025-06-10",
    endDate: "2026-08-30",
    tags: "sciences,famille,interactif",
  },
  {
    title: "Les Origines du monde. L'invention de la nature au XIXe siècle",
    subtitle: "",
    description:
      "Une exploration du rapport entre art et sciences naturelles au XIXe siècle, entre carnets d'expédition, planches botaniques et peinture de paysage.",
    venueName: "Grande Galerie de l'Évolution",
    startDate: "2025-11-05",
    endDate: "2026-04-19",
    tags: "sciences naturelles,histoire de l'art",
  },
  {
    title: "Amedeo Modigliani, un peintre et son marchand",
    subtitle: "",
    description:
      "Une plongée dans la relation entre Modigliani et son marchand Léopold Zborowski, éclairant la genèse de ses portraits et nus emblématiques du Montparnasse des années 1910.",
    venueName: "Musée de l'Orangerie",
    startDate: "2026-02-25",
    endDate: "2026-06-14",
    tags: "art moderne,peinture",
  },
  {
    title: "Pharaon des Deux Terres. L'épopée africaine des rois de Napata",
    subtitle: "",
    description:
      "Redécouverte du royaume de Koush et de sa XXVe dynastie, les pharaons nubiens qui régnèrent sur l'Égypte, à travers statues monumentales, bijoux et stèles.",
    venueName: "Musée du Louvre",
    startDate: "2025-04-08",
    endDate: "2026-07-26",
    tags: "antiquités,Égypte,archéologie",
  },
  {
    title: "Lee Miller",
    subtitle: "Photographe, de la mode à la guerre",
    description:
      "Rétrospective consacrée à Lee Miller, du surréalisme parisien à ses photographies de la Seconde Guerre mondiale, portrait d'une artiste aux multiples vies.",
    venueName: "Musée du Luxembourg",
    startDate: "2025-09-16",
    endDate: "2026-01-11",
    tags: "photographie,surréalisme",
  },
  {
    title: "Sérénissime! Venise en fêtes, de Tiepolo à Picasso",
    subtitle: "",
    description:
      "Un parcours dans le Venise festif et théâtral qui a fasciné les artistes du XVIIIe au XXe siècle, entre carnaval, régates et opéra.",
    venueName: "Petit Palais",
    startDate: "2026-04-01",
    endDate: "2026-08-16",
    tags: "peinture,histoire de l'art",
  },
  {
    title: "Ai Weiwei, Who Am I?",
    subtitle: "",
    description:
      "Une exposition monumentale de l'artiste et dissident chinois Ai Weiwei, entre installations, sculptures et vidéos interrogeant identité, mémoire et censure.",
    venueName: "Palais de Tokyo",
    startDate: "2025-12-03",
    endDate: "2026-03-15",
    tags: "art contemporain,installation",
  },
  {
    title: "Les Impressionnistes à Londres",
    subtitle: "",
    description:
      "Comment l'exil londonien de Monet, Pissarro et Sisley pendant la guerre de 1870 a nourri leur peinture, entre brouillards de la Tamise et académisme britannique.",
    venueName: "Musée Marmottan Monet",
    startDate: "2026-03-10",
    endDate: "2026-07-05",
    tags: "impressionnisme,peinture",
  },
];

const users = [
  { username: "clara_expo", displayName: "Clara Fontaine", email: "clara@example.com", bio: "Amoureuse d'art moderne et de longues visites du dimanche." },
  { username: "hugo.arts", displayName: "Hugo Delmas", email: "hugo@example.com", bio: "Je note tout, même les expos ratées. Surtout les expos ratées." },
  { username: "mina_museums", displayName: "Mina Sato", email: "mina@example.com", bio: "Paris depuis 3 ans, en quête du meilleur musée gratuit." },
  { username: "theo_v", displayName: "Théo Vasseur", email: "theo@example.com", bio: "Sculpture > peinture. Toujours prêt à débattre." },
  { username: "julie.paris", displayName: "Julie Marchand", email: "julie@example.com", bio: "Guide conférencière le week-end, curieuse de tout le reste du temps." },
  { username: "sam_art", displayName: "Samuel Klein", email: "sam@example.com", bio: "Architecture et art contemporain, dans cet ordre." },
];

const reviewSnippets: Record<"high" | "mid" | "low", string[]> = {
  high: [
    "Une scénographie remarquable, on ne voit pas le temps passer. À faire absolument avant la fin.",
    "Coup de cœur total. La lumière, le parcours, le rythme : tout est pensé pour le visiteur.",
    "J'y suis retourné deux fois. Chaque salle apporte quelque chose de nouveau, rien de superflu.",
    "Le genre d'exposition qui change le regard qu'on porte sur un artiste. Magistral.",
    "Peu de monde en semaine, cartels très bien écrits, et des pièces qu'on ne voit jamais ailleurs.",
  ],
  mid: [
    "Belle collection mais parcours un peu confus par endroits. Ça reste une visite agréable.",
    "Correct sans plus. Quelques pièces marquantes mais l'ensemble manque de souffle.",
    "À voir si vous êtes dans le quartier, sans faire un détour spécial pour autant.",
    "L'affluence gâche un peu l'expérience le week-end, mieux vaut y aller en semaine.",
    "Le sujet est passionnant mais la scénographie ne le met pas assez en valeur.",
  ],
  low: [
    "Beaucoup d'attente pour un parcours finalement assez court. Un peu déçu.",
    "Le prix ne se justifie pas vraiment au vu du contenu proposé.",
    "Trop de monde, pas assez d'espace pour apprécier les œuvres tranquillement.",
    "Sympa mais oubliable, rien qui sorte vraiment du lot.",
  ],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomRating(): number {
  const r = Math.random();
  if (r < 0.55) return pick([3.5, 4, 4, 4.5, 4.5, 5]);
  if (r < 0.85) return pick([2.5, 3, 3, 3.5]);
  return pick([1.5, 2, 2, 2.5]);
}

function snippetFor(rating: number): string {
  if (rating >= 4) return pick(reviewSnippets.high);
  if (rating >= 3) return pick(reviewSnippets.mid);
  return pick(reviewSnippets.low);
}

async function main() {
  console.log("Nettoyage de la base...");
  await prisma.reviewLike.deleteMany();
  await prisma.watchlistEntry.deleteMany();
  await prisma.review.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.item.deleteMany();
  await prisma.user.deleteMany();

  console.log("Création des musées...");
  const createdMuseums = [];
  for (const m of museums) {
    const item = await prisma.item.create({
      data: {
        slug: slug(m.title),
        type: ItemType.MUSEE,
        title: m.title,
        subtitle: m.subtitle,
        description: m.description,
        imageUrl: "",
        address: m.address,
        arrondissement: m.arrondissement,
        website: m.website,
        tags: m.tags,
        featured: Boolean(m.featured),
      },
    });
    createdMuseums.push(item);
  }

  console.log("Création des expositions...");
  const createdExpos = [];
  for (const e of exhibitions) {
    const venue = createdMuseums.find((m) => m.title === e.venueName);
    const item = await prisma.item.create({
      data: {
        slug: slug(e.title),
        type: ItemType.EXPO,
        title: e.title,
        subtitle: e.subtitle,
        description: e.description,
        imageUrl: "",
        address: venue?.address ?? "Paris",
        arrondissement: venue?.arrondissement ?? 1,
        venueName: e.venueName,
        startDate: new Date(e.startDate),
        endDate: new Date(e.endDate),
        website: venue?.website ?? "",
        tags: e.tags,
        featured: Boolean(e.featured),
      },
    });
    createdExpos.push(item);
  }

  console.log("Création des utilisateurs de démonstration...");
  const passwordHash = await bcrypt.hash("password123", 10);
  const createdUsers = [];
  for (const u of users) {
    const user = await prisma.user.create({
      data: { ...u, passwordHash },
    });
    createdUsers.push(user);
  }

  console.log("Création des avis...");
  const allItems = [...createdMuseums, ...createdExpos];
  for (const user of createdUsers) {
    const shuffled = [...allItems].sort(() => Math.random() - 0.5);
    const count = 6 + Math.floor(Math.random() * 6);
    for (const item of shuffled.slice(0, count)) {
      const rating = randomRating();
      await prisma.review.create({
        data: {
          userId: user.id,
          itemId: item.id,
          rating,
          text: Math.random() > 0.15 ? snippetFor(rating) : "",
          createdAt: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000),
        },
      });
    }
  }

  console.log("Création de likes sur les avis...");
  const allReviews = await prisma.review.findMany();
  for (const review of allReviews) {
    const likers = createdUsers.filter((u) => u.id !== review.userId && Math.random() > 0.7);
    for (const liker of likers) {
      await prisma.reviewLike.create({
        data: { userId: liker.id, reviewId: review.id },
      }).catch(() => {});
    }
  }

  console.log("Création de la liste d'envies...");
  for (const user of createdUsers) {
    const notReviewed = allItems.filter(
      (i) => !allReviews.some((r) => r.userId === user.id && r.itemId === i.id)
    );
    const shuffled = notReviewed.sort(() => Math.random() - 0.5).slice(0, 4);
    for (const item of shuffled) {
      await prisma.watchlistEntry.create({
        data: { userId: user.id, itemId: item.id },
      }).catch(() => {});
    }
  }

  console.log("Création des relations d'abonnement...");
  for (const follower of createdUsers) {
    for (const following of createdUsers) {
      if (follower.id !== following.id && Math.random() > 0.5) {
        await prisma.follow
          .create({ data: { followerId: follower.id, followingId: following.id } })
          .catch(() => {});
      }
    }
  }

  console.log(`Terminé : ${createdMuseums.length} musées, ${createdExpos.length} expositions, ${createdUsers.length} utilisateurs.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
