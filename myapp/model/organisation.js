var db = require('./db.js');


module.exports = {
    create: function (siren_org, nom_org, siege_social_org, type_assos_org, callback){
        let sql_query = "INSERT INTO organisation (siren, nom, siege_social, type_assos) VALUES (?, ?, ?, ?)";
        db.query(sql_query, [siren_org, nom_org, siege_social_org, type_assos_org], function(err, result) {
        if (err) {
            console.log('Error when creating organisation: ' + err);
            callback(false);
            return ;
            
        } else
            callback(true);
        });
    },

    read: function (siren_org, callback) {
        let sql_query = "SELECT * FROM organisation WHERE siren= ?"
        const result = db.query(sql_query, [siren_org], function (err, result) {
        if (err)
            throw err;
        else
            callback(result);
        });
    },

    readall: function (callback) {
        let sql_query = "SELECT * FROM organisation"
        const result = db.query(sql_query, function(err, result) {
        if (err)
            throw err;
        else
            callback(result);
        });
    },

    update: function (siren_org, nom_org, siege_social_org, type_assos_org, callback) {
        let sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        db.query(sql_query, [nom_org, siege_social_org, type_assos_org, siren_org], function(err, result) {
            if (err) {
                console.log('Error when updating organisation: ' + err);
                callback(false);
                return ;
            }
            else
                callback(true);
        });
    },

    delete: function (siren_org, callback) {
        let sql_query = "DELETE FROM organisation WHERE siren= ?";
        const result = db.query(sql_query, [siren_org], function(err, result) {
        if (err) {
            console.log('Error when deleting organisation: ' + err);
            callback(false);
            return ;
        }
        else
            callback(true);
        });
    },

    listRecruitersInOrganisation: function (siren_org, callback) {
        // le nom devrait être getRecruitersInOrganisation
        const NEEDED_USER_TYPE = "Recruteur"
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur= ? AND organisation= ?";
        
        const result = db.query(sql_query, [NEEDED_USER_TYPE, siren_org] , function(err, result) {
            if (err) {
                console.log('Error when getting recruiters in organisation: ' + err);
                return null;
            } else {
                callback(result);
            }
        });
        // could also be implemented by filtering the results of users/readall()
    },

    // other functions are to be implemented here
}

