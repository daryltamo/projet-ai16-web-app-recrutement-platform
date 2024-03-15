# Modéle Logique de Données
- Candidate(#email, #password, name, surname, phone_number, date_creation_account, status:[active, non_active], recruiter => Recruiter) avec recruiter non null
- Administrator(#email, #password, name, surname, phone_number, date_creation_account, status:[active, non_active])
- Recruiter(#email, #password, name, surname, phone_number, date_creation_account, status:[active, non_active], administrator => Administrator) avec administrator non null
- Organisation(#siren, name, registered_office, assos_type:[association, Eurl, Sarl, SASU])
- JobOffer(#num, validity_date, indication, num_docs_req, job_offer_state:[not_published, published, expired])
- JobDescrip(#title, job_status:[manager, supervisor], line_manager, job_type:[cybersecurity, IT], location, pace, salary_range, description)
- Application(application_date, docs_in_file)
- AppliesFor(#email=>Candidate(email), #password=>Candidate(password), #num=>JobOffer(num))
- IsAttachedTo(#num=>JobOffer, #title=>JobDescrip)
- Publishes(#email=>Recruiter(email), #passwoord=>Recruiter(password), #num=>JobOffer) 
- Has(#email=>Candidate(email), #password=>Candidate(password), #id=>Application)

# Domaines Fonctionnels Elementaires et Normalisation Formelle
