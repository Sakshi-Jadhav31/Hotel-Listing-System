const mongoose =require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,//if image does not exist
    image: { 
        type: String,
        default:"https://th.bing.com/th/id/R.31eb7fc0690c730775f9af270f8e7983?rik=KuguRdtRIxRjVg&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2f7%2fc%2f7%2f624165.jpg&ehk=ekLzKg27ujZHSZ4IilboRtSswc%2bQgnlKm3D14cRUWsc%3d&risl=&pid=ImgRaw&r=0",
        Set: (v) => v ==="" ? "https://th.bing.com/th/id/R.31eb7fc0690c730775f9af270f8e7983?rik=KuguRdtRIxRjVg&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2f7%2fc%2f7%2f624165.jpg&ehk=ekLzKg27ujZHSZ4IilboRtSswc%2bQgnlKm3D14cRUWsc%3d&risl=&pid=ImgRaw&r=0" :v,
    },

    price:Number,
    location: String,
    country: String,

    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing ){
    await Review.deleteMany({_id : {$in: listing.reviews}});
    }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;