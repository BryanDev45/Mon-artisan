import "../styles/header/header.scss";
import { Link, useNavigate  } from 'react-router';
import { useState } from 'react';

function Header() {
  const [ouvert, setOuvert] = useState(false);
  const navigate = useNavigate();

  function lancerRecherche(event) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const q = new FormData(formulaire).get('q').trim();

    setOuvert(false);
    navigate(q ? `/recherche?q=${encodeURIComponent(q)}` : '/recherche');
    formulaire.reset();
  }

    return (
        <header>
            <Link to="/" aria-label="Retour à l'accueil">
                <img src="/images/Logo.png" alt="Logo de l'entreprise"/>
            </Link>
            <button type="button" className="burger" aria-expanded={ouvert} aria-controls="menu-principal" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOuvert(!ouvert)}>
                <img src="/images/menu-blue.svg" alt="" width="32" height="32" />
            </button>
            <div>
                <nav id="menu-principal" className={`menu ${ouvert ? 'menu--ouvert' : ''}`} aria-label="Menu principal">
                    <Link to="/recherche?categorie=Bâtiment" onClick={() => setOuvert(false)}>Bâtiment</Link>
                    <Link to="/recherche?categorie=Services" onClick={() => setOuvert(false)}>Services</Link>
                    <Link to="/recherche?categorie=Fabrication" onClick={() => setOuvert(false)}>Fabrication</Link>
                    <Link to="/recherche?categorie=Alimentation" onClick={() => setOuvert(false)}>Alimentation</Link>
                </nav>

                <form className="searchContenair" role="search" onSubmit={lancerRecherche}>
                    <input type="text" name="q" placeholder="Rechercher" aria-label="Rechercher un artisan"/>
                    <button type="submit" aria-label="Lancer la recherche">
                        <img src="/images/search-blue.svg" alt=""/>
                    </button>
                </form>
            </div>
        </header>
    );
}

export default Header;