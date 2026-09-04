
const movieModel = require("../models/movie.js");
var express = require("express");
const isLoggedIn = require("../middleware/auth");
var router = express.Router();


router.get('/newmovie',isLoggedIn, function(req, res, next) {
  res.render('newmovie');
});

router.post("/newmovie",isLoggedIn, async function(req, res, next) {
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
router.get("/allmovies", isLoggedIn,async function(req, res, next) {

    const movies = await movieModel.find();

    res.render("allmovies", { movies: movies });
});
 
router.get("/movie/:id",isLoggedIn, async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id)
    res.render("movie", { movie: movie });


});
router.get("/movie/:id/edit", isLoggedIn,async function(req, res, next){
  const movie = await movieModel.findById(req.params.id);
   res.render("editmovie", { movie: movie });
})

router.post("/movie/:id/edit", isLoggedIn,async function(req, res, next) {

    await movieModel.findByIdAndUpdate(req.params.id, {
        poster: req.body.poster,
        title: req.body.title,
        description: req.body.description,
        genre: req.body.genre,
        releaseYear: req.body.releaseYear,
        rating: req.body.rating
    });

    res.redirect("/movie/" + req.params.id);

});

router.post("/movie/:id/delete",isLoggedIn, async function(req, res, next) {
    await movieModel.findByIdAndDelete(req.params.id);
    res.redirect("/allmovies");
});

module.exports = router;