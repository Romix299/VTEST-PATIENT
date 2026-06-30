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

// ── Récupérer les infos complètes du patient ──────
router.get('/', verifierToken, async (req, res) => {
  try {
    const resultat = await pool.query(
      'SELECT id, nom, prenom, email, date_naissance, groupe_sanguin, poids, taille FROM patients WHERE id = $1',
      [req.patientId]
    );

    if (resultat.rows.length === 0) {
      return res.status(404).json({ erreur: 'Patient non trouvé' });
    }

    res.json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

// ── Modifier les infos personnelles ───────────────
router.put('/', verifierToken, async (req, res) => {
  try {
    const { date_naissance, groupe_sanguin, poids, taille } = req.body;

    const resultat = await pool.query(
      'UPDATE patients SET date_naissance = $1, groupe_sanguin = $2, poids = $3, taille = $4 WHERE id = $5 RETURNING id, nom, prenom, email, date_naissance, groupe_sanguin, poids, taille',
      [date_naissance, groupe_sanguin, poids, taille, req.patientId]
    );

    res.json(resultat.rows[0]);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;