var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query =  "SELECT * FROM utilisateur WHERE email= ?";
        
        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        
    },

    readall: function (callback) {
        sql_query = "SELECT * FROM utilisateur";
        
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    
    create: function (email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
        sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation, statut, organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)"
        
        db.query(sql_query, email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo
        // Est-ce la bonne façon d'ajouter des données
        // dans une table où la clé primaire est auto incrémentale ?

    },

    update: function (email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
        sql_query = "UPDATE utilisateur SET nom = ?, prenom = ?, mot_de_passe = ?, num_telephone = ?, date_creation = ?, statut = ?, organisation = ?, type_utilisateur = ? WHERE email = ?";
        
        db.query(sql_query, nom, prenom, mot_de_passe, num_telephone, date_creation, statut, organisation, type_utilisateur, email, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo
        // Est-ce la bonne façon d'ajouter des données
        // dans une table où la clé primaire est auto incrémentale ?

    },

    delete: function (email, callback) {
        sql_query = "DELETE FROM utilisateur WHERE email = ?";

        db.query(sql_query, email, function(err, results){
            if (err) throw err;
            callback(results);
        });

    },

    isUserValid: function (email, mot_de_passe, callback) {
        sql_query = "SELECT mdp FROM utilisateur WHERE email = ?";
        
        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].mdp === mot_de_passe) {
                callback(true)
            } else {
                callback(false);
            }
        });
    },
    
    isUserARecruiter: function (email, callback) {
        sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].type_utilisateur === "Recruteur") {
                callback(true)
            } else {
                callback(false);
            }
        });
    },
    
    isUserAnAdmin: function (email, callback) {
        sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].type_utilisateur === "Administrateur") {
                callback(true)
            } else {
                callback(false);
            }
        });
    
    },

    isUserACandidate: function (email, callback) {
        sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].type_utilisateur === "Candidat") {
                callback(true)
            } else {
                callback(false);
            }
        });
    
    },

    isUserActive: function (email, callback) {
        sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].statut === 1) {
                callback(true)
            } else {
                callback(false);
            }
        });

    },

}
