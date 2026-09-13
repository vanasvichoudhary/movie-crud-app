var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
    const errorMessage = req.flash("error");
  res.render('index', { title: 'Express',  errorMessage: errorMessage });
});

module.exports = router;
