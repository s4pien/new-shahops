
import React, { useState, useContext } from 'react';
import { AppContext } from './contexts/AppContext';
import ManagerPortal from './pages/manager/ManagerPortal';
import TechnicianPortal from './pages/technician/TechnicianPortal';
import { User } from './types';
import { USERS } from './constants';

const RoleSwitcher: React.FC = () => {
    const { currentUser, setCurrentUser } = useContext(AppContext);

    const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedUser = USERS.find(u => u.id === e.target.value);
        if (selectedUser) {
            setCurrentUser(selectedUser);
        }
    };

    return (
        <div className="fixed top-4 right-4 z-50">
            <select
                value={currentUser.id}
                onChange={handleRoleChange}
                className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
                {USERS.map((user: User) => (
                    <option key={user.id} value={user.id}>
                        Login as: {user.name} ({user.role})
                    </option>
                ))}
            </select>
        </div>
    );
};


const App: React.FC = () => {
    const { currentUser } = useContext(AppContext);
    
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <RoleSwitcher />
            {currentUser.role === 'manager' ? <ManagerPortal /> : <TechnicianPortal />}
        </div>
    );
};

export default App;
