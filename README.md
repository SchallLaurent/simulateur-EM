# 🎰 Simulateur EuroMillions

Bienvenue sur le projet **Simulateur EuroMillions** !

Ce projet a été créé dans un but d'apprentissage et d'expérimentation ("For Fun & Technique"). L'objectif principal est de s'exercer avec un nouvel environnement de développement (IDE Nouvelle Génération) et d'explorer en profondeur la librairie de composants **shadcn/ui**.

C'est un bac à sable technique, mais aussi un outil simulant la gestion financière d'un gagnant à la loterie (on a le droit de rêver !).

## 🚀 Objectifs du Projet

- **Expérimentation Technique** : Prise en main de patterns React modernes, TypeScript, et gestion d'état.
- **Mastering Shadcn/ui** : Utilisation intensive des composants (Cards, Dialogs, Accordions, Data Tables, Forms via Zod/React Hook Form).
- **Architecture** : Structuration propre d'une application Next.js (App Router).
- **Fun** : Parce que imaginer ce qu'on ferait avec le jackpot, c'est toujours amusant.

## ✨ Fonctionnalités

L'application se divise en plusieurs sections clés pour gérer votre "nouvelle vie" :

- **🏠 Home / Placements & Dons** : Vue d'ensemble, simulation des gains et redistribution initiale.
- **💸 Dépenses & Placement Initial** : Gestion détaillée des dépenses d'installation (Maison, Voiture, Cadeaux...) et impact sur le capital restant.
- **📉 Calcul des Charges** : Estimation des charges courantes (Logement, Véhicules, Train de vie) avec des modèles prédéfinis ajustables.
  - _Feature Highlight_ : Tableaux de données groupés avec accordéons pour une lisibilité maximale.
- **📊 Visualisations** : Graphiques d'évolution du capital dans le temps (Rendements vs Dépenses).

## 🏗 Architecture du Projet

Le projet suit une structure Next.js App Router standard, organisée par fonctionnalités :

```
/
├── app/                  # Pages et Routing (Next.js App Router)
│   ├── charges/          # Page de calcul des charges
│   ├── depenses/         # Page de gestion des dépenses
│   ├── layout.tsx        # Layout global (Navigation, ThemeProvider)
│   └── page.tsx          # Page d'accueil (Simulateur principal)
│
├── components/           # Composants React
│   ├── ui/               # Composants primitifs shadcn/ui (Button, Card, etc.)
│   ├── common/           # Composants partagés (ThemeProvider...)
│   ├── layout/           # Composants de mise en page (Navigation)
│   ├── home/             # Composants spécifiques à la page d'accueil
│   ├── depenses/         # Composants spécifiques à la page dépenses
│   └── charges/          # Composants spécifiques à la page charges
│       └── data-table/   # Implémentation de table avancée (trie, filtres, accordéon)
│
├── data/                 # Données statiques (Modèles de charges JSON)
└── lib/                  # Utilitaires et Tyages TypeScript
    ├── types/            # Définitions des types (Interfaces)
    └── utils.ts          # Fonctions helper (cn, formatters)
```

## 🛠 Stack Technique

Ce projet est propulsé par les technologies modernes du web :

- **Framework** : [Next.js](https://nextjs.org/) (App Directory)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **UI Components** : [shadcn/ui](https://ui.shadcn.com/)
- **Icons** : [Lucide React](https://lucide.dev/)
- **Charts** : [Recharts](https://recharts.org/)
- **Gabarits** : Utilisation de modèles de données JSON pour pré-remplir les simulations.

## 🏁 Installation & Démarrage

Cloner le projet et installer les dépendances :

```bash
git clone https://github.com/votre-username/simulateur-euromillion.git
cd simulateur-euromillion
npm install
```

Lancer le serveur de développement :

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🤝 Contribution

Ce projet est **Open Source** et public !
Si vous avez des idées de fonctionnalités, des améliorations de code, ou si vous voulez juste corriger une faute de frappe, n'hésitez pas.

1.  Forkez le projet
2.  Créez votre branche (`git checkout -b feature/AmazingFeature`)
3.  Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4.  Poussez vers la branche (`git push origin feature/AmazingFeature`)
5.  Ouvrez une Pull Request

## 📝 License

Ce projet est libre de droits pour un usage pédagogique et personnel. Make it rain! 💸
