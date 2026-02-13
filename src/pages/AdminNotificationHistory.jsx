import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';

const AdminNotificationHistory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const [notifications] = useState([
        { id: 1, status: 'Unread', title: 'Security Alert: New Login Detected', message: 'A new login was detected from a Chrome browser on a Linux device in San Francisco.', category: 'Security', date: 'Oct 24, 2023', time: '09:42 AM' },
        { id: 2, status: 'Read', title: 'Scheduled Maintenance Notice', message: 'Our systems will undergo routine maintenance this Saturday from 2:00 AM UTC.', category: 'System', date: 'Oct 23, 2023', time: '11:15 PM' },
        { id: 3, status: 'Unread', title: 'Invoice Available: OCT-2023', message: 'Your monthly invoice for October is now available for download.', category: 'Billing', date: 'Oct 23, 2023', time: '02:00 PM' },
        { id: 4, status: 'Read', title: 'New Feature: Dark Mode is here!', message: "We've just released dark mode for our mobile app. Update today to experience it.", category: 'Marketing', date: 'Oct 22, 2023', time: '09:00 AM' },
    ]);

    const filteredNotifications = notifications.filter(notif => {
        const matchesSearch = notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            notif.message.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = categoryFilter === '' || notif.category.toLowerCase() === categoryFilter.toLowerCase();
        const matchesStatus = statusFilter === '' || notif.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesCategory && matchesStatus;
    });

    return (
        <AdminLayout breadcrumb="Notifications">
            <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Notification History</h1>
                    <p className="text-slate-500 mt-1">View and manage your recent digital communications.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-sm font-medium">
                        <span className="material-icons text-sm">download</span>
                        Export History
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-5 relative">
                        <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                        <input
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm outline-none text-slate-900 dark:text-white"
                            placeholder="Search notification content..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="md:col-span-3">
                        <select
                            className="w-full py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm text-slate-600 dark:text-slate-300 outline-none"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            <option value="security">Security Alerts</option>
                            <option value="system">System Updates</option>
                            <option value="marketing">Announcements</option>
                            <option value="billing">Payments & Billing</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <select
                            className="w-full py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm text-slate-600 dark:text-slate-300 outline-none"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">Status: All</option>
                            <option value="read">Read</option>
                            <option value="unread">Unread</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <div className="relative">
                            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">calendar_today</span>
                            <input className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm cursor-pointer outline-none" readOnly value="Last 30 Days" type="text" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">Notification</th>
                                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">Category</th>
                                <th className="py-4 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">Date Received</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {filteredNotifications.map((notif) => (
                                <tr key={notif.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                                    <td className="py-4 px-6">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${notif.status === 'Unread' ? 'bg-primary/10 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                                            {notif.status === 'Unread' && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>}
                                            {notif.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="max-w-md">
                                            <p className="font-semibold text-slate-900 dark:text-white truncate">{notif.title}</p>
                                            <p className="text-sm text-slate-500 truncate mt-0.5">{notif.message}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${notif.category === 'Security' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                                                notif.category === 'System' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                                                    notif.category === 'Billing' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' :
                                                        'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                                            }`}>{notif.category}</span>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div className="text-sm">
                                            <p className="text-slate-900 dark:text-slate-300">{notif.date}</p>
                                            <p className="text-xs text-slate-400">{notif.time}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <Link to="/view-notification" className="p-1.5 text-slate-400 hover:text-primary transition-colors inline-block">
                                            <span className="material-icons text-lg">visibility</span>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900 dark:text-slate-200">1</span> to <span className="font-medium text-slate-900 dark:text-slate-200">{filteredNotifications.length}</span> of <span className="font-medium text-slate-900 dark:text-slate-200">{notifications.length}</span> results</p>
                    <div className="flex items-center gap-2">
                        <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 cursor-not-allowed rounded-lg text-sm font-medium" disabled>
                            Previous
                        </button>
                        <div className="flex items-center gap-1">
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-medium">1</button>
                        </div>
                        <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-400 cursor-not-allowed rounded-lg text-sm font-medium" disabled>
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-800 text-center">
                <p className="text-slate-400 text-sm">© 2023 NotifyHub. All rights reserved.</p>
                <div className="flex justify-center gap-6 mt-4">
                    <Link to="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Privacy Policy</Link>
                    <Link to="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Terms of Service</Link>
                    <Link to="#" className="text-xs text-slate-500 hover:text-primary transition-colors">Support</Link>
                </div>
            </footer>
        </AdminLayout>
    );
};

export default AdminNotificationHistory;
