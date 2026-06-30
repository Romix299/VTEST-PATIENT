const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

// ── Inscription ────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe } = req.body;

    if (!nom || !prenom || !email || !mot_de_passe) {
      return res.status(400).json({ erreur: 'Tous les champs sont requis' });
    }

    const existeDeja = await pool.query(
      'SELECT * FROM patients WHERE email = $1',
      [email]
    );

    if (existeDeja.rows.length > 0) {
      return res.status(400).json({ erreur: 'Cet email est déjà utilisé' });
    }

    const motDePasseHash = await bcrypt.hash(mot_de_passe, 10);

    const nouveauPatient = await pool.query(
      'INSERT INTO patients (nom, prenom, email, mot_de_passe) VALUES ($1, $2, $3, $4) RETURNING id, nom, prenom, email',
      [nom, prenom, email, motDePasseHash]
    );

    const patient = nouveauPatient.rows[0];

    const token = jwt.sign(
      { id: patient.id, email: patient.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({ patient, token });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur lors de l inscription' });
  }
});

// ── Connexion ──────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    if (!email || !mot_de_passe) {
      return res.status(400).json({ erreur: 'Email et mot de passe requis' });
    }

    const resultat = await pool.query(
      'SELECT * FROM patients WHERE email = $1',
      [email]
    );

    if (resultat.rows.length === 0) {
      return res.status(400).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    const patient = resultat.rows[0];

    const motDePasseValide = await bcrypt.compare(mot_de_passe, patient.mot_de_passe);

    if (!motDePasseValide) {
      return res.status(400).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign(
      { id: patient.id, email: patient.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      patient: {
        id: patient.id,
        nom: patient.nom,
        prenom: patient.prenom,
        email: patient.email
      },
      token
    });
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: 'Erreur serveur lors de la connexion' });
  }
});

module.exports = router;