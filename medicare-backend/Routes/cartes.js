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

// ── Récupérer toutes les cartes du patient ────────
router.get('/', verifierToken, async (req, res) => {
  try {
    const resultat = await pool.query(
      'SELECT * FROM cartes WHERE patient_id = $1 ORDER BY created_at ASC',
      [req.patientId]
    );
    res.json(resultat.rows);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Ajouter une carte ───────────────────────────────
router.post('/', verifierToken, async (req, res) => {
  try {
    const { type_carte, numero, nom_organisme, date_validite } = req.body;

    if (!type_carte) {
      return res.status(400).json({ erreur: 'Le type de carte est requis' });
    }

    const resultat = await pool.query(
      'INSERT INTO cartes (patient_id, type_carte, numero, nom_organisme, date_validite) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.patientId, type_carte, numero, nom_organisme, date_validite]
    );

    res.status(201).json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Supprimer une carte ─────────────────────────────
router.delete('/:id', verifierToken, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      'DELETE FROM cartes WHERE id = $1 AND patient_id = $2',
      [id, req.patientId]
    );

    res.json({ message: 'Carte supprimée' });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;