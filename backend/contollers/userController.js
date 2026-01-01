import userModel from "../models/userModel.js";

export const createUser = async (req, res) => {

    try {
        const { username, email, bio, location, role, verified, followers, followings, posts } = req.body
        const imageUrls = req.files.map(img => img.path);

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const User = new userModel({
            username, email, bio, location, role, verified, followers, followings, posts,
            avatar: imageUrls
        })
        await User.save()

        return res.status(201).json({
            message: "User created successfully",
            user: User
        });


    } catch (error) {
        console.log("Error while creating user:", error);

    }


}

export const getAllUser = async (req, res) => {

    const users = await userModel.find()
    return res.json({ success: true, data: users })
}

export const deleteUserbyId = async (req, res) => {
    const userId = req.params.id;
    try {

        const deleteUser = await userModel.findByIdAndDelete(userId)
        if (!deleteUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully', user: deleteUser });


    } catch (error) {
        res.status(500).json({ message: 'Error deleting user', error: error.message });
    }

}
