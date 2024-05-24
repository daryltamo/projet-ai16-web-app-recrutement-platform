const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../model/offreDemploi");

// GET route for /offreDemploi
router.get('/', function(req, res, next) {
    const result = offreDemploiModel.readall( function(result) {
        if (result) {
            res.render('offreDemploi', {
                title: 'Liste des offres d\'emploi',
                offresDemploi: result
            });
        }
        else {
            throw new Error('No offresDemploi found.');
        }
    });
});

// POST route for /offreDemploi
router.post('/addoffer',  function (req, res, next){
    const { date_validite, indication, num_docs_req, etat, recruteur } = req.body;
    console.log(date_validite, indication, num_docs_req, etat, recruteur);
    offreDemploiModel.create(date_validite, indication, num_docs_req, etat, recruteur, function (success) {
        if (success) {
            res.json({
                message: "Offre d'emploi bien ajoutée",
            });
        } else {
            res.status(500).json({ error: "Echec d'ajout de l'offre d'emploi" });
        }
    });
});

// GET route for /offreDemploi/:id
router.get('/offreDemploi/:id', function(req, res, next) {
    const num_offre = req.params.id;
    const result = offreDemploiModel.read(num_offre, function(result) {
        if (result) {
            res.render('offreDemploi-details', { title: 'Détails de l\'offre d\'emploi', offreDemploi: result });
        } else {
            res.status(500).json({ error: "Offre d'emploi not found" });
        }
    });
});

// PUT route for /offreDemploi/:id
router.put('/offreDemploi/:id', function (req, res, next) {
    const { date_validite, indication, num_docs_req, etat, recruteur } = req.body;
    const num_offre = req.params.id;
    offreDemploiModel.update(num_offre, date_validite, indication, num_docs_req, etat, recruteur, function(success) {
        if (success) {
            res.json({ message: "Offre d'emploi updated successfully" });
        } else {
            res.status(500).json({ error: "Failed to update offre d'emploi" });
        }
    });
});

// DELETE route for /offreDemploi/:id
router.delete('/offreDemploi/:id', function (req, res, next) {
    const num_offre = req.params.id;
    offreDemploiModel.delete(num_offre, function(success) {
        if (success) {
            res.json({ message: "Offre d'emploi deleted successfully" });
        } else {
            res.status(500).json({ error: "Failed to delete offre d'emploi" });
        }
    });
});

module.exports = router;

