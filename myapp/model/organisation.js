var db = require('./db.js');

// All Organisations
var ALL_ORGS = null;

module.exports = {
    create: async function (siren_org, nom_org, siege_social_org, type_assos_org){
        let sql_query = "INSERT INTO organisation (siren, nom, siege_social, type_assos) VALUES (?, ?, ?, ?)";
        try {
            const result = await db.query(sql_query, [siren_org, nom_org, siege_social_org, type_assos_org]);
            if (result.affectedRows === 1) {
                console.log('organisation(siren=' + result.insertId + ') created successfully.');
                // Set ALL_ORGS back to null when changes are made to the organisation table
                ALL_ORGS = null;
                return result.insertId
            } else {
                console.log('Error when creating organisation(siren=' + siren_org + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating organisation(siren=' + siren_org + '): ' + error);
            return null;
        }
    },

    read: async function (siren_org) {
        let sql_query = "SELECT * FROM organisation WHERE siren= ?"
        try {
            const result = await db.query(sql_query, [siren_org]);
            if (result.length === 1) {
                console.log('organisation(siren=' + siren_org + ') found.');
                return result[0];
            } else {
                console.log('No organisation(siren=' + siren_org + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) organisation(siren=' + siren_org + '): ' + error);
            return null;
        }
    },

    readall: async function () {
        if (ALL_ORGS !== null) {
            return ALL_ORGS;
        }

        let sql_query = "SELECT * FROM organisation"
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('(organisation found(readall).');
                ALL_ORGS = result;
                return result;
            } else {
                console.log('No organisation found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) organisation.' + error);
            return null;
        }
    },

    update: async function (siren_org, nom_org, siege_social_org, type_assos_org) {
        let sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        try {
            const result = await db.query(sql_query, [nom_org, siege_social_org, type_assos_org, siren_org]);
            if (result.affectedRows === 1) {
                console.log('organisation(siren=' + siren_org + ') updated successfully.');
                // Set ALL_ORGS back to null when changes are made to the organisation table
                ALL_ORGS = null;
                return true; // update succeeded
            } else {
                console.log('No organisation(siren=' + siren_org + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating organisation(siren=' + siren_org + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (siren_org) {
        let sql_query = "DELETE FROM organisation WHERE siren= ?";
        try {
            const result = await db.query(sql_query, [siren_org]);
            if (result.affectedRows === 1) {
                console.log('Organisation(siren=' + siren_org + ') deleted successfully.');
                // Set ALL_ORGS back to null when changes are made to the organisation table
                ALL_ORGS = null;
                return true; // delete succeeded
            } else {
                console.log('Error when deleting organisation(siren=' + siren_org + '): ');
                return false; // delete failed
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

