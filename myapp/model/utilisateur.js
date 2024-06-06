var db = require('./db.js');
var bcrypt = require('bcrypt');
const saltRounds = 10; // Le nombre de rounds de salage pour le hachage

module.exports = {
    create: function(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, callback) {
        // Hacher le mot de passe avant de le stocker
        bcrypt.hash(mot_de_passe, saltRounds, function(err, hash) {
            if (err) {
                console.log("Erreur lors du hachage du mot de passe:", err);
                callback(false);
                return;
            }

            // ajout d'un nouvel utilisateur dans la BD
            let sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)";
            db.query(sql_query, [email, hash, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur], function(err, result) {
                if (err) {
                    console.log("Erreur ajout de l'utilisateur", err);
                    callback(false);
                    return;
                } else {
                    callback(true);
                }
            });
        });
    },

    connexion: function(email, password, callback) {
        let sql = "SELECT email, mot_de_passe FROM Utilisateur WHERE email = ?"; //ajouter l'atrribut role une fois que toutes les pages seront créees 
        db.query(sql, [email], function(err, rows) {
            if (err) {
                console.error("Erreur lors de la récupération des données de l'utilisateur :", err);
                return callback(false); // Indique une erreur de connexion
            }
            if (rows.length === 1) {
                const storedHash = rows[0].mot_de_passe;
                //const role = rows[0].role;
                bcrypt.compare(password, storedHash, function(err, result) {
                    if (err) {
                        console.error("Erreur lors de la comparaison des mots de passe :", err);
                        return callback(false, null); // Indique une erreur de connexion
                    }
                    if (result) {
                        return callback(true); // Mots de passe correspondants ainsi que le role de l'utilisateur -> ajouter l'attribut role comme paramètre une fois que toutes les pages seront créees
                    } else {
                        return callback(false); // Mots de passe non correspondants -> ajouter l'attribut role(qui aura null pour valeur) comme paramètre une fois que toutes les pages seront créees
                    }
                });
            } else {
                return callback(false); // Aucun utilisateur trouvé avec cet email -> ajouter l'attribut role(qui aura null pour valeur) comme paramètre une fois que toutes les pages seront créees
            }
        });
    },

    read: function(email, callback) {
        // recuperer un utilisateur depuis la BD
        let sql_query = "SELECT * FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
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

    readall: function(callback) {
        // recuperer tous les utilisateurs depuis la BD
        let sql_query = "SELECT * FROM utilisateur";
        try {
            db.query(sql_query, function(err, results) {
                if (err) {
                    throw err;
                } else {
                    if (results.length > 0) {
                        console.log("Utilisateurs trouves avec succes.");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de tous les utilisateurs: " + error);
            callback(null);
        }
    },

    update: function(email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
        // mettre a jour un utilisateur dans la BD
        sql_query = "UPDATE utilisateur SET nom = ?, prenom = ?, mot_de_passe = ?, num_telephone = ?, date_creation = ?, statut = ?, organisation = ?, type_utilisateur = ? WHERE email = ?";
        try {
            db.query(sql_query, [nom, prenom, mot_de_passe, num_telephone, date_creation, statut, organisation, type_utilisateur, email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") mis a jour avec succes.");
                        callback(true);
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

    deleteUser: function(email, callback) {
        // supprimer un utilisateur de la BD
        let sql_query = "DELETE FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, results) {
                if (err) {
                    throw err;
                } else {
                    if (results.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") supprime avec succes.");
                        callback(true);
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

    areValid: function(email, password, callback) {
        // verifier les parametres (email, mdp) d'un utilisateur
        let sql = "SELECT mot_de_passe FROM utilisateur WHERE email = ?";
        try {
            db.query(sql, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].mot_de_passe === password) {
                        callback(false)
                    } else {
                        callback(true);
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
            db.query(sql_query, [INACTIVE_USER_STATUS, email], function(err, results) {
                if (err) {
                    throw err;
                } else {
                    if (results.affectedRows === 1) {
                        console.log("Utilisateur(email= " + email + ") desactive avec succes.");
                        callback(true);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucun utilisateur trouve.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la desactivation de l'utilisateur(email= " + email + "): " + error);
            callback(false);
        }
    },

    isUserActive: function(email, callback) {
        // verifier si un utilisateur est actif (statut = 1)
        let sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].statut === 1) {
                        callback(true)
                    } else {
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du statut(actif/non) de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },

    isUserAnAdmin: function(email, callback) {
        // verifier si un utilisateur est admin (type_utilisateur = 'Administrateur')
        const USER_TYPE_ADMIN = "Administrateur";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_ADMIN) {
                        callback(true)
                    } else {
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du type ADMIN de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },

    isUserARecruiter: function(email, callback) {
        // verifier si un utilisateur est recruteur (type_utilisateur = 'Recuteur')
        const USER_TYPE_RECRUTEUR = "Recruteur";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_RECRUTEUR) {
                        callback(true)
                    } else {
                        callback(false);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification du type RECRUTEUR de l'utilisateur(email=" + email + "): " + error);
            callback(false);
        }
    },

    isUserACandidate: function(email, callback) {
        // verifier si un utilisateur est candidat (type_utilisateur = 'Candidat')
        const USER_TYPE_CANDIDATE = "Candidata";
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length == 1 && result[0].type_utilisateur === USER_TYPE_CANDIDATE) {
                        callback(true)
                    } else {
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