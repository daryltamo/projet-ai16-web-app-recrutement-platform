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

    read: async function (siren_org) {
        let sql_query = "SELECT * FROM organisation WHERE siren= ?"
        try {
            const result = await db.query(sql_query, [siren_org]);
            if (result.length === 1) {
                return result[0];
            } else {
                throw new Error('No organisation(siren=' + siren_org + ') found.');
            }
        }
        catch (error) {
            console.log('Error when reading(read) organisation(siren=' + siren_org + '): ' + error);
            return null;
        }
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

    update: async function (siren_org, nom_org, siege_social_org, type_assos_org) {
        let sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        try {
            const result = await db.query(sql_query, [nom_org, siege_social_org, type_assos_org, siren_org]);
            if (result.affectedRows === 1) {
                return true; // update succeeded
            } else {
                throw new Error('No organisation(siren=' + siren_org + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating organisation(siren=' + siren_org + '): ' + error); // update failed
        }
    },

    delete: async function (siren_org) {
        let sql_query = "DELETE FROM organisation WHERE siren= ?";
        try {
            const result = await db.query(sql_query, [siren_org]);
            if (result.affectedRows === 1) {
                return true; // delete succeeded
            } else {
                throw new Error('Error when deleting organisation(siren=' + siren_org + '): '); // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting organisation(siren=' + siren_org + '): ' + error);
            return false; // delete failed
        }
    },

    listRecruitersInOrganisation: async function (siren_org) {
        // le nom devrait être getRecruitersInOrganisation
        const NEEDED_USER_TYPE = "Recruteur"
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur= ? AND organisation= ?";
        try {
            const result = await db.query(sql_query, [NEEDED_USER_TYPE, siren_org]);
            if (result.length === 1) {
                console.log('Recruiters found in the organisation(siren=' + siren_org + ').');
                return result;
            } else {
                console.log('No recruiter found in the organisation(siren=' + siren_org + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error listing recruiters in organisation(siren=' + siren_org + '): ' + error);
            return null;
        }
        // could also be implemented by filtering the results of users/readall()
    },

    // other functions are to be implemented here
}

