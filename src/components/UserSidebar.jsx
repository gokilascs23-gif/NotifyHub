import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const UserSidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-64px)] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:block z-40">
            <div className="p-4 space-y-1.5 flex flex-col h-full">
                <Link
                    to="/user-dashboard"
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive('/user-dashboard') ? 'text-primary bg-primary/5 border border-primary/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-symbols-outlined">dashboard</span>
                    Dashboard
                </Link>
                <Link
                    to="/notification-history"
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors group ${isActive('/notification-history') ? 'text-primary bg-primary/5 border border-primary/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                    <span className={`material-symbols-outlined ${isActive('/notification-history') ? '' : 'text-slate-400 group-hover:text-primary'}`}>history</span>
                    Notification History
                </Link>
                <Link
                    to="/notification-history"
                    className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors group ${isActive('/view-all-notifications') ? 'text-primary bg-primary/5 border border-primary/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">notifications_active</span>
                    View All Notifications
                </Link>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors group w-full text-left"
                    >
                        <span className="material-symbols-outlined">logout</span>
                        Logout
                    </button>
                </div>
            </div>
            <div className="absolute bottom-6 w-full px-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-xs text-slate-500 font-medium">System Status</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-sm font-semibold">All Systems Operational</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default UserSidebar;
