import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';

const AdminViewAllHistory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [selectedNotification, setSelectedNotification] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [notifications] = useState([
        {
            id: 1,
            recipient: 'sarah.m@example.com',
            initials: 'SM',
            audience: 'Specific User',
            subject: 'Semester Exam Schedule Released',
            status: 'Sent',
            category: 'Exam',
            date: 'Oct 24, 2023',
            time: '10:45 AM',
            expiryDate: 'Nov 30, 2023',
            hasAttachment: true,
            attachmentName: 'exam_schedule_2023.pdf',
            message: "The final exam schedule for the current semester is now available. Please check the attached document for dates and venues. All students must report 30 minutes before the start time."
        },
        {
            id: 2,
            recipient: 'All Students',
            initials: 'AS',
            audience: 'All Students',
            subject: 'New Assignment: Advanced React Design',
            status: 'Pending',
            category: 'Assignment',
            date: 'Oct 24, 2023',
            time: '09:12 AM',
            expiryDate: 'Oct 31, 2023',
            hasAttachment: false,
            message: "The module 'Advanced React Design' has a new assignment posted. Submission deadline is Oct 31, 2023. Late submissions will incur a 10% penalty per day."
        },
        {
            id: 3,
            recipient: 'Year 2 Students',
            initials: 'Y2',
            audience: 'Specific Year',
            subject: 'Annual Technical Symposium - TechNova',
            status: 'Sent',
            category: 'Event',
            date: 'Oct 23, 2023',
            time: '04:30 PM',
            expiryDate: 'Nov 05, 2023',
            hasAttachment: true,
            attachmentName: 'technova_invite.png',
            message: "Join us for the annual technical symposium. TechNova 2023 features guest speakers from Top-tier tech firms. Registration is free for all Year 2 students."
        },
        {
            id: 4,
            recipient: 'Class CS-B',
            initials: 'CB',
            audience: 'Specific Class',
            subject: 'Maintenance Notice: Lab 402',
            status: 'Failed',
            category: 'General',
            date: 'Oct 23, 2023',
            time: '02:15 PM',
            expiryDate: 'Oct 25, 2023',
            hasAttachment: false,
            message: "Lab 402 will be closed for quarterly hardware maintenance tomorrow. Students are requested to use Lab 501 for their practical sessions."
        },
    ]);

    const handleViewDetails = (notif) => {
        setSelectedNotification(notif);
        setIsModalOpen(true);
    };

    const filteredNotifications = notifications.filter(notif => {
        const matchesSearch = notif.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            notif.recipient.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = categoryFilter === '' || notif.category.toLowerCase() === categoryFilter.toLowerCase();
        const matchesStatus = statusFilter === '' || notif.status.toLowerCase() === statusFilter.toLowerCase();
        return matchesSearch && matchesCategory && matchesStatus;
    });

    return (
        <AdminLayout breadcrumb="Full History">
            {/* Modal */}
            {isModalOpen && selectedNotification && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 bg-white dark:bg-slate-900 z-10">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">visibility</span>
                                Notification Details
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                                <span className="material-icons">close</span>
                            </button>
                        </div>
                        <div className="p-8 space-y-8">
                            <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl border-2 border-primary/20">
                                    {selectedNotification.initials}
                                </div>
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Target Audience</p>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedNotification.recipient}</h3>
                                    <p className="text-sm font-medium text-slate-500">{selectedNotification.audience}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Notification Title</p>
                                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 rounded-xl border border-slate-100 dark:border-slate-700">{selectedNotification.subject}</p>
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</p>
                                    <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                        <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${selectedNotification.category === 'Exam' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' :
                                            selectedNotification.category === 'Assignment' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' :
                                                selectedNotification.category === 'Event' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                                            }`}>{selectedNotification.category}</span>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Scheduled Date</p>
                                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                        <span className="material-icons text-slate-400 text-sm">calendar_today</span>
                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{selectedNotification.date}</p>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Expiry Date</p>
                                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                                        <span className="material-icons text-slate-400 text-sm">event_busy</span>
                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{selectedNotification.expiryDate || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description / Content</p>
                                <div className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-h-[100px]">
                                    {selectedNotification.message}
                                </div>
                            </div>

                            {selectedNotification.hasAttachment && (
                                <div className="space-y-1.5">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Attachment</p>
                                    <div className="flex items-center justify-between p-3 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl group cursor-pointer hover:bg-primary/10 transition-all">
                                        <div className="flex items-center gap-3">
                                            <span className="material-icons text-primary">attach_file</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{selectedNotification.attachmentName}</span>
                                        </div>
                                        <span className="material-icons text-primary text-sm opacity-0 group-hover:opacity-100 transition-all">download</span>
                                    </div>
                                </div>
                            )}

                            <div className="pt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${selectedNotification.status === 'Sent' ? 'bg-emerald-500' :
                                        selectedNotification.status === 'Pending' ? 'bg-amber-500' :
                                            'bg-red-500'
                                        }`}></span>
                                    <span className="text-sm font-bold text-slate-500">Status: {selectedNotification.status}</span>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                                >
                                    Close Details
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">View All History</h1>
                    <p className="text-slate-500 mt-1">Full audit log of all communications sent through the system.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-sm font-medium shadow-sm">
                        <span className="material-icons text-sm">download</span>
                        Export Full History
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-5 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-12 lg:col-span-5 relative group">
                        <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                        <input
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm outline-none transition-all text-slate-900 dark:text-white"
                            placeholder="Search by recipient or subject..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="md:col-span-4 lg:col-span-3">
                        <select
                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm text-slate-600 dark:text-slate-300 outline-none transition-all"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            <option value="exam">Exam</option>
                            <option value="assignment">Assignment</option>
                            <option value="event">Event</option>
                            <option value="general">General</option>
                        </select>
                    </div>
                    <div className="md:col-span-4 lg:col-span-2">
                        <select
                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm text-slate-600 dark:text-slate-300 outline-none transition-all"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">Status: All</option>
                            <option value="sent">Sent</option>
                            <option value="pending">Pending</option>
                            <option value="failed">Failed</option>
                        </select>
                    </div>
                    <div className="md:col-span-4 lg:col-span-2">
                        <div className="relative">
                            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">calendar_today</span>
                            <input className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm cursor-pointer outline-none transition-all" readOnly value="All Time" type="text" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left order-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Audience / Recipient</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Subject</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Category</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Date/Time</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {filteredNotifications.map((notif) => (
                                <tr key={notif.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                                {notif.initials}
                                            </div>
                                            <div>
                                                <span className="text-sm font-semibold text-slate-900 dark:text-white block">{notif.recipient}</span>
                                                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">{notif.audience}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <p className="text-sm text-slate-600 dark:text-slate-300 font-medium truncate max-w-xs">{notif.subject}</p>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`px-2 py-1 rounded-md text-[11px] font-bold uppercase tracking-tight ${notif.category === 'Exam' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' :
                                            notif.category === 'Assignment' ? 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400' :
                                                notif.category === 'Event' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                                            }`}>{notif.category}</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-1.5 text-sm text-slate-900 dark:text-slate-300">
                                            <span className="material-icons text-slate-400 text-[16px]">calendar_today</span>
                                            {notif.date}
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                                            <span className="material-icons text-slate-300 text-[14px]">schedule</span>
                                            {notif.time}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${notif.status === 'Sent' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                            notif.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                                'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${notif.status === 'Sent' ? 'bg-emerald-500' :
                                                notif.status === 'Pending' ? 'bg-amber-500' :
                                                    'bg-red-500'
                                                }`}></span>
                                            {notif.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {notif.hasAttachment && <span className="material-icons text-slate-300 text-[18px]" title="Has Attachment">attach_file</span>}
                                            <button
                                                onClick={() => handleViewDetails(notif)}
                                                className="text-slate-400 hover:text-primary transition-colors"
                                            >
                                                <span className="material-icons text-[20px]">visibility</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <p className="text-sm text-slate-500">Showing <span className="font-semibold text-slate-900 dark:text-white">1</span> to <span className="font-semibold text-slate-900 dark:text-white">{filteredNotifications.length}</span> of <span className="font-semibold text-slate-900 dark:text-white">12,482</span> results</p>
                    <div className="flex items-center gap-1">
                        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition-all cursor-not-allowed" disabled>
                            <span className="material-icons text-sm">chevron_left</span>
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-bold shadow-md shadow-primary/20">1</button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm font-medium transition-all">2</button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm font-medium transition-all">3</button>
                        <span className="px-2 text-slate-400">...</span>
                        <button className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition-all">
                            <span className="material-icons text-sm">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminViewAllHistory;
