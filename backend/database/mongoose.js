const mongoose = require('mongoose');

mongoose.promise = global.Promise;

mongoose.connect('mongodb://localhost:27017/rentals', {
    useNewUrlParser: true, useUnifiedTopology: true
})
    .then(() => {
        console.log("Database connected!");
    }).catch((error) => {
        console.log(error);
    });

module.exports = mongoose;
