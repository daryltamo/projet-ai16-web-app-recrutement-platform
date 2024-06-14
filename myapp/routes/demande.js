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

router.get('/demandesAjoutOrg', function(req, res) {
    try {
        demandeModel.readallDemandesAjoutOrg(function(result) {
            if (result) {
                consolo.log("Lecture des demandes d'ajout d'organisation effectuee. " + result + " -(/demande/demandesAjoutOrg)");
                res.render('demande', {
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes d'ajout d'organisation. -(/demande/demandesAjoutOrg)");
                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                    message: 'Erreur lors de la lecture des demandes d\'ajout d\'organisation.'
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des demandes d\'ajout d\'organisation.',
            status: 'error',
            message: 'Erreur lors de la lecture des demandes d\'ajout d\'organisation.'
        });
        console.log("Echec de la lecture des demandes d\'ajout d\'organisation: " + error + " -(/demande/demandesAjoutOrg)");
    }
});

router.get('/demandesRejoindreOrg', function(req, res) {
    try {
        demandeModel.readallDemandesRejoindreOrg(function(result) {
            if (result) {
                consolo.log("Lecture des demandes de rejoindre une organisation effectuee. " + result + " -(/demande/demandesRejoindreOrg)");
                res.render('demande', {
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            }
            else {
                console.log("Erreur lors de la lecture des demandes de rejoindre une organisation. -(/demande/demandesRejoindreOrg)");
                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                    message: 'Erreur lors de la lecture des demandes de rejoindre une organisation.'
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des demandes de rejoindre une organisation.',
            status: 'error',
            message: 'Erreur lors de la lecture des demandes de rejoindre une organisation.'
        });
        console.log("Echec de la lecture des demandes de rejoindre une organisation: " + error + " -(/demande/demandesRejoindreOrg)");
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
    const id_utilisateur = req.session.id_utilisateur;
    const id_organisation = req.body.id_organisation;
    const type_demande = req.body.type_demande;

    try {
        demandeModel.create(id_organisation, id_utilisateur, type_demande, function(success) {
            if (success) {
                console.log("Demande(type_demande = " + type_demande + ") ajoutee avec succes. - (/demande/addDemande)");
                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                res.status(500).json({
                    error: "Echec de l'ajout de la demande.- (/demande/addDemande)",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de l'ajout de la demande.",
            status: 'error',
        });
        console.log("Echec de l'ajout de la demande: " + error + ". - (/demande/addDemande)");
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
                    status: 'success',
                });
            } else {
                res.status(500).json({
                    error: "Echec de la suppression de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de la demande.",
            status: 'error',
        });
        console.log("Echec de la suppression de la demande: " + error);
    }
});


module.exports = router;
