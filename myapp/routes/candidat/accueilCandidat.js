var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('../views/candidat/accueilCandidat', {
        title: 'MT Rec - Accueil Candidat',
    });
});



module.exports = router;

