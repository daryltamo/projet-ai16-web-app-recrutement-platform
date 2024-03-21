-- Cr�ation de la table Administrateur
CREATE TABLE Administrateur (
    id INT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    num_telephone VARCHAR(20),
    date_creation_compte DATE,
    statut VARCHAR(50)
);

-- Cr�ation de la table Organisation
CREATE TABLE Organisation (
    id INT PRIMARY KEY,
    siren VARCHAR(20) UNIQUE,
    nom VARCHAR(255) NOT NULL,
    siege_social VARCHAR(255),
    type_assos VARCHAR(50)
);

-- Cr�ation de la table OffreDemploi
CREATE TABLE OffreDemploi (
    num INT PRIMARY KEY,
    date_validite DATE,
    indication TEXT,
    num_docs_req INT,
    etat VARCHAR(50)
);

-- Cr�ation de la table FicheDePoste
CREATE TABLE FicheDePoste (
    intitule VARCHAR(255),
    organisation_id INT,
    statut_poste VARCHAR,
    resp_hierarch VARCHAR(255),
    type_metier VARCHAR,
    lieu_mission VARCHAR(255),
    rythme VARCHAR(50),
    fourchette_salaire VARCHAR(50),
    description TEXT,
    PRIMARY KEY (intitule, organisation_id),
    FOREIGN KEY (organisation_id) REFERENCES Organisation(id)
);

-- Cr�ation de la table Recruteur
CREATE TABLE Recruteur (
    id INT PRIMARY KEY,
    organisation_id INT,
    email VARCHAR(255),
    mot_de_passe VARCHAR(255) NOT NULL,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    num_telephone VARCHAR(20),
    date_creation_compte DATE,
    statut VARCHAR(50),
    admin_id INT,
    FOREIGN KEY (organisation_id) REFERENCES Organisation(id),
    FOREIGN KEY (admin_id) REFERENCES Administrateur(id)
);

-- Cr�ation de la table Candidat
CREATE TABLE Candidat (
    id INT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    nom VARCHAR(255) NOT NULL,
    prenom VARCHAR(255) NOT NULL,
    num_telephone VARCHAR(20),
    date_creation_compte DATE,
    statut VARCHAR(50),
    recruteur_id INT,
    FOREIGN KEY (recruteur_id) REFERENCES Recruteur(id)
);

-- Cr�ation de la table Candidature
CREATE TABLE Candidature (
    id INT PRIMARY KEY,
    candidat_id INT,
    offre_demploi_num INT,
    date_candidature DATE,
    pieces_dossier TEXT,
    FOREIGN KEY (candidat_id) REFERENCES Candidat(id),
    FOREIGN KEY (offre_demploi_num) REFERENCES OffreDemploi(num)
);

-- Cr�ation de la table Demande
CREATE TABLE Demande (
    id INT PRIMARY KEY,
    organisation_id INT,
    recruteur_id INT,
    admin_id INT,
    type_demande VARCHAR,
    FOREIGN KEY (organisation_id) REFERENCES Organisation(id),
    FOREIGN KEY (recruteur_id) REFERENCES Recruteur(id),
    FOREIGN KEY (admin_id) REFERENCES Administrateur(id)
);


-- Insertion des donn�es dans la table Administrateur
INSERT INTO Administrateur (id, email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut) VALUES
(1, 'admin1@example.com', 'password1', 'Admin1', 'Admin1', '1234567890', '2024-03-21', 'Actif'),
(2, 'admin2@example.com', 'password2', 'Admin2', 'Admin2', '9876543210', '2024-03-22', 'Inactif');

-- Insertion des donn�es dans la table Organisation
INSERT INTO Organisation (id, siren, nom, siege_social, type_assos) VALUES
(1, '123456789', 'Organisation1', 'Adresse1', 'association'),
(2, '987654321', 'Organisation2', 'Adresse2', 'SASU'),
(3, '456789123', 'Organisation3', 'Adresse3', 'Eurl');

-- Insertion des donn�es dans la table OffreDemploi
INSERT INTO OffreDemploi (num, date_validite, indication, num_docs_req, etat) VALUES
(1, '2024-03-21', 'Indication1', 3, 'publie'),
(2, '2024-03-22', 'Indication2', 2, 'expire');

-- Insertion des donn�es dans la table FicheDePoste
INSERT INTO FicheDePoste (intitule, organisation_id, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salaire, description) VALUES
('Fiche1', 1, 'cadre', 'Responsable1', 'cybersecurite', 'Lieu1', 'temps plein', '1000-2000�', 'Description1'),
('Fiche2', 2, 'ETAM', 'Responsable2', 'IT', 'Lieu2', 'temps partiel', '1500-2500�', 'Description2');

-- Insertion des donn�es dans la table Recruteur
INSERT INTO Recruteur (id, organisation_id, email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, admin_id) VALUES
(1, 1, 'recruteur1@example.com', 'password1', 'Recruteur1', 'Recruteur1', '1234567890', '2024-03-21', 'Actif', 1),
(2, 2, 'recruteur2@example.com', 'password2', 'Recruteur2', 'Recruteur2', '9876543210', '2024-03-22', 'Inactif', 2);

-- Insertion des donn�es dans la table Candidat
INSERT INTO Candidat (id, email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, recruteur_id) VALUES
(1, 'candidat1@example.com', 'password1', 'Candidat1', 'Candidat1', '1234567890', '2024-03-21', 'Actif', 1),
(2, 'candidat2@example.com', 'password2', 'Candidat2', 'Candidat2', '9876543210', '2024-03-22', 'Inactif', 2);

-- Insertion des donn�es dans la table Candidature
INSERT INTO Candidature (id, candidat_id, offre_demploi_num, date_candidature, pieces_dossier) VALUES
(1, 1, 1, '2024-03-21', 'Piece1'),
(2, 2, 2, '2024-03-22', 'Piece2');