import Notes from './Note.jsx'

function CardTop({ artisan, note, spécialité, adresse }) {
  return (
    <div className="ArtisanMois col-md-3">
        <h3>{artisan}</h3>
        <Notes note={note} />
        <p>{spécialité}</p>
        <address>{adresse}</address>
    </div>
  );
}

export default CardTop;
