// Données de la démo — entreprise fictive.
// Remplace ces valeurs par celles d'un vrai client.

export const bakery = {
  name: "Les Mies Dorées",
  tagline: "Boulangerie · Pâtisserie",
  city: "Toulon",
  address: "Adresse fictive — quartier du Mourillon, Toulon",
  phone: "04 00 00 00 00",
  phoneHref: "tel:+33400000000",
  email: "bonjour@exemple.fr",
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
  gourmandises: {
    src: u("photo-1735447914666-91fe81d6776c"),
    alt: "Gros plan sur une viennoiserie croustillante",
    credit: "Sawyer Bergeron",
    page: "https://unsplash.com/photos/dfwVq6ZYPGU",
  },
};

export type Product = { name: string; price: string; note?: string };
export type ProductCategory = {
  id: string;
  label: string;
  intro: string;
  photo: keyof typeof photos;
  products: Product[];
};

export const productCategories: ProductCategory[] = [
  {
    id: "pains",
    label: "Pains",
    intro: "Au levain naturel, pétris chaque nuit avec des farines de meuniers de la région.",
    photo: "baguette",
    products: [
      { name: "Baguette tradition", price: "1,30 €" },
      { name: "Pain de campagne au levain", price: "4,20 €", note: "800 g" },
      { name: "Pain complet aux graines", price: "4,80 €" },
      { name: "Fougasse aux olives", price: "3,90 €" },
      { name: "Pain d'épeautre", price: "5,10 €", note: "Le samedi" },
    ],
  },
  {
    id: "viennoiseries",
    label: "Viennoiseries",
    intro: "Pur beurre AOP, feuilletées à la main. Sorties du four dès 6 h 30.",
    photo: "viennoiseries",
    products: [
      { name: "Croissant pur beurre", price: "1,30 €" },
      { name: "Pain au chocolat", price: "1,45 €" },
      { name: "Croissant aux amandes", price: "2,40 €" },
      { name: "Chausson aux pommes", price: "2,20 €" },
      { name: "Brioche tressée", price: "6,50 €" },
    ],
  },
  {
    id: "patisseries",
    label: "Pâtisseries",
    intro: "Les classiques revisités au fil des saisons, avec des fruits du marché.",
    photo: "tarte",
    products: [
      { name: "Tarte aux fruits de saison", price: "4,20 €", note: "La part" },
      { name: "Éclair au chocolat", price: "3,50 €" },
      { name: "Flan pâtissier", price: "3,20 €", note: "La part" },
      { name: "Tropézienne", price: "4,50 €" },
      { name: "Paris-brest", price: "4,80 €" },
    ],
  },
];

export type Cake = { id: string; name: string; pricePerPart: number; desc: string };

export const cakes: Cake[] = [
  { id: "fraisier", name: "Fraisier", pricePerPart: 4.5, desc: "Génoise, crème mousseline, fraises fraîches" },
  { id: "chocolat", name: "Entremets trois chocolats", pricePerPart: 4.8, desc: "Biscuit cacao, mousses noir, lait et blanc" },
  { id: "tarte", name: "Grande tarte aux fruits", pricePerPart: 3.8, desc: "Pâte sablée, crème d'amande, fruits du moment" },
  { id: "tropezienne", name: "Tropézienne", pricePerPart: 4.2, desc: "Brioche au sucre perlé, crème légère à la fleur d'oranger" },
];

export const partOptions = [4, 6, 8, 10, 12];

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
