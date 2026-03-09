import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URI}/${DB_NAME}`
        );

        console.log(
            "MongoDB connected !! DB Host:",
            connectionInstance.connection.host
        );

        return connectionInstance;
    } catch (error) {
        console.log("MongoDB connect error", error);
        throw error;
    }
};

export default connectDB;