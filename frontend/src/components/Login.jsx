import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 md:p-10">
            <div className="bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row max-w-4xl w-full overflow-hidden min-h-[550px]">
                
                {/* Left Side: Art & Illustration Column */}
                <div className="md:w-1/2 bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 p-12 flex flex-col justify-between text-white relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
                    
                    <div className="font-bold text-xl tracking-wider flex items-center gap-2 z-10">
                        <span className="bg-white/20 p-2 rounded-lg text-sm">🌌</span> SpaceAuth
                    </div>
                    
                    <div className="my-auto space-y-4 z-10">
                        <h1 className="text-3xl font-extrabold leading-tight">Welcome back, developer.</h1>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                            Sign in to jump straight back into your sessions, check system nodes, and manage your local records.
                        </p>
                    </div>
                    
                    <p className="text-xs text-indigo-200/60 z-10">© 2026 SpaceAuth. All rights reserved.</p>
                </div>

                {/* Right Side: Form Interaction Column */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">Account Login</h2>
                        <p className="text-slate-400 text-sm mt-1">Welcome back! Please access your portal.</p>
                    </div>

                    {error && (
                        <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                            <input 
                                type="email" name="email" onChange={handleChange} required 
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-sm text-slate-700"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Password</label>
                                <a href="#" className="text-xs font-semibold text-indigo-600 hover:underline">Forgot?</a>
                            </div>
                            <input 
                                type="password" name="password" onChange={handleChange} required 
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-sm text-slate-700"
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-medium rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-150 mt-6 text-sm"
                        >
                            Sign In
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Register here</Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Login;