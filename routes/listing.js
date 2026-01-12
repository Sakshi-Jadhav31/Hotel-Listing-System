const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");

const listingController = require("../controller/listings.js");

router.route("/")
.get(listingController.index)
.post(isLoggedIn,  validateListing, listingController.createListing);

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get( listingController.showListing)
.put(isLoggedIn, isOwner, validateListing, listingController.updatelisting)
.delete(isLoggedIn, isOwner, listingController.destroyListing);

//Index Route
// router.get("/", listingController.index);



//Show Route
//router.get("/:id", listingController.showListing);

//Create Route
//router.post("/", isLoggedIn,  validateListing, listingController.createListing);

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, listingController.renderEditForm);

//Update Route
//router.put("/:id",isLoggedIn, isOwner, validateListing, listingController.updatelisting);

//Delete Route
//router.delete("/:id", isLoggedIn, isOwner, listingController.destroyListing);

module.exports = router;