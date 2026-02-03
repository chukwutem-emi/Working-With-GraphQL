const path = require("path");
const fs = require("fs");


const clearImage = (filename) => {
    const fullPath = path.join(__dirname, "..", "images", filename);
    fs.unlink(fullPath, (err) => {
        console.log(err);
    })
};
exports.clearImage = clearImage;