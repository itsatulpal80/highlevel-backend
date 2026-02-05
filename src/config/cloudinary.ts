import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  secure: true, // uses CLOUDINARY_URL
});

export default cloudinary;
