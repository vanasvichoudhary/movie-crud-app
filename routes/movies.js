
const movieModel = require("../models/movie.js");
var express = require("express");
const isLoggedIn = require("../middleware/auth");
var router = express.Router();


router.get('/newmovie',isLoggedIn, function(req, res, next) {
  res.render('newmovie');
});

router.post("/newmovie",isLoggedIn, async function(req, res, next) {
    const title = req.body.title.trim().toLowerCase();
      const movie = await movieModel.findOne({
    title: title,
    releaseyear: req.body.releaseYear
  });

  if (movie) {
      req.flash("error", "Movie already exists");
    return res.redirect("/allmovies");
  }

 await movieModel.create({
poster: req.body.poster,
    title:title,
    description: req.body.description,
    genre: req.body.genre,
    releaseyear:req.body.releaseYear,
    rating:req.body.rating,
    createdBy: req.user._id
  })
  req.flash("success", "Movie added successfully");
    res.redirect("/allmovies")

});
router.get("/allmovies", async function(req, res, next) {
     const movies = await movieModel.find();
     const errorMessage = req.flash("error");

      const message = req.flash("success");

    res.render("allmovies", {
        movies: movies,message: message, errorMessage:errorMessage
    });
    
});
 
router.get("/movie/:id", async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id).populate("reviews.user");
     const message = req.flash("success");
       const errorMessage = req.flash("error");
       let averageRating = 0;

    if (movie.reviews.length > 0) {
        let totalRating = movie.reviews.reduce(function(total, review) {
            return total + Number(review.rating);
        }, 0);

        averageRating = (totalRating / movie.reviews.length).toFixed(1);
    }


    res.render("movie", {
        movie: movie,
        user: req.user,
        message: message,
         errorMessage: errorMessage,
         
        averageRating: averageRating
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
         req.flash("success", "Movie updated successfully");
        res.redirect("/movie/" + req.params.id);
    } else {
        res.redirect("/allmovies");
    }

});

router.post("/movie/:id/delete",isLoggedIn, async function(req, res, next) {
    const movie = await movieModel.findById(req.params.id);

    if (movie.createdBy.equals(req.user._id)) {
        await movieModel.findByIdAndDelete(req.params.id);
         req.flash("success", "Movie deleted successfully");

        res.redirect("/allmovies");
    } else {
        res.redirect("/allmovies");
    }
});

router.post("/movie/:id/review", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.id);

     if (!req.body.rating || req.body.rating < 1 || req.body.rating > 5) {
        req.flash("error", "Rating must be between 1 and 5");
        return res.redirect("/movie/" + req.params.id);
    }
    console.log("COMMENT:", JSON.stringify(req.body.comment));

    if (!req.body.comment || req.body.comment.trim() === "") {
        req.flash("error", "Comment cannot be empty");
        return res.redirect("/movie/" + req.params.id);
    }

    movie.reviews.push({
        user: req.user._id,
        rating: req.body.rating,
        comment: req.body.comment.trim()
    });


    await movie.save();
      req.flash("success", "Review added successfully");

    res.redirect("/movie/" + req.params.id);
});


router.post("/movie/:movieId/review/:reviewId/edit", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.movieId);
    const review = movie.reviews.id(req.params.reviewId);

    if (review.user.equals(req.user._id)) {

        review.rating = req.body.rating;
        review.comment = req.body.comment;

        await movie.save();

        req.flash("success", "Review updated successfully");

    }

    res.redirect("/movie/" + req.params.movieId);
});



router.post("/movie/:movieId/review/:reviewId/delete", isLoggedIn, async function(req, res) {

    const movie = await movieModel.findById(req.params.movieId);
    const review = movie.reviews.id(req.params.reviewId);

    if (review.user.equals(req.user._id)) {

        review.deleteOne();
        await movie.save();
          req.flash("success", "Review deleted successfully");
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
router.get("/search", async function(req, res) {

    const search = req.query.search;
    const genre = req.query.genre;
     const year = req.query.year;
     const rating = req.query.rating;

    const filter = {};

    if (search) {
        filter.title = { $regex: search, $options: "i" };
    }

    if (genre) {
        filter.genre = { $regex: genre, $options: "i" };
    }
    if (year) {
    filter.releaseyear = year;

}
  if (rating) {
        filter.rating = { $gte: Number(rating) };
    }


    const movies = await movieModel.find(filter);

    res.json(movies);
});
module.exports = router;