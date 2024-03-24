# Modèle Logique de Données


## Héritage par classe mère

- Utilisateur(#id_utilisateur, email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, organisation=>Organisation, type_utilisateur:{Utilisateur, Administrateur, Recruteur, Candidat}) avec type_utilisateur, email, mot_de_passe NOT NULL

- Organisation(#siren, nom, siège_social, type_assos:[association, Eurl, Sarl, SASU]) avec nom NOT NULL

- OffreDemploi(#num, date_validité, indication, num_docs_req, etat:[non_publié, publié, expiré], recruteur=>Recruteur)

- FicheDePoste(#intitulé, #organisation=>Organisation, statut_poste:[cadre, ETAM], resp_hierarch, type_métier:[cybersecurité, IT], lieu_mission, rythme, fourchette_salaire, description)

- Candidature(#candidat=>Utilisateur, #offre_demploi=>OffreDemploi, date_candidature)

- PiècesJointes(#id_pièce_jointe, candidature_candidat=>Candidature(candidat), candidature_offreDemploi=>Candidature(offre_dempoi), chemin)

- GestionOffreDemploi(#recruteur=>Utilisateur, #num_offre_demploi=>OffreDemploi)

- Demande(#organisation=>Organisation,  #utilisateur=>Utilisateur, type_demande) avec type_demande NOT NULL


# Dépendances Fonctionnelles Elementaires et Normalisation Formelle pour une transformation par classe mère

- Utilisateur : id -> email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, organisation=>Organisation, t:{Utilisateur, Administrateur, Recruteur, Candidat}

- Organisation : siren -> nom, siège_social, type_assos:[association, Eurl, Sarl, SASU]

- OffreDemploi : num -> date_validité, indication, num_docs_req, etat:[non_publié, publié, expiré], recruteur=>Recruteur

- FicheDePoste : (intitulé, organisation) -> lieu_mission, rythme, fourchette_salaire, description, resp_hierarch, statut_poste:[cadre, ETAM], type_métier:[cybersecurité, IT] 

- Candidature : (candidat, offre_demploi) -> date_candidature

- PiècesJointes : id_pièce_jointe -> candidature_candidat=>Candidature(candidat), candidature_offreDemploi=>Candidature(offre_dempoi), chemin

- GestionOffreDemploi : Ø

- Demande : (id_demande, organisation, utilisateur) -> type_demande

La BDD est en 3NF 


## Justification de notre choix de modélisation
Nous avons choisi la stratégie de transformation par classe mère pour éviter la rédondance et éliminer les doublons