import "../styles/footer/footer.css";
import { Link } from 'react-router';

function Footer() {
    return (
        <footer className="row">
            <img
                src="/images/Logo_White.svg"
                alt="Logo de Trouve mon artisan"
                className="logo-footer col-md-4"
            />

            <address className="col-md-3">
                <p>101 cours Charlemagne</p>
                <p>CS 20033</p>
                <p>69269 LYON CEDEX 02</p>
                <p>France</p>
                <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
            </address>

            <nav className="nav col-md-3">
                <Link to="/legales">Mentions légales</Link>
                <Link to="/legales">Cookies</Link>
                <Link to="/legales">Accessibilités</Link>
                <Link to="/legales">Données personnelles</Link>
            </nav>
        </footer>
    );
}

export default Footer;