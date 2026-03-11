import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true,
    },
    contactNumber: {
        type: String,
        required: true,
    },
    logo: {
        type: String,
        required: true,
    },
    isApproved: {
        type: Boolean, default: false
    },
    isRejected: { 
        type: Boolean, 
        default: false
    }
});

const Company = mongoose.model("Company", CompanySchema);

export default Company;
