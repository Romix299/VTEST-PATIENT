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

// ── Récupérer tous les médicaments du patient ─────
router.get('/', verifierToken, async (req, res) => {
  try {
    const resultat = await pool.query(
      'SELECT * FROM medicaments WHERE patient_id = $1 ORDER BY created_at DESC',
      [req.patientId]
    );
    res.json(resultat.rows);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Ajouter un médicament ──────────────────────────
router.post('/', verifierToken, async (req, res) => {
  try {
    const { nom, dosage, frequence, moment } = req.body;

    if (!nom) {
      return res.status(400).json({ erreur: 'Le nom du médicament est requis' });
    }

    const resultat = await pool.query(
      'INSERT INTO medicaments (patient_id, nom, dosage, frequence, moment) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.patientId, nom, dosage, frequence, moment]
    );

    res.status(201).json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Supprimer un médicament ─────────────────────────
router.delete('/:id', verifierToken, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      'DELETE FROM medicaments WHERE id = $1 AND patient_id = $2',
      [id, req.patientId]
    );

    res.json({ message: 'Médicament supprimé' });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;