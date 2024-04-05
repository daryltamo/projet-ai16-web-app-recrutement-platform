var db = require('./db.js');
module.exports = {
    read: function (num_offre, callback) {kj
        sql_query = "SELECT * FROM offreDemploi WHERE num= ?";
        db.query(sql_query, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM offreDemploi";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    create:  function (num_offre, date_validite, indication, num_docs_req, etat, recruteur, callback) {
        sql_query = 
        sql_query = "INSERT INTO offreDemploi (num, date_validite, indication, num_docs_req, etat, recruteur) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(sql_query, num_offre, date_validite, indication, num_docs_req, etat, recruteur, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    update: function (num_offre, date_validite, indication, num_docs_req, etat, recruteur, callback) {
        sql_query = "UPDATE offreDemploi SET date_validite= ?, indication= ?, num_docs_req= ?, etat= ?, recruteur= ? WHERE num= ?";
        
        db.query(sql_query, date_validite, indication, num_docs_req, etat, recruteur, num_offre, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    delete: function (num_offre, callback) {
        sql_query = "DELETE FROM offreDemploi WHERE num= ?";
        db.query(sql_query, num_offre, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    isOfferValid: function (num_offre, callback) {
        // todo
    },
    
    publishOffer: function (num_offre, callback) {
        // todo
    },

    // other functions are to be implemented here
}