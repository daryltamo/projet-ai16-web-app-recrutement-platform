var sessions = require("express-session");

module.exports = {
    init: () => {
    return sessions({
        secret: "xxxzzzyyyaaabbbcc",
        saveUninitialized: true,
        cookie: { maxAge: 3600 * 1000 }, // 60 minutes
        resave: false,
    });
    },

    createSession: function (session, mail, role, nom_candidat, id_candidat) {
        session.userid = mail;
        session.role = role;
        session.nom_candidat = nom_candidat;
        session.id_candidat = id_candidat;
        session.save(function (err) {
        console.log(err);
    });
    return session;
    },

    isConnected: (session, role) => {
    if (!session.userid || session.userid === undefined) return false;
    if (role && session.role !== role) return false;
    return true;
    },

    deleteSession: function (session) {
        session.destroy();
    },
};
    