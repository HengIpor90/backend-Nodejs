import User from "../models/user.model.js";
const registerUser = () =>  async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // ១. ឆែកឈ្មោះ និងអ៊ីមែលស្ទួន
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: "ឈ្មោះ ឬ អ៊ីមែលនេះមានអ្នកប្រើរួចហើយ!" });
        }

        // ២. បង្កើត User ថ្មី
        const newUser = new User({
            username,
            email,
            password,
            profileImage: req.file ? req.file.path : null
        });

        await newUser.save();
        return res.status(201).json({ message: "ចុះឈ្មោះបានជោគជ័យ!" });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export default {
    registerUser
};