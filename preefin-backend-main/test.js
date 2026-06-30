const mongoose = require("mongoose");

// connect MongoDB
mongoose.connect("mongodb://localhost:27017/mydb")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log("Error:", err));