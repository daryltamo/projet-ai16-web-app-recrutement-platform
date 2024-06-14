create table demande_joindre_org (
    id_utilisateur INT(11),
    siren_organi_cible INT(11),
    nom_organ_cible VARCHAR(255),
    raison TEXT,
    date_creation_demande DATE DEFAULT current_timestamp,
    statut_demande VARCHAR(255) DEFAULT 'En attente',
    date_validation_demande DATE,
    CONSTRAINT chk_statut_demande_joindre CHECK (statut_demande IN ('En attente', 'Acceptée', 'Refusée')),
    CONSTRAINT fk_demande_joindre_org_id_utilisateur FOREIGN KEY (id_utilisateur) REFERENCES utilisateur(id_utilisateur)
);

create table demande_ajout_org (
    id_utilisateur INT(11),
    siren_org INT(11),
    nom_org VARCHAR(255),
    siege_social VARCHAR(255),
    type_assos VARCHAR(255),
    date_creation_demande DATE DEFAULT current_timestamp,
    statut_demande VARCHAR(255) DEFAULT 'En attente',
    date_validation_demande DATE,
    CONSTRAINT chk_statut_demande_ajout_org CHECK (statut_demande IN ('En attente', 'Acceptée', 'Refusée')),
    CONSTRAINT fk_demande_ajout_org_id_utilisateur FOREIGN KEY (id_utilisateur) REFERENCES utilisateur(id_utilisateur)
);

create table demande_devenir_recruteur (
    id_candidat INT(11),
    id_organisation_cible INT(11),
    nom_organisation_cible VARCHAR(255),
    raison TEXT,
    date_creation_demande DATE DEFAULT current_timestamp,
    statut_demande VARCHAR(255) DEFAULT 'En attente',
    date_validation_demande DATE,
    CONSTRAINT chk_statut_demande_recruteur CHECK (statut_demande IN ('En attente', 'Acceptée', 'Refusée')),
    CONSTRAINT fk_id_candidat FOREIGN KEY (id_candidat) REFERENCES utilisateur(id_utilisateur)
);

create table demande_devenir_admin (
    id_utilisateur INT(11),
    date_creation_demande DATE DEFAULT current_timestamp,
    raison TEXT,
    statut_demande VARCHAR(255) DEFAULT 'En attente',
    date_validation_demande DATE,
    CONSTRAINT chk_statut_demande_admin CHECK (statut_demande IN ('En attente', 'Acceptée', 'Refusée')),
    CONSTRAINT fk_id_utilisateur FOREIGN KEY (id_utilisateur) REFERENCES utilisateur(id_utilisateur)
);

