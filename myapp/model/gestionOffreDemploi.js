var db = require('./db.js');
module.exports = {
    read: function (id_recruteur, num_offre, callback) {
        sql_query = "SELECT * FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        db.query(sql_query, id_recruteur, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM gestionOffreDemploi";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    create:  function (id_recruteur, num_offre, callback){
        sql_query = "INSERT INTO gestionOffreDemploi (recruteur, num_offre_demploi) VALUES (?, ?)";
        db.query(sql_query, id_recruteur, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    update: function (id_recruteur, num_offre, callback) {
        // todo

    },

    delete: function (id_recruteur, num_offre, callback) {
        sql_query = "DELETE FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        db.query(sql_query, id_recruteur, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },    

    // other functions are to be implemented here
}