import User from '../models/User.js';

export const getUserProfile = async (req, res) => {
    try {
        return res.status(200).json({ message: 'User profile fetched successfully' });
    }
    catch (error) {
        console.error('Error fetching user profile:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
