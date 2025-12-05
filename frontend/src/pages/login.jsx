//src/pages/login.jsx

import React, { useState } from "react";
import { LogIn, User, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { useNavigate } from 'react-router-dom';
// import background from "../assets/background.jpg"; // Uncomment khi dùng trong project
import background from "../assets/background.jpg";
import toast from "react-hot-toast";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // Placeholder cho background - thay bằng import thật

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Xóa tất cả toast đang hiển thị trước khi hiện toast mới
        toast.dismiss();

        if (!username || !password) {
            toast.error("Vui lòng điền đầy đủ thông tin!", {
                duration: 3000,
            });
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            if (username === "admin" && password === "123") {
                toast.success("Đăng nhập thành công!", {
                    duration: 3000,
                });
                setTimeout(() => {
                    navigate('/home');
                }, 500);
            } else {
                toast.error("Sai tên đăng nhập hoặc mật khẩu!", {
                    duration: 3000,
                });
                setIsLoading(false);
            }
        }, 1000);
    };
    return (
        <div className="min-h-screen flex overflow-hidden">
            {/* Bên trái - Form đăng nhập - 35% */}
            <div className="w-full lg:w-[35%] flex-shrink-0 flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative">
                {/* Animated background shapes */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                    <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
                </div>

                <div className="max-w-md w-full relative z-10 animate-fade-in">
                    {/* Logo và Tiêu đề */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg animate-float">
                            <Sparkles className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2 animate-slide-down">
                            SGU Schedule
                        </h2>
                        <p className="text-slate-600 text-sm animate-slide-down animation-delay-200">
                            Đăng nhập để quản lý thời khóa biểu của bạn
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 animate-slide-up animation-delay-300 hover:shadow-3xl transition-all duration-300">
                        <div className="space-y-5">
                            {/* Username Input */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Tên đăng nhập
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Nhập tên đăng nhập"
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 text-slate-800 placeholder-slate-400 hover:border-slate-300"
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Mật khẩu
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Nhập mật khẩu"
                                        className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 text-slate-800 placeholder-slate-400 hover:border-slate-300"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus-visible:outline-none active:opacity-70 transition-opacity"
                                        style={{ outline: 'none' }}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600 transition" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600 transition" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember & Forgot */}
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex items-center cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 text-blue-600 bg-slate-50 border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none focus-visible:outline-none cursor-pointer"
                                        style={{ outline: 'none' }}
                                    />
                                    <span className="ml-2 text-sm text-slate-600 group-hover:text-slate-800 transition">
                                        Ghi nhớ đăng nhập
                                    </span>
                                </label>
                                <button
                                    type="button"
                                    onClick={() => console.log('Forgot password')}
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium transition focus:outline-none focus-visible:outline-none active:opacity-70"
                                    style={{ outline: 'none' }}
                                >
                                    Quên mật khẩu?
                                </button>
                            </div>

                            {/* Login Button */}
                            <button
                                onClick={handleSubmit}
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3.5 rounded-xl font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 mt-6 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Đang xử lý...</span>
                                    </>
                                ) : (
                                    <>
                                        <LogIn className="w-5 h-5" />
                                        <span>Đăng nhập</span>
                                    </>
                                )}
                            </button>

                            {/* Divider */}
                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200"></div>
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-2 text-slate-500">Hoặc</span>
                                </div>
                            </div>

                            {/* Sign Up Link */}
                            <div className="text-center">
                                <p className="text-sm text-slate-600">
                                    Chưa có tài khoản?{" "}
                                    <button
                                        onClick={() => console.log('Register')}
                                        className="text-blue-600 hover:text-blue-700 font-semibold transition"
                                    >
                                        Đăng ký ngay
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs text-slate-500 mt-6 animate-fade-in animation-delay-500">
                        © From SGU with ❤️ Bac Ninh in my heart
                    </p>
                </div>
            </div>

            {/* Bên phải - Background Image - 65% */}
            <div
                className="hidden lg:flex lg:w-[65%] flex-shrink-0 items-center justify-center p-12 overflow-hidden relative bg-cover bg-center"
                style={{
                    backgroundImage: `url(${background})`,
                }}
            >
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-indigo-900/30 to-purple-900/40 backdrop-blur-[2px]"></div>

                {/* Floating elements */}
                <div className="relative z-10 text-center text-white animate-fade-in">
                    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-12 border border-white/20 shadow-2xl">
                        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
                            Chào mừng trở lại! 🎓
                        </h1>
                        <p className="text-xl text-white/90 mb-6">
                            Quản lý thời khóa biểu thông minh
                        </p>
                        <div className="flex justify-center gap-4 text-sm">
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                                ✨ Dễ dàng sử dụng
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                                🚀 Nhanh chóng
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                                🎯 Hiệu quả
                            </div>
                        </div>
                    </div>
                </div>

                {/* Animated particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping opacity-75"></div>
                    <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-white rounded-full animate-ping opacity-75 animation-delay-2000"></div>
                    <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-white rounded-full animate-ping opacity-75 animation-delay-4000"></div>
                </div>
            </div>
        </div>
    );
}