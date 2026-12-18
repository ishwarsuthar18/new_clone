import mongoose from "mongoose";

const captainSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true
        },
        email: {
            required: true,
            type: String,
            unique: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        socketId: {
            // required:false,
            type: string
        },
        status: {
            required: true,
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        },
        vehicle: {
            color: {
                type: String,

            },
            plate: {
                required: true,
                type: String,
                min: [3, "plate number must be at least 3 characters"],
                max: [8, "plate number must be at most 8 characters"],
                unique: true
            },
            capacity: {
                required: true,
                type: Number,
                min: [1, "capacity must be at least 1"],
                // max:[100,"capacity must be at most 100"]
            },
            vehicleType: {
                required: true,
                type: String,
                enum: ["car", "auto", "motorcycle", "tirri"]
            }
        },
        location: {
            lat: {
                type: number
            },
            log: {
                type: number
            }
        }


    }
)
const captainModel=mongoose.model("captain",captainSchema);
export default captainModel;