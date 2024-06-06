const { readall } = require('./candidature.js');
var db = require('./db.js');

module.exports = {
    create: function (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, callback) {
        // ajout d'un nouvel utilisateur dans la BD
        let sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)";
        try {
            db.query(sql_query, [email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur], function(err, result){
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("Utilisateur(email= " + result.insertId + ") cree avec succes.");
                        callback(true); // create utilisateur succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la creation de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
    },

    read: function (email, callback) {
        // recuperer un utilisateur depuis la BD
        let sql_query = "SELECT * FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) { 
                if (err) {
                    throw err; 
                } else {
                    if(result.length > 0) {
                        console.log("Utilisateur(email= " + email + ") lu avec succes.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de l'utilisateur (email= " + email + "): " + error);
            callback(null);
        }
    },

    readall: function (callback) { 
        // recuperer tous les utilisateurs depuis la BD
        let sql_query = "SELECT * FROM utilisateur";
        try {
            db.query(sql_query, function (err, results) { 
                if (err) {
                    throw err; 
                } else {
                    if(results.length > 0) {
                        console.log("Utilisateurs trouves avec succes (readall).");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouve (readall).");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readall) de tous les utilisateurs: " + error);
            callback(null);
        }
    },


    readallRecruteur: function (callback) {
        const USER_TYPE_RECRUTEUR = "Recruteur";
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur = ?";
        try {
            db.query(sql_query, [USER_TYPE_RECRUTEUR], function (err, results) { 
                if (err) {
                    throw err; 
                } else {
                    if(results.length > 0) {
                        console.log("Utilisateurs trouves avec succes (readallRecruteur).");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouve(readallRecruteur).");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readallRecruteur) de tous les utilisateurs: " + error);
            callback(null);
        }
    },


    readallCandidat: function (callback) {
        const USER_TYPE_CANDIDAT = "Candidat";
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur = ?";
        try {
            db.query(sql_query, [USER_TYPE_CANDIDAT], function (err, results) { 
                if (err) {
                    throw err; 
                } else {
                    if(results.length > 0) {
                        console.log("Utilisateurs trouves avec succes (readallCandidat).");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouve (readallCandidat).");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readallCandidat) de tous les utilisateurs: " + error);
            callback(null);
        }

    },

    readallAdmin: function (callback) {
        const USER_TYPE_ADMIN = "Administrateur";
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur = ?";
        try {
            db.query(sql_query, [USER_TYPE_ADMIN], function (err, results) { 
                if (err) {
                    throw err; 
                } else {
                    if(results.length > 0) {
                        console.log("Utilisateurs trouves avec succes (readallAdmin).");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouve (readallAdmin).");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readallAdmin) de tous les utilisateurs: " + error);
            callback(null);
        }
    },

    update: function (email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
        // mettre a jour un utilisateur dans la BD
        sql_query = "UPDATE utilisateur SET nom = ?, prenom = ?, mot_de_passe = ?, num_telephone = ?, date_creation = ?, statut = ?, organisation = ?, type_utilisateur = ? WHERE email = ?";
        try {
            db.query(sql_query, [nom, prenom, mot_de_passe, num_telephone, date_creation, statut, organisation, type_utilisateur, email], function(err, result){
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") mis a jour avec succes.");
                        callback(true); // update utilisateur succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise a jour de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
    },

    deleteUser: function (email, callback) {
        // supprimer un utilisateur de la BD
        let sql_query = "DELETE FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, results){
                if (err) {
                    throw err;
                } else  {
                    if(results.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") supprime avec succes.");
                        callback(true); // delete utilisateur succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
    },

    areValid: function (email, password, callback) {
        // verifier les parametres (email, mdp) d'un utilisateur
        let sql = "SELECT mot_de_passe FROM utilisateur WHERE email = ?"; 
        try {
            db.query(sql, [email], function (err, result) { 
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].mot_de_passe === password) { 
                        console.log("Les parametres fournis par l'utilisateur(email: " + email + ", mdp=" + password + ") lors de la connexion sont corrects.");
                        callback(true); // utilisateur valide
                    } else { 
                        console.log("Les parametres fournis par l'utilisateur(email: " + email + ", mdp=" + password + ") lors de la connexion sont incorrects.");
                        callback(false); // utilisateur invalide
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
    }, 
    
    deactivateUser: function(email, callback) {
        // desactiver un utilisateur
        const INACTIVE_USER_STATUS = 0;
        let sql_query = "UPDATE utilisateur SET staut= ? WHERE email= ?";
        try {
            db.query(sql_query, [INACTIVE_USER_STATUS, email], function(err, results){
                if (err) {
                    throw err;
                } else {
                    if(results.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") desactive avec succes.");
                        callback(true); // desactivation utilisateur reussie
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la desactivation de l'utilisateur(email= " + email + "): " + error);
            callback(false); // desactivation utilisateur echouee
        }
    },

    isUserActive: function (email, callback) {
        // verifier si un utilisateur est actif (statut = 1)
        const ACTIVE_USER_STATUS = 1;
        let sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].statut === ACTIVE_USER_STATUS) {
                        console.log("Utilisateur(email= " + email + ") est actif.");
                        callback(true); // utilisateur actif
                    } else {
                        console.log("Utilisateur(email= " + email + ") est inactif.");
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du statut(actif/non) de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },

    isUserAnAdmin: function (email, callback) {
        // verifier si un utilisateur est admin (type_utilisateur = 'Administrateur')
        const USER_TYPE_ADMIN = "Administrateur";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_ADMIN) {
                        console.log("Utilisateur(email= " + email + ") est un admin.");
                        callback(true); // utilisateur est admin
                    } else {
                        console.log("Utilisateur(email= " + email + ") n'est pas un admin.");
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du type ADMIN de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },

    isUserARecruiter: function (email, callback) {
        // verifier si un utilisateur est recruteur (type_utilisateur = 'Recuteur')
        const USER_TYPE_RECRUTEUR = "Recruteur";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_RECRUTEUR) {
                        console.log("Utilisateur(email= " + email + ") est un recruteur.");
                        callback(true); // utilisateur est recruteur
                    } else {
                        console.log("Utilisateur(email= " + email + ") n'est pas un recruteur.");
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du type RECRUTEUR de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },
    
    isUserACandidate: function (email, callback) {
        // verifier si un utilisateur est candidat (type_utilisateur = 'Candidat')
        const USER_TYPE_CANDIDATE = "Candidat";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_CANDIDATE) {
                        console.log("Utilisateur(email= " + email + ") est un candidat.");
                        callback(true); // utilisateur est candidat
                    } else {
                        console.log("Utilisateur(email= " + email + ") n'est pas un candidat.");
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du type CANDIDAT de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },
}

