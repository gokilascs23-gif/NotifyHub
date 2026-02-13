import React from 'react';
import UserHeader from '../components/UserHeader';
import UserSidebar from '../components/UserSidebar';

const UserLayout = ({ children }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-200 antialiased min-h-screen">
            <UserHeader />
            <div className="flex pt-16 min-h-screen">
                <UserSidebar />
                <main className="flex-1 md:ml-64 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default UserLayout;
