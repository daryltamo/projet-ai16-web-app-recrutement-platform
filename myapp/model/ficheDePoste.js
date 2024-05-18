

var db = require('./db.js');
module.exports = {
    create: async function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description) {
        sql_query = "INSERT INTO ficheDePoste (intitule, organisation, statut, responsable_hierarchique, type_metier, lieu_mission, rythme, fourchette_salariale, description) VALUES (?,?,?,?,?,?,?,?,?)";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste(id=', result.insertId, ') created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + '): ' + error);
            return null;
        }  
    },

    read: async function (intitule_poste, id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.length > 0) {
                console.log('ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ') found.');
                return result[0];
            } else {
                console.log('No ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + '): ' + error);
            return null;
        }
    },

    readall: async function (id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE organisation = ?";
        try {
            const result = await db.query(sql_query, [id_organisation]);
            if (result.length > 0) {
                console.log('ficheDePostes found for organisation(id_organisation=' + id_organisation + ').');
                return result;
            } else {
                console.log('No ficheDePoste found for organisation(id_organisation=' + id_organisation + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) ficheDePoste for organisation(id_organisation=' + id_organisation + '): ' + error);
            return null;
        }
    },
    
    update: async function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description) {
        let sql_query = "UPDATE ficheDePoste SET statut_poste= ?, resp_hierarch= ?, type_metier= ?, lieu_mission= ?, rythme= ?, fourchette_salaire= ?, description= ? WHERE intitule= ? AND organisation= ?";
        try {
            const result = await db.query(sql_query, [statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, intitule_poste, id_organisation]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste(id=', result.insertId, ') updated successfully.');
                return true; // update succeeded
            } else {
                console.log('Error when updating ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ').');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (intitule_poste, id_organisation) {
        let sql_query = "DELETE FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.affectedRows === 1) {
                console.log('ficheDePoste(id=' + result.insertId + ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('Error when deleting ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ').');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + '): ' + error);
            return false; // delete failed
        }
    },

    doesFicheDePosteExist: async function (intitule_poste, id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            const result = await db.query(sql_query, [intitule_poste, id_organisation]);
            if (result.length > 0) {
                console.log('ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ') exists.');
                return true;
            } else {
                console.log('ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ') does not exist.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking ficheDePoste(intitule=' + intitule_poste + ', organisation=' + id_organisation + ') existence. ' + error);
            return false;
        }
    },
}

