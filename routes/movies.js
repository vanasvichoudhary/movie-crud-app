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
 
router.get("/movie/:id", async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id)
    res.render("movie", { movie: movie });


});
router.get("/movie/:id/edit", async function(req, res, next){
  const movie = await movieModel.findById(req.params.id);
   res.render("editmovie", { movie: movie });
})

router.post("/movie/:id/edit", async function(req, res, next) {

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

router.post("/movie/:id/delete", async function(req, res, next) {
    await movieModel.findByIdAndDelete(req.params.id);
    res.redirect("/allmovies");
});

module.exports = router;