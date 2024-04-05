var db = require('./db.js');
module.exports = {
    read: function (siren_org, callback) {
        sql_query = "SELECT * FROM organisation WHERE siren= ?"
        
        db.query(sql_query, siren_org, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM organisation"
        
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    create:  function (siren_org, nom_org, siege_social_org, type_assos_org, callback){
        sql_query = "INSERT INTO organisation (siren, nom, siege_social, type_assos) VALUES (?, ?, ?, ?)";
        
        db.query(sql_query, siren_org, nom_org, siege_social_org, type_assos_org, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    update: function (siren_org, nom_org, siege_social_org, type_assos_org, callback) {
        sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        
        db.query(sql_query, nom_org, siege_social_org, type_assos_org, siren_org, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    delete: function (siren_org, callback) {
        sql_query = "DELETE FROM organisation WHERE siren= ?";
        
        db.query(sql_query, siren_org, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    listRecruitersInOrganisation (siren_org, callback) {
        sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur= ? AND organisation= ?";
        need_user_type = "Recruteur"

        db.query(sql_query, need_user_type, siren_org, function (err, results) {
            if (err) throw err;
            callback(results);
        });

        // todo
        // could also be implemented by filtering the results of users/readall()

    }

    
    // other functions are to be implemented here
}