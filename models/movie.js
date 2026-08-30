const mongoose = require("mongoose");
const movieSchema = mongoose.Schema( {
    poster: String,
    title: String,
    description: String,
    genre: String,
    releaseyear:Number,
    rating: Number
   
});
module.exports = mongoose.model("Movie", movieSchema);