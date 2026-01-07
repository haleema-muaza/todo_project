import mongoose from "mongoose";

const connectdb = async () => {
    try {
        let connect = await mongoose.connect(process.env.MONGO_URL)
        console.log("Database Connected")
    } catch (error) {
        console.log(error?.message);
    }
}

export default connectdb;