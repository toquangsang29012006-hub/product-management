const mongoose = require("mongoose");

module.exports.connect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Success Connect");
    } catch (error) {
        console.log("Error Connect!!");
    }
}