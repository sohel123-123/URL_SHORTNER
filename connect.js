const mongoose = require('mongoose');

function HandleMongoConncet(url) {
    mongoose.connect(url)
}

module.exports = {HandleMongoConncet}