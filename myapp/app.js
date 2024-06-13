var createError = require('http-errors');
var express = require('express');
var path = require('path');
var logger = require('morgan');
const cookieParser = require("cookie-parser");
var flash = require('connect-flash');

var indexRouter = require('./routes/index');
var connexionRouter = require('./routes/connexion');
var usersRouter = require('./routes/users');
var organisationRouter = require('./routes/organisation');
var offreDemploiRouter = require('./routes/offreDemploi');
var ficheDePosteRouter = require('./routes/ficheDePoste');
var candidatureRouter = require('./routes/candidature')
var demandeRouter = require('./routes/demande')
var session = require('./sessions');


var app = express();

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Gestion de la session
const session_expiration_time = 1000 * 60 * 60 * 24; // 24 heures
app.use(session.init());
app.use(flash());


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// cookie parser middleware
app.use(cookieParser());
app.use(express.static('./views'));

// check user before app.use (path, router)
app.all("*", function (req, res, next) {
  const nonSecurePaths = ["/connexion", "/inscription"];
  const candidatPaths = ["/users"]; //list des urls candidat
  if (nonSecurePaths.includes(req.path)) return next();
  //authenticate user

  if (candidatPaths.includes(req.path)) {
    if (session.isConnected(req.session, "Candidat")) 
    {
      return next();
    }  
    else 
    {
      res
        .status(403)
        .render("error", { message: " Unauthorized access", error: {} });
    }
  } else {
    if (session.isConnected(req.session)) return next();
    // not authenticated
    else res.redirect("/connexion");
  }
});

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
