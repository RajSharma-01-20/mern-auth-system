import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            setMessage(res.data.message);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 md:p-10">
            <div className="bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row max-w-4xl w-full overflow-hidden min-h-[550px]">
                
                {/* Left Side: Art & Illustration Column */}
                <div className="md:w-1/2 bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-600 p-12 flex flex-col justify-between text-white relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
                    
                    <div className="font-bold text-xl tracking-wider flex items-center gap-2 z-10">
                        <span className="bg-white/20 p-2 rounded-lg text-sm">🌌</span> SpaceAuth
                    </div>
                    
                    <div className="my-auto space-y-4 z-10">
                        <h1 className="text-3xl font-extrabold leading-tight">Start your journey with us today.</h1>
                        <p className="text-purple-100 text-sm leading-relaxed">
                            Access your powerful dashboard panel, customize security credentials, and keep your workspace safe.
                        </p>
                    </div>
                    
                    <p className="text-xs text-purple-200/60 z-10">© 2026 SpaceAuth. All rights reserved.</p>
                </div>

                {/* Right Side: Form Interaction Column */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-slate-800">Create Account</h2>
                        <p className="text-slate-400 text-sm mt-1">Please enter your signup details below.</p>
                    </div>

                    {message && (
                        <div className={`p-3 rounded-xl text-sm font-medium mb-4 ${
                            message.includes('success') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                        }`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Username</label>
                            <input 
                                type="text" name="username" onChange={handleChange} required 
                                placeholder="Enter your username"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-sm text-slate-700"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                            <input 
                                type="email" name="email" onChange={handleChange} required 
                                placeholder="name@example.com"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition text-sm text-slate-700"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Password</label>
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
                            Register Account
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Already have an account?{' '}
                        <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Sign in</Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Register;