var express = require('express');
var router = express.Router();
var offre = require('../../model/offreDemploi.js');

router.get('/', function(req, res) {

    try{
        console.log("Accueil candidat");
        offre.readallPublishedDetails(function(result){
            console.log(result);
            res.render('../views/candidat/accueilCandidat', {
                title: 'MT Rec - Accueil Candidat',
                offres: result
            });
        });

    }catch(e){
        console.log(e);
        res.render('/connexion');
    }
});



module.exports = router;
