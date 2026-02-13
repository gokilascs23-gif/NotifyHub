import React from 'react';
import { Link } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout';

const UserViewNotification = () => {
    // Mock data for the detailed view
    const notification = {
        id: 'NOTIF-82741',
        title: 'Semester End Examination Schedule',
        content: 'The final examination schedule for the Spring 2024 semester has been published. Please check the portal for your individual exam dates and venues. \n\nImportant Guidelines:\n1. Mobile phones and electronic gadgets are strictly prohibited.\n2. Students must carry their valid ID cards and Hall Tickets.\n3. Reach the examination hall at least 30 minutes before the scheduled time.\n4. No student will be allowed to enter the hall after 15 minutes of the start of the exam.\n\nVenues are allocated based on your register numbers. Please refer to the attached PDF for detailed room mapping.',
        facultyName: 'Dr. Sarah Wilson',
        category: 'Exam',
        date: 'May 15, 2024',
        time: '10:00 AM',
        hasAttachment: true,
        attachmentName: 'Exam_Schedule_Spring_2024.pdf',
        color: 'red'
    };

    return (
        <UserLayout breadcrumb="View Notification">
            <div className="max-w-4xl mx-auto">
                <Link
                    to="/user-dashboard"
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-primary transition-colors mb-8 font-semibold group"
                >
                    <span className="material-icons text-[20px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    Back to Dashboard
                </Link>

                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Header/Banner Indicator */}
                    <div className="h-2.5 bg-red-500"></div>

                    <div className="p-8 md:p-12">
                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-3 mb-8">
                            <span className="px-4 py-1.5 bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 rounded-full text-[10px] font-black uppercase tracking-wider">
                                {notification.category}
                            </span>
                            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                                <span className="material-icons text-[18px]">calendar_today</span>
                                <span>{notification.date}</span>
                                <span className="mx-1">•</span>
                                <span className="material-icons text-[18px]">schedule</span>
                                <span>{notification.time}</span>
                            </div>
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.15] mb-10">
                            {notification.title}
                        </h1>

                        {/* Faculty Profile Card */}
                        <div className="flex items-center gap-5 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl mb-12 border border-slate-100 dark:border-slate-700/50">
                            <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm shrink-0">
                                <span className="material-icons text-3xl">account_circle</span>
                            </div>
                            <div>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{notification.facultyName}</h4>
                                <p className="text-sm text-slate-500 font-medium">Department Head • Exam Cell Coordinator</p>
                            </div>
                            <div className="ml-auto hidden sm:block">
                                <span className="px-3 py-1 bg-white dark:bg-slate-700 text-slate-400 dark:text-slate-300 rounded-lg text-[10px] font-bold border border-slate-100 dark:border-slate-600 uppercase tracking-widest">Verified Sender</span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="max-w-none">
                            <div className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line font-medium italic">
                                "{notification.content}"
                            </div>
                        </div>

                        {/* Attachment Section */}
                        {notification.hasAttachment && (
                            <div className="mt-12 group">
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 ml-1">Attached Resources</p>
                                <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col sm:flex-row items-center justify-between gap-6 cursor-pointer group">
                                    <div className="flex items-center gap-5">
                                        <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-500 flex items-center justify-center shadow-sm">
                                            <span className="material-icons text-4xl">picture_as_pdf</span>
                                        </div>
                                        <div className="overflow-hidden">
                                            <p className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">{notification.attachmentName}</p>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-tighter">PDF Document</span>
                                                <span className="text-xs text-slate-400 font-bold">• 1.45 MB</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="w-full sm:w-auto px-8 py-3.5 bg-primary hover:bg-blue-700 text-white font-black text-sm rounded-xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group-hover:scale-105 active:scale-95">
                                        <span className="material-icons">download</span>
                                        DOWNLOAD PDF
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="px-8 py-8 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 px-4 py-2 hover:text-primary transition-colors text-slate-400 font-bold text-sm">
                                <span className="material-icons text-[20px]">share</span>
                                SHARE
                            </button>
                            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700"></div>
                            <button className="flex items-center gap-2 px-4 py-2 hover:text-red-500 transition-colors text-slate-400 font-bold text-sm">
                                <span className="material-icons text-[20px]">report</span>
                                REPORT ISSUE
                            </button>
                        </div>
                        <div className="text-center sm:text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Notification Reference</p>
                            <p className="text-[13px] font-mono font-bold text-slate-500 mt-0.5">#{notification.id}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation helpers */}
                <div className="mt-12 grid grid-cols-2 gap-6">
                    <Link to="/notification-history" className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/30 transition-all group shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                <span className="material-icons text-[20px]">chevron_left</span>
                            </div>
                            <span className="text-sm font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">Previous Alert</span>
                        </div>
                    </Link>
                    <Link to="/notification-history" className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/30 transition-all group shadow-sm">
                        <div className="flex items-center justify-end gap-4 ml-auto">
                            <span className="text-sm font-bold text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white text-right">Next Alert</span>
                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                                <span className="material-icons text-[20px]">chevron_right</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </UserLayout>
    );
};

export default UserViewNotification;
