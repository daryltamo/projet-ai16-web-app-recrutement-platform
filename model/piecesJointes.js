var db = require('./db.js');
module.exports = {
    read: function (id_piece_jointe, callback) {
        sql_query = "select * from piecesJointes where id_piece_jointe= ?";
        db.query(sql_query, id_piece_jointe, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    readall: function (callback) {
        sql_query
        db.query("select * from pieceJointes", function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    areValid: function (email, password, callback) {
        sql = "SELECT pwd FROM USERS WHERE email = ?";
        rows = db.query(sql, email, function (err, results) {
            if (err) throw err;
            if (rows.length == 1 && rows[0].pwd === password) {
                callback(true)
            } else {
                callback(false);
            }
        });
    },

    creat: function (email, nom, prenom, pwd, type, callback) {
        //todo
        return false;
    }
}