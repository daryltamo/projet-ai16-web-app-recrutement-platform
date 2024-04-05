var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query =  "select * from utilisateur where email= ?"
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

    creat: function (email, nom, prenom, mot_de_passe, type_utilisateur, callback) {
        //todo
        return false;
    }
}
