import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String, require: true
        },
        email: {
            type: String, require: true
        },
        bio: {
            type: String, require: true
        },
        location: {
            type: String
        },
        role: {
            type: String, require: true
        },
        verified: Boolean,
        avatar: {
            type: Array, require: true
        },
        followers: {
            type: String, require: true
        },
        followings: {
            type: String, require: true
        },
        posts: {
            type: String, require: true
        },
    },
    { timestamps: true }
);

const userModel = mongoose.model("User", userSchema);

export default userModel
