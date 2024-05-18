var db = require('./db.js');
module.exports = {
    create: async function (id_recruteur, num_offre){
        sql_query = "INSERT INTO gestionOffreDemploi (recruteur, num_offre_demploi) VALUES (?, ?)";
        db.query(sql_query, id_recruteur, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo
    },

    read: async function (id_recruteur, num_offre) {
        let sql_query = "SELECT * FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        db.query(sql_query, id_recruteur, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    readall: async function () {
        let sql_query = "SELECT * FROM gestionOffreDemploi";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });
    },

    update: async function (id_recruteur, num_offre, callback) {
        // todo
    },

    delete: async function (id_recruteur, num_offre) {
        let sql_query = "DELETE FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        
        

    },    

    // other functions are to be implemented here
}