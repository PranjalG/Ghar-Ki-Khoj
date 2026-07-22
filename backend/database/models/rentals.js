const mongoose = require('mongoose');

const rentalsSchema = new mongoose.Schema({
    owner: {
        type: String
    },
    owner_contact: {
        type: Number
    },
    distance: {
        type: Number
    },
    bedroom_type: {
        type: String
    },
    type: {
        type: String
    },
    family_preference: {
        type: String
    },
    food_preference: {
        type: String
    },
    address: {
        type: String
    },
    city: {
        type: String
    },
    landmark: {
        type: String
    },
    expected_availability: {
        type: String
    },
    refree: {
        type: String
    },
    refree_contact: {
        type: Number
    },
    comments: {
        type: String
    },
    last_update: {
        type: String
    },
    rent: {
        type: Number
    },
    image_path: {
        type: String
    },
    created_by: {
        type: String
    }
});

const Rental = mongoose.model('Rental', rentalsSchema);

module.exports = Rental;