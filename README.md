# Gestion Mini-Market

Système de gestion pour mini-market : caisse, catalogue produits, suivi du stock et des ventes. Contrairement à une boutique en ligne, c'est avant tout un outil interne pour le gérant — pas de vitrine client, juste une page de présentation publique et un espace de gestion complet.

**Démo live :** _à venir_
**Espace gérant (démo) :** `/admin/login`

## Le concept

- **Caisse (POS)** : recherche produit par nom ou référence, ajout au panier, encaissement — le stock se décrémente automatiquement à chaque vente.
- **Catalogue** : produits organisés par catégorie, prix d'achat/vente, stock, réapprovisionnement rapide en un clic.
- **Suivi du stock** : seuil d'alerte par produit, ruptures et stock faible visibles immédiatement.
- **Tableau de bord** : chiffre du jour, nombre de ventes, meilleures ventes, alertes de stock.

## Stack technique

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) — configuration CSS-first
- [Prisma ORM 7](https://www.prisma.io) + PostgreSQL ([Neon](https://neon.tech))
- Auth par mot de passe unique, session JWT ([jose](https://github.com/panva/jose)) en cookie httpOnly
- Validation des formulaires avec [Zod](https://zod.dev)

## Fonctionnalités

**Caisse** (`/admin/pos`)
- Recherche et filtre par catégorie, panier avec contrôle du stock disponible
- Encaissement transactionnel : la vente et la décrémentation du stock sont atomiques

**Catalogue** (`/admin/products`, `/admin/categories`)
- CRUD complet catégories et produits (prix d'achat/vente, stock, seuil d'alerte, unité)
- Réapprovisionnement rapide sans repasser par le formulaire d'édition

**Ventes** (`/admin/sales`)
- Historique des ventes avec détail des articles

**Vue d'ensemble** (`/admin`)
- Chiffre d'affaires et nombre de ventes du jour, meilleures ventes, alertes de stock faible/rupture

## Lancer le projet en local

```bash
npm install
cp .env.example .env   # renseigner DATABASE_URL, AUTH_SECRET, ADMIN_PASSWORD_HASH
npx prisma migrate dev
npx tsx prisma/seed.ts
npm run dev
```

La présentation publique est sur `/`, l'espace gérant sur `/admin/login`.
