# Gestion Pédagogique

Un système de gestion pédagogique moderne et mobile-first construit avec Next.js 16, TypeScript, Tailwind CSS et shadcn/ui.

## 🚀 Technologies

- **Next.js 16** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Framework CSS utilitaire avec configuration mobile-first
- **shadcn/ui** - Composants UI modernes et accessibles
- **Lucide React** - Icônes modernes

## 📱 Caractéristiques

- ✅ Design mobile-first optimisé pour les petits écrans
- ✅ Interface moderne et minimaliste
- ✅ Palette de couleurs propre et professionnelle
- ✅ Composants réutilisables avec shadcn/ui
- ✅ Responsive design avec breakpoints Tailwind
- ✅ Dark mode support (via préférences système)

## 🛠️ Installation

```bash
npm install
```

## 🏃 Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📦 Build

```bash
npm run build
npm start
```

## 🎨 Breakpoints Mobile

Le projet utilise une approche mobile-first avec les breakpoints suivants :

- **Mobile** : Par défaut (< 640px)
- **sm** : 640px et plus
- **md** : 768px et plus
- **lg** : 1024px et plus
- **xl** : 1280px et plus
- **2xl** : 1536px et plus

## 📁 Structure du Projet

```
gestion-pedagogique/
├── app/
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx         # Page d'accueil
│   └── globals.css      # Styles globaux et configuration Tailwind
├── components/
│   └── ui/              # Composants shadcn/ui
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts         # Utilitaires (cn function)
└── components.json       # Configuration shadcn/ui
```

## 🎯 Prochaines Étapes

- [ ] Ajouter plus de composants shadcn/ui
- [ ] Implémenter la navigation
- [ ] Ajouter des pages pour la gestion des cours
- [ ] Intégrer un système d'authentification
- [ ] Ajouter des formulaires pour la gestion des étudiants

## 📝 License

MIT
