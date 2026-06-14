# 🛍️ Soukify

> **Vends n'importe quoi, en 5 minutes.** — La plateforme SaaS qui permet aux vendeurs marocains de créer une boutique en ligne avec Cash à la Livraison (COD), sans code et sans carte bancaire.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-DB-336791?logo=postgresql)

---

## ✨ Fonctionnalités

- 🔐 **Authentification** — NextAuth v5 (credentials, JWT sessions)
- 🛍️ **Multi-boutiques** — chaque utilisateur peut créer plusieurs boutiques avec un slug unique
- 🎨 **Éditeur Drag & Drop** — basé sur Craft.js, avec blocs : Héro produit, Description, Badges, Texte, Image, Vidéo YouTube, Séparateur, Avis clients, Compte à rebours
- 📱 **Aperçu responsive** — éditeur avec switch Mobile / Tablette / Desktop
- 🖼️ **Upload multi-images** — galerie produit avec drag & drop, réorganisation, miniatures
- 💰 **Formulaire COD** — Cash à la Livraison, sans passerelle de paiement, villes marocaines pré-configurées
- 📦 **Gestion des commandes** — CRUD complet (créer, éditer, supprimer, changer le statut), recherche, filtres par boutique
- 👤 **Compte utilisateur** — édition profil, avatar, changement de mot de passe, suppression de compte
- 🌗 **Thème clair / sombre** — basculement persistant
- 🇲🇦 **100% pensé pour le Maroc** — villes, langue FR/AR, UX locale

---

## 🧱 Stack technique

| Couche       | Technologie                          |
|--------------|---------------------------------------|
| Framework    | [Next.js 16](https://nextjs.org/) (App Router) |
| Langage      | TypeScript                            |
| UI           | Tailwind CSS v4 (CSS variables, dark mode) |
| Auth         | NextAuth v5 (Credentials + Prisma Adapter) |
| ORM          | Prisma 7 (`@prisma/adapter-pg`)        |
| Base de données | PostgreSQL                          |
| Éditeur de page | Craft.js                            |
| Validation   | Zod                                    |
| Mot de passe | bcryptjs                              |

---

## 📂 Structure du projet
soukify/

├── prisma/

│   └── schema.prisma          # Modèles : User, Store, Product, Order

├── prisma.config.ts            # Config Prisma 7 (adapter PostgreSQL)

├── src/

│   ├── app/

│   │   ├── (auth)/

│   │   │   ├── login/

│   │   │   └── register/

│   │   ├── (dashboard)/

│   │   │   ├── dashboard/       # Vue d'ensemble

│   │   │   ├── stores/          # Liste + création + édition boutiques

│   │   │   ├── orders/          # Gestion des commandes (CRUD)

│   │   │   └── account/         # Paramètres du compte

│   │   ├── (public)/

│   │   │   └── store/[slug]/    # Page publique de la boutique

│   │   ├── api/

│   │   │   ├── auth/             # NextAuth + register

│   │   │   ├── stores/           # CRUD boutiques

│   │   │   ├── orders/           # CRUD commandes

│   │   │   ├── upload/           # Upload images produit

│   │   │   └── user/             # Profil, avatar, suppression compte

│   │   ├── layout.tsx

│   │   └── page.tsx              # Landing page

│   ├── components/

│   │   ├── editor/                # Éditeur Craft.js + blocs + panneaux

│   │   ├── renderer/               # Rendu des pages publiques (JSON → HTML)

│   │   └── ui/                     # ImageUploader, ThemeToggle, etc.

│   ├── lib/

│   │   ├── auth.ts                 # Config NextAuth

│   │   ├── prisma.ts                # Client Prisma (singleton)

│   │   └── utils.ts                 # Helpers (slug, villes, formatPrice...)

│   └── proxy.ts                     # Middleware (protection des routes)

└── public/

├── uploads/                      # Images produits

└── avatars/                      # Avatars utilisateurs

---

## 🚀 Installation

### Prérequis

- Node.js 20+ (recommandé via [nvm](https://github.com/nvm-sh/nvm))
- PostgreSQL 14+
- npm

### 1. Cloner le projet

```bash
git clone https://github.com/<votre-utilisateur>/soukify.git
cd soukify
```

### 2. Installer les dépendances

```bash
npm install --legacy-peer-deps
```

### 3. Configurer la base de données

```bash
sudo -u postgres psql
```

```sql
CREATE USER soukify WITH PASSWORD 'soukify123';
CREATE DATABASE soukify OWNER soukify;
GRANT ALL PRIVILEGES ON DATABASE soukify TO soukify;
ALTER USER soukify CREATEDB;
\q
```

### 4. Configurer les variables d'environnement

Créer un fichier `.env` à la racine :

```env
DATABASE_URL="postgresql://soukify:soukify123@localhost:5432/soukify"
AUTH_SECRET="<générer avec : openssl rand -base64 32>"
NEXTAUTH_URL="http://localhost:3000"
```

### 5. Générer le client Prisma et migrer la base

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 6. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) 🎉

---

## 🗄️ Modèle de données
User 1───* Store 1───1 Product

│

└───* Order

- **User** — compte vendeur (email, mot de passe, avatar)
- **Store** — boutique avec slug unique (8 caractères aléatoires)
- **Product** — produit unique par boutique, avec `pageConfig` (JSON Craft.js)
- **Order** — commande COD (nom, téléphone, ville, adresse, statut)

Statuts de commande : `NOUVEAU` → `CONFIRME` → `LIVRE` (ou `ANNULE`)

---

## 🎨 Éditeur de page (Craft.js)

L'éditeur permet de personnaliser la page produit publique via drag & drop :

| Bloc | Description |
|------|-------------|
| 🖼️ Héro Produit | Image(s), titre, prix, badge promo |
| 📝 Description | Texte descriptif du produit |
| ✅ Badges confiance | Livraison, COD, garantie... |
| ✍️ Texte | Bloc texte libre (taille, couleur, alignement) |
| 📸 Image | Image avec légende |
| ▶️ Vidéo YouTube | Intégration vidéo |
| ➖ Séparateur | Ligne de séparation stylisée |
| ⭐ Avis clients | Témoignages avec notation |
| ⏰ Compte à rebours | Urgence / offre limitée |
| 📋 Formulaire COD | **Fixe**, non supprimable — capture les commandes |

La configuration est sérialisée en JSON et stockée dans `Product.pageConfig`.

---

## 🔑 Scripts disponibles

```bash
npm run dev      # Serveur de développement (Turbopack)
npm run build    # Build de production
npm run start    # Lancer le build de production
npm run lint     # Linter ESLint
```

---

## 🛣️ Roadmap

- [ ] Notifications WhatsApp pour nouvelles commandes
- [ ] Export des commandes en Excel/CSV
- [ ] Domaines personnalisés par boutique
- [ ] Statistiques avancées (revenus, taux de conversion)
- [ ] Multi-produits par boutique
- [ ] Intégration passerelles de paiement (optionnel)

---

## 📄 Licence

Ce projet est sous licence MIT — voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

<p align="center">Fait avec ❤️ au Maroc 🇲🇦</p>
