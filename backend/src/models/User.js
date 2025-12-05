import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true, // bat buoc phai co 
        unique: true, // khong duoc trung lap
        trim: true, // xoa khoang trang thua o dau va cuoi 
        lowercase: true, // chuyen thanh chu thuong
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    displayName: {
        type: String,
        trim: true,
    },
    avatarUrl: {
        type: String,
       
    },
    avatarId : {
        type: String,
    },
    bio : {
        type: String,
        maxlength: 200
    },
    phone :
    {
        type: String,
        sparse: true, // cho phep null nhung k duoc trung 
    }



}, 
{ 
    timestamps: true 
}
);

const User = mongoose.model("User", userSchema);
export default User;