import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AdminHeader = ({ title, breadcrumb }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 z-10 shrink-0">
            <div className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">Dashboard</span>
                {breadcrumb && (
                    <>
                        <span className="material-icons text-slate-300 text-[18px]">chevron_right</span>
                        <span className="text-slate-900 dark:text-white font-medium text-sm">{breadcrumb}</span>
                    </>
                )}
            </div>
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-icons">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                </button>
                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
                <Link to="/add-notification" className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-primary/20">
                    <span className="material-icons text-[18px]">add</span>
                    New Notification
                </Link>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-slate-500 hover:text-red-500 transition-colors"
                >
                    <span className="material-icons text-[20px]">logout</span>
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </div>
        </header>
    );
};

export default AdminHeader;
