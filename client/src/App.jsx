import Header from './assets/components/Header.jsx';
import Footer from './assets/components/Footer.jsx';
import { Routes, Route, Outlet } from 'react-router';
import Accueil from './assets/pages/Accueil.jsx';
import Recherche from './assets/pages/Recherche.jsx';
import Artisan from './assets/pages/Artisan.jsx';
import Legales from './assets/pages/Legales.jsx';
import NotFound from './assets/pages/NotFound.jsx';

import "./assets/styles/style.scss";

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (

    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/recherche" element={<Recherche />} />
        <Route path="/artisan/:id" element={<Artisan />} />
        <Route path="/legales" element={<Legales />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>

  );
}