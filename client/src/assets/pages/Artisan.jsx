import { useParams } from 'react-router';
import { artisans } from '../../data/artisans.js';
import Notes from '../components/Note.jsx';
import NotFound from './NotFound.jsx';

import "../styles/artisan.scss";

export default function Artisan() {
  const {id} = useParams();
  const artisan = artisans.find((a) => a.id_artisan === Number(id));

  if (!artisan) return <NotFound />

  return (
    <>
      <div className='Section1'>
        <img src="/images/favicon-32.png" alt="Logo de l'artisan" className='imgArtisan' />
        <div className='Presentation'>
          <h1>{artisan.nom}</h1>
          <Notes note={artisan.note} />
          <p>{artisan.spécialité}</p>
          <address>{artisan.ville}</address>
        </div>
      </div>

      <div>
        <h2 className="APropos">A propos</h2>
        <p>{artisan.a_propos}</p>
      </div>

      <h2 className="Contact">Contact</h2>

      <div className='SectionContact'>
        <div className='Mail'>
          <h3>Envoyer un mail</h3>
            <form>
              <div className="mb-3">
                <label htmlFor="nom" className="form-label">Nom</label>
                <input id="nom" name="nom" type="text" className="form-control"
                      autoComplete="name" required maxLength={80} />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">E-mail</label>
                <input id="email" name="email" type="email" className="form-control"
                      autoComplete="email" required maxLength={120} />
              </div>

              <div className="mb-3">
                <label htmlFor="objet" className="form-label">Objet</label>
                <input id="objet" name="objet" type="text" className="form-control"
                      required maxLength={120} />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea id="message" name="message" className="form-control"
                          rows={5} required maxLength={2000} />
              </div>

              <button type="submit" className="btn btn-primary">Envoyer</button>
            </form>

        </div>

        <div className='SiteWeb'>
          <h3>Site web</h3>
          <div className='WebAffichage'>
            <img src="/images/globe.png" alt="" width="80" height="80" />
            {artisan.site_web && (
              <a href={artisan.site_web} target="_blank" rel="noreferrer">{artisan.site_web}</a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}