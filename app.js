const express = require("express");
const app = express();

app.set("view engine", "ejs");

const wordsRoute = require("./routes/words");

app.use("/words", wordsRoute);

app.get("/", (req, res) => {
    res.send("Word Project Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});