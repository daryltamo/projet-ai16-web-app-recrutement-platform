var express = require('express');
var router = express.Router();
var demandeModel = require("../../model/demande");

router.get('/', function(req, res) {
    demandeModel.readallDemandesAjoutOrg(function(result) {
        if (result) {
            res.render('../views/admin/listeDemandesAjoutOrg', {
                title: 'MT Rec - Liste des demandes d\'ajout d\'organisations',
                demandes: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucune demande trouvee.',
            });
        }
    });
});



module.exports = router;