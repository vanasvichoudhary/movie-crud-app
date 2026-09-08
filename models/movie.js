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
},
reviews: [
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        rating: Number,
        comment: String
    }
]
   
});
module.exports = mongoose.model("Movie", movieSchema);