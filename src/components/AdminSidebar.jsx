import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = () => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col z-20 shrink-0">
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <span className="material-icons text-white">notifications_active</span>
                </div>
                <span className="text-xl font-bold tracking-tight">Notifly.</span>
            </div>
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto mt-4">
                <Link
                    to="/admin-dashboard"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/admin-dashboard') ? 'bg-primary/10 text-primary font-medium border border-primary/20' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-icons text-[20px]">dashboard</span>
                    Dashboard
                </Link>
                <Link
                    to="/add-notification"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/add-notification') ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-icons text-[20px]">add_circle_outline</span>
                    Add Notification
                </Link>
                <Link
                    to="/view-all-history"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/view-all-history') ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-icons text-[20px]">history</span>
                    All Notifications
                </Link>
                <Link
                    to="/manage-users"
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manage-users') ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <span className="material-icons text-[20px]">group</span>
                    View Users
                </Link>
                <div className="pt-8 pb-4 px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Settings</div>
                <Link to="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    <span className="material-icons text-[20px]">settings</span>
                    System Settings
                </Link>
                <Link to="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    <span className="material-icons text-[20px]">help_outline</span>
                    Documentation
                </Link>
            </nav>
            <div className="p-4 mt-auto border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <img alt="Admin" className="w-10 h-10 rounded-full border border-slate-200" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Bzx1wBvK2qlFELxr_sG-sDiteUgunnne0Mo1DOKchKUip7NgVYRV_His6ZMKFdA7l91GbG8ejm5o-81lCRguEJF3obwuQAA_gyVjgmvC8DdQ_1gl8cilQxAuzIz97oMUZTyTRepuKtbXfP8lM6E4ChD44nR5IdQlWWAEKG2kcDeQ4rZkg6xfK5vNWQuG9Wf0nKwAWGsDXFJsTdqCy9Ys-z2jcKf4c-GmAxuh-N3qETWI8Z5qQPkXo8Z1stqmtozYbAHMAZ8R2Uro" />
                    <div className="overflow-hidden">
                        <p className="text-sm font-semibold truncate">Alex Rivera</p>
                        <p className="text-[11px] text-slate-500 uppercase tracking-wide">Administrator</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default AdminSidebar;
