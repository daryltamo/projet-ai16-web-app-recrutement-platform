var express = require('express');
var router = express.Router();
var candidatureModel =require("../model/candidature");

// GET route for /candidature
router.get('/', function(req, res) {
    try {
        candidatureModel.readall(function(result) {
            if (result) {
                res.render('candidature', {
                    title: 'Liste des candidatures',
                    candidatures: result
                });
            } else {
                res.status(404).json({
                    error: 'Aucune candidature trouvee.',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des candidatures.',
        });
        console.log('Echec de la lecture des candidatures: ' + error);
    }
});

// GET route for /candidature/:id
router.get('/:id', function(req, res, next) {
    const id_candidature = req.params.id;
    try {
        candidatureModel.read(id_candidature, function(result) {
            if (result) {
                res.render('candidature-details', {
                    title: 'Détails de la candidature',
                    candidature: result 
                });
            } else {
                res.status(404).json({
                    error: "Candidature non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de la candidature.",
        });
        console.log("Echec de la lecture (read) de la candidature (id= " + id + "): " + error);
    }
});

// POST route for /candidature
router.post('/addCandidature',  function (req, res) {
    const { id_applicant, id_jobOffer, date_application} = req.body;
    try {
        candidatureModel.create(id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application, function(success) {
            if (success) {
                res.status(201).json({
                    message: "Candidature ajoutee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de l'ajout de la candidature.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de l'ajout de la candidature.",
        });
        console.log("Echec de l'ajout de la candidature: " + error);
    }
});

// PUT route for /candidature/:id
router.put('/:id', function (req, res) {
    const id_candidature = req.params.id;
    const { id_applicant, id_jobOffer, date_application} = req.body;
    try {
        candidatureModel.update(id_candidature, id_applicant, id_jobOffer, date_application, function(success) {
            if (success) {
                res.json({
                    message: "Candidature modifiee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la modification de la candidature.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la modification de la candidature.",
        });
        console.log("Echec de la modification de la candidature: " + error);
    }
});

// DELETE route for /candidature/:id
router.delete('/:id', function (req, res) {
    const id_candidature = req.params.id;
    try {
        candidatureModel.delete(id_candidature, function(success) {
            if (success) {
                res.json({
                    message: "Candidature supprimee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la suppression de la candidature.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de la candidature.",
        });
        console.log("Echec de la suppression de la candidature (id= " + id + "): " + error);
    }
});

module.exports = router;
