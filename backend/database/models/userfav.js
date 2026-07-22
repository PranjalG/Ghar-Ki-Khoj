const mongoose = require('mongoose');
const userfavSchema = new mongoose.Schema({
    user_email: {
        type: String,
        required: true
    },
    favourite_rentals: {
        type: Array,
        required: true
    },
    parameters: {
        type: JSON
    }
});

const Userfav = mongoose.model('User', userfavSchema);

module.exports = Userfav;