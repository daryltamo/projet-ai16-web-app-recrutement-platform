var db = require('./db.js');

// All Organisations
var ALL_ORGS = null;

module.exports = {
    create: async function (siren_org, nom_org, siege_social_org, type_assos_org){
        let sql_query = "INSERT INTO organisation (siren, nom, siege_social, type_assos) VALUES (?, ?, ?, ?)";
        try {
            const new_org = await db.query(sql_query, [siren_org, nom_org, siege_social_org, type_assos_org]);
            // Set ALL_ORGS back to null when changes are made to the organisation table
            ALL_ORGS = null;
            return new_org;
        }
        catch (error) {
            console.error('Error when creating organisation.', error);
            return null;
        }
    },

    read: async function (siren_org) {
        let sql_query = "SELECT * FROM organisation WHERE siren= ?"
        try {
            const organisation = await db.query(sql_query, siren_org);
            return organisation;
        }
        catch (error) {
            console.error('Error when reading organisation.', error);
            return null;
        }
    },

    readall: async function () {
        if (ALL_ORGS !== null) {
            return ALL_ORGS;
        }

        let sql_query = "SELECT * FROM organisation"
        try {
            const all_organisations = await db.query(sql_query);
            ALL_ORGS = all_organisations;
            return all_organisations;
        }
        catch (error) {
            console.error('Error when reading all organisations.', error);
            return null;
        }
    },

    update: async function (siren_org, nom_org, siege_social_org, type_assos_org) {
        let sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        try {
            const updated_org = await db.query(sql_query, [nom_org, siege_social_org, type_assos_org, siren_org]);
            // Set ALL_ORGS back to null when changes are made to the organisation table
            ALL_ORGS = null;
            return updated_org;
        }
        catch (error) {
            console.error('Error when updating organisation.', error);
            return null;
        }
    },

    delete: async function (siren_org) {
        let sql_query = "DELETE FROM organisation WHERE siren= ?";
        try {
            const deleted_org = await db.query(sql_query, siren_org);
            // Set ALL_ORGS back to null when changes are made to the organisation table
            ALL_ORGS = null;
            return deleted_org;
        }
        catch (error) {
            console.error('Error when deleting organisation.', error);
            return null;
        }
    },

    listRecruitersInOrganisation: async function (siren_org, callback) {
        const NEEDED_USER_TYPE = "Recruteur"
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur= ? AND organisation= ?";
        try {
            const org_recruters = await db.query(sql_query, [NEEDED_USER_TYPE, siren_org]);
            return org_recruters;
        }
        catch (error) {
            console.error('Error listing recruiters in organisation.', error);
            return null;
        }
        // could also be implemented by filtering the results of users/readall()
    },

    // other functions are to be implemented here
}
