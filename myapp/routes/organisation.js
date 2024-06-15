var express = require('express');
var router = express.Router();
var organisationModel =require("../model/organisation");

// GET route for /organisation
router.get('/', function(req, res, next) {
    try {
        organisationModel.readall(function(result) {
            if (result) {
                console.log(result);
                res.render('organisation', {
                    title: 'Liste des organisations',
                    organisations: result,
                    status: 'success',
                    message: 'Liste des organisations',
                });
            } else {
                res.status(404).json({
                    message: 'Aucune organisation trouvee.',
                    error: 'Aucune organisation trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            message: 'Echec de la lecture des organisations.',
            error: 'Echec de la lecture des organisations.',
            status: 'error',
        });
        console.log('Echec de la lecture des organisations: ' + error);
    }
});

// GET route for /organisation/:id
router.get('/:siren_org', function(req, res, next) {
    try {
        const siren_org = req.params.siren_org;

        organisationModel.read(siren_org, function(result) {
            if (result) {
                console.log(result);
                res.status(200).json({
                    title: 'Details de l\'organisation',
                    organisation: result,
                    status: 'success',
                    message: 'Details de l\'organisation',
                });
            } else {
                res.status(404).json({
                    message: "Organisation non trouvee.",
                    error: "Organisation non trouvee.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Echec de la lecture de l'organisation.",
            error: "Echec de la lecture de l'organisation.",
            status: 'error',
        });
        console.log("Echec de la lecture (read) de l'organisation (id_organisation= " + id + "): " + error);
    }
});

// POST route for /organisation
router.post('/addOrganisation', function (req, res, next){
    try {
        const {siren_org, nom_org, siege_social, type_assos} = req.body;

        organisationModel.create(siren_org, nom_org, siege_social, type_assos, function (success) {
            if (success) {
                res.json({
                    message: "Organisation ajoutee avec succes.",
                    status: 'success'
                });
                console.log("Organisation ajoutee avec succes.");
            } else {
                res.status(500).json({
                    message: "Echec d'ajout de l'organisation.",
                    error: "Echec d'ajout de l'organisation.",
                    status: 'error'
                });
                console.log("Echec d'ajout de l'organisation.");
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Echec d'ajout de l'organisation.",
            error: "Echec d'ajout de l'organisation.",
            status: 'error'
        });
        console.log("Echec d'ajout de l'organisation: " + error);
    }
});


// PUT route for /organisation/:id
router.put('/:siren_org', function(req, res, next) {
    try {
        // const siren_org = req.params.siren_org;
        // const {siren_org, nom_org, siege_social, type_assos} = req.body;
    
        const siren_org  = req.params.siren_org;
    
        //const siren_org = req.body.siren_org;
        const nom_org = req.body.nom;
        const siege_social = req.body.siege_social;
        const type_assos = req.body.type_assos;

        organisationModel.update(siren_org, nom_org, siege_social, type_assos, function(success) {
            if (success) {
                res.json({
                    message: "Organisation mise a jour avec succes.",
                    status: 'success'
                });
            } else {
                res.status(500).json({
                    message: "Echec de la mise a jour de l'organisation.",
                    error: "Echec de la mise a jour de l'organisation.",
                    status: 'error'
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Echec de la mise a jour de l'organisation.",
            error: "Echec de la mise a jour de l'organisation.",
            status: 'error'
        });
        console.log("Echec de la mise a jour de l'organisation (id_organisation= " + id + "): " + error);
    }
});

// DELETE route for /organisation/:id
router.delete('/:siren_org', function(req, res, next) {
    try {
        const siren_org = req.params.siren_org;
        
        organisationModel.delete(siren_org, function(success) {
            if (success) {
                res.json({
                    message: "Organisation supprimee avec succes.",
                    status: 'success',
                });
            } else {
                res.status(500).json({
                    message: "Echec de la suppression de l'organisation.",
                    error: "Echec de la suppression de l'organisation.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Echec de la suppression de l'organisation.",
            error: "Echec de la suppression de l'organisation.",
            status: 'error',
        });
        console.log("Echec de la suppression de l'organisation (id_organisation= " + id + "): " + error);
    }  
});

module.exports = router;
