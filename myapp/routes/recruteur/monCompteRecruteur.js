var express = require('express');
var router = express.Router();


router.get('/', function(req, res) {
    res.render('../views/recruteur/monCompteRecruteur', {
        title: 'MT Rec - Mon compte Recruteur',
    });
});

router.post('/update', function(req, res) {
    res.render('../views/recruteur/monCompteRecruteur', {
        title: 'MT Rec - Mon compte Recruteur',
    });
});




module.exports = router;

