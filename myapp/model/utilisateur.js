var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query =  "select * from utilisateur where email= ?";
        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    readall: function (callback) {
        sql_query = "select * from utilisateur";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    areValid: function (email, mot_de_passe, callback) {
        sql_query = "SELECT mdp FROM USERS WHERE email = ?";
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].mdp === mot_de_passe) {
                callback(true)
            } else {
                callback(false);
            }
        });
    },

    create: function (email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, callback) {
        sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation, statut, organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)"
        rows = db.query(sql_query, email, nom, prenom, mot_de_passe, type_utilisateur, num_telephone, date_creation, statut, organisation, function(err, results){
            if (err) throw err;
        }
        return false;
    }

    
}
