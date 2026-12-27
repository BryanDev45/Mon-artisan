import { Link } from 'react-router';
import Notes from './Note.jsx';

function CardTop({ id, artisan, note, spécialité, adresse }) {
  return (
    <div className="CardResult h-100 position-relative">
      <div className="ArtisanEntete">
        <h3>
          <Link to={`/artisan/${id}`} className="stretched-link text-reset text-decoration-none">
            {artisan}
          </Link>
        </h3>
        <Notes note={note} />
      </div>
      <p>{spécialité}</p>
      <address>{adresse}</address>
      <img src="/images/arrow-right-solid.png" alt="" />
    </div>
  );
}

export default CardTop;
