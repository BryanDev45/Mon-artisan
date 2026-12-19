# Cours React, appliqué à « Trouve ton artisan »

Les exemples portent volontairement sur une **bibliothèque de livres**. À toi de les transposer aux artisans.

Sommaire : [1. L'idée](#1-lidée) · [2. Installation](#2-installation) · [3. Composants et JSX](#3-composants-et-jsx) · [4. Props et listes](#4-props-et-listes) · [5. State](#5-state-et-évènements) · [6. Router](#6-le-router) · [7. API](#7-appeler-ton-api) · [8. Formulaires](#8-formulaires) · [9. Bootstrap et Sass](#9-bootstrap-et-sass) · [10. SEO et accessibilité](#10-seo-et-accessibilité) · [11. Mise en ligne](#11-mise-en-ligne) · [12. Ta feuille de route](#12-ta-feuille-de-route)

---

## 1. L'idée

Aujourd'hui, tu as **une page HTML par écran**, et `header.js` / `footer.js` injectent les morceaux communs avec `fetch` + `innerHTML`.

Avec React, tu as **une seule page HTML**. L'écran est découpé en **composants** (des fonctions JavaScript qui renvoient de l'affichage), et React met à jour le DOM quand les données changent.

| Chez toi aujourd'hui | En React |
|---|---|
| `header.html` + `header.js` | composant `Header` |
| `footer.html` + `footer.js` | composant `Footer` |
| `accueil/index.html` | page `Accueil` |
| `recherche/recherche.html` | page `Liste` (catégorie ou recherche) |
| `artisan/artisan.html` | page `FicheArtisan` |
| `legales/legales.html` | page `PageEnConstruction` |
| `404/404.html` | page `NotFound` |
| `app.get('/...')` qui envoie du HTML | le **router** côté navigateur |

Ton HTML et ton SCSS ne sont pas perdus : tu vas les déplacer dans des composants.

## 2. Installation

On utilise **Vite**. Depuis la racine de ton projet :

```powershell
npm create vite@latest client -- --template react
```

```powershell
cd client
```

```powershell
npm install
```

```powershell
npm install react-router bootstrap sass
```

```powershell
npm run dev
```

Vite peut te poser une ou deux questions, et même lancer le serveur tout seul. Organisation conseillée :

```
Mon artisan/
├── server.js          ← ton API Express
├── Back/              ← modèles Sequelize, routes
└── client/            ← React (a son propre package.json)
    ├── index.html
    ├── public/        ← favicon, polices, images fixes
    └── src/
        ├── main.jsx       ← point d'entrée
        ├── App.jsx        ← les routes
        ├── components/    ← morceaux réutilisables (Header, Footer, Carte…)
        ├── pages/         ← un composant par écran
        └── styles/
```

Pendant le développement, tu auras **deux terminaux** : Express (port 3000) et Vite (port 5173).

## 3. Composants et JSX

```jsx
// src/components/Bandeau.jsx
export default function Bandeau() {
  const annee = new Date().getFullYear();

  return (
    <div className="bandeau">
      <h2>Ma bibliothèque</h2>
      <p>Édition {annee}</p>
    </div>
  );
}
```

```jsx
import Bandeau from './components/Bandeau';
// puis dans le JSX : <Bandeau />
```

Le **JSX** ressemble à du HTML, avec des différences :

- `class` devient `className`, `for` devient `htmlFor` ;
- toutes les balises se ferment : `<img />`, `<input />` ;
- un composant renvoie **un seul parent** (au besoin `<>...</>`) ;
- `{ }` permet d'insérer du JavaScript ;
- le nom d'un composant commence par une **majuscule**.

✏️ **Exercice 1** : transforme ton footer en composant `Footer.jsx`. N'oublie pas l'adresse complète et le téléphone demandés dans le brief.

## 4. Props et listes

Les **props** sont les paramètres d'un composant.

```jsx
function CarteLivre({ titre, auteur }) {
  return (
    <article className="card h-100">
      <div className="card-body">
        <h3 className="card-title">{titre}</h3>
        <p>{auteur}</p>
      </div>
    </article>
  );
}

function ListeLivres({ livres }) {
  if (livres.length === 0) return <p>Aucun résultat.</p>;

  return (
    <div className="row g-3">
      {livres.map((livre) => (
        <div className="col-12 col-md-6 col-lg-4" key={livre.id}>
          <CarteLivre titre={livre.titre} auteur={livre.auteur} />
        </div>
      ))}
    </div>
  );
}
```

`key` doit être unique et stable (l'identifiant de la base, pas l'index du tableau).

Les classes `col-12 col-md-6 col-lg-4` sont du **mobile first** : 1 colonne, puis 2, puis 3.

✏️ **Exercice 2** : crée `CarteArtisan` (nom, note, spécialité, ville). Elle servira à l'accueil **et** à la liste.

✏️ **Exercice 3** : crée `Etoiles`, qui reçoit `note` (par exemple 4.5) et affiche 5 étoiles. Indices : `Array.from({ length: 5 })`, `Math.round`, et un `aria-label` du type « Note : 4,5 sur 5 ».

## 5. State et évènements

Le **state** est la mémoire d'un composant. Quand il change, React réaffiche.

```jsx
import { useState } from 'react';

function Menu() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <nav>
      <button type="button" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>
        Menu
      </button>
      {ouvert && <ul>{/* liens */}</ul>}
    </nav>
  );
}
```

Règles :

- on ne fait jamais `ouvert = true`, on appelle `setOuvert(true)` ;
- un tableau ou un objet ne se modifie pas, on en crée un nouveau : `setListe([...liste, element])` ;
- les hooks (`use...`) se placent en haut du composant, jamais dans un `if` ou une boucle.

C'est exactement ce qu'il te faut pour un menu burger sur mobile, sans le JavaScript de Bootstrap.

## 6. Le router

```jsx
// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import './styles/main.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

```jsx
// src/App.jsx
import { Routes, Route, Outlet } from 'react-router';
// + tes imports de composants

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet /> {/* la page courante s'affiche ici */}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/livres/:id" element={<FicheLivre />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
```

- `<Link to="/livres/3">` remplace `<a href>` (pas de rechargement). `NavLink` ajoute la classe `active`.
- `const { id } = useParams();` lit le `:id` de l'URL.
- `const [params] = useSearchParams();` puis `params.get('q')` lit `?q=...`.
- `const navigate = useNavigate();` puis `navigate('/livres?q=dune')` change de page depuis le code.
- `path="*"` donne ta page 404.

✏️ **Exercice 4** : écris la liste de **tes** routes sur papier avant de coder : accueil, catégorie, recherche, fiche, pages légales, 404.

Pour la recherche : un `<form>` dans le `Header`, un state pour le texte, et `navigate` à la soumission. Pense à `encodeURIComponent`.

## 7. Appeler ton API

`useEffect` sert à se synchroniser avec l'extérieur, ici un serveur.

```jsx
import { useEffect, useState } from 'react';

function Livres({ genre }) {
  const [livres, setLivres] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function charger() {
      setChargement(true);
      setErreur(null);
      try {
        const reponse = await fetch(`/api/livres?genre=${encodeURIComponent(genre)}`, {
          signal: controller.signal,
        });
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
        setLivres(await reponse.json());
      } catch (e) {
        if (e.name === 'AbortError') return;
        setErreur('Impossible de charger les livres.');
      }
      setChargement(false);
    }

    charger();
    return () => controller.abort(); // annule si on change de page
  }, [genre]); // relance quand genre change

  if (chargement) return <p role="status">Chargement…</p>;
  if (erreur) return <p role="alert">{erreur}</p>;
  return <ListeLivres livres={livres} />;
}
```

Pour que `/api/...` atteigne Express pendant le développement, ajoute dans `client/vite.config.js`, à côté de `plugins` :

```js
server: {
  proxy: { '/api': 'http://localhost:3000' },
},
```

Côté Express, il te faudra des routes qui renvoient du JSON (`res.json(...)`) : les catégories (pour le menu, **obligatoirement depuis la base**), les artisans du mois, la liste filtrée, une fiche, et l'envoi du message.

**Accès limité à l'application** : une clé d'API placée dans React est **visible par tous** dans le navigateur, et CORS ne bloque que les navigateurs (pas un script ou Postman). Ces protections restent utiles, mais explique honnêtement leurs limites dans ton dossier, et complète avec une limitation du nombre de requêtes.

## 8. Formulaires

Un champ **contrôlé** a sa valeur dans le state.

```jsx
function AvisLivre() {
  const [form, setForm] = useState({ pseudo: '', avis: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault(); // empêche le rechargement
    // fetch en POST, avec headers 'Content-Type': 'application/json'
    // et body: JSON.stringify(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="pseudo" className="form-label">Pseudo</label>
      <input id="pseudo" name="pseudo" className="form-control"
             value={form.pseudo} onChange={handleChange} required />

      <label htmlFor="avis" className="form-label">Avis</label>
      <textarea id="avis" name="avis" className="form-control"
                value={form.avis} onChange={handleChange} required />

      <button type="submit" className="btn btn-primary">Envoyer</button>
    </form>
  );
}
```

L'e-mail à l'artisan s'envoie **depuis le serveur** (par exemple avec Nodemailer), jamais depuis React. Revalide tous les champs côté serveur, et ne renvoie pas l'adresse de l'artisan au navigateur si elle n'a pas besoin d'être affichée.

## 9. Bootstrap et Sass

```scss
// src/styles/main.scss
$primary: #0074c7;
$dark: #384050;
$danger: #cd2c2e;
$success: #82b864;
$light: #f1f8fc;

@import "bootstrap/scss/bootstrap"; // APRÈS les variables

// puis tes styles
```

- Vite compile le SCSS tout seul : tu peux supprimer les `.css` et `.map` générés.
- Des avertissements « deprecation » venant de Bootstrap peuvent apparaître. Ils ne bloquent pas.
- Une image dans `src/` s'importe (`import logo from './assets/Logo.png'`). Une image dans `public/` s'appelle par `/images/Logo.png`.

## 10. SEO et accessibilité

Avec React 19, tu peux écrire ceci directement dans une page :

```jsx
<title>Catalogue | Ma bibliothèque</title>
<meta name="description" content="Tous les livres disponibles." />
```

Retire alors le `<title>` de `client/index.html`, pour éviter un doublon.

Pour la norme WCAG 2.1 : `lang="fr"` dans `index.html`, un seul `h1` par page, des titres dans l'ordre, un `label` pour chaque champ (un `placeholder` ne suffit pas), un `alt` utile sur les images, une navigation possible au clavier et des contrastes vérifiés (attention au texte blanc sur le vert `#82b864`, peu lisible).

## 11. Mise en ligne

`npm run build` (dans `client/`) crée `client/dist`. Express peut le servir, à la place de tes routes HTML actuelles :

```js
const dist = path.join(__dirname, 'client', 'dist');
app.use(express.static(dist));

// ... tes routes /api ici ...

// toutes les autres URL : React choisit la page (Express 5)
app.get('/{*splat}', (req, res) => res.sendFile(path.join(dist, 'index.html')));
```

Au passage, pour ton `server.js` actuel : un gestionnaire d'erreurs Express doit avoir **4 paramètres**, `(err, req, res, next)`. Avec 2, ton bloc « 500 » n'est pas reconnu comme tel.

## 12. Ta feuille de route

Une étape, un commit.

1. Nettoyer Git (`node_modules/` dans `.gitignore`).
2. Installer Vite et afficher une page vide.
3. `Header`, `Footer`, `Layout`.
4. Routes avec des pages presque vides, dont la 404.
5. `Accueil` avec des **données en dur** (un tableau JavaScript).
6. `CarteArtisan` et `Etoiles`.
7. Liste et fiche, toujours en dur.
8. API Sequelize, puis remplacement des données en dur par `fetch`.
9. Recherche et formulaire.
10. Accessibilité, SEO, sécurité, mise en ligne.

Pour aller plus loin : [react.dev/learn](https://fr.react.dev/learn) et [reactrouter.com](https://reactrouter.com).
