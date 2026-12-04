# Les Mies Dorées · boulangerie artisanale (démo)

Site vitrine pour une boulangerie de quartier, avec commande de gâteaux en ligne.

**[Voir le site en ligne](https://demo-boulangerie-opal.vercel.app)**

![Aperçu du site](docs/apercu.png)

> Site de démonstration : « Les Mies Dorées » est une entreprise fictive. L'adresse et le téléphone sont faux, et aucune commande n'est réellement envoyée.

## Fonctionnalités

- **Commande de gâteaux en ligne** : choix du gâteau et du nombre de parts, date de retrait (48 h minimum, jours de fermeture bloqués), créneau, message sur le gâteau, total calculé en direct
- **Statut « Ouvert / Fermé » en direct**, à l'heure de Paris, avec la prochaine ouverture
- Produits par catégorie (pains, viennoiseries, pâtisseries) avec leurs prix
- Savoir-faire, galerie, horaires, contact cliquable, mentions légales
- Responsive (mobile d'abord) et accessible au clavier

## Performance

Lighthouse mobile : **100** en performance, accessibilité, bonnes pratiques et SEO.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, pages statiques) et React 19
- TypeScript
- Tailwind CSS 4
- Polices auto-hébergées (Fontsource), photos servies par le CDN d'Unsplash
- Hébergement sur [Vercel](https://vercel.com), redéployé à chaque push sur `main`

## Lancer en local

Prérequis : Node.js 20 ou plus récent.

```bash
git clone https://github.com/theocb13/demo-boulangerie.git
cd demo-boulangerie
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Pour la version de production : `npm run build` puis `npm start`.

## Structure

| Fichier | Contenu |
| --- | --- |
| `src/lib/data.ts` | Textes, produits, gâteaux, horaires, coordonnées, photos |
| `src/app/page.tsx` | Page d'accueil |
| `src/components/CakeOrder.tsx` | Module de commande de gâteaux |
| `src/components/OpenStatus.tsx` | Statut ouvert / fermé en direct |
| `src/app/globals.css` | Couleurs et polices (bloc `@theme`) |

## Crédits

Photos : [Unsplash](https://unsplash.com) (licence Unsplash). Les photographes sont crédités dans le pied de page du site.

## Auteur

Conçu et développé par **Théo**, développeur web freelance à Marseille : [https://theo-dev-silk.vercel.app](https://theo-dev-silk.vercel.app).
