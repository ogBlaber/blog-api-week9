const { optional, string, number } = require('joi');
const mongoose = require ('mongoose');

const articleSchema = new mongoose.Schema ({
    title: {
        type: String,
        required: true,
        minlength: 3,
    },

    subtitle: {
        type: String,
        required: true,
        minlength: 3,
    },

    part: {
        type: Number,
        min: 1,
        default: 1
    },

    content: {
        type: String,
        required: true,
        minlength: 20
    },

    author: {
        type: String,
        optional: true,
        default: "Guest Author",
    },

    description: {
        type: String,
        minlength: 5,
        required: true,
    }
},
{timestamps: true});

const ArticleModel = mongoose.model ("Article", articleSchema);

module.exports = ArticleModel;