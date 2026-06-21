import mongoose from "mongoose";

async function connectDB(){
    try{
        const uri = process.env.MONGO_URI
        const conn = await mongoose.connect(uri)
        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {
        console.error('Error connecting to MongoDB:', error)
    }
}

export default connectDB