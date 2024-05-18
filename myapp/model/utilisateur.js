var db = require('./db.js');
module.exports = {
    create: async function (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) {
        // ajouter un nouvel utilisateur dans la BD
        let sql_query = "INSERT INTO utilisateur (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) VALUES (?,?,?,?,?,?,?,?,?)"
        try {
            const result = await db.query(sql_query, [email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur]);
            if (result.affectedRows === 1) {
                console.log('utilisateur(email=' + email + ', id=' + result.insertId + ') created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating utilisateur(email=' + email + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating utilisateur(email=' + email + '): ' + error);
            return null;
        }
    },

    read: async function (email) {
        // récupérer les informations d'un utilisateur depuis la BD
        let sql_query = "SELECT * FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                console.log('utilisateur(email=' + email + ') found.');
                return result[0];
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) utilisateur(email=' + email + '): ' + error);
            return null;
        }
    }, 

    readall: async function () { 
        // récupérer tous les utilisateurs depuis la BD
        let sql_query = "SELECT * FROM utilisateur";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('utilisateurs found(readall).');
                return result;
            } else {
                console.log('No utilisateur found(readall).');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) utilisateur.' + error);
            return null;
        }
    }, 

    update: async function (email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur) {
        // mettre à jour les informations d'un utilisateur dans la BD
        let sql_query = "UPDATE utilisateur SET mot_de_passe = ?, nom = ?, prenom = ?, num_telephone = ?, date_creation_compte = ?, statut = ?, id_organisation = ?, type_utilisateur = ? WHERE email = ?";
        try {
            const result = await db.query(sql_query, [mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, email]);
            if (result.affectedRows === 1) {
                console.log('utilisateur(email=' + email + ') updated successfully.');
                return true; // update succeeded
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating utilisateur(email=' + email + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (email) {
        // supprimer un utilisateur de la BD
        let sql_query = "DELETE FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.affectedRows === 1) {
                console.log('utilisateur(email=' + email + ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting utilisateur(email=' + email + '): ' + error);
            return false; // delete failed
        }
    },

    checkUserPassword: async function (email, password) { 
        let sql = "SELECT mot_de_passe FROM utilisateur WHERE email = ?"; 
        try {
            const result = await db.query(sql, [email]);
            if (result.length === 1) {
                if (result[0].mot_de_passe === password) {
                    console.log('Password check for utilisateur(email=' + email + ') succeeded.');
                    return true;
                } else {
                    console.log('Password check for utilisateur(email=' + email + ') failed.');
                    return false;
                }
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking password for utilisateur(email=' + email + '): ' + error);
            return false;
        }
    }, 
    
    isUserARecruiter: async function (email) {
        const RECRUTER = "Recruteur"
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                if (result[0].type_utilisateur === RECRUTER) {
                    console.log('utilisateur(email=' + email + ') is a recruiter.');
                    return true;
                }else {
                    console.log('utilisateur(email=' + email + ') is not a recruiter.');
                    return false;
                }
            } else {
                console.log(' No utilisateur(email=' + email + ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking if utilisateur(email=' + email + ') is a recruiter: ' + error);
            return false;
        }
    },
    
    isUserAnAdmin: async function (email) {
        const ADMIN = "Admin"
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                if (result[0].type_utilisateur === ADMIN) {
                    console.log('utilisateur(email=' + email + ') is an admin.');
                    return true;
                } else {
                    console.log('utilisateur(email=' + email + ') is not an admin.');
                    return false;
                }
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking if utilisateur(email=' + email + ') is an admin: ' + error);
            return false;
        }
    },

    isUserACandidate: async function (email) {
        const CANDIDATE = "Candidat"
        let sql_query = "SELECT type_utilisateur FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                if (result[0].type_utilisateur === CANDIDATE) {
                    console.log('utilisateur(email=' + email + ') is a candidate.');
                    return true;
                } else {
                    console.log('utilisateur(email=' + email + ') is not a candidate.');
                    return false;
                }
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking if utilisateur(email=' + email + ') is a candidate: ' + error);
            return false;
        }
    },

    getUserStatus: async function (email) {
        let sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                console.log('utilisateur(email=' + email + ') found.');
                return result[0].statut;
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading statut for utilisateur(email=' + email + '): ' + error);
            return null;
        }
    },

    isUserActive: async function (email) {
        const ACTIVE_USER_STATUS = 1
        let sql_query = "SELECT statut FROM utilisateur WHERE email = ?";
        try {
            const result = await db.query(sql_query, [email]);
            if (result.length === 1) {
                if (result[0].statut === ACTIVE_USER_STATUS) {
                    console.log('utilisateur(email=' + email + ') is active.');
                    return true;
                } else {
                    console.log('utilisateur(email=' + email + ') is not active.');
                    return false;
                }
            } else {
                console.log('No utilisateur(email=' + email + ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when checking if utilisateur(email=' + email + ') is active: ' + error);
            return false;
        }
    },
}

