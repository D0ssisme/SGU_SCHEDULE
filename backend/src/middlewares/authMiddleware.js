import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protectedRoute = async (req, res, next) => {
    try {
        //lay token tu header

        const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Khong co token, truy cap bi tu choi' });
        }

    

        //xac thuc token 
        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        //tim user tu token
        

        //tra user ve req de su dung o controller
    } catch (error) {
        console.log("loi xac thuc jwt in middleware ", error);
        return res.status(401).json({ message: 'loi he thong' });
    }