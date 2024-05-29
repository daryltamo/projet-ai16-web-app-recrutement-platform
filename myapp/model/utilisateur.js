var db = require('./db.js');

module.exports = {
    create: function (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, callback) {
        let sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)";
        try {
            db.query(sql_query, [email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur], function(err, results){
                if (err) {
                    throw err;
                } else {
                    if(results.affectedRows !== 1) {
                        throw new Error("Echec de la requête SQL/Aucun utilisateur trouvé.");
                    }
                    else {
                        console.log("Utilisateur(email= " + email + ") créé avec succès.");
                        callback(true);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la création de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
        // TODO:
        // Est-ce la bonne façon d'ajouter des données
    },

    read: function (email, callback) { 
        let sql_query = "SELECT * FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, result) { 
                if (err)
                    throw err; 
                else {
                    if(results.length !== 1)
                        throw new Error("Echec de la requête SQL/Aucun utilisateur trouvé.");
                    else {
                        console.log("Utilisateur(email= " + email + ") lu avec succès.");
                        callback(result[0]);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de l'utilisateur (email= " + email + "): " + error);
            callback(null);
        }
    },

    readall: function (callback) { 
        let sql_query = "SELECT * FROM utilisateur";
        try {
            db.query(sql_query, function (err, results) { 
                if (err)
                    throw err; 
                else {
                    if(results.length > 0) {
                        console.log("Utilisateurs trouvés avec succès.");
                        callback(results);
                    } else {
                        throw new Error("Aucun utilisateur trouvé.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de tous les utilisateurs: " + error);
            callback(null);
        }
    },

    areValid: function (email, password, callback) { 
        let sql = "SELECT mot_de_passe FROM utilisateur WHERE email = ?"; 
        try {
            db.query(sql, [email], function (err, rows) { 
                if (err)
                    throw err; 
                if (rows.length == 1 && rows[0].mot_de_passe === password) { 
                    callback(false) 
                } else { 
                    callback(true); 
                } 
            });
        }
        catch (error) {
            console.log("Erreur lors de la lecture de l'utilisateur (email= " + email + "): " + error);
            callback(null);
        }
    }, 
    
    // update: function (email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
    //     sql_query = "UPDATE utilisateur SET nom = ?, prenom = ?, mot_de_passe = ?, num_telephone = ?, date_creation = ?, statut = ?, organisation = ?, type_utilisateur = ? WHERE email = ?";
        
    //     db.query(sql_query, nom, prenom, mot_de_passe, num_telephone, date_creation, statut, organisation, type_utilisateur, email, function(err, results){
    //         if (err) throw err;
    //         callback(results);
    //     });
    //     // todo
    //     // Est-ce la bonne façon d'ajouter des données
    //     // dans une table où la clé primaire est auto incrémentale ?

    // },

    deleteUser: function (email, callback) {
       let sql_query = "DELETE FROM utilisateur WHERE email = ?";
        try {
            db.query(sql_query, [email], function(err, results){
                if (err)
                    throw err;
                else  {
                    if(results.affectedRows !== 1)
                        throw new Error("Echec de la requête SQL/Aucun utilisateur trouvé.");
                    else {
                        console.log("Utilisateur(email= " + email + ") supprimé avec succès.");
                        callback(true);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de l'utilisateur (email= " + email + "): " + error);
            callback(false);
        }
    },
    
    // isUserARecruiter: function (email, callback) {
    //     sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
    //     rows = db.query(sql_query, email, function (err, results) {
    //         if (err) throw err;
    //         if (rows.length == 1 && rows[0].type_utilisateur === "Recruteur") {
    //             callback(true)
    //         } else {
    //             callback(false);
    //         }
    //     });
    // },
    
    // isUserAnAdmin: function (email, callback) {
    //     sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
    //     rows = db.query(sql_query, email, function (err, results) {
    //         if (err) throw err;
    //         if (rows.length == 1 && rows[0].type_utilisateur === "Administrateur") {
    //             callback(true)
    //         } else {
    //             callback(false);
    //         }
    //     });
    
    // },

    // isUserACandidate: function (email, callback) {
    //     sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
    //     rows = db.query(sql_query, email, function (err, results) {
    //         if (err) throw err;
    //         if (rows.length == 1 && rows[0].type_utilisateur === "Candidat") {
    //             callback(true)
    //         } else {
    //             callback(false);
    //         }
    //     });
    
    // },

    // isUserActive: function (email, callback) {
    //     sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        
    //     rows = db.query(sql_query, email, function (err, results) {
    //         if (err) throw err;
    //         if (rows.length == 1 && rows[0].statut === 1) {
    //             callback(true)
    //         } else {
    //             callback(false);
    //         }
    //     });

    // },

}
