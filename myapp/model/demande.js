var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query = "SELECT * FROM demande WHERE email = ?";

        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            callback(results);
        });

        return results;
    },

    readall: function (callback) {
        sql_query = "SELECT * FROM demande";
        
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

        return results;
    },
    
    create: function (id_demande, id_organisation, id_utilisateur, type_demande, callback) {
        sql_query = "INSERT INTO demande (id_demande, id_organisation, id_utilisateur, type_demande) VALUES (?,?,?,?)";
        db.query(sql_query, id_demande, id_organisation, id_utilisateur, type_demande, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo
        // Est-ce la bonne façon d'ajouter des données
        // dans une table où la clé primaire est auto incrémentale ?

        return results;
    },

    update: function (id_demande, id_organisation, id_utilisateur, type_demande, callback) {

        sql_query = "UPDATE demande SET organisation= ?, utilisateur= ? type_demande= ? WHERE id_demande= ?";
        
        db.query(sql_query, id_organisation, id_utilisateur, type_demande, id_demande,  function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    delete: function (id_demande, callback) {
        sql_query = "DELETE * FROM demande WHERE id_demande= ?";
        db.query(sql_query, id_demande, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },


    isDemandValid: function (email, password, callback) {
        // todo
    },
}