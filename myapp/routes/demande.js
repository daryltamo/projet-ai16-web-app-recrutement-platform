var express = require('express');
var router = express.Router();
var demandeModel =require("../model/demande");

// GET route for /demande
router.get('/', function(req, res) {
    try {
        demandeModel.readall(function(result) {
            if (result) {
                res.render('demande', {
                    title: 'Liste des demandes',
                    demandes: result
                });
            } else {
                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des demandes.',
        });
        console.log('Echec de la lecture des demandes: ' + error);
    }
});

// GET route for /demande/:id
router.get('/:id', function(req, res, next) {
    const id_demande = req.params.id;
    try {
        demandeModel.read(id_demande, function(result) {
            if (result) {
                res.render('demande-detail', { // TODO: create demande-detail.ejs
                    title: 'Détails de la demande',
                    demande: result 
                });
            } else {
                res.status(404).json({
                    error: "Demande non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de la demande.",
        });
        console.log("Echec de la lecture (read) de la demande (id= " + id + "): " + error);
    }
});

// POST route for /demande
router.post('/addDemande',  function (req, res) {
    const { id_applicant, id_jobOffer, date_application} = req.body;
    try {
        demandeModel.create(id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application, function(success) {
            if (success) {
                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de l'ajout de la demande.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de l'ajout de la demande.",
        });
        console.log("Echec de l'ajout de la demande: " + error);
    }
});

// PUT route for /demande/:id
router.put('/:id', function(req, res) {
    const id_demande = req.params.id;
    const { id_applicant, id_jobOffer, date_application} = req.body;
    try {
        demandeModel.update(id_demande, id_applicant, id_jobOffer, date_application, function(success) {
            if (success) {
                res.status(200).json({
                    message: "Demande modifiee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la modification de la demande.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la modification de la demande.",
        });
        console.log("Echec de la modification de la demande: " + error);
    }
});

// DELETE route for /demande/:id
router.delete('/:id', function(req, res) {
    const id_demande = req.params.id;
    try {
        demandeModel.delete(id_demande, function(success) {
            if (success) {
                res.status(200).json({
                    message: "Demande supprimee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la suppression de la demande.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de la demande.",
        });
        console.log("Echec de la suppression de la demande: " + error);
    }
});


module.exports = router;
