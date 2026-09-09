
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
    rating:req.body.rating,
    createdBy: req.user._id
  })
    res.redirect("/allmovies")

});
router.get("/allmovies", async function(req, res, next) {

    const movies = await movieModel.find();

    res.render("allmovies", { movies: movies });
});
 
router.get("/movie/:id", async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id).populate("reviews.user");
   res.render("movie", {
    movie: movie,
    user: req.user
});


});
router.get("/movie/:id/edit", isLoggedIn,async function(req, res, next){
  const movie = await movieModel.findById(req.params.id);
   if (movie.createdBy.equals(req.user._id)) {
        res.render("editmovie", { movie: movie });
    } else {
        res.redirect("/allmovies");
    }
  
})

router.post("/movie/:id/edit", isLoggedIn,async function(req, res, next) {

    const movie = await movieModel.findById(req.params.id);

    if (movie.createdBy.equals(req.user._id)) {
        await movieModel.findByIdAndUpdate(req.params.id, {
            poster: req.body.poster,
            title: req.body.title,
            description: req.body.description,
            genre: req.body.genre,
            releaseYear: req.body.releaseYear,
            rating: req.body.rating
        });

        res.redirect("/movie/" + req.params.id);
    } else {
        res.redirect("/allmovies");
    }

});

router.post("/movie/:id/delete",isLoggedIn, async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id);

    if (movie.createdBy.equals(req.user._id)) {
        await movieModel.findByIdAndDelete(req.params.id);

        res.redirect("/allmovies");
    } else {
        res.redirect("/allmovies");
    }
});

router.post("/movie/:id/review", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.id);

    movie.reviews.push({
        user: req.user._id,
        rating: req.body.rating,
        comment: req.body.comment
    });

    await movie.save();

    res.redirect("/movie/" + req.params.id);
});
router.post("/movie/:movieId/review/:reviewId/edit", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.movieId);
    const review = movie.reviews.id(req.params.reviewId);

    if (review.user.equals(req.user._id)) {

        review.rating = req.body.rating;
        review.comment = req.body.comment;

        await movie.save();
    }

    res.redirect("/movie/" + req.params.movieId);
});



router.post("/movie/:movieId/review/:reviewId/delete", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.movieId);
    const review = movie.reviews.id(req.params.reviewId);

    if (review.user.equals(req.user._id)) {

        review.deleteOne();
        await movie.save();
    }

    res.redirect("/movie/" + req.params.movieId);
});
router.get("/movie/:movieId/review/:reviewId/edit", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.movieId);
    const review = movie.reviews.id(req.params.reviewId);

    if (review.user.equals(req.user._id)) {
        res.render("editreview", {
            movie: movie,
            review: review
        });
    } else {
        res.redirect("/movie/" + req.params.movieId);
    }
});
module.exports = router;