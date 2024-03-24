-- Création de la table Organisation
CREATE TABLE Organisation (
    siren INTEGER PRIMARY KEY,
    nom VARCHAR NOT NULL,
    siège_social VARCHAR,
    type_assos VARCHAR CHECK (type_assos IN ('association', 'Eurl', 'Sarl', 'SASU'))
);

-- Création de la table Utilisateur
CREATE TABLE Utilisateur (
    id_utilisateur SERIAL PRIMARY KEY,
    email VARCHAR NOT NULL,
    mot_de_passe VARCHAR NOT NULL,
    nom VARCHAR NOT NULL,
    prénom VARCHAR NOT NULL,
    num_téléphone INTEGER,
    date_création_compte DATE,
    statut BOOLEAN,
    organisation VARCHAR REFERENCES Organisation(siren),
    type_utilisateur VARCHAR CHECK (type_utilisateur IN ('Utilisateur', 'Administrateur', 'Recruteur', 'Candidat')) NOT NULL
);

-- Création de la table OffreDemploi
CREATE TABLE OffreDemploi (
    num INTEGER PRIMARY KEY,
    date_validité DATE,
    indication TEXT,
    num_docs_req INTEGER,
    etat VARCHAR CHECK (etat IN ('non_publié', 'publié', 'expiré')),
    recruteur INTEGER REFERENCES Utilisateur(id_utilisateur)
);

-- Création de la table FicheDePoste
CREATE TABLE FicheDePoste (
    intitulé VARCHAR,
    organisation VARCHAR REFERENCES Organisation(siren),
    statut_poste VARCHAR CHECK (statut_poste IN ('cadre', 'ETAM')),
    resp_hierarch VARCHAR,
    type_métier VARCHAR CHECK (type_métier IN ('cybersecurité', 'IT')),
    lieu_mission VARCHAR,
    rythme VARCHAR,
    fourchette_salaire VARCHAR,
    description TEXT,
    PRIMARY KEY (intitulé, organisation)
);

-- Création de la table Candidature
CREATE TABLE Candidature (
    id_candidature SERIAL PRIMARY KEY,
    candidat INTEGER REFERENCES Utilisateur(id_utilisateur),
    offre_demploi INTEGER REFERENCES OffreDemploi(num),
    date_candidature DATE,
    CONSTRAINT unique_candidature UNIQUE (candidat, offre_demploi)
);

-- Création de la table PiècesJointes
CREATE TABLE PiècesJointes (
    id_pièce_jointe SERIAL PRIMARY KEY,
    candidature_candidat INTEGER REFERENCES Candidature(id),
    candidature_offre_demploi INTEGER REFERENCES Candidature(id),
    chemin VARCHAR
);

-- Création de la table GestionOffreDemploi
CREATE TABLE GestionOffreDemploi (
    recruteur INTEGER REFERENCES Utilisateur(id_utilisateur),
    num_offre_demploi INTEGER REFERENCES OffreDemploi(num),
    PRIMARY KEY (recruteur, num_offre_demploi)
);

-- Création de la table Demande
CREATE TABLE Demande (
    id_demande SERIAL PRIMARY KEY,
    organisation INTEGER REFERENCES Organisation(siren),
    utilisateur INTEGER REFERENCES Utilisateur(id_utilisateur),
    type_demande VARCHAR NOT NULL CHECK (type_demande <> '')
);

-- Insertion de données dans la table Organisation
INSERT INTO Organisation (siren, nom, siège_social, type_assos) 
VALUES ('123456789', 'Nom Organisation', 'Siège Social', 'association');

-- Insertion de données dans la table Utilisateur
INSERT INTO Utilisateur (email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, organisation, type_utilisateur) 
VALUES ('email_user@example.com', 'password', 'Nom Utilisateur', 'Prénom Utilisateur', 123456789, '2024-03-21', true, '123456789', 'Candidat');

-- Insertion de données dans la table OffreDemploi
INSERT INTO OffreDemploi (num, date_validité, indication, num_docs_req, etat, recruteur) 
VALUES (1, '2024-03-21', 'Indication Offre', 3, 'non_publié', 1);

-- Insertion de données dans la table FicheDePoste
INSERT INTO FicheDePoste (intitulé, organisation, lieu_mission, rythme, fourchette_salaire, description, resp_hierarch, statut_poste, type_métier) 
VALUES ('Intitulé Fiche de Poste', '123456789', 'Lieu Mission', 'Rythme', '1000-2000', 'Description', 'Responsable Hiérarchique', 'cadre', 'cybersecurité');

-- Insertion de données dans la table Candidature
INSERT INTO Candidature (candidat, offre_demploi, date_candidature) 
VALUES (1, 1, '2024-03-21');

-- Insertion de données dans la table PiècesJointes
INSERT INTO PiècesJointes (candidature_candidat, candidature_offre_demploi, chemin) 
VALUES (1, 1, '/chemin/vers/le/fichier');

-- Insertion de données dans la table GestionOffreDemploi
INSERT INTO GestionOffreDemploi (recruteur, num_offre_demploi) 
VALUES (1, 1);

-- Insertion de données dans la table Demande
INSERT INTO Demande (organisation, utilisateur, type_demande) 
VALUES ('123456789', 1, 'demande_ajout_organisation');
