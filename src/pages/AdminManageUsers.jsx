import React, { useState } from 'react';
import AdminLayout from '../layouts/AdminLayout';

const AdminManageUsers = () => {
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [currentUser, setCurrentUser] = useState({ name: '', email: '', status: 'Active', year: '', class: '' });
    const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

    const [users, setUsers] = useState([
        { id: 'USR-2094', name: 'Sarah Miller', email: 'sarah.m@example.com', status: 'Active', initials: 'SM', image: null, year: '2nd Year', class: 'CS-A' },
        { id: 'USR-1832', name: 'Marcus Chen', email: 'm.chen@outlook.com', status: 'Active', initials: null, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9Bzx1wBvK2qlFELxr_sG-sDiteUgunnne0Mo1DOKchKUip7NgVYRV_His6ZMKFdA7l91GbG8ejm5o-81lCRguEJF3obwuQAA_gyVjgmvC8DdQ_1gl8cilQxAuzIz97oMUZTyTRepuKtbXfP8lM6E4ChD44nR5IdQlWWAEKG2kcDeQ4rZkg6xfK5vNWQuG9Wf0nKwAWGsDXFJsTdqCy9Ys-z2jcKf4c-GmAxuh-N3qETWI8Z5qQPkXo8Z1stqmtozYbAHMAZ8R2Uro', year: '3rd Year', class: 'IT-B' },
        { id: 'USR-1522', name: 'Benjamin Taylor', email: 'ben.taylor@gmail.com', status: 'Inactive', initials: 'BT', image: null, year: '1st Year', class: 'ME-A' },
        { id: 'USR-0941', name: 'Elena Rodriguez', email: 'erod@company.io', status: 'Active', initials: null, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfqrMlgdFb-bEW9fXNYryxWK13NsZC_V_jgkJMjbfKrjc5BNlTrqEyfb8WPkrrRaX8n1sd1jliy5dz0ry1ojQLc9REBgR2xZQ5QMhGhY9T3NxW7ZQrNhTVcar4Gr8YS8ttR57xVL7YB6WlItGAsJGcJnI2JBlLc2GSk0ohfbT19EUQ-OIk-9T4GtQZ_SkKZqwJk8YoGJDer_Ha74093oqLOoU-hnJUiyq0zPtnn6sb6MKC7xKlGubkbWegl5z7SbZt9Wcte-KMa7tD', year: '4th Year', class: 'CS-C' },
        { id: 'USR-2245', name: 'David Smith', email: 'dsmith.edu@univ.edu', status: 'Active', initials: 'DS', image: null, year: '2nd Year', class: 'EE-B' },
        { id: 'USR-5582', name: 'Maria Garcia', email: 'm.garcia@techcorp.com', status: 'Active', initials: 'MG', image: null, year: '3rd Year', class: 'CS-B' },
        { id: 'USR-3312', name: 'James Wilson', email: 'j.wilson@freelance.org', status: 'Inactive', initials: 'JW', image: null, year: '1st Year', class: 'CS-A' },
        { id: 'USR-7721', name: 'Linda Taylor', email: 'l.taylor@design.studio', status: 'Active', initials: 'LT', image: null, year: '2nd Year', class: 'IT-A' },
        { id: 'USR-8843', name: 'Robert Brown', email: 'rbrown@system.com', status: 'Active', initials: 'RB', image: null, year: '4th Year', class: 'ME-B' },
        { id: 'USR-1109', name: 'Patricia Johnson', email: 'pjohnson@corp.net', status: 'Inactive', initials: 'PJ', image: null, year: '3rd Year', class: 'EE-A' },
    ]);

    const handleOpenAddModal = () => {
        setIsEditMode(false);
        setCurrentUser({ name: '', email: '', status: 'Active', year: '', class: '' });
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (user) => {
        setIsEditMode(true);
        setCurrentUser({ ...user });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const initials = currentUser.name
            ? currentUser.name.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase()
            : '';

        if (isEditMode) {
            setUsers(prevUsers => prevUsers.map(u =>
                u.id === currentUser.id ? { ...currentUser, initials } : u
            ));
            setNotification({ show: true, message: 'User updated successfully!', type: 'success' });
        } else {
            const id = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
            const userToAdd = { ...currentUser, id, initials, image: null };
            setUsers(prevUsers => [userToAdd, ...prevUsers]);
            setNotification({ show: true, message: 'New user added successfully!', type: 'success' });
        }
        setIsModalOpen(false);
        setTimeout(() => setNotification(prev => ({ ...prev, show: false })), 3000);
    };

    const handleDeleteUser = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(user => user.id !== id));
        }
    };

    const filteredUsers = users.filter(user => {
        const matchesFilter = filter === 'All' || user.status === filter;
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (user.year && user.year.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (user.class && user.class.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesFilter && matchesSearch;
    });

    return (
        <AdminLayout breadcrumb="Users">
            {/* Success Toast */}
            {notification.show && (
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-top-4 duration-300">
                    <div className="bg-emerald-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-emerald-400/20">
                        <span className="material-icons text-[20px]">check_circle</span>
                        <span className="text-sm font-bold tracking-wide">{notification.message}</span>
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Users</h1>
                    <p className="text-slate-500 mt-1">Overview of all registered users in the notification system.</p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all"
                >
                    <span className="material-icons text-[20px]">person_add</span>
                    Add New User
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 text-left">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <span className="material-icons text-primary">{isEditMode ? 'edit' : 'person_add'}</span>
                                {isEditMode ? 'Edit User Profile' : 'Create New User Account'}
                            </h2>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            >
                                <span className="material-icons">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="name">Full Name</label>
                                    <div className="relative">
                                        <input
                                            required
                                            id="name"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-white text-sm"
                                            placeholder="e.g. John Doe"
                                            type="text"
                                            value={currentUser.name}
                                            onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                                        />
                                        <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-[20px]">person</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email">Email Address</label>
                                    <div className="relative">
                                        <input
                                            required
                                            id="email"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-white text-sm"
                                            placeholder="john@example.com"
                                            type="email"
                                            value={currentUser.email}
                                            onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                                        />
                                        <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-[20px]">mail</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="year">Academic Year</label>
                                    <div className="relative">
                                        <select
                                            id="year"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-white text-sm appearance-none"
                                            value={currentUser.year}
                                            onChange={(e) => setCurrentUser({ ...currentUser, year: e.target.value })}
                                        >
                                            <option value="">Select Year</option>
                                            <option value="1st Year">1st Year</option>
                                            <option value="2nd Year">2nd Year</option>
                                            <option value="3rd Year">3rd Year</option>
                                            <option value="4th Year">4th Year</option>
                                        </select>
                                        <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-[20px]">school</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="class">Specific Class</label>
                                    <div className="relative">
                                        <input
                                            id="class"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-white text-sm"
                                            placeholder="e.g. CS-A"
                                            type="text"
                                            value={currentUser.class}
                                            onChange={(e) => setCurrentUser({ ...currentUser, class: e.target.value })}
                                        />
                                        <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-[20px]">class</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="status">Account Status</label>
                                    <div className="relative">
                                        <select
                                            id="status"
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-slate-900 dark:text-white text-sm appearance-none"
                                            value={currentUser.status}
                                            onChange={(e) => setCurrentUser({ ...currentUser, status: e.target.value })}
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                        <span className="material-icons absolute left-3 top-2.5 text-slate-400 text-[20px]">verified_user</span>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-6 flex items-center gap-3 border-t border-slate-100 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-8 py-2.5 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-all text-sm"
                                >
                                    {isEditMode ? 'Update User Information' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 mb-6 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex flex-1 flex-col sm:flex-row items-center gap-4">
                        <div className="relative w-full max-w-md group">
                            <span className="material-icons absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                            <input
                                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 focus:border-primary focus:bg-white dark:focus:bg-slate-900 rounded-xl text-sm transition-all outline-none text-slate-900 dark:text-white shadow-sm placeholder:text-slate-400"
                                placeholder="Search by name, email or ID..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center p-1 bg-slate-100/80 dark:bg-slate-800/80 rounded-xl w-full sm:w-auto border border-slate-200/50 dark:border-slate-700/50">
                            <button
                                onClick={() => setFilter('All')}
                                className={`flex-1 sm:flex-none px-6 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${filter === 'All' ? 'bg-white dark:bg-slate-600 text-primary shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                All Users
                            </button>
                            <button
                                onClick={() => setFilter('Active')}
                                className={`flex-1 sm:flex-none px-6 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${filter === 'Active' ? 'bg-white dark:bg-slate-600 text-primary shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                Active
                            </button>
                            <button
                                onClick={() => setFilter('Inactive')}
                                className={`flex-1 sm:flex-none px-6 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${filter === 'Inactive' ? 'bg-white dark:bg-slate-600 text-primary shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                            >
                                Inactive
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-slate-700 dark:text-slate-200 shadow-sm border-b-2 active:translate-y-0.5 active:border-b-0">
                            <span className="material-icons text-[20px] text-slate-400">file_download</span>
                            Export Data
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">User ID</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Name / Email</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Academic Year</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Class</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-sm text-slate-500 font-medium">#{user.id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {user.image ? (
                                                <img alt={user.name} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-sm" src={user.image} />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm border-2 border-primary/5">{user.initials}</div>
                                            )}
                                            <div>
                                                <span className="font-semibold text-slate-900 dark:text-white block leading-tight">{user.name}</span>
                                                <span className="text-[11px] text-slate-400 font-medium">{user.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 font-medium">
                                            <span className="material-icons text-slate-300 text-[18px]">school</span>
                                            {user.year || 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 font-medium">
                                            <span className="material-icons text-slate-300 text-[18px]">class</span>
                                            {user.class || 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleOpenEditModal(user)}
                                                className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all focus:outline-none"
                                                title="Edit User"
                                            >
                                                <span className="material-icons text-[20px]">edit</span>
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-500/5 rounded-lg transition-all focus:outline-none"
                                                title="Delete User"
                                            >
                                                <span className="material-icons text-[20px]">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <span className="text-sm text-slate-500">
                        Showing <span className="font-semibold text-slate-900 dark:text-white">1</span> to <span className="font-semibold text-slate-900 dark:text-white">{filteredUsers.length}</span> of <span className="font-semibold text-slate-900 dark:text-white">{users.length}</span> results
                    </span>
                    <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-50" disabled>
                            <span className="material-icons text-[18px]">chevron_left</span>
                        </button>
                        <button className="px-3 py-1.5 text-sm font-medium rounded bg-primary text-white">1</button>
                        <button className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-400 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-50" disabled>
                            <span className="material-icons text-[18px]">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminManageUsers;
