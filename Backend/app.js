import express from "express";
import {nanoid} from "nanoid";
import dotenv from "dotenv";
import connectDB from "./src/config/mongo.config.js";
import short_url from "./src/routes/shortUrl.route.js";
import { redirectFromShortUrl } from "./src/controller/shortUrl.controller.js";
import { errorHandler } from "./src/utils/errorHandler.js";
import cors from "cors"

dotenv.config("./.env");

const app = express()
app.use(cors())

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/create", short_url)

app.use("/:id", redirectFromShortUrl)

app.use(errorHandler)

connectDB()
  .then(() => {
    app.listen(5000, () => {
      console.log("✅ MongoDB connected");
      console.log("🚀 Server is running on port 5000");
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err);
  });







// error handlers level - app level, services and dao level, controller level