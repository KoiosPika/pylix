import mongoose from "mongoose";

// Connect to MongoDB using Mongoose
export async function connectMongo(uri: string) {
    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {})
}

// Check if MongoDB connection is ready
export function mongoReady(){
    return mongoose.connection.readyState === 1;
}