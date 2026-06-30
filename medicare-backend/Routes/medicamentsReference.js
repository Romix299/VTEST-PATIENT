const express = require('express');
const router = express.Router();
const pool = require('../db');

// ── Recherche dans la base de référence (autocomplétion) ──
router.get('/', async (req, res) => {
  try {
    const { recherche } = req.query;

    let resultat;
    if (recherche) {
      resultat = await pool.query(
        'SELECT * FROM medicaments_reference WHERE nom ILIKE $1 ORDER BY nom ASC LIMIT 10',
        [`%${recherche}%`]
      );
    } else {
      resultat = await pool.query(
        'SELECT * FROM medicaments_reference ORDER BY nom ASC LIMIT 10'
      );
    }

    res.json(resultat.rows);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur' });
  }
});

module.exports = router;