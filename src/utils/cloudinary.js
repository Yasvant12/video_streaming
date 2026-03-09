import { v2 as cloudinary} from "cloudinary";
import fs from "fs"  // getting from node file system for read write all those things we can do

  cloudinary.config({ 
        cloud_name: process.env.CLOUDINARAY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    
const uploadOnCloudinary = async (localFilePath)=>{
    try {
        if(!localFilePath) return null;
      const response=await  cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto"
        })
        // file has been uploaded sucessfully
        console.log('file has been uploaded sucessfully',response.url)
        return response;
    } catch (error) {
        fs.unlinkSync(localFilePath) //remove the locally saved temporary file as the uploaded operation got failed
        return null
    }
}

export {uploadOnCloudinary}