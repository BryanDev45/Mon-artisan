import "../styles/recherche.css";

export default function Recherche() {
  return (
    <div class="search-container">
        <input type="text" id="searchInput" placeholder="Rechercher un artisan..."/>  
        <img src="/images/search-blue.svg" alt="Logo de recherche"/>
    </div>
  );
}