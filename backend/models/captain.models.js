import mongoose from "mongoose";
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt";

const captainSchema = new mongoose.Schema(
    {
        fullname: {
            // type: String,
            // required: true
            firstname: {
                type: String,
                required: true,
                minlength: [3, 'Firstname must be at least 3 characters long']
            },
            lastname: {
                type: String,
                minlength: [3, 'Lastname must be at least 3 characters long']
            }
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
            type: String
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
                type: Number
            },
            log: {
                type: Number
            }
        }


    }
);

captainSchema.methods.generateAuthToken = async function () {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET_KEY, { expiresIn: "24h" });
    return token;
}

captainSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

captainSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);
}

const captainModel = mongoose.model("captain", captainSchema);
export default captainModel;