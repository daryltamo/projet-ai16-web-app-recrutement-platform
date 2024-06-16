var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('candidat/devenirRecruteurForm', {
        title: 'MT Rec - Formulaire Devenir Recruteur',
    });
});



module.exports = router;

