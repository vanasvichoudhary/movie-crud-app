var express = require('express');
const { default: mongoose } = require('mongoose');
var router = express.Router();
const userModel = require("../models/user.js");
const passport = require("passport");

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get("/signup", function(req, res, next){
 
    res.render("signup");

})

router.post("/signup", function(req, res, next) {

    const userdata = new userModel({
        username: req.body.username,
        email: req.body.email
    });

    userModel.register(userdata, req.body.password)
        .then(function(registeredUser) {
            passport.authenticate("local")(req, res, function() {
                res.redirect("/allmovies");
            });
        })
        .catch(next);
});

// router.get("/signup", function(req,res,next){
//   const user = userModel.create({
//     username: req.body.username,
//     email: req.body.email,
//     password: req.body.password
//   })
//   res.redirect("/login")
// })
router.get("/login", function(req, res) {
    res.render("login");
});

router.post("/login",
    passport.authenticate("local", {
        successRedirect: "/allmovies",
        failureRedirect: "/login"
    })
);


router.get("/logout", function(req, res, next) {
    req.logout(function(err) {
        if (err) return next(err);

        res.redirect("/");
    });
});


module.exports = router;
