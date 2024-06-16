const express = require('express');
const router = express.Router();


router.get('/', function(req, res) {
    res.render('../views/admin/monCompteAdmin', {
        title: 'MT Rec - Mon compte Admin',
    });
});

router.post('/update', function(req, res) {
    res.render('../views/admin/monCompteAdmin', {
        title: 'MT Rec - Mon compte Admin',
    });
});




module.exports = router;

