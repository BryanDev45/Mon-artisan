import "../styles/style.css";
import Card_Top from '../components/Card_Top.jsx';

function Accueil() {
    return (
        <>
            <div className="Section">
                <h2 className="TitreVert">Comment trouver mon artisan ?</h2>
                    <h3>1. Choisir la catégorie d’artisanat dans le menu.</h3>
                        <p>Sélectionnez la catégorie d'artisanat qui correspond à vos besoins dans la barre de navigation en haut de la page.</p>
                    <h3>2. Choisir un artisan.</h3>
                        <p>Consultez les profils des artisans disponibles et sélectionnez celui qui correspond à vos besoins.</p>
                    <h3>3. Le contacter via le formulaire de contact.</h3>
                        <p>Utilisez le formulaire de contact pour entrer en relation avec l'artisan sélectionné. Le cas échéant, accéder au site de l'artisan.</p>
                    <h3>4. Une réponse sera apportée sous 48h.</h3>
                        <p>Vous recevrez une réponse de l'artisan dans un délai de 48 heures maximum.</p>
            </div>

            <h2 className="TitreRouge">Nos artisans du mois</h2>
            <div className="Artisan row">
                <Card_Top />
                <Card_Top />
                <Card_Top />
            </div>
        </>
    );
}

export default Accueil;