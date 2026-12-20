# Comprendre le router, pas à pas (React Router 8)

Les exemples portent sur une **bibliothèque**. Fais les étapes **dans l'ordre** et teste après chacune.

Sommaire : [0. Pourquoi](#0-pourquoi-un-router) · [1. BrowserRouter](#étape-1--activer-le-router) · [2. Pages](#étape-2--créer-des-pages) · [3. Routes](#étape-3--relier-une-adresse-à-une-page) · [4. Liens](#étape-4--passer-dune-page-à-lautre) · [5. Layout](#étape-5--le-layout-header-et-footer-partout) · [6. 404](#étape-6--la-page-404) · [7. Paramètres](#étape-7--une-route-pour-toutes-les-fiches) · [8. Recherche](#étape-8--la-recherche) · [Dépannage](#dépannage)

---

## 0. Pourquoi un router ?

**Sur ton ancien site :** tu cliques sur un lien → le navigateur demande `recherche.html` au serveur → la page entière est effacée puis reconstruite, header et footer compris.

**Avec React :** il n'y a qu'un seul fichier, `index.html`. Il ne contient presque rien, juste `<div id="root">`. React remplit cette boîte.

Mais alors, comment avoir plusieurs pages ? C'est le travail du router. Il fait trois choses :

1. il **lit l'adresse** dans la barre du navigateur ;
2. il **cherche** quelle « route » correspond ;
3. il **affiche** le composant associé.

Une **route** est simplement une règle : « à telle adresse, affiche tel composant ».

```
Adresse tapée        Composant affiché
/                →   Accueil
/livres          →   Catalogue
/livres/12       →   FicheLivre
/abcdef          →   NotFound
```

Une « page » n'est donc plus un fichier HTML. C'est **un composant React comme les autres**.

---

## Étape 1 : activer le router

Ouvre `src/main.jsx`. Entoure `<App />` avec `<BrowserRouter>` :

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';          // nouveau
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>                                     {/* nouveau */}
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

**Que fait `BrowserRouter` ?** Il surveille l'adresse du navigateur et partage cette information avec tout ce qui se trouve **à l'intérieur** de lui. Comme `App` est dedans, tous tes composants peuvent utiliser les liens et les routes.

Il en faut **un seul** dans tout le projet.

✅ **Test :** rien ne change à l'écran. C'est normal.

---

## Étape 2 : créer des pages

Dans `src/assets/pages/`, crée deux fichiers.

```jsx
// src/assets/pages/Accueil.jsx
export default function Accueil() {
  return <h1>Bienvenue à la bibliothèque</h1>;
}
```

```jsx
// src/assets/pages/Catalogue.jsx
export default function Catalogue() {
  return <h1>Tous nos livres</h1>;
}
```

- **`function Accueil()`** : un composant, avec une majuscule.
- **`return`** : ce qui sera affiché.
- **`export default`** : rend le composant importable depuis un autre fichier. Sans lui, l'import échoue et la page reste blanche.

---

## Étape 3 : relier une adresse à une page

C'est `App.jsx` qui contient la liste des règles.

```jsx
import { Routes, Route } from 'react-router';
import Accueil from './assets/pages/Accueil.jsx';
import Catalogue from './assets/pages/Catalogue.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/livres" element={<Catalogue />} />
    </Routes>
  );
}
```

Mot par mot :

| Élément | Rôle |
|---|---|
| `<Routes>` | la boîte qui contient toutes les règles. Elle n'en choisit **qu'une** |
| `<Route>` | une règle |
| `path="/livres"` | l'adresse, **sans** `http://localhost:5173` |
| `element={<Catalogue />}` | ce qu'on affiche. Les `{ }` permettent d'écrire du JSX dans un attribut |

**Que se passe-t-il quand tu vas sur `/livres` ?** `Routes` compare l'adresse à chaque `path`, trouve `/livres`, et affiche `<Catalogue />` à l'endroit où `<Routes>` est écrit.

✅ **Test :** ouvre `http://localhost:5173/`, puis `http://localhost:5173/livres`. Le titre doit changer.

---

## Étape 4 : passer d'une page à l'autre

Personne ne tape les adresses à la main : il faut des liens.

```jsx
import { Link } from 'react-router';

export default function Accueil() {
  return (
    <>
      <h1>Bienvenue à la bibliothèque</h1>
      <Link to="/livres">Voir le catalogue</Link>
    </>
  );
}
```

`to` remplace `href`.

**Pourquoi pas `<a href="/livres">` ?** Avec `<a>`, le navigateur recharge toute l'application : écran qui clignote, données perdues. `Link` change seulement l'adresse, et le router remplace le contenu.

(Dans la page, `Link` devient bien une balise `<a>` : le clavier et les lecteurs d'écran fonctionnent.)

**`NavLink`**, pour les menus, est un `Link` qui sait s'il désigne la page actuelle. Il reçoit alors la classe `active`, que tu peux styliser :

```jsx
import { NavLink } from 'react-router';

<NavLink to="/livres" className="nav-link">Catalogue</NavLink>
```

```css
.nav-link.active { text-decoration: underline; }
```

Garde `<a href>` pour les sites externes, `tel:` et `mailto:`.

✅ **Test :** clique sur le lien. L'adresse change sans rechargement.

---

## Étape 5 : le layout (header et footer partout)

**Le problème :** tu ne veux pas recopier `<Header />` et `<Footer />` dans chaque page.

**La solution :** un composant « cadre », avec un emplacement vide au milieu. Cet emplacement s'appelle `<Outlet />`.

```
┌──────────────────┐
│ Header           │  ← toujours là
├──────────────────┤
│ <Outlet />       │  ← change selon l'adresse
├──────────────────┤
│ Footer           │  ← toujours là
└──────────────────┘
```

```jsx
import { Routes, Route, Outlet } from 'react-router';
// + les imports de Header, Footer, Accueil et Catalogue

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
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
        <Route path="/livres" element={<Catalogue />} />
      </Route>
    </Routes>
  );
}
```

Regarde la forme : les deux routes sont **à l'intérieur** d'une route parente. Cette parente n'a pas de `path` ; elle sert uniquement de cadre. Elle s'ouvre avec `<Route ...>` et se ferme avec `</Route>`.

Sur `/livres`, React affiche `Layout`, puis met `Catalogue` à la place de `<Outlet />`.

Tes pages ne contiennent donc **ni header, ni footer, ni `<main>`**.

✅ **Test :** header et footer restent en place quand tu changes de page.

---

## Étape 6 : la page 404

```jsx
<Route path="*" element={<NotFound />} />
```

`*` signifie « n'importe quelle adresse ». Cette règle n'est choisie **que si aucune autre ne correspond**. Ajoute-la à l'intérieur de la route du `Layout`.

```jsx
// src/assets/pages/NotFound.jsx
import { Link } from 'react-router';

export default function NotFound() {
  return (
    <>
      <h1>Page non trouvée</h1>
      <img src="/images/error404.jpg" alt="" />
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}
```

✅ **Test :** va sur `/abcdef`.

---

## Étape 7 : une route pour toutes les fiches

Avec 100 livres, tu ne vas pas écrire 100 routes. On met une **partie variable** dans l'adresse, précédée de `:`.

```jsx
<Route path="/livres/:id" element={<FicheLivre />} />
```

`/livres/1`, `/livres/2`, `/livres/57` correspondent tous à cette règle. Dans la page, `useParams` permet de savoir quelle valeur remplace `:id`.

```jsx
import { useParams } from 'react-router';
import NotFound from './NotFound.jsx';

const livres = [
  { id: 1, titre: 'Premier livre' },
  { id: 2, titre: 'Deuxième livre' },
];

export default function FicheLivre() {
  const { id } = useParams();                             // "2"
  const livre = livres.find((l) => l.id === Number(id));  // le livre n° 2

  if (!livre) return <NotFound />;                        // ex. /livres/999

  return <h1>{livre.titre}</h1>;
}
```

1. `useParams()` renvoie un objet, ici `{ id: "2" }`.
2. La valeur est **du texte** : `Number()` la transforme en nombre, sinon `2 === "2"` est faux.
3. `find` cherche le premier élément qui correspond.
4. S'il n'y en a pas, on affiche la 404.

Le nom doit être identique des deux côtés : `:id` dans la route, `{ id }` dans la page.

Pour créer le lien depuis une liste :

```jsx
{livres.map((l) => (
  <Link key={l.id} to={`/livres/${l.id}`}>{l.titre}</Link>
))}
```

Les accents graves et `${ }` insèrent la valeur dans le texte.

✅ **Test :** `/livres/1`, puis `/livres/999`.

---

## Étape 8 : la recherche

L'adresse ressemble à `/recherche?q=dune`. Ce qui suit `?` est un **paramètre de recherche** : `q` est son nom, `dune` sa valeur. La route reste simplement `/recherche`.

### a) Lire la recherche, dans la page

```jsx
import { useSearchParams } from 'react-router';

export default function Recherche() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';   // "" s'il n'y a rien

  const resultats = livres.filter((l) =>   // livres : ton tableau de données
    l.titre.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <h1>Résultats pour « {q} »</h1>
      {resultats.length === 0 && <p>Aucun résultat.</p>}
      {resultats.map((l) => <p key={l.id}>{l.titre}</p>)}
    </>
  );
}
```

`toLowerCase()` des deux côtés permet de trouver « Dune » en tapant « dune ».

### b) Envoyer la recherche, depuis le header

Ici il n'y a pas de lien à cliquer : on change de page **par le code**, avec `useNavigate`.

```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function BarreRecherche() {
  const [texte, setTexte] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();                                     // pas de rechargement
    navigate(`/recherche?q=${encodeURIComponent(texte)}`);  // change de page
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      <label htmlFor="q" className="visually-hidden">Rechercher un livre</label>
      <input id="q" type="search" value={texte}
             onChange={(e) => setTexte(e.target.value)} />
      <button type="submit">Rechercher</button>
    </form>
  );
}
```

Le trajet complet : on tape « dune » → Entrée → `navigate` change l'adresse → le router affiche `Recherche` → la page lit `q` et filtre.

`encodeURIComponent` protège les espaces et les caractères comme `&`.

---

## Dépannage

| Message ou symptôme | Que vérifier |
|---|---|
| `may be used only in the context of a <Router>` | `BrowserRouter` dans `main.jsx` |
| `cannot render a <Router> inside another <Router>` | tu en as deux |
| Header et footer visibles, milieu vide | `<Outlet />` oublié |
| Page blanche | `export default` oublié ou chemin d'import faux (console F12) |

Beaucoup de tutoriels importent depuis `react-router-dom` : avec ta version 8, écris `react-router`.

Après la mise en ligne, il faudra aussi régler le serveur pour que le rafraîchissement d'une page fonctionne (section 11 de `cours-react.md`).
