import "../styles/header/header.css";
import { Link, NavLink } from 'react-router';

function Header() {
    return (
        <header>
            <Link to="/" aria-label="Retour à l'accueil">
                <img src="/images/Logo.png" alt="Logo de l'entreprise"/>
            </Link>
            <div>
                <nav className ="nav">
                    <Link to="#Bâtiment">Bâtiment</Link>
                    <Link to="#services">Services</Link>
                    <Link to="#Fabrication">Fabrication</Link>
                    <Link to="#Alimentation">Alimentation</Link>
                </nav>

                <div className="searchContenair">
                    <input type="text" placeholder="Rechercher"/>
                    <Link to="/recherche" aria-label="Rechercher">
                        <img src="/images/search-blue.svg" alt="Logo de recherche"/>
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default Header;