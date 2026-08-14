// const express = require('express');
// const router = express.Router();



// module.exports = router;

const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");
const Election = require("../models/Election");
const { authenticate, adminOnly } = require("../middleware/authMiddleware");

// Ajouter un candidat (admin uniquement)
router.post("/", authenticate, adminOnly, async(req, res) => {
    try {
        const { name, electionId } = req.body;

        // Vérifier que l'élection existe
        const election = await Election.findByPk(electionId);
        if (!election) {
            return res.status(404).json({ message: "Election not found" });
        }

        const candidate = await Candidate.create({ name, electionId });
        res.status(201).json({ message: "Candidate added", candidate });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Récupérer les candidats d'une élection
router.get("/election/:id", authenticate, async(req, res) => {
    try {
        const candidates = await Candidate.findAll({
            where: { electionId: req.params.id }
        });
        res.json({ success: true, candidates });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;