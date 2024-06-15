var express = require('express');
var router = express.Router();
var demandeModel = require("../../model/demande");

router.get('/', function(req, res) {
    demandeModel.readallDemandeJoindreOrg(function(result) {
        if (result) {
            res.render('../views/admin/listeDemandesRejoindreOrg', {
                title: 'MT Rec - Liste des demandes d\'attribution d\'organisations',
                demandes: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucune demande trouvee.',
            });
        }
    });
});

// GET route for /admin/listeDemandeRejoindreOrg/pending inspired by /demande/demandeRejoindreOrg/pending
router.get('/demandeRejoindreOrg/pending', function(req, res) {
    try {
        demandeModel.readallDemandeJoindreOrgPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de rejoindre une organisation en attente effectuee. " + result + " - (GET /admin/listeDemandeRejoindreOrg/pending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de rejoindre une organisation en attente. - (GET /admin/listeDemandeRejoindreOrg/pending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    }catch (error) {
        console.log("Echec de la lecture des demandes de rejoindre une organisation en attente: " + error + ". - (GET /admin/listeDemandeRejoindreOrg/pending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de rejoindre une organisation en attente.',
            status: 'error',
        });
    }
});

// GET route for /admin/listeDemandeRejoindreOrg/notpending inspired by /demande/demandeRejoindreOrg/notpending
router.get('/notpending', function(req, res) {
    try {
        demandeModel.readallDemandeJoindreOrgNotPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de rejoindre une organisation non en attente effectuee. " + result + " - (GET /admin/listeDemandeRejoindreOrg/notpending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            }
            else {
                console.log("Erreur lors de la lecture des demandes de rejoindre une organisation non en attente. - (GET /admin/listeDemandeRejoindreOrg/notpending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de rejoindre une organisation non en attente: " + error + ". - (GET /admin/listeDemandeRejoindreOrg/notpending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de rejoindre une organisation non en attente.',
            status: 'error',
        });
    }
});







module.exports = router;

