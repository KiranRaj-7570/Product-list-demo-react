const mongoose = require("mongoose");
module.exports = async () => {
try {
await mongoose.connect("mongodb://localhost:27017/productsDB");
console.log("MongoDB Connected");
} catch (err) {
console.error("DB Error:", err);
process.exit(1);
}
};