import "../styles/style.scss";
import useApi from '../hooks/useApi.js';
import Card_Top from '../components/Card_Top.jsx';

function Accueil() {
    const { donnees: artisansDuMois, erreur, chargement } = useApi('/api/artisans/top');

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
            {chargement && <p className="text-center">Chargement…</p>}
            {erreur && <p className="text-center" role="alert">Impossible de charger les artisans.</p>}

            <div className="Artisan row g-4">
                {artisansDuMois?.map((a) => (
                    <div className="col-12 col-md-4" key={a.id_artisan}>
                        <Card_Top
                            id={a.id_artisan}
                            artisan={a.nom}
                            note={a.note}
                            spécialité={a.spécialité}
                            adresse={a.ville}
                        />
                    </div>
                ))}
            </div>
        </>
    );
}

export default Accueil;