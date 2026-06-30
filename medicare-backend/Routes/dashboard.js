const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const pool = require('../db');

// ── Middleware d'authentification ─────────────────
function verifierToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ erreur: 'Token manquant' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ erreur: 'Token invalide' });
    }
    req.patientId = decoded.id;
    next();
  });
}

// ── Récupérer les données complètes du dashboard ──
router.get('/', verifierToken, async (req, res) => {
  try {
    const patientResultat = await pool.query(
      'SELECT id, nom, prenom, email FROM patients WHERE id = $1',
      [req.patientId]
    );

    const statsResultat = await pool.query(
      'SELECT * FROM statistiques_sante WHERE patient_id = $1 ORDER BY date_mesure DESC LIMIT 1',
      [req.patientId]
    );

    const medicamentsResultat = await pool.query(
      'SELECT * FROM medicaments WHERE patient_id = $1 ORDER BY created_at DESC LIMIT 5',
      [req.patientId]
    );

    const rdvResultat = await pool.query(
      'SELECT * FROM rendez_vous WHERE patient_id = $1 AND date_rdv >= NOW() ORDER BY date_rdv ASC LIMIT 3',
      [req.patientId]
    );

    res.json({
      patient: patientResultat.rows[0],
      statistiques: statsResultat.rows[0] || null,
      medicaments: medicamentsResultat.rows,
      prochains_rendez_vous: rdvResultat.rows
    });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Ajouter une mesure de statistiques santé ──────
router.post('/statistiques', verifierToken, async (req, res) => {
  try {
    const { tension, glucose } = req.body;

    const resultat = await pool.query(
      'INSERT INTO statistiques_sante (patient_id, tension, glucose) VALUES ($1, $2, $3) RETURNING *',
      [req.patientId, tension, glucose]
    );

    res.status(201).json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;