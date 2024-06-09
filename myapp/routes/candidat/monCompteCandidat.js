var express = require('express');
var router = express.Router();


router.get('/', function(req, res) {
    res.render('../views/candidat/monCompteCandidat', {
        title: 'MT Rec - Mon compte Candidat',
    });
});

router.post('/update', function(req, res) {
    res.render('../views/candidat/monCompteCandidat', {
        title: 'MT Rec - Mon compte Candidat',
    });
});




module.exports = router;

