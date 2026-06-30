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

// ── Récupérer tous les rendez-vous du patient ─────
router.get('/', verifierToken, async (req, res) => {
  try {
    const resultat = await pool.query(
      'SELECT * FROM rendez_vous WHERE patient_id = $1 ORDER BY date_rdv ASC',
      [req.patientId]
    );
    res.json(resultat.rows);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Ajouter un rendez-vous ──────────────────────────
router.post('/', verifierToken, async (req, res) => {
  try {
    const { medecin, specialite, date_rdv, lieu } = req.body;

    if (!medecin || !date_rdv) {
      return res.status(400).json({ erreur: 'Le médecin et la date sont requis' });
    }

    const resultat = await pool.query(
      'INSERT INTO rendez_vous (patient_id, medecin, specialite, date_rdv, lieu) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.patientId, medecin, specialite, date_rdv, lieu]
    );

    res.status(201).json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Supprimer un rendez-vous ─────────────────────────
router.delete('/:id', verifierToken, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      'DELETE FROM rendez_vous WHERE id = $1 AND patient_id = $2',
      [id, req.patientId]
    );

    res.json({ message: 'Rendez-vous supprimé' });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;