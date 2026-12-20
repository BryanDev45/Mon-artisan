import { Link } from 'react-router';
import styles from '../styles/notFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Page non trouvée</h1>
      <img className={styles.image} src="/images/error404.jpg" alt="" />
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}