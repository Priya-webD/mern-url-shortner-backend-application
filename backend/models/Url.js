//basically in this file we want to degine 
//what king od properties would our url have 
//so that we can convert it into a QR easily 
import mongoose from "mongoose";

const urlSchema = new  mongoose.Schema({
    originalUrl: {
        type: String,
        required: true
  }, shortId: {
    type: String,
    required: true, 
    unique: true
  }, clicks: {
    //keep track of how many times our url has been clicked 
    type: Number,
    default: 0
  }
},{timestamps: true});
export default mongoose.model("Url", urlSchema);