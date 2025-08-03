'use client';

import { useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { showSuccessToast } from '@/utils/toast';

export default function SignIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('');
    const router = useRouter();

    const directToDashboard = () => router.push('dashboard');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await axios.post('https://be-educonnect.naraspace.my.id/auth/login', { email, password });
            Cookies.set('token', res.data.result.token);
            localStorage.setItem('name', res.data.result.name);
            localStorage.setItem('email', res.data.result.email);

            showSuccessToast("Login Success", directToDashboard)

        } catch (err: any) {
            setError(err.response?.data.message || 'Login gagal');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left side - Form */}
            <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                            <span className="text-white font-bold text-sm">E</span>
                        </div>
                        <span className="text-xl font-semibold text-gray-800">EduConnect</span>
                    </div>

                    {/* Welcome text */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900">Welcome to EduConnect</h1>
                        <p className="text-gray-600">Sign into your account</p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form className="space-y-6" onSubmit={handleLogin}>
                        {/* Email Input with Floating Label */}
                        <div className="relative">
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="peer w-full px-3 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder-transparent"
                                placeholder="E-mail"
                                required
                            />
                            <label
                                htmlFor="email"
                                className="absolute left-3 -top-2.5 bg-white px-1 text-sm text-gray-600 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:left-3 peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                            >
                                E-mail
                            </label>
                        </div>

                        {/* Password Input with Floating Label */}
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="peer w-full px-3 py-3 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 placeholder-transparent"
                                placeholder="Password"
                                required
                            />
                            <label
                                htmlFor="password"
                                className="absolute left-3 -top-2.5 bg-white px-1 text-sm text-gray-600 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-placeholder-shown:left-3 peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                            >
                                Password
                            </label>
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition duration-200"
                            disabled={isLoading}
                        >
                            {isLoading ? "Process..." : "Sign in"}

                        </button>
                    </form>

                    {/* Forgot password */}
                    <div className="text-center">
                        <a href="#" className="text-sm text-blue-500 hover:underline">
                            Forgot password?
                        </a>
                    </div>
                </div>
            </div>

            {/* Right side - Illustration */}
            <div className="hidden md:block md:w-1/2 relative bg-gradient-to-br from-blue-400 via-purple-500 to-purple-600">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="relative w-full h-full max-w-lg max-h-96">
                        {/* 3D Isometric Illustration */}
                        <div className="relative w-full h-full">
                            {/* Platform base */}
                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-80 h-40 bg-gradient-to-r from-blue-300 to-blue-400 rounded-lg shadow-2xl perspective-1000 transform rotate-x-12 rotate-y-12"></div>

                            {/* Mobile device */}
                            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 -translate-x-8 w-24 h-40 bg-gray-800 rounded-lg shadow-xl">
                                <div className="w-full h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-t-lg m-1"></div>
                            </div>

                            {/* Laptop */}
                            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 translate-x-8 w-32 h-20 bg-gray-200 rounded-lg shadow-xl">
                                <div className="w-full h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-t-lg"></div>
                            </div>

                            {/* Person figure */}
                            <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 translate-x-4">
                                <div className="w-8 h-8 bg-pink-300 rounded-full"></div>
                                <div className="w-6 h-12 bg-white rounded-lg mx-auto"></div>
                            </div>

                            {/* Floating elements */}
                            <div className="absolute top-8 left-8 w-16 h-12 bg-pink-400 rounded-lg shadow-lg opacity-80"></div>
                            <div className="absolute top-16 right-8 w-12 h-8 bg-blue-400 rounded-lg shadow-lg opacity-80"></div>
                            <div className="absolute top-32 left-16 w-10 h-10 bg-purple-400 rounded-lg shadow-lg opacity-80"></div>
                            <div className="absolute top-24 right-16 w-14 h-10 bg-cyan-400 rounded-lg shadow-lg opacity-80"></div>

                            {/* Charts and data visualization elements */}
                            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-20 h-16 bg-white rounded-lg shadow-lg opacity-90">
                                <div className="p-2">
                                    <div className="flex space-x-1 h-8 items-end">
                                        <div className="w-2 h-4 bg-pink-400 rounded-sm"></div>
                                        <div className="w-2 h-6 bg-blue-400 rounded-sm"></div>
                                        <div className="w-2 h-3 bg-purple-400 rounded-sm"></div>
                                        <div className="w-2 h-7 bg-cyan-400 rounded-sm"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
