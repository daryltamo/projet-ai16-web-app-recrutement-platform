var db = require('./db.js');
module.exports = {
    create: async function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description) {
        sql_query = "INSERT INTO ficheDePoste (intitule, organisation, statut, responsable_hierarchique, type_metier, lieu_mission, rythme, fourchette_salariale, description) VALUES (?,?,?,?,?,?,?,?,?)";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste created successfully with ID ', result.insertId, '.');
                return result.insertId
            } else {
                console.log('Error when creating ficheDePoste.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating ficheDePoste.', error);
            return null;
        }  
    },

    read: async function (intitule_poste, id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.length > 0) {
                return result[0];
            } else {
                console.log('No ficheDePoste found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) ficheDePoste.', error);
            return null;
        }
    },

    readall: async function () {
        let sql_query = "SELECT * FROM ficheDePoste";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                return result;
            } else {
                console.log('No ficheDePoste found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) ficheDePoste.', error);
            return null;
        }
    },
    
    update: async function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description) {
        let sql_query = "UPDATE ficheDePoste SET statut_poste= ?, resp_hierarch= ?, type_metier= ?, lieu_mission= ?, rythme= ?, fourchette_salaire= ?, description= ? WHERE intitule= ? AND organisation= ?";
        try {
            const result = await db.query(sql_query, [statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, intitule_poste, id_organisation]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste updated successfully with ID ', result.insertId, '.');
                return true; // update succeeded
            } else {
                console.log('Error when updating ficheDePoste.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating ficheDePoste.', error);
            return false; // update failed
        }
    },

    delete: async function (intitule_poste, id_organisation) {
        let sql_query = "DELETE FROM offreDemploi WHERE intitule= ? AND organisation= ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste deleted successfully with ID ', result.insertId, '.');
                return true; // delete succeeded
            } else {
                console.log('Error when deleting ficheDePoste.');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting ficheDePoste.', error);
            return false; // delete failed
        }
    },

    doesFicheDePosteExist: async function (intitule_poste, id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.length > 0) {
                return true;
            } else {
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking ficheDePoste.', error);
            return false;
        }
    },
}