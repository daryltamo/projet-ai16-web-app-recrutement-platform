var express = require('express');
var router = express.Router();
var multer = require('multer'); // Ajoutez cette ligne pour importer multer
var path = require('path');
var fs = require('fs'); // Importer le module 'fs' pour travailler avec le système de fichiers
var candidatureModel = require("../../model/candidature");
var offreDemploiModel = require("../../model/offreDemploi");

// Définir le chemin vers le dossier 'uploads'
var uploadDirectory = path.join(__dirname, '../../uploads/');

// Vérifier si le dossier 'uploads' existe, sinon le créer
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory);
}


// Configuration de multer
var storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, uploadDirectory); // Utiliser un chemin absolu
    },
    filename: function(req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)); // Ajouter l'extension du fichier original
    }
});

var upload = multer({ storage: storage });

router.get('/', function(req, res, next) {
    let numero = req.query.numero
    console.log("Le numero est", numero);
    offreDemploiModel.publishOffer(function(result) {
        res.render('../views/candidat/candidaterAUneOffre', { numero: numero });
    });
    // offreModel.afficherOffre(function(result) {
    //     res.render('../views/candidat/candidatureAUneOffre', { numero: numero });
    // });
});

// Route pour charger plusieurs fichiers distincts
router.post('/addCandidature', upload.fields([
    { name: 'cv', maxCount: 1 },
    { name: 'lettre_motivation', maxCount: 1 },
    { name: 'autre_document', maxCount: 1 }
]), (req, res) => {
    if (!req.files || Object.keys(req.files).length === 0) {
        console.log('Fichiers non enregistrés');
        return res.status(400).send('No files uploaded.');
    } // Enregistrez les pièces jointes et gérer la date de candidature
    // offreModel.enregistrerCandidature(req.user.id, req.body.numero_offre, req.files.cv[0].filename, req.files.cv[0].destination, 'CV', function (result) {
    // Gérer la réponse ou rediriger l'utilisateur
    res.json({ message: 'Files uploaded successfully', files: req.files });
    // });
});

// router.get('/:num_offre', function(req, res) {
//     const num_offre = req.params.num_offre;
//     res.render('../views/candidat/candidatureAUneOffre', {
//         title: 'MT Rec - Candidature a une offre',
//     });
// });

// router.post('/:num_offre', function(req, res) {
//     const id_offre_demploi = req.params.num_offre;
//     id_applicant = req.session.user.id;
//     date_application = new Date();


//     candidatureModel.create(id_applicant, id_offre_demploi, function(result) {
//         if (result) {
//             res.render('../views/candidat/candidatureAUneOffre', {
//                 title: 'MT Rec - Candidature a une offre',
//                 message: 'Candidature envoyee'
//             });
//         } else {
//             res.render('../views/candidat/candidatureAUneOffre', {
//                 title: 'MT Rec - Candidature a une offre',
//                 message: 'Echec de la candidature'
//             });
//         }
//     });
// });



module.exports = router;