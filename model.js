const mongoose = require("mongoose")
const {Schema} = mongoose

const characters = new Schema({
    chr: String,
    prompt:String
})

const chrModel = mongoose.model("Characters", characters)

module.exports = {
    chrModel
}