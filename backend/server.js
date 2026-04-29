import express from "express";
//to access the variables from .env file 
import dotenv from "dotenv";
import cors from "cors"; //to allow cross-origin requests from frontend
//import mongoose to connect to mongodb database
import mongoose from "mongoose";
import urlRoutes from "./routes/url.js"; //importing the url routes


dotenv.config(); //load env variables from .env file

const app = express(); 
app.use(cors({
  origin: function(origin, callback) {
    const allowed = [
      process.env.FRONTEND_URL,
      'http://localhost:5173',
      'http://localhost:5174'
    ];
    if (!origin || allowed.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ["GET", "POST"]
}));

//adding a middleware to parse incoming json data in request body
app.use(express.json()); //to parse incoming json data in request body


//basic home url route 
//get the request and response objects 
app.use("/", urlRoutes); //use the url routes for all the routes starting with "/"

//connect to mongodb database using mongoose
mongoose
    .connect(process.env.MONGO_URI)
    //we want to show if connection succeed 
    .then(() => {
        console.log("Connected to MongoDB");
        //start the server after successful connection to database
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);       
});
