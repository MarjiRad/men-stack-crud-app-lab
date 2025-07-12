// require package-------
const dotenv = require("dotenv"); 
// Loads the environment variables from .env file
dotenv.config(); 

//loading express--------
const express = require('express');


// Require Package(Dependencies) --------
const app = express();
const mongoose = require("mongoose"); 
const methodOverride = require("method-override"); 
const morgan = require("morgan");



// Connect to MongoDB using the connection string in the .env file-----
mongoose.connect(process.env.MONGODB_URI);
// log connection status to terminal on start-----
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// Import the Car model-----
const Car = require("./models/car.js");

//Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev")); 

//Get /
app.get("/", (req, res) => {
  res.render("index.ejs");
});

//GET /cars/new
app.get("/cars/new", (req, res) => {
  res.render("cars/new.ejs");
});

app.get("/cars/:carId/edit", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  console.log(foundCar);
  res.render("cars/edit.ejs", {car: foundCar});
});

//Get /carss/:carId (retrieves a car)
app.get("/cars/:carId", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  res.render("cars/show.ejs", { car: foundCar });
});

//Delete /cars/:carId
app.delete("/cars/:carId", async (req, res) => {
  await Car.findByIdAndDelete(req.params.carId);
  res.redirect("/cars");
});

//Put(update) /cars/:carId
app.put("/cars/:carId", async (req, res) => {
  
  if (!req.body.name || !req.body.description) {
    return res.send("Please fill out all required fields.");
  };

  await Car.findByIdAndUpdate(req.params.carId, req.body);

  res.redirect(`/cars/${req.params.carId}`);
});

//POST /cars
app.post("/cars", async (req, res) => {
  if (!req.body.name || !req.body.description) {
    return res.send("Please fill out all required fields.");
  };
  await Car.create(req.body);
  res.redirect("/cars");
});


//Get /cars
app.get("/cars", async (req, res) => {
  const allCars = await Car.find();
  // log the cars!
  console.log(allCars); 
  res.render("cars/index.ejs", {cars: allCars});
});;















//listen
app.listen(3000, () => {
  console.log('Listening on port 3000');
});