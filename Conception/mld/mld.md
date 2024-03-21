# Modèle Logique de Données


## Héritage par classe mère

- Utilisateur(#id, email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, t:{Utilisateur, Administrateur, Recruteur, Candidat}) avec t, email, mot_de_passe NOT NULL

- Organisation(#id, siren, nom, siège_social, type_assos:[association, Eurl, Sarl, SASU]) avec siren NOT NULL

- OffreDemploi(#num, date_validité, indication, num_docs_req, etat:[non_publié, publié, expiré], recruteur=>Recruteur)

- FicheDePoste(#intitulé, statut_poste:[cadre, ETAM], resp_hierarch, type_métier:[cybersecurité, IT], lieu_mission, rythme, fourchette_salaire, description, #organisation=>Organisation)

- Candidature(#id, date_candidature, pièces_dossier)

- EstAttachee(#offre_emploi=>OffreDemploi, #fiche_poste=>FicheDePoste)

- Edite(#recruteur=>Recruteur, #offre_demploi=>OffreDemploi)

- Demande(#id, #organisation=> Organisation, #recruteur=> Recruteur, #utilisateur=>Utlisateur(t:Administrateur))


## Héritage par classes filles

- Recruteur(#id, #organisation=>Organisation, email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, admin=>Administrateur) avec email, mot_de_passe, nom, prénom NOT NULL

- Administrateur(#id, email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut) avec email, mot_de_passe, nom, prénom NOT NULL

- Candidat(#id, email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, recruteur=>Recruteur) avec email, mot_de_passe, nom, prénom NOT NULL

- Organisation(#id, siren, nom, siège_social, type_assos:[association, Eurl, Sarl, SASU]) avec siren UNIQUE, nom NOT NULL

- OffreDemploi(#num, date_validité, indication, num_docs_req, etat:[non_publié, publié, expiré])

- FicheDePoste(#intitulé, #organisation=>Organisation, statut_poste:[cadre, ETAM], resp_hierarch, type_métier:[cybersecurité, IT], lieu_mission, rythme, fourchette_salaire, description)

- Candidature(#id, #candidat=>Candidat, #offreDemploi=>OffreDemploi, date_candidature, pièces_dossier)

- EstAttachee(#offre_emploi=>OffreDemploi, #fiche_poste_int=>FicheDePoste(intitulé), #fiche_poste_org(organisation))

- Edite(#recruteur=>Recruteur, #offre_demploi=>OffreDemploi)

- Demande(#id, #organisation=> Organisation, #recruteur=> Recruteur, #admin=>Administrateur, type_demande:[demande_ajout_organisation, demande_joindre_organisation])



# Dépendances Fonctionnelles Elementaires et Normalisation Formelle

Administrateur : id -> email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut

Candidat : id -> email, mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, #recruteur=>Recruteur

Recruteur : (id, organisation) -> mot_de_passe, nom, prénom, num_téléphone, date_création_compte, statut, admin=>Administrateur

Organisation : id -> siren, nom, siège_social, type_assos:[association, Eurl, Sarl, SASU]

OffreDemploi : num -> date_validité, indication, num_docs_req, job_offer_state:[not_published, published, expired]

FicheDePoste : (intitulé, organisation) -> statut_poste:[cadre, ETAM], resp_hierarch, type_métier:[cybersecurité, IT], lieu_mission, rythme, fourchette_salaire, description

Candidature : (id, candidat, offreDemploi) -> date_candidature, pièces_dossier

EstAttachee : Ø

Edite : Ø

Demande : (id, organisation, recruiter, admin) -> type_demande:[demande_ajout_organisation, demande_joindre_organisation]

La normalisation est en 3NF