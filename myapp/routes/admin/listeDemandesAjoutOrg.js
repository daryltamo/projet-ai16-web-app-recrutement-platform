var express = require('express');
var router = express.Router();
var demandeModel = require("../../model/demande");

router.get('/', function(req, res) {
    demandeModel.readallDemandeAjoutOrg(function(result) {
        if (result) {
            res.render('../views/admin/listeDemandesAjoutOrg', {
                title: 'MT Rec - Liste des demandes d\'ajout d\'organisations',
                demandes: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucune demande trouvee.',
                status: 'error',
            });
        }
    });
});


// GET route for /admin/listeDemandesAjoutOrg/pending inspired by /demande/demandeAjoutOrg/pending
router.get('/pending', function(req, res) {
    try {
        demandeModel.readallDemandeAjoutOrgPending(function(result) {
            if (result) {
                console.log("Lecture des demandes d'ajout d'organisation en attente effectuee. " + result + " - (GET /admin/listeDemandesAjoutOrg/pending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes d'ajout d'organisation en attente. - (GET /admin/listeDemandesAjoutOrg/pending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });

    } catch (error) {
        console.log("Echec de la lecture des demandes d'ajout d'organisation en attente: " + error + ". - (GET /admin/listeDemandesAjoutOrg/pending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes d\'ajout d\'organisation en attente.',
            status: 'error',
        });
    }
});

// GET route for /admin/listeDemandesAjoutOrg/notpending inspired by /demandedemandeAjoutOrg/notpending
router.get('/notpending', function(req, res) {
    try {
        demandeModel.readallDemandeAjoutOrgNotPending(function(result) {
            if (result) {
                console.log("Lecture des demandes d'ajout d'organisation non en attente effectuee. " + result + " - (GET /admin/listeDemandesAjoutOrg/notpending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes d'ajout d'organisation non en attente. - (GET /admin/listeDemandesAjoutOrg/notpending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes d'ajout d'organisation non en attente: " + error + ". - (GET /admin/listeDemandesAjoutOrg/notpending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes d\'ajout d\'organisation non en attente.',
            status: 'error',
        });
    }
});



module.exports = router;