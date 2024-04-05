var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query = "SELECT * FROM candidature WHERE email = ?";            
        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    readall: function (callback) {
        sql_query = "SELECT * FROM candidature";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    areValid: function (email, password, callback) {
        sql_query = "SELECT pwd FROM USERS WHERE email = ?";
        rows = db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].pwd === password) {
                callback(true)
            } else {
                callback(false);
            }
        });
    },

    create: function (id_candidat, id_offer, date_application, promise) {
        sql_query = "INSERT INTO candidature (id_candidat, id_offer, date_application) VALUES (?,?,?)";
        db.query(sql_query, [id_candidat, id_offer, date_application], function (err, results) {
            if (err) throw err;
            promise(results);
        });
        return false;
    }
}