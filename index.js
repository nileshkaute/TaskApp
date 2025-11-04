const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get("/", function (req, res) {
    fs.readdir("./files", function (err, files) {
        res.render("index", { files: files });
    });
});

app.get("/files/:filename", function (req, res) {
    fs.readFile(`./files/${req.params.filename}`, 'utf8', function (err, data) {
        res.render("read", { 
            filename: req.params.filename,
            content: data
        });
    });
});

app.get("/edit/:filename", function (req, res) {
    fs.readFile(`./files/${req.params.filename}`, 'utf8', function (err, data) {
        res.render("edit", { 
            filename: req.params.filename,
            content: data
        });
    });
});
app.post("/edit", function (req, res) {
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.Newtitle}`, function (err) {
        if (err) {
            console.error(err);
            return res.status(500).send("Error renaming file");
        }
        res.redirect("/");
    });
});

app.post("/create", function (req, res) {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function (err) {
        res.redirect("/");
    });
});

app.post("/edit/:filename", function (req, res) {
    fs.writeFile(`./files/${req.params.filename}`, req.body.details, function (err) {
        res.redirect("/files/" + req.params.filename);
    });
});

app.listen(3000, function () {
    console.log("it is running");
});
