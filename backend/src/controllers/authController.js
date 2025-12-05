import bycrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Session from '../models/session.js';
import crypto from 'crypto';

import dotenv from 'dotenv';
import path from 'path';
dotenv.config();
//logout 
export const signout = async (req, res) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (refreshToken) {
            //xoa session
            await Session.findOneAndDelete({ refreshToken });
        }

        //xoa cookie
        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/'
        });
        return res.status(200).json({ message: 'dang xuat thanh cong ' });
    } catch (error) {
        console.log("loi khi dang xuat ", error);
        res.status(500).json({ message: 'loi he thong ' });
    }
};




//login

export const signin = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'khong the thieu username or password' });
        }
        //check username exits
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'username khong ton tai hoac mat khau khong chinh xac ' });
        }
        //check password
        const isPasswordCorrect = await bycrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'username khong ton tai hoac mat khau khong chinh xac ' });
        }

        await Session.deleteMany({ userId: user._id });
        //tao token
        const accessToken = jwt.sign(
            {
                userId: user._id,
                username: user.username
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );

        //refresh token

        const refreshToken = crypto.randomBytes(64).toString('hex');

        //session luu refresh token

        await Session.create({
            userId: user._id,
            refreshToken: refreshToken,
            expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 7 ngay
        });

        //tra ve client qua cookie 
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            maxAge: 14 * 24 * 60 * 60 * 1000 //7 ngay
        });


        return res.status(200).json({
            message: `user ${user.displayName} dang nhap thanh cong `,
            accessToken,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                displayName: user.displayName,
            }


        });

    }
    catch (error) {
        console.log("loi khi dang nhap ", error);
        res.status(500).json({ message: 'loi he thong ' });
    }
};




//register

export const signup = async (req, res) => {
    try {
        const { username, email, password, fistName, lastName } = req.body;
        if (!username || !email || !password || !fistName || !lastName) {
            return res.status(400).json({ message: 'khong the thieu username or email or password or fistName or lastName' });

        }
        //check username exits
        const checkexitsUsername = await User.findOne({ username });
        if (checkexitsUsername) {
            return res.status(400).json({ message: 'username da ton tai' });
        }

        //hash password
        const hassedPassword = await bycrypt.hash(password, 10); // salt =10 (so lan ma hash duoc thuc hien 2^10 = 1024 lan)
        //create user
        const newUser = new User({
            username,
            email,
            password: hassedPassword,
            displayName: `${fistName} ${lastName}`,
        });
        await newUser.save();
        return res.status(201).json({ message: 'Tao tai khoan thanh cong' });


    } catch (error) {
        console.log("loi khi dang ky ", error);
        res.status(500).json({ message: 'loi he thong ' });
    }
};
