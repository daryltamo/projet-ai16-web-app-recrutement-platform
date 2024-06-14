var express = require('express');
var userModel = require("../model/utilisateur.js");

var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.render('utilisateur', {
        title: 'Gestion des utilisateurs',
    });
});

router.get('/users', function(req, res, next) {
    try {
        userModel.readall(function(result) {
            if (result) {
                res.render('usersList', {
                    title: 'Liste des utilisateurs (userList)',
                    users: result,
                });
            } else {
                res.status(404).json({
                    error: 'Echec de la lecture des utilisateurs.',
                });
                console.log('Echec de la lecture des utilisateurs.');
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des utilisateurs.',
        });
        console.log('Echec de la lecture des utilisateurs: ' + error);
    }
});

router.get('/usersList', function(req, res, next) {
    try {
        userModel.readall(function(result) {
            if (result) {
                res.render('utilisateur', {
                    title: 'Liste des utilisateurs',
                    users: result,
                });
            } else {
                res.status(404).json({
                    error: 'Echec de la lecture des utilisateurs.',
                });
                console.log('Echec de la lecture des utilisateurs.');
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des utilisateurs.',
        });
        console.log('Echec de la lecture des utilisateurs: ' + error);
    }
});

router.get('/:email', function(req, res, next) {
    const email = req.params.email;

    console.log('Test de lecture d\'un utilisateur');

    try {
        userModel.read(email, function(result) {
            if (result) {
                res.status(200).json({
                    user: result,
                    status: 'success',
                    message: "Utilisateur trouve",
                });
                console.log("Utilisateur trouve");
            } else {
                res.status(404).json({
                    error: "Utilisateur non trouve",
                    status: 'error',
                    message: "Utilisateur non trouve",
                });
                console.log("Utilisateur non trouve");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de lecture de l'utilisateur",
            status: 'error',
            message: "Echec de lecture de l'utilisateur",
        });
        console.log("Echec de lecture de l'utilisateur: " + error);
    }

});



router.post('/:email', function(req, res, next) {
    const email = req.params.email;

    console.log('Test de lecture d\'un utilisateur');

    try {
        userModel.read(email, function(result) {
            if (result) {
                res.status(200).json({
                    user: result,
                    status: 'success',
                    message: "Utilisateur trouve",
                });
                console.log("Utilisateur trouve");
            } else {
                res.status(404).json({
                    error: "Utilisateur non trouve",
                    status: 'error',
                    message: "Utilisateur non trouve",
                });
                console.log("Utilisateur non trouve");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de lecture de l'utilisateur",
            status: 'error',
            message: "Echec de lecture de l'utilisateur",
        });
        console.log("Echec de lecture de l'utilisateur: " + error);
    }

});

router.post('/addUser', function(req, res, next) {
    const email = req.body.email; // body pour les posts et params pour le get
    const nom = req.body.nom;
    const prenom = req.body.prenom;
    const num_telephone = req.body.telephone;
    const mot_de_passe = req.body.mdp;
    const statut = 1; // 1 renseigne sur le fait que l'utilisateur soit actif par defaut
    const type_utilisateur = "Candidat"; // Candidat par défaut
    const id_organisation = 0; //par defaut
    const date_creation_compte = new Date();

    console.log('*** Test d\'ajout utilisateur  (/users/adduser) **********************');
    try {
        userModel.create(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, function(success) {
            if (success) {
                res.status(200).json({
                    redirect: '/connexion',
                    message: "Utilisateur ajoute correctement",
                    status: 'success',
                });
                console.log("Utilisateur ajoute correctement. - (/users/adduser)");
            } else {
                res.status(500).json({
                    error: "Echec d'ajout de l'utilisateur",
                    message: "Echec d'ajout de l'utilisateur",
                    status: 'error',
                });
                console.log("Utilisateur non ajoute. - (/users/adduser)");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec d'ajout de l'utilisateur",
            message: "Echec d'ajout de l'utilisateur",
            status: 'error',
        });
        console.log("Echec d'ajout de l'utilisateur: " + error +  ". - (/users/adduser)");
    }
});



router.put('/', function(req, res, next) {
    const email = req.body.email;
    const nom = req.body.nom;
    const prenom = req.body.prenom;
    const num_telephone = req.body.telephone;
    const type_utilisateur = req.body.type_utilisateur;
    const mot_de_passe = req.body.mdp;

    console.log('Test de modification d\'un utilisateur');

    try {
        userModel.update(email, nom, prenom, num_telephone, type_utilisateur, mot_de_passe, function(success) {
            if (success) {
                res.status(200).json({
                    message: "Utilisateur modifie avec succes",
                    status: 'success',
                });
                console.log("Utilisateur modifie avec succes");
            } else {
                res.status(500).json({
                    error: "Echec de modification de l'utilisateur",
                    status: 'error',
                });
                console.log("Utilisateur non modifie");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de modification de l'utilisateur",
            status: 'error',
        });
        console.log("Echec de modification de l'utilisateur: " + error);
    }
});

// Route to make a user an admin
router.put('/rendreAdmin/:email', async (req, res) => {
    const email = req.params.email;
    const NEEDED_USER_TYPE = "Administrateur";
    try {
        userModel.updateUserType(email, NEEDED_USER_TYPE, function(success) {
            if (success) {
                res.status(200).send({
                    message: "Utilisateur promu admin avec succès.",
                    status: 'success'
                });
            } else {
                res.status(500).send({
                    message: "Echec de la promotion de l'utilisateur.",
                    status: 'error'
                });
            }
        });
    } catch (error) {
        res.status(500).send({
            message: "Echec de la promotion de l'utilisateur: " + error,
            status: 'error', 
         });
    }
});

// Route to make a user a recruiter
router.put('/rendreRecruteur/:email', async (req, res) => {
    const email = req.params.email;
    const NEEDED_USER_TYPE = "Recruteur";
    try {
        userModel.updateUserType(email, NEEDED_USER_TYPE, function(success) {
            if (success) {
                res.status(200).send({
                    message: "Utilisateur promu recruteur avec succès.",
                    status: 'success'
                });
            } else {
                res.status(500).send({
                    message: "Echec de la promotion de l'utilisateur.",
                    status: 'error'
                });
            }
        });
    } catch (error) {
        res.status(500).send({
            message: "Echec de la promotion de l'utilisateur: " + error,
            status: 'error', 
         });
    }
});

// Route to remove admin status from a user
router.put('/enleverAdmin/:email', async (req, res) => {
    const email = req.params.email;
    const NEEDED_USER_TYPE = "Candidat";

    try {
        userModel.updateUserType(email, NEEDED_USER_TYPE, function(success) {
            if (success) {
                res.status(200).send({
                    message: "Privilege admin enleve avec succes.",
                    status: 'success'
                });
            } else {
                res.status(500).send({
                    message: "Echec de la promotion de l'utilisateur.",
                    status: 'error'
                });
            }
        });
    } catch (error) {
        res.status(500).send({
            message: "Echec de la promotion de l'utilisateur: " + error,
            status: 'error', 
         });
    }
});



router.delete('/', function(req, res, next) {
    const email = req.body.email;

    console.log('Test de suppression d\'un utilisateur');

    try {
        userModel.deleteUser(email, function(success) {
            if (success) {
                res.status(200).json({
                    message: "Utilisateur supprime avec succes",
                    status: 'success',
                });
                console.log("Utilisateur supprime avec succes");
            } else {
                res.status(500).json({
                    message: "Echec de suppression de l'utilisateur",
                    error: "Echec de suppression de l'utilisateur",
                    status: 'error',
                });
                console.log("Utilisateur non supprime");
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Echec de suppression de l'utilisateur",
            error: "Echec de suppression de l'utilisateur",
            status: 'error',
        });
        console.log("Echec de suppression de l'utilisateur: " + error);
    }

});



router.delete('/:email', function(req, res, next) {
    const email = req.params.email;
    // const nom = ;
    // const prenom = ;

    console.log('Test de suppression d\'un utilisateur');

    try {
        userModel.deleteUser(email, function(success) {
            if (success) {
                res.status(200).json({
                    message: "Utilisateur supprime avec succes",
                    status: 'success',
                });
                console.log("Utilisateur supprime avec succes");
            } else {
                res.status(500).json({
                    error: "Echec de suppression de l'utilisateur",
                    status: 'error',
                });
                console.log("Utilisateur non supprime");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de suppression de l'utilisateur",
            status: 'error',
        });
        console.log("Echec de suppression de l'utilisateur: " + error);
    }
});





module.exports = router;

