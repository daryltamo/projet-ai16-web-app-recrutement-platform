-- phpMyAdmin SQL Dump
-- version 5.1.0
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost
-- Généré le : jeu. 28 mars 2024 à 10:37
-- Version du serveur :  10.5.19-MariaDB-0+deb11u2
-- Version de PHP : 7.4.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `sr10p063`
--

-- --------------------------------------------------------

--
-- Structure de la table `candidature`
--

CREATE TABLE `candidature` (
  `candidat` int(11) NOT NULL,
  `offre_demploi` int(11) NOT NULL,
  `date_candidature` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `candidature`
--

INSERT INTO `candidature` (`candidat`, `offre_demploi`, `date_candidature`) VALUES
(1, 1, '2024-03-28'),
(4, 2, '2024-03-28');

-- --------------------------------------------------------

--
-- Structure de la table `demande`
--

CREATE TABLE `demande` (
  `id_demande` int(11) NOT NULL,
  `organisation` int(11) NOT NULL,
  `utilisateur` int(11) NOT NULL,
  `type_demande` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `demande`
--

INSERT INTO `demande` (`id_demande`, `organisation`, `utilisateur`, `type_demande`) VALUES
(1, 123456789, 1, 'demande_ajout_organisation'),
(2, 548796321, 4, 'demande_joindre_organisation');

-- --------------------------------------------------------

--
-- Structure de la table `ficheDePoste`
--

CREATE TABLE `ficheDePoste` (
  `intitule` varchar(128) NOT NULL,
  `organisation` int(11) NOT NULL,
  `statut_poste` varchar(255) NOT NULL,
  `resp_hierarch` varchar(255) NOT NULL,
  `type_metier` varchar(255) DEFAULT NULL,
  `lieu_mission` varchar(255) NOT NULL,
  `rythme` varchar(255) NOT NULL,
  `fourchette_salaire` varchar(128) DEFAULT NULL,
  `description` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `ficheDePoste`
--

INSERT INTO `ficheDePoste` (`intitule`, `organisation`, `statut_poste`, `resp_hierarch`, `type_metier`, `lieu_mission`, `rythme`, `fourchette_salaire`, `description`) VALUES
('Intitulé Fiche de Poste', 123456789, 'cadre', 'Responsable Hiérarchique', 'cybersecurité', 'Lieu Mission', 'Rythme', '1000-2000', 'Description'),
('Intitulé pour une poste chez Nom Organisation', 123456789, 'dev junior', 'Chef de projet', 'DevOps', 'Paris', '40h/semaine et 2 jours de télétravail', '40000 - 45000 euros', 'Maîtrise de plusieurs langages de programmation notamment c++, python, sql.'),
('Intitulé pour une poste chez SATCOM', 548796321, 'cadre', 'manager', 'développeur', 'Compiègne', '40h/semaine et 2 jours de télétravail', '35000 - 40000 euros', 'Maîtrise de plusieurs langages de programmation notamment c++, python, sql.');

-- --------------------------------------------------------

--
-- Structure de la table `gestionOffreDemploi`
--

CREATE TABLE `gestionOffreDemploi` (
  `recruteur` int(11) NOT NULL,
  `num_offre_demploi` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `gestionOffreDemploi`
--

INSERT INTO `gestionOffreDemploi` (`recruteur`, `num_offre_demploi`) VALUES
(1, 1),
(2, 2),
(2, 3);

-- --------------------------------------------------------

--
-- Structure de la table `offreDemploi`
--

CREATE TABLE `offreDemploi` (
  `num` int(11) NOT NULL,
  `date_validite` date NOT NULL,
  `indication` text NOT NULL,
  `num_docs_req` int(11) NOT NULL,
  `etat` varchar(255) NOT NULL,
  `recruteur` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `offreDemploi`
--

INSERT INTO `offreDemploi` (`num`, `date_validite`, `indication`, `num_docs_req`, `etat`, `recruteur`) VALUES
(1, '2024-05-30', 'Indication Offre', 3, 'non_publié', 1),
(2, '2024-03-31', 'Indication SATCOM', 6, 'Publié', 2),
(3, '2024-04-30', 'Indication 3', 5, 'Publié', 2);

-- --------------------------------------------------------

--
-- Structure de la table `organisation`
--

CREATE TABLE `organisation` (
  `siren` int(11) NOT NULL,
  `nom` varchar(256) NOT NULL,
  `siege_social` varchar(256) DEFAULT NULL,
  `type_assos` varchar(128) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `organisation`
--

INSERT INTO `organisation` (`siren`, `nom`, `siege_social`, `type_assos`) VALUES
(123456789, 'Nom Organisation', 'Siège Social', 'association'),
(548796321, 'SATCOM', 'Brétagne', 'Sarl');

-- --------------------------------------------------------

--
-- Structure de la table `piecesJointes`
--

CREATE TABLE `piecesJointes` (
  `id-piece_jointe` int(11) NOT NULL,
  `candidature_candidat` int(11) NOT NULL,
  `candidature_offre_demploi` int(11) NOT NULL,
  `chemin` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `piecesJointes`
--

INSERT INTO `piecesJointes` (`id-piece_jointe`, `candidature_candidat`, `candidature_offre_demploi`, `chemin`) VALUES
(1, 1, 1, '/chemin/vers/le/fichier'),
(2, 4, 2, '/cours/dossiers');

-- --------------------------------------------------------

--
-- Structure de la table `utilisateur`
--

CREATE TABLE `utilisateur` (
  `id_utilisateur` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `mot_de_passe` varchar(255) NOT NULL,
  `nom` varchar(255) NOT NULL,
  `prenom` varchar(255) NOT NULL,
  `num_telephone` int(11) DEFAULT NULL,
  `date_creation_compte` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `statut` tinyint(1) DEFAULT NULL,
  `organisation` int(11) NOT NULL,
  `type_utilisateur` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `utilisateur`
--

INSERT INTO `utilisateur` (`id_utilisateur`, `email`, `mot_de_passe`, `nom`, `prenom`, `num_telephone`, `date_creation_compte`, `statut`, `organisation`, `type_utilisateur`) VALUES
(1, 'email_user@example.com', 'password', 'Nom Utilisateur', 'Prénom Utilisateur', 123456789, '2024-03-28 08:49:52', 1, 123456789, 'Candidat'),
(2, 'victormoise@gmail.com', 'mkderjhr', 'Victor', 'Moise', 45897821, '2024-03-28 09:23:03', 1, 548796321, 'Recruteur'),
(3, 'samuelquentin@gmail.com', 'cvrteuruh', 'Samuel', 'Quentin', 412578, '2024-03-28 09:23:03', 1, 123456789, 'Administrateur'),
(4, 'simonejulien@gmail.com', 'bcheyruijhds', 'Simone', 'Julien', 1458796, '2024-03-28 09:33:09', 1, 548796321, 'Candidat');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `candidature`
--
ALTER TABLE `candidature`
  ADD UNIQUE KEY `cand_candidat` (`candidat`),
  ADD UNIQUE KEY `cand_offreDemploi` (`offre_demploi`),
  ADD KEY `candidat` (`candidat`),
  ADD KEY `offre_demploi` (`offre_demploi`);

--
-- Index pour la table `demande`
--
ALTER TABLE `demande`
  ADD PRIMARY KEY (`id_demande`),
  ADD KEY `organisation` (`organisation`),
  ADD KEY `utilisateur` (`utilisateur`);

--
-- Index pour la table `ficheDePoste`
--
ALTER TABLE `ficheDePoste`
  ADD PRIMARY KEY (`intitule`,`organisation`),
  ADD KEY `organisation` (`organisation`);

--
-- Index pour la table `gestionOffreDemploi`
--
ALTER TABLE `gestionOffreDemploi`
  ADD PRIMARY KEY (`recruteur`,`num_offre_demploi`),
  ADD KEY `num_offre_demploi` (`num_offre_demploi`);

--
-- Index pour la table `offreDemploi`
--
ALTER TABLE `offreDemploi`
  ADD PRIMARY KEY (`num`),
  ADD KEY `recruteur` (`recruteur`);

--
-- Index pour la table `organisation`
--
ALTER TABLE `organisation`
  ADD PRIMARY KEY (`siren`);

--
-- Index pour la table `piecesJointes`
--
ALTER TABLE `piecesJointes`
  ADD PRIMARY KEY (`id-piece_jointe`),
  ADD KEY `candidature_candidat` (`candidature_candidat`),
  ADD KEY `candidature_offre_demploi` (`candidature_offre_demploi`);

--
-- Index pour la table `utilisateur`
--
ALTER TABLE `utilisateur`
  ADD PRIMARY KEY (`id_utilisateur`),
  ADD UNIQUE KEY `email_utilisateur` (`email`),
  ADD UNIQUE KEY `mdp_utilisateur` (`mot_de_passe`),
  ADD KEY `organisation` (`organisation`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `demande`
--
ALTER TABLE `demande`
  MODIFY `id_demande` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `piecesJointes`
--
ALTER TABLE `piecesJointes`
  MODIFY `id-piece_jointe` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `utilisateur`
--
ALTER TABLE `utilisateur`
  MODIFY `id_utilisateur` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `candidature`
--
ALTER TABLE `candidature`
  ADD CONSTRAINT `candidature_ibfk_1` FOREIGN KEY (`candidat`) REFERENCES `utilisateur` (`id_utilisateur`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `candidature_ibfk_2` FOREIGN KEY (`offre_demploi`) REFERENCES `offreDemploi` (`num`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `demande`
--
ALTER TABLE `demande`
  ADD CONSTRAINT `demande_ibfk_1` FOREIGN KEY (`organisation`) REFERENCES `organisation` (`siren`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `demande_ibfk_2` FOREIGN KEY (`utilisateur`) REFERENCES `utilisateur` (`id_utilisateur`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `ficheDePoste`
--
ALTER TABLE `ficheDePoste`
  ADD CONSTRAINT `ficheDePoste_ibfk_1` FOREIGN KEY (`organisation`) REFERENCES `organisation` (`siren`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `gestionOffreDemploi`
--
ALTER TABLE `gestionOffreDemploi`
  ADD CONSTRAINT `gestionOffreDemploi_ibfk_1` FOREIGN KEY (`recruteur`) REFERENCES `utilisateur` (`id_utilisateur`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `gestionOffreDemploi_ibfk_2` FOREIGN KEY (`num_offre_demploi`) REFERENCES `offreDemploi` (`num`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `offreDemploi`
--
ALTER TABLE `offreDemploi`
  ADD CONSTRAINT `offreDemploi_ibfk_1` FOREIGN KEY (`recruteur`) REFERENCES `utilisateur` (`id_utilisateur`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `piecesJointes`
--
ALTER TABLE `piecesJointes`
  ADD CONSTRAINT `piecesJointes_ibfk_1` FOREIGN KEY (`candidature_candidat`) REFERENCES `candidature` (`candidat`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `piecesJointes_ibfk_2` FOREIGN KEY (`candidature_offre_demploi`) REFERENCES `candidature` (`offre_demploi`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `utilisateur`
--
ALTER TABLE `utilisateur`
  ADD CONSTRAINT `utilisateur_ibfk_1` FOREIGN KEY (`organisation`) REFERENCES `organisation` (`siren`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
