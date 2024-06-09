var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var connexionRouter = require('./routes/connexion');
var usersRouter = require('./routes/users');
var organisationRouter = require('./routes/organisation');
var offreDemploiRouter = require('./routes/offreDemploi');
var ficheDePosteRouter = require('./routes/ficheDePoste');
var candidatureRouter = require('./routes/candidature')
var demandeRouter = require('./routes/demande')


var adminmonCompteAdminRouter = require('./routes/admin/monCompteAdmin');
var adminaccueilAdminRouter = require('./routes/admin/accueilAdmin');
var admingestionOrganisationsRouter = require('./routes/admin/gestionOrganisations');
var admingestionUtilisateursRouter = require('./routes/admin/gestionUtilisateurs');
var adminlisteDemandesAjoutOrgRouter = require('./routes/admin/listeDemandesAjoutOrg');
var adminlisteDemandesRejoindreOrgRouter = require('./routes/admin/listeDemandesRejoindreOrg');
var adminlisteOrganisationsRouter = require('./routes/admin/listeOrganisations');


var candidatmonCompteCandidatRouter = require('./routes/candidat/monCompteCandidat');
var candidataccueilCandidatRouter = require('./routes/candidat/accueilCandidat');
var candidatcandidatureAUneOffreRouter = require('./routes/candidat/candidatureAUneOffre');
var candidatdemandeRejoindreOrgRouter = require('./routes/candidat/demandeRejoindreOrg');
var candidatdetailOffreCandidatRouter = require('./routes/candidat/detailOffreCandidat');
var candidatdevenirRecruteurRouter = require('./routes/candidat/devenirRecruteur');
var candidatgestionDesCandidaturesCandidatRouter = require('./routes/candidat/gestionDesCandidaturesCandidat');
var candidatlisteOffresRouter = require('./routes/candidat/listeOffres');


var recruteurmonCompteRecruteurRouter = require('./routes/recruteur/monCompteRecruteur');
var recruteuraccueilRecruteurRouter = require('./routes/recruteur/accueilRecruteur');
var recruteurcreationFicheDePosteRouter = require('./routes/recruteur/creationFicheDePoste');
var recruteurCreationOffreRouter = require('./routes/recruteur/creationOffre');
var recruteurdemandeRejoindreOrgRouter = require('./routes/recruteur/demandeRejoindreOrg');
var recruteurdetailCandidatureRecruteurRouter = require('./routes/recruteur/detailCandidatureRecruteur');
var recruteurdetailOffreRecruteurRouter = require('./routes/recruteur/detailOffreRecruteur');
var recruteurgestionCandAUneOffreRouter = require('./routes/recruteur/gestionCandAUneOffre');
var recruteurgestionOffresRecruteurRouter = require('./routes/recruteur/gestionOffresRecruteur');
var recruteurgestionFichesDePosteRouter = require('./routes/recruteur/gestionFichesDePoste');
var recruteurconsulterPieceJointeRouter = require('./routes/recruteur/consulterPieceJointe');
var recruteurdetailFicheDePosteRouter = require('./routes/recruteur/detailFicheDePoste');

// var recruteurconsulterPieceJointeRouter = require('./routes/recruteur/consulterPieceJointe');



var app = express();

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static('./views'));

app.use('/', indexRouter);
app.use('/index', indexRouter);
app.use('/inscription', usersRouter);
app.use('/connexion', connexionRouter);
app.use('/users', usersRouter);
// app.use('/usersList', usersRouter);
app.use('/organisation', organisationRouter);
app.use('/offreDemploi', offreDemploiRouter);
app.use('/ficheDePoste', ficheDePosteRouter);
app.use('/candidature', candidatureRouter);
app.use('/demande', demandeRouter);


app.use('/admin/monCompteAdmin', adminmonCompteAdminRouter);
app.use('/admin/accueilAdmin', adminaccueilAdminRouter);
app.use('/admin/gestionOrganisations', admingestionOrganisationsRouter);
app.use('/admin/gestionUtilisateurs', admingestionUtilisateursRouter);
app.use('/admin/listeDemandesAjoutOrg', adminlisteDemandesAjoutOrgRouter);
app.use('/admin/listeDemandesRejoindreOrg', adminlisteDemandesRejoindreOrgRouter);
app.use('/admin/listeOrganisations', adminlisteOrganisationsRouter);


app.use('/candidat/monCompteCandidat', candidatmonCompteCandidatRouter);
app.use('/candidat/accueilCandidat', candidataccueilCandidatRouter);
app.use('/candidat/candidatureAUneOffre', candidatcandidatureAUneOffreRouter);
app.use('/candidat/demandeRejoindreOrg', candidatdemandeRejoindreOrgRouter);
app.use('/candidat/detailOffreCandidat', candidatdetailOffreCandidatRouter);
app.use('/candidat/devenirRecruteur', candidatdevenirRecruteurRouter);
app.use('/candidat/gestionDesCandidaturesCandidat', candidatgestionDesCandidaturesCandidatRouter);
app.use('/candidat/listeOffres', candidatlisteOffresRouter);


app.use('/recruteur/monCompteRecruteur', recruteurmonCompteRecruteurRouter);
app.use('/recruteur/accueilRecruteur', recruteuraccueilRecruteurRouter);
app.use('/recruteur/creationFicheDePoste', recruteurcreationFicheDePosteRouter);
app.use('/recruteur/creationOffre', recruteurCreationOffreRouter);
app.use('/recruteur/demandeAttrOrg', recruteurdemandeRejoindreOrgRouter);
app.use('/recruteur/detailCandidatureRecruteur', recruteurdetailCandidatureRecruteurRouter);
app.use('/recruteur/detailOffreRecruteur', recruteurdetailOffreRecruteurRouter);
app.use('/recruteur/gestionCandAUneOffre', recruteurgestionCandAUneOffreRouter);
app.use('/recruteur/gestionOffresRecruteur', recruteurgestionOffresRecruteurRouter);
app.use('/recruteur/gestionFichesDePoste', recruteurgestionFichesDePosteRouter);
app.use('/recruteur/detailFicheDePoste', recruteurdetailFicheDePosteRouter);
app.use('/recruteur/consulterPieceJointe', recruteurconsulterPieceJointeRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
