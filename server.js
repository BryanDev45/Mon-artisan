const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'Front')))
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Front/accueil', 'index.html'));
});

app.get('/recherche', (req, res) => {
  res.sendFile(path.join(__dirname, 'Front/recherche', 'recherche.html'));
});

app.get('/artisan', (req, res) => {
  res.sendFile(path.join(__dirname, 'Front/artisan', 'artisan.html'));
});

app.get('/legales', (req, res) => {
  res.sendFile(path.join(__dirname, 'Front/legales', 'legales.html'));
});

// À garder en dernier : cette route répond aux URL inconnues.
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'Front/404', '404.html'));
});

app.use((req, res) => {
  res.status(500).send('Une erreur est survenue');
});

app.listen(port, () => {
  console.log(`Serveur disponible sur http://localhost:${port}`);
});