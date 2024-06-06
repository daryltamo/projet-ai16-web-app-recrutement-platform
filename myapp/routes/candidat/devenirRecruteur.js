var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('../views/candidat/devenirRecruteur', {
        title: 'MT Rec - Devenir Recruteur',
    });
});



module.exports = router;

