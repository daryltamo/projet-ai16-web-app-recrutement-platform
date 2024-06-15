var express = require('express');
var router = express.Router();
var demandeModel =require("../model/demande");



// Demandes d'ajout d'une organisation

// GET route for /demande/demandesAjoutOrg
router.get('/demandesAjoutOrg', function(req, res) {
    try {
        demandeModel.readallDemandeAjoutOrg(function(result) {
            if (result) {
                console.log("Lecture des demandes d'ajout d'organisation effectuee. " + result + " - (GET /demande/demandesAjoutOrg)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes d'ajout d'organisation. - (GET /demande/demandesAjoutOrg)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes d\'ajout d\'organisation: " + error + ". - (GET /demande/demandesAjoutOrg)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes d\'ajout d\'organisation.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesAjoutOrg/:id
router.get('/demandesAjoutOrg/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.readDemandeAjoutOrg(id_demande, function(result) {
            if (result) {
                console.log("Lecture de la demande d'ajout d'organisation effectuee. " + result + " - (GET /demande/demandesAjoutOrg/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture de la demande d'ajout d'organisation. - (GET /demande/demandesAjoutOrg/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture de la demande d\'ajout d\'organisation: " + error + " - (GET /demande/demandesAjoutOrg/:id)");
        
        res.status(500).json({
            error: 'Echec de la lecture de la demande d\'ajout d\'organisation.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesAjoutOrg/utilisateur/:id
router.get('/demandesAjoutOrg/utilisateur/:id', function(req, res) {
    const id_utilisateur = req.params.id;

    try {
        demandeModel.readallDemandeAjoutOrgForUtilisateur(id_utilisateur, function(result) {
            if (result) {
                console.log("Lecture des demandes d'ajout d'organisation pour un utilisateur effectuee. " + result + " - (GET /demande/demandesAjoutOrg/utilisateur/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes d'ajout d'organisation pour un utilisateur. - (GET /demande/demandesAjoutOrg/utilisateur/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes d'ajout d'organisation pour un utilisateur: " + error + " - (GET /demande/demandesAjoutOrg/utilisateur/:id)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes d\'ajout d\'organisation pour un utilisateur.',
            status: 'error',
        });
    }
});


// Accepter une demande d'ajout d'organisation
router.get('/demandesAjoutOrg/accept/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.acceptDemandeAjoutOrg(id_demande, function(success) {
            if (success) {
                console.log("Acceptation de la demande d'ajout d'organisation effectuee. - (GET /demande/demandesAjoutOrg/accepter/:id)");

                res.status(200).json({
                    message: "Demande acceptee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'acceptation de la demande d'ajout d'organisation. - (GET /demande/demandesAjoutOrg/accepter/:id)");

                res.status(500).json({
                    error: "Echec de l'acceptation de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'acceptation de la demande d'ajout d'organisation: " + error + ". - (GET /demande/demandesAjoutOrg/accepter/:id)");

        res.status(500).json({
            error: "Echec de l'acceptation de la demande.",
            status: 'error',
        });
    }
});

// Refuser une demande d'ajout d'organisation
router.get('/demandesAjoutOrg/refuse/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.refuseDemandeAjoutOrg(id_demande, function(success) {
            if (success) {
                console.log("Refus de la demande d'ajout d'organisation effectuee. - (GET /demande/demandesAjoutOrg/refuser/:id)");

                res.status(200).json({
                    message: "Demande refusee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec du refus de la demande d'ajout d'organisation. - (GET /demande/demandesAjoutOrg/refuser/:id)");

                res.status(500).json({
                    error: "Echec du refus de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec du refus de la demande d'ajout d'organisation: " + error + ". - (GET /demande/demandesAjoutOrg/refuser/:id)");

        res.status(500).json({
            error: "Echec du refus de la demande.",
            status: 'error',
        });

    }
});



// POST route for /demande/demandesAjoutOrg
router.post('/demandesAjoutOrg', function(req, res) {
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const siege_social = req.body.siege_social;
    const type_assos = req.body.type_assos;

    try {
        demandeModel.createDemandeAjoutOrg(id_utilisateur, id_organisation, nom_org, siege_social, type_assos, function(success) {
            if (success) {
                console.log("Demande d'ajout d'organisation ajoutee avec succes. - (POST /demande/demandesAjoutOrg)");

                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'ajout de la demande d'ajout d'organisation. - (POST /demande/demandesAjoutOrg)");

                res.status(500).json({
                    error: "Echec de l'ajout de la demande.- (POST /demande/demandesAjoutOrg)",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de la demande: " + error + ". - (POST /demande/demandesAjoutOrg)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande.",
            status: 'error',
        });
    }
});

// PUT route for /demande/demandesAjoutOrg/:id
router.put('/demandesAjoutOrg/:id', function(req, res) {
    const id_demande = req.params.id;
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const siege_social = req.body.siege_social;
    const type_assos = req.body.type_assos;

    try {
        demandeModel.updateDemandeAjoutOrg(id_demande, id_utilisateur, id_organisation, nom_org, siege_social, type_assos, function(success) {
            if (success) {
                console.log("Modification de la demande d'ajout d'organisation effectuee. - (PUT /demande/demandesAjoutOrg/:id)");

                res.status(200).json({
                    message: "Demande modifiee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la modification de la demande d'ajout d'organisation. - (PUT /demande/demandesAjoutOrg/:id)");

                res.status(500).json({
                    error: "Echec de la modification de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la modification de la demande: " + error + ". - (PUT /demande/demandesAjoutOrg/:id)");

        res.status(500).json({
            error: "Echec de la modification de la demande.",
            status: 'error',
        });
    }
});


// DELETE route for /demande/demandesAjoutOrg/:id
router.delete('/demandesAjoutOrg/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.deleteDemandeAjoutOrg(id_demande, function(success) {
            if (success) {
                console.log("Suppression de la demande d'ajout d'organisation effectuee. - (DELETE /demande/demandesAjoutOrg/:id)");

                res.status(200).json({
                    message: "Demande supprimee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la suppression de la demande d'ajout d'organisation. - (DELETE /demande/demandesAjoutOrg/:id)");

                res.status(500).json({
                    error: "Echec de la suppression de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la suppression de la demande d'ajout d'organisation: " + error + ". - (DELETE /demande/demandesAjoutOrg/:id)");

        res.status(500).json({
            error: "Echec de la suppression de la demande.",
            status: 'error',
        });
    }
});



// Demandes de rejoindre une organisation

// GET route for /demande/demandesRejoindreOrg
router.get('/demandesRejoindreOrg', function(req, res) {
    try {
        demandeModel.readallDemandeJoindreOrg(function(result) {
            if (result) {
                console.log("Lecture des demandes de rejoindre une organisation effectuee. " + result + " - (GET /demande/demandesRejoindreOrg)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            }
            else {
                console.log("Erreur lors de la lecture des demandes de rejoindre une organisation. - (GET /demande/demandesRejoindreOrg)");
                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de rejoindre une organisation: " + error + " - (GET /demande/demandesRejoindreOrg)");
        
        res.status(500).json({
            error: 'Echec de la lecture des demandes de rejoindre une organisation.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesRejoindreOrg/:id
router.get('/demandesRejoindreOrg/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.readDemandeJoindreOrg(id_demande, function(result) {
            if (result) {
                console.log("Lecture de la demande de rejoindre une organisation effectuee. " + result + " - (GET /demande/demandesRejoindreOrg/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture de la demande de rejoindre une organisation. - (GET /demande/demandesRejoindreOrg/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture de la demande de rejoindre une organisation: " + error + " - (GET /demande/demandesRejoindreOrg/:id)");

        res.status(500).json({
            error: 'Echec de la lecture de la demande de rejoindre une organisation.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesRejoindreOrg/utilisateur/:id
router.get('/demandesRejoindreOrg/utilisateur/:id', function(req, res) {
    const id_utilisateur = req.params.id;

    try {
        demandeModel.readallDemandeJoindreOrgForUtilisateur(id_utilisateur, function(result) {
            if (result) {
                console.log("Lecture des demandes de rejoindre une organisation pour un utilisateur effectuee. " + result + " - (GET /demande/demandesRejoindreOrg/utilisateur/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de rejoindre une organisation pour un utilisateur. - (GET /demande/demandesRejoindreOrg/utilisateur/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de rejoindre une organisation pour un utilisateur: " + error + " - (GET /demande/demandesRejoindreOrg/utilisateur/:id)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de rejoindre une organisation pour un utilisateur.',
            status: 'error',
        });
    }
});


// Accepter une demande de rejoindre une organisation
router.get('/demandesRejoindreOrg/accept/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.acceptDemandeJoindreOrg(id_demande, function(success) {
            if (success) {
                console.log("Acceptation de la demande de rejoindre une organisation effectuee. - (GET /demande/demandesRejoindreOrg/accept/:id)");

                res.status(200).json({
                    message: "Demande acceptee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'acceptation de la demande de rejoindre une organisation. - (GET /demande/demandesRejoindreOrg/accept/:id)");

                res.status(500).json({
                    error: "Echec de l'acceptation de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'acceptation de la demande de rejoindre une organisation: " + error + ". - (GET /demande/demandesRejoindreOrg/accept/:id)");

        res.status(500).json({
            error: "Echec de l'acceptation de la demande.",
            status: 'error',
        });
    }
});

// Refuser une demande de rejoindre une organisation
router.get('/demandesRejoindreOrg/refuse/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.refuseDemandeJoindreOrg(id_demande, function(success) {
            if (success) {
                console.log("Refus de la demande de rejoindre une organisation effectuee. - (GET /demande/demandesRejoindreOrg/refuse/:id)");

                res.status(200).json({
                    message: "Demande refusee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec du refus de la demande de rejoindre une organisation. - (GET /demande/demandesRejoindreOrg/refuse/:id)");

                res.status(500).json({
                    error: "Echec du refus de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec du refus de la demande de rejoindre une organisation: " + error + ". - (GET /demande/demandesRejoindreOrg/refuse/:id)");

        res.status(500).json({
            error: "Echec du refus de la demande.",
            status: 'error',
        });
    }
});


// POST route for /demande/demandesRejoindreOrg
router.post('/demandesRejoindreOrg', function(req, res) {
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const raison = req.body.raison;

    try {
        demandeModel.createDemandeJoindreOrg(id_utilisateur, id_organisation, nom_org, raison, function(success) {
            if (success) {
                console.log("Demande de rejoindre une organisation ajoutee avec succes. - (POST /demande/demandesRejoindreOrg)");

                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'ajout de la demande de rejoindre une organisation. - (POST /demande/demandesRejoindreOrg)");

                res.status(500).json({
                    error: "Echec de l'ajout de la demande de rejoindre une organisation.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de la demande de rejoindre une organisation: " + error + ". - (POST /demande/demandesRejoindreOrg)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande de rejoindre une organisation.",
            status: 'error',
        });
    }
});



// PUT route for /demande/demandesRejoindreOrg/:id
router.put('/demandesRejoindreOrg/:id', function(req, res) {
    const id_demande = req.params.id;
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const raison = req.body.raison;

    try {

    } catch (error) {
        console.log("Echec de la modification de la demande de rejoindre une organisation: " + error + ". - (PUT /demande/demandesRejoindreOrg/:id)");

        res.status(500).json({
            error: "Echec de la modification de la demande de rejoindre une organisation.",
            status: 'error',
        });
    
    }
});

// DELETE route for /demande/demandesRejoindreOrg/:id
router.delete('/demandesRejoindreOrg/:id', function(req, res) {
    const id_demande = req.params.id;

    try{
        demandeModel.deleteDemandeJoindreOrg(id_demande, function(success) {
            if (success) {
                console.log("Suppression de la demande de rejoindre une organisation effectuee. - (DELETE /demande/demandesRejoindreOrg/:id)");

                res.status(200).json({
                    message: "Demande supprimee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la suppression de la demande de rejoindre une organisation. - (DELETE /demande/demandesRejoindreOrg/:id)");

                res.status(500).json({
                    error: "Echec de la suppression de la demande de rejoindre une organisation.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la suppression de la demande de rejoindre une organisation: " + error + ". - (DELETE /demande/demandesRejoindreOrg/:id)");

        res.status(500).json({
            error: "Echec de la suppression de la demande de rejoindre une organisation.",
            status: 'error',
        });
    }
});




// Demande Devenir Recruteur

// GET route for /demande/demandesDevenirRecruteur
router.get('/demandesDevenirRecruteur', function(req, res) {

    try {
        demandeModel.readallDemandeDevenirRecruteur(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir recruteur effectuee. " + result + " - (GET /demande/demandesDevenirRecruteur)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir recruteur. - (GET /demande/demandesDevenirRecruteur)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir recruteur: " + error + " - (GET /demande/demandesDevenirRecruteur)");
        
        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir recruteur.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesDevenirRecruteur/:id
router.get('/demandesDevenirRecruteur/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.readDemandeDevenirRecruteur(id_demande, function(result) {
            if (result) {
                console.log("Lecture de la demande de devenir recruteur effectuee. " + result + " - (GET /demande/demandesDevenirRecruteur/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture de la demande de devenir recruteur. - (GET /demande/demandesDevenirRecruteur/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture de la demande de devenir recruteur: " + error + " - (GET /demande/demandesDevenirRecruteur/:id)");
        
        res.status(500).json({
            error: 'Echec de la lecture de la demande de devenir recruteur.',
            status: 'error',
        });

    }
});

// GET route for /demande/demandesDevenirRecruteur/utilisateur/:id
router.get('/demandesDevenirRecruteur/utilisateur/:id', function(req, res) {
    const id_utilisateur = req.params.id;

    try {
        demandeModel.readallDemandeDevenirRecruteurForUtilisateur(id_utilisateur, function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir recruteur pour un utilisateur effectuee. " + result + " - (GET /demande/demandesDevenirRecruteur/utilisateur/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir recruteur pour un utilisateur. - (GET /demande/demandesDevenirRecruteur/utilisateur/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir recruteur pour un utilisateur: " + error + " - (GET /demande/demandesDevenirRecruteur/utilisateur/:id)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir recruteur pour un utilisateur.',
            status: 'error',
        });
    }
});


// Accepter une demande de devenir recruteur
router.get('/demandesDevenirRecruteur/accept/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.acceptDemandeDevenirRecruteur(id_demande, function(success) {
            if (success) {
                console.log("Acceptation de la demande de devenir recruteur effectuee. - (GET /demande/demandesDevenirRecruteur/accept/:id)");

                res.status(200).json({
                    message: "Demande acceptee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'acceptation de la demande de devenir recruteur. - (GET /demande/demandesDevenirRecruteur/accept/:id)");

                res.status(500).json({
                    error: "Echec de l'acceptation de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'acceptation de la demande de devenir recruteur: " + error + ". - (GET /demande/demandesDevenirRecruteur/accept/:id)");

        res.status(500).json({
            error: "Echec de l'acceptation de la demande.",
            status: 'error',
        });
    }
});

// Refuser une demande de devenir recruteur
router.get('/demandesDevenirRecruteur/refuse/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.refuseDemandeDevenirRecruteur(id_demande, function(success) {
            if (success) {
                console.log("Refus de la demande de devenir recruteur effectuee. - (GET /demande/demandesDevenirRecruteur/refuse/:id)");

                res.status(200).json({
                    message: "Demande refusee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec du refus de la demande de devenir recruteur. - (GET /demande/demandesDevenirRecruteur/refuse/:id)");

                res.status(500).json({
                    error: "Echec du refus de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec du refus de la demande de devenir recruteur: " + error + ". - (GET /demande/demandesDevenirRecruteur/refuse/:id)");

        res.status(500).json({
            error: "Echec du refus de la demande.",
            status: 'error',
        });
    }
});

// POST route for /demande/demandesDevenirRecruteur
router.post('/demandesDevenirRecruteur', function(req, res) {
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const raison = req.body.raison;

    try {
        demandeModel.createDemandeDevenirRecruteur(id_utilisateur, id_organisation, nom_org, raison, function(success) {
            if (success) {
                console.log("Demande de devenir recruteur ajoutee avec succes. - (POST /demande/demandesDevenirRecruteur)");

                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'ajout de la demande de devenir recruteur. - (POST /demande/demandesDevenirRecruteur)");

                res.status(500).json({
                    error: "Echec de l'ajout de la demande de devenir recruteur.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de la demande de devenir recruteur: " + error + ". - (POST /demande/demandesDevenirRecruteur)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande de devenir recruteur.",
            status: 'error',
        });
    }
});

// PUT route for /demande/demandesDevenirRecruteur/:id
router.put('/demandesDevenirRecruteur/:id', function(req, res) {
    const id_demande = req.params.id;
    const id_utilisateur = req.session.user.id;
    const id_organisation = req.body.id_organisation;
    const nom_org = req.body.nom_org;
    const raison = req.body.raison;

    try {
        demandeModel.updateDemandeDevenirRecruteur(id_demande, id_utilisateur, id_organisation, nom_org, raison, function(success) {
            if (success) {
                console.log("Modification de la demande de devenir recruteur effectuee. - (PUT /demande/demandesDevenirRecruteur/:id)");

                res.status(200).json({
                    message: "Demande modifiee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la modification de la demande de devenir recruteur. - (PUT /demande/demandesDevenirRecruteur/:id)");

                res.status(500).json({
                    error: "Echec de la modification de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la modification de la demande de devenir recruteur: " + error + ". - (PUT /demande/demandesDevenirRecruteur/:id)");

        res.status(500).json({
            error: "Echec de la modification de la demande.",
            status: 'error',
        });
    }
});

// DELETE route for /demande/demandesDevenirRecruteur/:id
router.delete('/demandesDevenirRecruteur/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.deleteDemandeDevenirRecruteur(id_demande, function(success) {
            if (success) {
                console.log("Suppression de la demande de devenir recruteur effectuee. - (DELETE /demande/demandesDevenirRecruteur/:id)");

                res.status(200).json({
                    message: "Demande supprimee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la suppression de la demande de devenir recruteur. - (DELETE /demande/demandesDevenirRecruteur/:id)");

                res.status(500).json({
                    error: "Echec de la suppression de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la suppression de la demande de devenir recruteur: " + error + ". - (DELETE /demande/demandesDevenirRecruteur/:id)");

        res.status(500).json({
            error: "Echec de la suppression de la demande.",
            status: 'error',
        });
    }
});




// Demandes Devenir Admin

// GET route for /demande/demandesDevenirAdmin
router.get('/demandesDevenirAdmin', function(req, res) {

    try {
        demandeModel.readallDemandeDevenirAdmin(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir admin effectuee. " + result + " - (GET /demande/demandesDevenirAdmin)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir admin. - (GET /demande/demandesDevenirAdmin)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        }); 
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir admin: " + error + " - (GET /demande/demandesDevenirAdmin)");
        
        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir admin.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesDevenirAdmin/:id
router.get('/demandesDevenirAdmin/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.readDemandeDevenirAdmin(id_demande, function(result) {
            if (result) {
                console.log("Lecture de la demande de devenir admin effectuee. " + result + " - (GET /demande/demandesDevenirAdmin/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture de la demande de devenir admin. - (GET /demande/demandesDevenirAdmin/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture de la demande de devenir admin: " + error + " - (GET /demande/demandesDevenirAdmin/:id)");
        
        res.status(500).json({
            error: 'Echec de la lecture de la demande de devenir admin.',
            status: 'error',
        });
    }
});

// GET route for /demande/demandesDevenirAdmin/utilisateur/:id
router.get('/demandesDevenirAdmin/utilisateur/:id', function(req, res) {
    const id_utilisateur = req.params.id;

    try {
        demandeModel.readallDemandeDevenirAdminForUtilisateur(id_utilisateur, function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir admin pour un utilisateur effectuee. " + result + " - (GET /demande/demandesDevenirAdmin/utilisateur/:id)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir admin pour un utilisateur. - (GET /demande/demandesDevenirAdmin/utilisateur/:id)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir admin pour un utilisateur: " + error + " - (GET /demande/demandesDevenirAdmin/utilisateur/:id)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir admin pour un utilisateur.',
            status: 'error',
        });
    }
});

// Accepter une demande de devenir admin
router.get('/demandesDevenirAdmin/accept/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.acceptDemandeDevenirAdmin(id_demande, function(success) {
            if (success) {
                console.log("Acceptation de la demande de devenir admin effectuee. - (GET /demande/demandesDevenirAdmin/accept/:id)");

                res.status(200).json({
                    message: "Demande acceptee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'acceptation de la demande de devenir admin. - (GET /demande/demandesDevenirAdmin/accept/:id)");

                res.status(500).json({
                    error: "Echec de l'acceptation de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'acceptation de la demande de devenir admin: " + error + ". - (GET /demande/demandesDevenirAdmin/accept/:id)");

        res.status(500).json({
            error: "Echec de l'acceptation de la demande.",
            status: 'error',
        });
    }
});


// Refuser une demande de devenir admin
router.get('/demandesDevenirAdmin/refuse/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.refuseDemandeDevenirAdmin(id_demande, function(success) {
            if (success) {
                console.log("Refus de la demande de devenir admin effectuee. - (GET /demande/demandesDevenirAdmin/refuse/:id)");

                res.status(200).json({
                    message: "Demande refusee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec du refus de la demande de devenir admin. - (GET /demande/demandesDevenirAdmin/refuse/:id)");

                res.status(500).json({
                    error: "Echec du refus de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) { 
        console.log("Echec du refus de la demande de devenir admin: " + error + ". - (GET /demande/demandesDevenirAdmin/refuse/:id)");

        res.status(500).json({
            error: "Echec du refus de la demande.",
            status: 'error',
        });      
    }
});

// POST route for /demande/demandesDevenirAdmin
router.post('/demandesDevenirAdmin', function(req, res) {
    const id_utilisateur = req.session.user.id;
    const raison = req.body.raison;

    try {
        demandeModel.createDemandeDevenirAdmin(id_utilisateur, raison, function(success) {
            if (success) {
                console.log("Demande de devenir admin ajoutee avec succes. - (POST /demande/demandesDevenirAdmin)");

                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'ajout de la demande de devenir admin. - (POST /demande/demandesDevenirAdmin)");

                res.status(500).json({
                    error: "Echec de l'ajout de la demande de devenir admin.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de la demande de devenir admin: " + error + ". - (POST /demande/demandesDevenirAdmin)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande de devenir admin.",
            status: 'error',
        });
    }
});

// PUT route for /demande/demandesDevenirAdmin/:id
router.put('/demandesDevenirAdmin/:id', function(req, res) {
    const id_demande = req.params.id;
    const id_utilisateur = req.session.user.id;
    const raison = req.body.raison;

    try {
        demandeModel.updateDemandeDevenirAdmin(id_demande, id_utilisateur, raison, function(success) {
            if (success) {
                console.log("Modification de la demande de devenir admin effectuee. - (PUT /demande/demandesDevenirAdmin/:id)");

                res.status(200).json({
                    message: "Demande modifiee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la modification de la demande de devenir admin. - (PUT /demande/demandesDevenirAdmin/:id)");

                res.status(500).json({
                    error: "Echec de la modification de la demande.",
                    status: 'error',
                });
            }
        });
        
    } catch (error) {
        console.log("Echec de la modification de la demande de devenir admin: " + error + ". - (PUT /demande/demandesDevenirAdmin/:id)");

        res.status(500).json({
            error: "Echec de la modification de la demande.",
            status: 'error',
        });
    }
});

// DELETE route for /demande/demandesDevenirAdmin/:id
router.delete('/demandesDevenirAdmin/:id', function(req, res) {
    const id_demande = req.params.id;

    try {
        demandeModel.deleteDemandeDevenirAdmin(id_demande, function(success) {
            if (success) {
                console.log("Suppression de la demande de devenir admin effectuee. - (DELETE /demande/demandesDevenirAdmin/:id)");

                res.status(200).json({
                    message: "Demande supprimee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de la suppression de la demande de devenir admin. - (DELETE /demande/demandesDevenirAdmin/:id)");

                res.status(500).json({
                    error: "Echec de la suppression de la demande.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la suppression de la demande de devenir admin: " + error + ". - (DELETE /demande/demandesDevenirAdmin/:id)");

        res.status(500).json({
            error: "Echec de la suppression de la demande.",
            status: 'error',
        });
    }
});




// Anciennes routes

// GET route for /demande
router.get('/', function(req, res) {
    try {
        demandeModel.readall(function(result) {
            if (result) {
                res.render('demande', { // TODO: setup the right view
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
    const id_utilisateur = req.session.id_utilisateur;
    const id_organisation = req.body.id_organisation;
    const type_demande = req.body.type_demande;

    try {
        demandeModel.create(id_organisation, id_utilisateur, type_demande, function(success) {
            if (success) {
                console.log("Demande(type_demande = " + type_demande + ") ajoutee avec succes. - (POST /demande/addDemande)");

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
        console.log("Echec de l'ajout de la demande: " + error + ". - (/demande/addDemande)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande.",
            status: 'error',
        });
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

