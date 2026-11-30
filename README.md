# Démo — Site vitrine boulangerie (Next.js)

Site de démonstration pour le portfolio de Théo.dev. **Entreprise fictive** : « Les Mies Dorées » n'existe pas.

## Ce que montre la démo

- Grand visuel d'accueil avec **statut « Ouvert / Fermé » en direct** (heure de Paris, prochaine ouverture)
- Produits par catégorie (pains, viennoiseries, pâtisseries) avec prix
- **Commande de gâteaux en ligne** : choix du gâteau, nombre de parts, date de retrait (48 h minimum, jours de fermeture bloqués), créneau, message sur le gâteau, total calculé en direct
- Section savoir-faire, galerie, horaires et contact cliquables
- Responsive, accessible au clavier, `noindex` (entreprise fictive)

## Photos

Toutes les photos viennent d'**Unsplash** (licence Unsplash : usage commercial gratuit, crédit apprécié). Elles sont chargées depuis le CDN d'Unsplash, redimensionnées à la bonne taille (voir `src/lib/unsplash-loader.ts`). Les crédits des photographes sont dans le pied de page.

Pour un vrai client, remplace-les par **ses propres photos** dans `src/lib/data.ts` (objet `photos`). Pour des photos locales, mets-les dans `public/` et retire le loader personnalisé dans `next.config.ts`.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000

## Mettre en ligne sur Vercel

1. Pousse le dossier sur un dépôt GitHub.
2. Sur vercel.com : « Add New → Project », importe le dépôt, clique sur Deploy.
3. Récupère l'URL `…vercel.app` pour ton portfolio et passe-la dans PageSpeed Insights.

## Adapter pour un vrai client

- **Textes, produits, gâteaux, horaires, coordonnées, photos** : `src/lib/data.ts`
- **Couleurs et polices** : `src/app/globals.css` (bloc `@theme`)
- **Commande réelle** : la démo n'envoie rien. Pour un client, brancher une route API + envoi d'email (Resend, Brevo…) ou un outil de click & collect.
- **SEO** : retirer `robots: { index: false }` dans `src/app/layout.tsx` et ajouter les données structurées `Bakery` (schema.org).

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · polices DM Serif Display et Manrope (Fontsource)
