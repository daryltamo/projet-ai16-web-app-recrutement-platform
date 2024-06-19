var express = require('express');
var router = express.Router();
var demande = require ('../../model/demande');
const { render } = require('../../app');

router.get('/', function(req, res) {

    res.render('candidat/devenirRecruteurForm', {
        title: 'MT Rec - Formulaire Devenir Recruteur',
    });
});

router.post('/',  function (req, res, next){
    const siren = req.body.siren;

    try {
        demande.create(siren, req.session.id_utilisateur, "demande_joindre_organisation", function (success) {
            console.log("Demande bien ajoutée");
            res.redirect('/candidat/accueilCandidat');
        });
    } catch (error) {
        console.log("Echec de la demande");
    }
});


module.exports = router;

