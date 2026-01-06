import mongoose from "mongoose";


const CustomerSchema = new mongoose.Schema({
    customer_id: Number,
    name: String,
    email: String,
})


export const Customer = mongoose.models.Customer || mongoose.model("Customer", CustomerSchema)