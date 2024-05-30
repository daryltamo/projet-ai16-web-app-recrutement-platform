var express = require('express');
var router = express.Router();
var organisationModel =require("../model/piecesJointes");
const piecesJointes = require('../model/piecesJointes');

// GET route for /piecesJointes
router.get('/', function(req, res, next) {
    try {
        piecesJointes.readall(function(result) {
            if (result) {
                res.render('piecesJointes', {
                    title: 'Liste des pieces jointes',
                    piecesJointes: result
                });
            } else {
                res.status(404).json({
                    error: 'Aucune piece jointe trouvee.',
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des pieces jointes.',
        });
        console.log('Echec de la lecture des pieces jointes: ' + error);
    }
});

// GET route for /piecesJointes/:id
router.get('/:id', function(req, res, next) {
    const id_piece_jointe = req.params.id;
    try {
        piecesJointes.read(id_piece_jointe, function(result) {
            if (result) {
                res.render('piecesJointes-details', {
                    title: 'Détails de la piece jointe',
                    piecesJointes: result 
                });
            } else {
                res.status(404).json({
                    error: "Piece jointe non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de la piece jointe.",
        });
        console.log("Echec de la lecture (read) de la piece jointe (id= " + id + "): " + error);
    }
});

// POST route for /piecesJointes
router.post('/addPieceJointe',  function (req, res, next){
    const { id_piece_jointe, id_candidature_candidat, id_candidature_offre_demploi, chemin_fichier} = req.body;
    try {
        piecesJointes.create(id_piece_jointe, id_candidature_candidat, id_candidature_offre_demploi, chemin_fichier, function(success) {
            if (success) {
                res.status(201).json({
                    message: "Piece jointe ajoutee avec succes.",
                });
            } else {
                res.status(500).json({
                    error: "Echec de l'ajout de la piece jointe.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de l'ajout de la piece jointe.",
        });
        console.log("Echec de l'ajout de la piece jointe: " + error);
    }
});

// PUT route for /piecesJointes/:id
router.put('/:id', function (req, res, next) {
    const id_piece_jointe = req.params.id;
    try {
        piecesJointes.update(id_piece_jointe, function(result) {
            if (result) {
                res.status(200).json({
                    message: "Piece jointe modifiee avec succes.",
                });
            } else {
                res.status(404).json({
                    error: "Piece jointe non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la mise a jour de la piece jointe.",
        });
        console.log("Echec de la mise a jour de la piece jointe (id= " + id + "): " + error);
    }
});

// DELETE route for /piecesJointes/:id
router.delete('/:id', function (req, res, next) {
    const id_piece_jointe = req.params.id;
    try {
        piecesJointes.delete(id_piece_jointe, function(result) {
            if (result) {
                res.status(200).json({
                    message: "Piece jointe supprimee avec succes.",
                });
            } else {
                res.status(404).json({
                    error: "Piece jointe non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de la piece jointe.",
        });
        console.log("Echec de la suppression de la piece jointe (id= " + id + "): " + error);
    }
});

// GET route for /piecesJointes/:id/download
router.get('/:id/download', function(req, res, next) {
    const id_piece_jointe = req.params.id;
    try {
        piecesJointes.download(id_piece_jointe, function(result) {
            if (result) {
                res.download(result);
            } else {
                res.status(404).json({
                    error: "Piece jointe non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec du telechargement de la piece jointe.",
        });
        console.log("Echec du telechargement de la piece jointe (id= " + id + "): " + error);
    }
});

// GET route for /piecesJointes/:id/preview
router.get('/:id/preview', function(req, res, next) {
    const id_piece_jointe = req.params.id;
    try {
        piecesJointes.download(id_piece_jointe, function(result) {
            if (result) {
                res.render('piecesJointes-preview', {
                    title: 'Preview de la piece jointe',
                    piecesJointes: result
                });
            } else {
                res.status(404).json({
                    error: "Piece jointe non trouvee.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de la piece jointe.",
        });
        console.log("Echec de la lecture (read) de la piece jointe (id= " + id + "): " + error);
    }
});

// 


module.exports = router;
