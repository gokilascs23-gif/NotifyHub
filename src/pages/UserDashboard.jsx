import React from 'react';
import { Link } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';

const UserDashboard = () => {
    const latestNotifications = [
        { id: 1, category: 'Exam', title: 'Semester End Examination Schedule', faculty: 'Dr. Sarah Wilson', date: 'May 15, 2024', time: '10:00 AM', status: 'Unread', icon: 'description', color: 'red' },
        { id: 2, category: 'Assignment', title: 'Machine Learning Project Submission', faculty: 'Prof. Michael Brown', date: 'May 14, 2024', time: '02:30 PM', status: 'Read', icon: 'assignment', color: 'blue' },
        { id: 3, category: 'Event', title: 'Annual Cultural Fest - Revels 2024', faculty: 'Dean Student Affairs', date: 'May 13, 2024', time: '09:00 AM', status: 'Read', icon: 'celebration', color: 'purple' },
        { id: 4, category: 'General', title: 'Library New Timings during Exams', faculty: 'Chief Librarian', date: 'May 12, 2024', time: '04:00 PM', status: 'Read', icon: 'info', color: 'emerald' },
    ];

    return (
        <UserLayout breadcrumb="Student Dashboard">
            <div className="max-w-6xl mx-auto space-y-10">
                {/* Header & Stats Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight text-center sm:text-left">Student Dashboard</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg text-center sm:text-left">Welcome back, Alex. Here is your academic overview.</p>
                    </div>
                </div>

                {/* Top Stats Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6 group hover:border-primary/30 transition-all">
                        <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <span className="material-icons text-4xl">analytics</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Total Received</p>
                            <h3 className="text-4xl font-black text-slate-900 dark:text-white leading-none">128</h3>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6 group hover:border-primary/30 transition-all">
                        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <span className="material-icons text-4xl">mail</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Unread Notifications</p>
                            <h3 className="text-4xl font-black text-slate-900 dark:text-white leading-none">04</h3>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Latest Notifications List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">schedule</span>
                                Latest Notifications
                            </h2>
                            <Link to="/notification-history" className="text-sm font-bold text-primary hover:text-blue-700 transition-colors">See all history →</Link>
                        </div>

                        <div className="grid gap-4">
                            {latestNotifications.map((notif) => (
                                <Link
                                    key={notif.id}
                                    to="/view-notification"
                                    className="block bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group"
                                >
                                    <div className="flex gap-4">
                                        <div className={`w-12 h-12 shrink-0 rounded-xl bg-${notif.color}-100 dark:bg-${notif.color}-900/20 text-${notif.color}-600 dark:text-${notif.color}-400 flex items-center justify-center`}>
                                            <span className="material-icons">{notif.icon}</span>
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-[10px] font-black uppercase tracking-widest text-${notif.color}-600 dark:text-${notif.color}-400`}>{notif.category}</span>
                                                <span className="text-[11px] font-semibold text-slate-400">{notif.date} • {notif.time}</span>
                                            </div>
                                            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">{notif.title}</h3>
                                            <p className="text-sm text-slate-500 mt-1 font-medium">By {notif.faculty}</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            {notif.status === 'Unread' && <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>}
                                            <span className="material-icons text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Stats/Extra info column */}
                    <div className="space-y-6">
                       

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Upcoming Deadlines</h3>
                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <div className="w-1.5 h-auto self-stretch bg-red-500 rounded-full"></div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">ML Assignment</p>
                                        <p className="text-xs text-slate-400">Due in 2 days</p>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="w-1.5 h-auto self-stretch bg-amber-500 rounded-full"></div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Cultural Fest Registration</p>
                                        <p className="text-xs text-slate-400">Due tomorrow</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
};

export default UserDashboard;
