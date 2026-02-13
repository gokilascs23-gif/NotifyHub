import React from 'react';
import AdminLayout from '../layouts/AdminLayout';

const AdminAddNotification = () => {
    return (
        <AdminLayout breadcrumb="Add New">
            <div className="max-w-2xl mx-auto space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Notification</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Compose and schedule a new message for your users.</p>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <form action="#" className="p-8 space-y-6" method="POST">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="title">Notification Title</label>
                            <input className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="title" placeholder="e.g. Semester Exam Schedule" type="text" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="message">Notification Description / Content</label>
                            <textarea className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none min-h-[120px]" id="message" placeholder="Type your notification message here..."></textarea>
                            <p className="text-[11px] text-slate-400">Markdown formatting is supported for rich text content.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="category">Category</label>
                                <select className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="category">
                                    <option value="">Select Category</option>
                                    <option value="exam">Exam</option>
                                    <option value="assignment">Assignment</option>
                                    <option value="event">Event</option>
                                    <option value="general">General</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="audience">Target Audience</label>
                                <select className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="audience">
                                    <option value="all">All Students</option>
                                    <option value="year">Specific Year</option>
                                    <option value="class">Specific Class</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email">Specific User Email (Optional)</label>
                            <div className="relative">
                                <input className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="email" placeholder="user@example.com" type="email" />
                                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">mail</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="date">Schedule Date</label>
                                <div className="relative">
                                    <input className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="date" type="date" />
                                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">calendar_today</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="expiry">Expiry Date (Optional)</label>
                                <div className="relative">
                                    <input className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="expiry" type="date" />
                                    <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">event_busy</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="attachment">Attachment (Optional – PDF/Image)</label>
                            <div className="relative">
                                <input className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" id="attachment" type="file" accept="image/*,.pdf" />
                                <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">attach_file</span>
                            </div>
                        </div>

                        <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
                            <button className="px-6 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors" type="button">
                                Save as Draft
                            </button>
                            <button className="px-8 py-2.5 bg-primary text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-primary/20" type="submit">
                                Send Notification
                            </button>
                        </div>
                    </form>
                </div>
                {/* <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 p-4 rounded-xl flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <div>
                        <p className="text-sm font-semibold text-blue-900 dark:text-blue-300">Quick Tip</p>
                        <p className="text-sm text-blue-700 dark:text-blue-400/80 mt-0.5">Scheduled notifications will be sent automatically based on the user's local timezone settings.</p>
                    </div>
                </div> */}
            </div>
        </AdminLayout>
    );
};

export default AdminAddNotification;
