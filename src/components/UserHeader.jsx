import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserHeader = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Here you would clear auth tokens/session
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-8">
            <div className="flex items-center gap-3">
                <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xl">notifications_active</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Notify<span className="text-primary">Hub</span></span>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">Alex Rivera</p>
                        <p className="text-xs text-slate-500 mt-1">User Account</p>
                    </div>
                    <img alt="User Profile" className="h-9 w-9 rounded-full object-cover border border-slate-200 dark:border-slate-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSQoDUys28FYCBivOEaUPOYNdY0GO1rZZH_ryFiZkdC1W6j-MfreV7pLKLFFfLr07VymxiyB3TmTpQOyKEAk3ol7QgXHkDtHaIvde7JS5ElpvhvkyToe4XDQrwj7rWJMqMkemmlJvtJHjNMEPgNcGcukDvlg-FRv4b8phUUj-PZfUiQS1i44ckqu5Gvw_qN0xg2AfqEciObcpi7OpCdP5CT24VJDdOl5AIiHsW6xEPweKLtR_IxQDzLAc1iFcA2yL3N6vwYI8nr4RC" />
                </div>
                <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors font-medium text-sm"
                >
                    <span className="material-symbols-outlined text-xl">logout</span>
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default UserHeader;
