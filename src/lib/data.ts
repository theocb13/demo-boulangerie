// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

export const bakery = {
  name: "Les Mies Dorées",
  tagline: "Boulangerie · Pâtisserie",
  city: "Toulon",
  street: "8 avenue de l'Exemple",
  postalCode: "83000",
  address: "8 avenue de l'Exemple, 83000 Toulon",
  phone: "01 23 45 67 89",
  phoneHref: "tel:+33123456789",
  email: "bonjour@exemple.fr",
  founded: 1998,
  url: "https://demo-boulangerie-opal.vercel.app",
};

// Photos libres de droits — Licence Unsplash (usage commercial autorisé, crédit apprécié).
const u = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  vitrine: {
    src: u("photo-1704809940297-c8b0fe1c1028"),
    alt: "Vitrine remplie de pains variés",
    credit: "clement proust",
    page: "https://unsplash.com/photos/kdbaK6Q9G2U",
  },
  patisseries: {
    src: u("photo-1710077717714-976db5604dd7"),
    alt: "Table garnie de pâtisseries françaises",
    credit: "The Now Time",
    page: "https://unsplash.com/photos/qwVGPwmtWsM",
  },
  baguette: {
    src: u("photo-1698230653361-76de0fe012ac"),
    alt: "Baguette posée sur une planche à découper",
    credit: "Markus Spiske",
    page: "https://unsplash.com/photos/uWP8t4NOPMw",
  },
  petrissage: {
    src: u("photo-1696919469971-f8b7d2ce15f6"),
    alt: "Mains qui pétrissent la pâte sur un plan de travail",
    credit: "Cansu Hangül",
    page: "https://unsplash.com/photos/lPuxX5SWeuI",
  },
  tarte: {
    src: u("photo-1772064945158-1644b7f880f9"),
    alt: "Tarte aux pêches dorée en treillis",
    credit: "Joe Dumas",
    page: "https://unsplash.com/photos/l9urae0GFMs",
  },
  viennoiseries: {
    src: u("photo-1762032313029-7d799c618eae"),
    alt: "Assortiment de viennoiseries, certaines aux framboises",
    credit: "Anastasiya Badun",
    page: "https://unsplash.com/photos/2i9Jl3DdRYM",
  },
  boutique: {
    src: u("photo-1680016790934-3a091d1d6ed4"),
    alt: "Comptoir de boulangerie avec pâtisseries",
    credit: "Alex Haney",
    page: "https://unsplash.com/photos/N9WXT5QGug8",
  },
  pains: {
    src: u("photo-1666114170628-b34b0dcc21aa"),
    alt: "Pains et viennoiseries en boutique",
    credit: "Oliver Plattner",
    page: "https://unsplash.com/photos/Vua-n2U1N6c",
  },
  levain: {
    src: u("photo-1767065887348-6e76f3338c80"),
    alt: "Mains tenant une miche de pain au levain coupée en deux",
    credit: "Diego Arenas de Rodrigo",
    page: "https://unsplash.com/photos/les-mains-tenant-une-miche-de-pain-au-levain-fraichement-cuit-smHpLKXZJA8",
  },
  farine: {
    src: u("photo-1732565649629-eb4932a1ec09"),
    alt: "Boulanger en tablier saupoudrant de la farine sur le plan de travail",
    credit: "Maite Paternain",
    page: "https://unsplash.com/photos/une-personne-en-tablier-saupoudrant-de-farine-sur-une-table-SEb14_nBjc4",
  },
  faconnage: {
    src: u("photo-1612884610549-ce221d92514a"),
    alt: "Mains façonnant un pâton sur une table farinée",
    credit: "Jeremy Yap",
    page: "https://unsplash.com/photos/personne-tenant-de-la-pate-blanche-sur-une-table-en-bois-brun-h3tP-D2eABI",
  },
  miches: {
    src: u("photo-1763297014734-e2ac58a6f3c0"),
    alt: "Miches de pain artisanal à la croûte dorée",
    credit: "Intrepid",
    page: "https://unsplash.com/photos/plusieurs-miches-de-pain-artisanal-sur-un-etagere-a-la-place-1l2qWh-W5AU",
  },
  croissants: {
    src: u("photo-1623334044303-241021148842"),
    alt: "Croissants dorés posés les uns sur les autres",
    credit: "Conor Brown",
    page: "https://unsplash.com/photos/un-tas-de-croissants-qui-sont-sur-une-table-sqkXyyj4WdE",
  },
  rayons: {
    src: u("photo-1587241321921-91a834d6d191"),
    alt: "Boulanger devant des étagères remplies de pains",
    credit: "Andy Li",
    page: "https://unsplash.com/photos/homme-en-chemise-blanche-debout-devant-une-etagere-en-bois-marron-RndRFJ1v1kk",
  },
  gourmandises: {
    src: u("photo-1735447914666-91fe81d6776c"),
    alt: "Gros plan sur une viennoiserie croustillante",
    credit: "Sawyer Bergeron",
    page: "https://unsplash.com/photos/dfwVq6ZYPGU",
  },
};

export type Product = { id: string; name: string; price: number; note?: string; tag?: string };
export type ProductCategory = {
  id: string;
  label: string;
  intro: string;
  photo: keyof typeof photos;
  color: string; // fond de la carte (classe Tailwind)
  products: Product[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "pains",
    label: "Pains",
    intro: "Au levain naturel, pétris chaque nuit avec des farines de meuniers de la région.",
    photo: "baguette",
    color: "bg-butter",
    products: [
      { id: "tradi", name: "Baguette tradition", price: 1.3, tag: "Star" },
      { id: "campagne", name: "Campagne au levain", price: 4.2, note: "800 g" },
      { id: "graines", name: "Complet aux graines", price: 4.8 },
      { id: "fougasse", name: "Fougasse aux olives", price: 3.9 },
      { id: "epeautre", name: "Pain d'épeautre", price: 5.1, note: "Le samedi" },
    ],
  },
  {
    id: "viennoiseries",
    label: "Viennoiseries",
    intro: "Pur beurre AOP, feuilletées à la main. Sorties du four dès 6 h 30.",
    photo: "viennoiseries",
    color: "bg-rose",
    products: [
      { id: "croissant", name: "Croissant pur beurre", price: 1.3, tag: "Star" },
      { id: "chocolatine", name: "Pain au chocolat", price: 1.45 },
      { id: "amandes", name: "Croissant aux amandes", price: 2.4 },
      { id: "chausson", name: "Chausson aux pommes", price: 2.2 },
      { id: "brioche", name: "Brioche tressée", price: 6.5, note: "Pour 6" },
    ],
  },
  {
    id: "patisseries",
    label: "Pâtisseries",
    intro: "Les classiques revisités au fil des saisons, avec des fruits du marché.",
    photo: "tarte",
    color: "bg-mint",
    products: [
      { id: "tarte-part", name: "Tarte de saison", price: 4.2, note: "La part" },
      { id: "eclair", name: "Éclair au chocolat", price: 3.5 },
      { id: "flan", name: "Flan pâtissier", price: 3.2, note: "La part", tag: "Star" },
      { id: "tropezienne", name: "Tropézienne", price: 4.5 },
      { id: "parisbrest", name: "Paris-brest", price: 4.8 },
    ],
  },
];

export const allProducts = productCategories.flatMap((c) => c.products);

export type Cake = { id: string; name: string; pricePerPart: number; desc: string };

export const cakes: Cake[] = [
  { id: "fraisier", name: "Fraisier", pricePerPart: 4.5, desc: "Génoise, crème mousseline, fraises fraîches" },
  { id: "chocolat", name: "Entremets trois chocolats", pricePerPart: 4.8, desc: "Biscuit cacao, mousses noir, lait et blanc" },
  { id: "tarte", name: "Grande tarte aux fruits", pricePerPart: 3.8, desc: "Pâte sablée, crème d'amande, fruits du moment" },
  { id: "tropezienne", name: "Tropézienne", pricePerPart: 4.2, desc: "Brioche au sucre perlé, crème légère à la fleur d'oranger" },
];

export const partOptions = [4, 6, 8, 10, 12];

export const timeline = [
  { time: "2 h", title: "Le pétrissage", text: "Le levain, rafraîchi la veille, rejoint les farines du Sud. Pétrissage lent, pour une pâte qui respire.", photo: "farine" as const },
  { time: "4 h", title: "Le façonnage", text: "Chaque pâton est pesé, façonné à la main puis grigné à la lame. Aucune machine ne fait ce geste à notre place.", photo: "faconnage" as const },
  { time: "6 h 30", title: "La première fournée", text: "Cuisson sur sole, porte ouverte au quartier. Croissants et baguettes sortent ensemble, encore chantants.", photo: "croissants" as const },
];

// Fournées du jour (heure de sortie du four, en minutes depuis minuit).
export const bakes = [
  { at: 6 * 60 + 30, what: "Baguettes & croissants", detail: "La première fournée, encore chantante." },
  { at: 8 * 60, what: "Pains au levain", detail: "Campagne, complet, épeautre." },
  { at: 11 * 60 + 30, what: "Fougasses & tartes", detail: "Juste à temps pour midi." },
  { at: 13 * 60 + 30, what: "Brioches & chaussons", detail: "Pour le goûter des petits et des grands." },
  { at: 16 * 60 + 30, what: "Baguettes du soir", detail: "Croustillantes pour le dîner." },
];

// Le pain du jour : une spécialité différente chaque jour (0 = dimanche).
export const breadOfDay = [
  { dow: 2, name: "Pain aux noix", text: "Noix du Périgord, levain doux." },
  { dow: 3, name: "Pain de seigle", text: "Mie dense, parfait avec les huîtres." },
  { dow: 4, name: "Petit épeautre", text: "Farine de Haute-Provence, goût de noisette." },
  { dow: 5, name: "Pain aux figues", text: "Figues séchées et une pointe d'anis." },
  { dow: 6, name: "Grand épeautre", text: "La miche de 1 kg à partager." },
  { dow: 0, name: "Brioche feuilletée", text: "Le dimanche, on se fait plaisir." },
  { dow: 1, name: "Jour de repos", text: "Le four se repose, nous aussi." },
];

// Avis fictifs, pour la démonstration.
export const reviews = [
  { name: "Nathalie B.", text: "La meilleure tradition du quartier, croustillante jusqu'au soir. Le pain au levain tient toute la semaine.", product: "Baguette tradition" },
  { name: "Thomas G.", text: "Commande d'un fraisier en ligne pour les 6 ans de ma fille : prêt à l'heure, magnifique, et pas trop sucré.", product: "Fraisier · 8 parts" },
  { name: "Inès K.", text: "Le croissant aux amandes du dimanche matin est devenu un rituel familial. Accueil toujours souriant.", product: "Croissant aux amandes" },
];

// 0 = dimanche … 6 = samedi. null = fermé.
export const openingHours: { day: string; dow: number; hours: [string, string] | null }[] = [
  { day: "Lundi", dow: 1, hours: null },
  { day: "Mardi", dow: 2, hours: ["06:30", "19:30"] },
  { day: "Mercredi", dow: 3, hours: ["06:30", "19:30"] },
  { day: "Jeudi", dow: 4, hours: ["06:30", "19:30"] },
  { day: "Vendredi", dow: 5, hours: ["06:30", "19:30"] },
  { day: "Samedi", dow: 6, hours: ["06:30", "19:30"] },
  { day: "Dimanche", dow: 0, hours: ["07:00", "13:00"] },
];
