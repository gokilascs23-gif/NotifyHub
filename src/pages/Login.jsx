import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        const credentials = {
            admin: { email: 'gokilas.cs23@bitsathy.ac.in', password: 'admin123' },
            student: { email: 'gokilas.cs23@bitsathy.ac.in', password: 'student123' }
        };

        const targetAuth = credentials[role];

        if (email === targetAuth.email && password === targetAuth.password) {
            if (role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/user-dashboard');
            }
        } else {
            setError('Invalid email or password for the selected role.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 font-display">
            <div className="max-w-md w-full">
                {/* Logo Section */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl shadow-xl shadow-primary/20 mb-6 group transition-transform hover:scale-110">
                        <span className="material-icons text-white text-4xl">notifications_active</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Notify<span className="text-primary">Hub</span></h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Your academic communication gateway</p>
                </div>

                {/* Login Card */}
                <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Welcome Back</h2>
                    <p className="text-slate-400 text-sm mb-6 text-center font-medium">Please enter your details to sign in</p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                            <span className="material-icons text-red-500 text-xl">error_outline</span>
                            <p className="text-red-600 dark:text-red-400 text-xs font-bold leading-tight">{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Account Type</label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setRole('student')}
                                    className={`py-3 px-4 rounded-2xl border-2 transition-all font-bold text-sm flex items-center justify-center gap-2 ${role === 'student' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200'}`}
                                >
                                    <span className="material-icons text-lg">school</span>
                                    Student
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('admin')}
                                    className={`py-3 px-4 rounded-2xl border-2 transition-all font-bold text-sm flex items-center justify-center gap-2 ${role === 'admin' ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 text-slate-400 hover:border-slate-200'}`}
                                >
                                    <span className="material-icons text-lg">admin_panel_settings</span>
                                    Faculty
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">email</span>
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-900 focus:border-primary rounded-2xl text-sm transition-all outline-none text-slate-900 dark:text-white"
                                    placeholder="Enter your university email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-[11px] font-bold text-primary hover:underline">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">lock</span>
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-900 focus:border-primary rounded-2xl text-sm transition-all outline-none text-slate-900 dark:text-white"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-4 bg-primary hover:bg-blue-700 text-white font-black text-sm rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 mt-8"
                        >
                            LOGIN TO DASHBOARD
                            <span className="material-icons">arrow_forward</span>
                        </button>
                    </form>
                </div>

                <p className="text-center mt-10 text-slate-400 text-sm font-medium">
                    New student? <a href="#" className="text-primary font-bold hover:underline">Create an account</a>
                </p>
            </div>
        </div>
    );
};

export default Login;
