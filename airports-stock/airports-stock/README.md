# ONDA Stock — Gestion des Pièces de Rechange

Plateforme professionnelle de gestion de stock pour les Aéroports du Maroc (ONDA).

## 🚀 Installation & Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

L'application s'ouvre sur **http://localhost:5173**

---

## 🔐 Comptes de démonstration

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| ahmed@onda.ma | admin123 | Admin |
| sara@onda.ma  | admin123 | Gestionnaire |
| karim@onda.ma | admin123 | Technicien |

---

## 📁 Structure du projet

```
src/
├── assets/               # Logos, images
├── components/
│   ├── charts/           # StockCharts (Recharts)
│   ├── layout/           # Sidebar, Header
│   └── ui/               # Badge, Modal, StatCard, SearchBar, ItemForm…
├── layouts/
│   └── AppLayout.jsx     # Layout principal avec Sidebar + Header
├── pages/
│   ├── LoginPage.jsx     # Authentification
│   ├── DashboardPage.jsx # KPIs + Charts
│   ├── InventoryPage.jsx # CRUD stock complet
│   ├── SerialsPage.jsx   # Numéros de série
│   └── HistoryPage.jsx   # Journal des opérations (timeline)
├── services/
│   └── api.js            # Couche API (Axios-ready, mock inclus)
├── store/
│   ├── authStore.js      # Zustand auth (persisté)
│   └── inventoryStore.js # Zustand inventory
└── utils/
    ├── mockData.js        # Données mock + helpers
    └── cn.js             # Utilitaire classnames
```

---

## ✨ Fonctionnalités

### 🔐 Authentification
- Login avec validation par champ
- Indicateur de force du mot de passe
- State persisté (Zustand + localStorage)
- Routes protégées

### 📊 Tableau de bord
- 4 KPI cards (total, faible, épuisé, valeur)
- Graphe d'évolution du stock (AreaChart)
- Répartition par catégorie (BarChart)
- Statut global (PieChart)
- Activité récente

### 📦 Gestion du stock
- Table complète avec tri sur toutes colonnes
- Recherche full-text + filtres catégorie + statut
- Pagination (8 articles/page)
- Ajout / Édition via modal avec validation
- Suppression avec confirmation
- Mini barre de progression du stock par article
- Actions visibles au hover

### 🔢 Numéros de série
- Liste complète avec statuts (Disponible / Utilisé / Endommagé)
- Changement de statut en ligne
- Filtres + recherche

### 📜 Historique
- Timeline groupée par jour
- Filtres par type d'action
- Avatar utilisateur coloré
- Chips de quantité +/−

### 🎨 UI/UX
- Sidebar collapsible
- Dark mode (toggle dans le header)
- Skeleton loading
- Toast notifications (react-hot-toast)
- Empty states
- Animations (fade-in, slide-up)
- Responsive design

---

## 🔌 Connexion Backend

Le fichier `src/services/api.js` utilise des données mock. Pour connecter un vrai backend :

```js
// Remplacer les fonctions mock par des appels Axios réels
const res = await axios.get('/api/inventory', {
  headers: { Authorization: `Bearer ${token}` }
})
return res.data
```

---

## 🛠️ Tech Stack

| Technologie | Usage |
|------------|-------|
| React 18 + Vite | Framework + bundler |
| Tailwind CSS 3 | Styling |
| React Router v6 | Navigation |
| Zustand | State management |
| Recharts | Graphiques |
| react-hot-toast | Notifications |
| Lucide React | Icônes |
