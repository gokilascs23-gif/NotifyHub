import React from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';

const AdminDashboard = () => {
    return (
        <AdminLayout breadcrumb="Overview">
            <div className="max-w-7xl mx-auto space-y-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard Overview</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Monitor notification status and user engagement statistics.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Notifications</p>
                            <h3 className="text-3xl font-bold mt-2">12,482</h3>
                            <div className="flex items-center gap-1 mt-2 text-emerald-500 font-medium text-sm">
                                <span className="material-icons text-[16px]">trending_up</span>
                                +12.5% <span className="text-slate-400 font-normal ml-1">vs last month</span>
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <span className="material-icons">send</span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Total Users</p>
                            <h3 className="text-3xl font-bold mt-2">2,840</h3>
                            <div className="flex items-center gap-1 mt-2 text-emerald-500 font-medium text-sm">
                                <span className="material-icons text-[16px]">trending_up</span>
                                +4.2% <span className="text-slate-400 font-normal ml-1">new users</span>
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <span className="material-icons">people</span>
                        </div>
                    </div>

                    {/* <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Active Sessions</p>
                            <h3 className="text-3xl font-bold mt-2">156</h3>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                <span className="text-sm text-slate-500">System Healthy</span>
                            </div>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <span className="material-icons">bolt</span>
                        </div>
                    </div> */}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Notifications</h2>
                            <Link to="/view-all-history" className="text-sm text-primary font-semibold hover:underline">View All History</Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/50 dark:bg-slate-800/50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        <th className="px-6 py-4">Recipient</th>
                                        <th className="px-6 py-4">Subject</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">JS</div>
                                            <span className="text-sm font-medium">John Smith</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">Security Alert: Login from New Device</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">Oct 24, 10:45 AM</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 text-[11px] font-bold uppercase rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">Sent</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><span className="material-icons">more_vert</span></button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">ME</div>
                                            <span className="text-sm font-medium">Maria Elena</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">Monthly Subscription Renewal</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">Oct 24, 09:12 AM</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 text-[11px] font-bold uppercase rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">Pending</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><span className="material-icons">more_vert</span></button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">RK</div>
                                            <span className="text-sm font-medium">Robert King</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">System Maintenance Notice</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">Oct 23, 04:30 PM</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 text-[11px] font-bold uppercase rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">Sent</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><span className="material-icons">more_vert</span></button>
                                        </td>
                                    </tr>
                                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">LJ</div>
                                            <span className="text-sm font-medium">Lydia Jenkins</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">Welcome to the Platform</td>
                                        <td className="px-6 py-4 text-sm text-slate-500">Oct 23, 02:15 PM</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 text-[11px] font-bold uppercase rounded-full bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400">Failed</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><span className="material-icons">more_vert</span></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-primary p-6 rounded-xl text-white shadow-lg shadow-primary/20 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-lg font-bold">Need a mass broadcast?</h3>
                                <p className="text-white/80 text-sm mt-2 mb-4">Send a notification to all registered users with one click.</p>
                                <button className="w-full py-2.5 bg-white text-primary rounded-lg font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
                                    Broadcast Now
                                </button>
                            </div>
                            <span className="material-icons absolute -right-4 -bottom-4 text-white/10 text-[120px] select-none">campaign</span>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Delivery Channels Status</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="material-icons text-slate-400 text-[20px]">mail</span>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Email Gateway</span>
                                    </div>
                                    <span className="text-[11px] font-bold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded uppercase">Operational</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="material-icons text-slate-400 text-[20px]">sms</span>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">SMS Gateway</span>
                                    </div>
                                    <span className="text-[11px] font-bold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded uppercase">Operational</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="material-icons text-slate-400 text-[20px]">app_settings_alt</span>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Push Server</span>
                                    </div>
                                    <span className="text-[11px] font-bold text-amber-600 px-2 py-0.5 bg-amber-50 rounded uppercase">Slight Lag</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden h-48 relative">
                            <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center p-4">
                                <div className="w-full h-full opacity-40 bg-center bg-no-repeat bg-cover rounded-lg" style={{ backgroundImage: "url('https://placeholder.pics/svg/300')" }}></div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Reach</p>
                                    <p className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-1">42 Countries</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
