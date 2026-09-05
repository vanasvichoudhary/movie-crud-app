const mongoose = require("mongoose");
const movieSchema = mongoose.Schema( {
    poster: String,
    title: String,
    description: String,
    genre: String,
    releaseyear:Number,
    rating: Number,
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
}
   
});
module.exports = mongoose.model("Movie", movieSchema);