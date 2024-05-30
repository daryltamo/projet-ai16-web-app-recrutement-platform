var express = require('express');
var router = express.Router();
var organisationModel =require("../model/organisation");

// GET route for /organisation
router.get('/', function(req, res, next) {
    try {
        organisationModel.readall(function(result) {
            if (result) {
                res.render('organisation', {
                    title: 'Liste des organisations',
                    organisations: result
                });
            } else {
                res.status(404).json({
                    error: 'Aucune organisation trouvée.',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des organisations.',
        });
        console.log('Echec de la lecture des organisations: ' + error);
    }
});

// GET route for /organisation/:id
router.get('/:siren_org', function(req, res, next) {
    const siren_org = req.params.siren_org;
    try {
        organisationModel.read(siren_org, function(result) {
            if (result) {
                res.render('organisation-details', {
                    title: 'Détails de l\'organisation',
                    organisation: result });
            } else {
                res.status(404).json({
                    error: "Organisation non trouvée.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de l'organisation.",
        });
        console.log("Echec de la lecture (read) de l'organisation (id_organisation= " + id + "): " + error);
    }
});

////////////// TEST ///////////////////////
// router.get('/', async function(req, res, next) {
//     try {
//         const result = await organisationModel.readall();

//         console.log("\n\n");
//         console.log(result);
//         console.log("\n\n");

//         if (Array.isArray(result)) {
//             res.render('organisation', {
//                 title: 'Liste des organisations',
//                 organisations: result
//             });
//         } else {
//             res.status(404).json({
//                 error: 'Aucune organisation trouvée.',
//             });
//         }
//     } catch (error) {
//         res.status(500).json({
//             error: 'Echec de la lecture des organisations.',
//         });
//         console.log('Echec de la lecture des organisations: ' + error);
//     }
// });
////////////// END TEST ///////////////////////

// POST route for /organisation
router.post('/addOrganisation', function (req, res, next){
    const {siren_org, nom_org, siege_social, type_assos} = req.body;
    try {
        organisationModel.create(siren_org, nom_org, siege_social, type_assos, function (success) {
            if (success) {
                res.json({
                    message: "Organisation ajoutée avec succès.",
                });
                console.log("Organisation ajoutée avec succès.");
            } else {
                res.status(500).json({
                    error: "Echec d'ajout de l'organisation.",
                });
                console.log("Echec d'ajout de l'organisation.");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec d'ajout de l'organisation.",
        });
        console.log("Echec d'ajout de l'organisation: " + error);
    }
});


// PUT route for /organisation/:id
router.put('/:siren_org', function(req, res, next) {
    // const siren_org = req.params.siren_org;
    const {siren_org, nom_org, siege_social, type_assos} = req.body;
    try {
        organisationModel.update(siren_org, nom_org, siege_social, type_assos, function(success) {
            if (success) {
                res.json({
                    message: "Organisation mise à jour avec succès.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la mise à jour de l'organisation.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la mise à jour de l'organisation.",
        });
        console.log("Echec de la mise à jour de l'organisation (id_organisation= " + id + "): " + error);
    }
});

// DELETE route for /organisation/:id
router.delete('/:siren_org', function(req, res, next) {
    const siren_org = req.params.siren_org;
    try {
        organisationModel.delete(siren_org, function(success) {
            if (success) {
                res.json({
                    message: "Organisation supprimée avec succès.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de la suppression de l'organisation.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de l'organisation.",
        });
        console.log("Echec de la suppression de l'organisation (id_organisation= " + id + "): " + error);
    }  
});

module.exports = router;
