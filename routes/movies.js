const movieModel = require("../models/movie.js");
var express = require("express");
var router = express.Router();


router.get('/newmovie', function(req, res, next) {
  res.render('newmovie');
});



module.exports = router;