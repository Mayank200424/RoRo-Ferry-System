import mongoose from "mongoose";
import dotenv from "dotenv";
import Booking from "./Model/BookingSchema.js";
import Company from "./Model/CompnaySchema.js";
import connectDB from "./MongoDB/mongodb.js";

dotenv.config();

const debugRevenue = async () => {
    try {
        await connectDB();
        console.log("Connected to DB");

        const bookingCount = await Booking.countDocuments();
        console.log(`Total Bookings: ${bookingCount}`);

        const bookedCount = await Booking.countDocuments({ status: "Booked" });
        console.log(`Bookings with status 'Booked': ${bookedCount}`);

        if (bookedCount > 0) {
            const sample = await Booking.findOne({ status: "Booked" });
            console.log("Sample Booking:", JSON.stringify(sample, null, 2));
        }

        console.log("Running Aggregation...");
        const result = await Booking.aggregate([
            { $match: { status: "Booked" } },
            {
                $group: {
                    _id: "$companyId",
                    totalRevenue: { $sum: "$totalAmount" }
                }
            },
            { $sort: { totalRevenue: -1 } },
            { $limit: 1 },
            {
                $lookup: {
                    from: "companies",
                    localField: "_id",
                    foreignField: "_id",
                    as: "companyDetails"
                }
            },
            { $unwind: "$companyDetails" },
            {
                $project: {
                    _id: 0,
                    companyId: "$_id",
                    companyName: "$companyDetails.name",
                    companyEmail: "$companyDetails.email",
                    totalRevenue: 1,
                    logo: "$companyDetails.logo"
                }
            }
        ]);

        console.log("Aggregation Result:", JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Error:", error);
    } finally {
        mongoose.connection.close();
    }
};

debugRevenue();
