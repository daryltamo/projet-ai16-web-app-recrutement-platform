var express = require('express');
var router = express.Router();
var organisationModel =require("../model/organisation");

// GET route for /organisation
router.get('/', function(req, res, next) {
    const result = organisationModel.readall(function(result) {
        if (result) {
            res.render('organisation', {
                title: 'Liste des organisations',
                organisations: result
            });
        } 
        else {
            throw new Error('No organisations found.');
        }
    });
});

// POST route for /organisation
router.post('/addorg', function (req, res, next){
    const {siren_org, nom_org, siege_social, type_assos} = req.body;
    organisationModel.create(siren_org, nom_org, siege_social, type_assos, function (success) {
        if (success) {
            res.json({ message: "Organisation bien ajoutée"  });
        } else {
            res.status(500).json({ error: "Echec d'ajout de l'organisation" });
        }
    });
});

// GET route for /organisation/:id
router.get('/organisation/:id', function(req, res, next) {
    const siren_org = req.params.id;
    organisationModel.read(id, function(result) {
        if (result) {
            res.render('organisation-details', {
                title: 'Détails de l\'organisation',
                organisation: result });
        } else {
            res.status(500).json({ error: "Organisation not found" });
        }
    });
});

// PUT route for /organisation/:id
router.put('/organisation/:id', function(req, res, next) {
    const {siren_org, nom_org, siege_social, type_assos} = req.body;
    organisationModel.update(siren_org, nom_org, siege_social, type_assos, function(success) {
        if (success) {
            res.json({ message: "Organisation updated successfully" });
        } else {
            res.status(500).json({ error: "Failed to update organisation" });
        }
    });
});

// DELETE route for /organisation/:id
router.delete('/organisation/:id', function(req, res, next) {
    const siren_org = req.params.id;
    organisationModel.delete(siren_org, function(success) {
        if (success) {
            res.json({ message: "Organisation deleted successfully" });
        } else {
            res.status(500).json({ error: "Failed to delete organisation" });
        }
    });
});

module.exports = router;

