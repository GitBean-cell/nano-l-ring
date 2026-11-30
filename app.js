const express = require("express");

const app = express(); //idk

app.set("view engine", "ejs"); //idk
require("dotenv").config(); //idk
app.use(express.urlencoded({ extended: true })); //idk
app.use(express.static("public")); //gjør at express leter i public automatisk så du slipper å skrive public i banenavnet
app.use("/img", express.static("img"));



app.get("/", (req, res) => {
  res.render("index");
});


app.get("/IP", (req, res) => {
  res.render("IP");
});

app.get("/CMD", (req, res) => {
  res.render("CMD");
});


app.listen(process.env.PORT, () => {
  console.log(`listening on http://localhost:${process.env.PORT}`);
});

app.get("/SSH", (req, res) => {
  res.render("SSH");
});

app.get("/VM", (req, res) => {
  res.render("VM");
});



