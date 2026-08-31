const movie = require("../models/movie.js");
const movieModel = require("../models/movie.js");
var express = require("express");
var router = express.Router();


router.get('/newmovie', function(req, res, next) {
  res.render('newmovie');
});

router.post("/newmovie", async function(req, res, next) {
 await movieModel.create({
poster: req.body.poster,
    title:req.body.title,
    description: req.body.description,
    genre: req.body.genre,
    releaseyear:req.body.releaseYear,
    rating:req.body.rating
  })
    res.redirect("/allmovies")

});
router.get("/allmovies", async function(req, res, next) {

    const movies = await movieModel.find();

    res.render("allmovies", { movies: movies });
});

module.exports = router;