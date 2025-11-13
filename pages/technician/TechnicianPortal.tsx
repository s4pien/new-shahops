
import React, { useState } from 'react';
import TechnicianDashboard from './TechnicianDashboard';
import SubmitReport from './SubmitReport';
import TechnicianProfile from './TechnicianProfile';

type TechnicianView = 'dashboard' | 'submit-report' | 'profile';

const NavItem: React.FC<{label: string, icon: React.ReactNode, isActive: boolean, onClick: () => void}> = ({ label, icon, isActive, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs sm:text-sm ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'}`}>
        {icon}
        <span>{label}</span>
    </button>
);

const Icons = {
    Dashboard: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20V16"/></svg>,
    Submit: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>,
    Profile: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
}


const TechnicianPortal: React.FC = () => {
    const [view, setView] = useState<TechnicianView>('dashboard');

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <TechnicianDashboard setView={setView} />;
            case 'submit-report':
                return <SubmitReport setView={setView} />;
            case 'profile':
                return <TechnicianProfile />;
            default:
                return <TechnicianDashboard setView={setView} />;
        }
    };

    return (
        <div className="flex flex-col h-screen">
            <main className="flex-1 overflow-y-auto pb-20">
                <div className="p-4 sm:p-6">
                    {renderView()}
                </div>
            </main>
            
            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-[0_-2px_5px_rgba(0,0,0,0.1)] flex justify-around">
                <NavItem label="Dashboard" icon={Icons.Dashboard} isActive={view === 'dashboard'} onClick={() => setView('dashboard')} />
                
                {/* Special centered button */}
                <div className="relative -top-6">
                   <button 
                     onClick={() => setView('submit-report')}
                     className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
                   >
                     {Icons.Submit}
                     <span className="sr-only">Submit New Report</span>
                   </button>
                </div>

                <NavItem label="Profile" icon={Icons.Profile} isActive={view === 'profile'} onClick={() => setView('profile')} />
            </div>
        </div>
    );
};

export default TechnicianPortal;
