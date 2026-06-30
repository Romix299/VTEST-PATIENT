require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const symptomesRoutes = require('./routes/symptomes');
const medicamentsRoutes = require('./routes/medicaments');
const rendezVousRoutes = require('./routes/rendezVous');
const dashboardRoutes = require('./routes/dashboard');
const cartesRoutes = require('./routes/cartes');
const profilRoutes = require('./routes/profil');
const medicamentsReferenceRoutes = require('./routes/medicamentsReference');

app.use('/api/auth', authRoutes);
app.use('/api/symptomes', symptomesRoutes);
app.use('/api/medicaments', medicamentsRoutes);
app.use('/api/rendez-vous', rendezVousRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/cartes', cartesRoutes);
app.use('/api/profil', profilRoutes);
app.use('/api/medicaments-reference', medicamentsReferenceRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API MediCare opérationnelle' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur MediCare démarré sur http://localhost:${PORT}`);
});