

var db = require('./db.js');
module.exports = {
    // ajouter une nouvelle demande dans la BD
    create: async function (id_organisation, id_utilisateur, type_demande) {
        let sql_query = "INSERT INTO demande (id_organisation, id_utilisateur, type_demande) VALUES (?,?,?)";
        try {
            const result = await db.query(sql_query, [id_organisation, id_utilisateur, type_demande]);
            if (result.affectedRows === 1) {
                console.log('demande(id=', result.insertId, ') created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating demande(id_organisation=' + id_organisation + ', id_utilisateur=' + id_utilisateur + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating demande(id_organisation=' + id_organisation + ', id_utilisateur=' + id_utilisateur + '): ' + error);
            return null;
        }
    },

    read: async function (id_demande) {
        // récupérer une demande depuis la BD
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        try {
            const result = await db.query(sql_query, [id_demande]);
            if (result.length === 1) {
                console.log('demande(id_demande=' + id_demande + ') found.');
                return result[0];
            } else {
                console.log('No demande(id_demande=' + id_demande + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) demande(id_demande=' + id_demande + '): ' + error);
            return null;
        }
    },

    readall: async function () {
        // récupérer toutes les demandes depuis la BD
        let sql_query = "SELECT * FROM demande";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('demandes found(readall).');
                return result;
            } else {
                console.log('No demande found(readall).');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) demande.' + error);
            return null;
        }
    },
    
    update: async function (id_demande, id_organisation, id_utilisateur, type_demande) {
        // mettre à jour une demande dans la BD
        let sql_query = "UPDATE demande SET id_organisation= ?, id_utilisateur= ?, type_demande= ? WHERE id_demande= ?";
        try {
            const result = await db.query(sql_query, [id_organisation, id_utilisateur, type_demande, id_demande]);
            if (result.affectedRows === 1) {
                console.log('demande(id_demande=' + id_demande + ') updated successfully.');
                return true; // update succeeded
            } else {
                console.log('No demande(id_demande=' + id_demande + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating demande(id_demande=' + id_demande + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (id_demande) {
        // supprimer une demande de la BD
        let sql_query = "DELETE FROM demande WHERE id_demande= ?";
        try {
            const result = await db.query(sql_query, [id_demande]);
            if(result.affectedRows === 1) {
                console.log('demande(id_demande=' + id_demande + ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No demande(id_demande=' + id_demande + ') found.');
                return false; // delete failed 
            }
        }
        catch (error) {
            console.log('Error when deleting demande(id_demande=' + id_demande + ').');
            return false; // delete failed
        }
    },

    isDemandValid: async function (id_demande) {
        // vérifier si une demande est valide
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        try {
            const result = await db.query(sql_query, [id_demande]);
            if (result.length === 1) {
                console.log('demande(id_demande=' + id_demande + ') is valid.');
                return true;
            } else {
                console.log('demande(id_demande=' + id_demande + ') is invalid.');
                return false;
            }
        } catch (error) {
            console.log('Error when checking validity of demande(id_demande=' + id_demande + '): ' + error);
            return false;
        }
    },
}

