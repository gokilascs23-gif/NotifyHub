import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';

const UserNotificationHistory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    const [notifications] = useState([
        { id: 'NOTIF-101', title: 'Semester End Examination Schedule', message: 'The final examination schedule for the Spring 2024 semester has been published...', faculty: 'Dr. Sarah Wilson', category: 'Exam', date: '2024-05-15', time: '10:00 AM', status: 'Unread', icon: 'description', color: 'red' },
        { id: 'NOTIF-102', title: 'Machine Learning Project Submission', message: 'Final project report and code repository must be submitted by the deadline...', faculty: 'Prof. Michael Brown', category: 'Assignment', date: '2024-05-14', time: '02:30 PM', status: 'Read', icon: 'assignment', color: 'blue' },
        { id: 'NOTIF-103', title: 'Annual Cultural Fest - Revels 2024', message: 'Registrations are now open for the biggest cultural celebration of the year...', faculty: 'Dean Student Affairs', category: 'Event', date: '2024-05-13', time: '09:00 AM', status: 'Read', icon: 'celebration', color: 'purple' },
        { id: 'NOTIF-104', title: 'Library New Timings during Exams', message: 'The central library will remain open 24/7 during the upcoming examination period...', faculty: 'Chief Librarian', category: 'General', date: '2024-05-12', time: '04:00 PM', status: 'Read', icon: 'info', color: 'emerald' },
        { id: 'NOTIF-105', title: 'Sports Meet 2024 Registration', message: 'All students are invited to register for the inter-departmental sports meet...', faculty: 'Physical Director', category: 'Event', date: '2024-05-10', time: '11:00 AM', status: 'Read', icon: 'sports_soccer', color: 'purple' },
        { id: 'NOTIF-106', title: 'Internal Assessment - 2 Schedule', message: 'The schedule for the second internal assessment has been released...', faculty: 'Exam Controller', category: 'Exam', date: '2024-05-08', time: '01:00 PM', status: 'Read', icon: 'list_alt', color: 'red' },
    ]);

    const filteredNotifications = notifications
        .filter(notif => {
            const matchesSearch =
                notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                notif.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                notif.faculty.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = categoryFilter === '' || notif.category === categoryFilter;
            const matchesDate = dateFilter === '' || notif.date === dateFilter;
            return matchesSearch && matchesCategory && matchesDate;
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <UserLayout breadcrumb="Notification History">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                    <div>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Notification History</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2">Access all your academic communications and past alerts.</p>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm mb-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="md:col-span-2 relative group">
                            <span className="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                            <input
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 focus:bg-white dark:focus:bg-slate-900 focus:border-primary rounded-2xl text-sm transition-all outline-none text-slate-900 dark:text-white"
                                placeholder="Search by title, message or faculty..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="relative">
                            <select
                                className="w-full pl-4 pr-10 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl text-sm outline-none text-slate-600 dark:text-slate-300 appearance-none focus:border-primary transition-all"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <option value="">All Categories</option>
                                <option value="Exam">Exams</option>
                                <option value="Assignment">Assignments</option>
                                <option value="Event">Events</option>
                                <option value="General">General</option>
                            </select>
                            <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                        </div>
                        <div className="relative">
                            <input
                                type="date"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl text-sm outline-none text-slate-600 dark:text-slate-300 focus:border-primary transition-all"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Notification List */}
                <div className="space-y-4">
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((notif) => (
                            <Link
                                key={notif.id}
                                to="/view-notification"
                                className="block bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-6">
                                    <div className={`w-14 h-14 shrink-0 rounded-2xl bg-${notif.color}-100 dark:bg-${notif.color}-900/20 text-${notif.color}-600 dark:text-${notif.color}-400 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                        <span className="material-icons text-3xl">{notif.icon}</span>
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2 truncate">
                                            {notif.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed">
                                            {notif.message}
                                        </p>
                                        <div className="mt-4 flex items-center gap-3">
                                            <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 overflow-hidden">
                                                <span className="material-icons text-lg">account_circle</span>
                                            </div>
                                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">Sent by {notif.faculty}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:pl-6 md:border-l border-slate-100 dark:border-slate-800 shrink-0">
                                        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-${notif.color}-50 text-${notif.color}-700 dark:bg-${notif.color}-500/10 dark:text-${notif.color}-400 border border-${notif.color}-200/50`}>
                                                {notif.category}
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                                                <span className="material-icons text-[14px]">calendar_today</span>
                                                {new Date(notif.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                            <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                                                <span className="material-icons text-[14px]">schedule</span>
                                                {notif.time}
                                            </span>
                                        </div>
                                        <div className="flex flex-col items-center ml-4">
                                            <span className="material-icons text-slate-300 group-hover:text-primary transition-all">visibility</span>
                                            <span className="text-[10px] font-black text-slate-300 mt-1 uppercase group-hover:text-primary">VIEW</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                            <span className="material-icons text-6xl text-slate-200 mb-4">search_off</span>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No notifications found</h3>
                            <p className="text-slate-500 mt-2">Try adjusting your filters or search query.</p>
                            <button
                                onClick={() => { setSearchQuery(''); setCategoryFilter(''); setDateFilter(''); }}
                                className="mt-6 px-6 py-2 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                            >
                                Reset All Filters
                            </button>
                        </div>
                    )}
                </div>

                {/* Pagination (Visual only) */}
                <div className="mt-12 flex items-center justify-between px-4">
                    <p className="text-sm text-slate-500 font-medium">
                        Showing <span className="text-slate-900 dark:text-white font-bold">{filteredNotifications.length}</span> results
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all disabled:opacity-30" disabled>
                            <span className="material-icons">chevron_left</span>
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-black text-sm">1</button>
                        <button className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all disabled:opacity-30" disabled>
                            <span className="material-icons">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </UserLayout>
    );
};

export default UserNotificationHistory;
