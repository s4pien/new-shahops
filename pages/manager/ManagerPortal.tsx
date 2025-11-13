
import React, { useState } from 'react';
import ManagerDashboard from './ManagerDashboard';
import ApprovalQueue from './ApprovalQueue';
import DispenserDirectory from './DispenserDirectory';
import Gallery from './VisualLog';
import TechnicianList from './TechnicianList';
import AllActivities from './AllActivities';

type ManagerView = 'dashboard' | 'all-activities' | 'approval-queue' | 'dispensers' | 'gallery' | 'technicians';

const NavItem: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
    icon: React.ReactNode;
}> = ({ label, isActive, onClick, icon }) => (
    <button
        onClick={onClick}
        className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
            isActive
                ? 'bg-indigo-600 text-white'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
    >
        {icon}
        <span className="ml-3">{label}</span>
    </button>
);

const Icons = {
    Dashboard: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20V16"/></svg>,
    AllActivities: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>,
    ApprovalQueue: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>,
    Dispensers: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"/><path d="M4 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"/><path d="M10.8 4.8 12 2l1.2 2.8"/><path d="M8 11V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v7"/><path d="M18 11V4a2 2 0 0 0-2-2h-1"/><path d="M6 11V4a2 2 0 0 1 2-2h1"/><path d="m5 19-1.2 2.8M19 19l1.2 2.8"/><path d="M12 19h.01"/></svg>,
    Gallery: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m20.4 14.5-3.4-3.4a2 2 0 0 0-2.8 0L7 18"/></svg>,
    Technicians: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
}

const ManagerPortal: React.FC = () => {
  const [view, setView] = useState<ManagerView>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <ManagerDashboard />;
      case 'all-activities':
        return <AllActivities />;
      case 'approval-queue':
        return <ApprovalQueue />;
      case 'dispensers':
        return <DispenserDirectory />;
      case 'gallery':
        return <Gallery />;
      case 'technicians':
        return <TechnicianList />;
      default:
        return <ManagerDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={`relative bg-white dark:bg-gray-800 shadow-lg ${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300`}>
        <div className="p-4">
           <h1 className={`font-bold text-xl text-indigo-600 dark:text-indigo-400 ${!isSidebarOpen && 'hidden'}`}>Manager Portal</h1>
        </div>
        <nav className="flex flex-col p-4 space-y-2">
            <NavItem label="Dashboard" icon={Icons.Dashboard} isActive={view === 'dashboard'} onClick={() => setView('dashboard')} />
            <NavItem label="All Activities" icon={Icons.AllActivities} isActive={view === 'all-activities'} onClick={() => setView('all-activities')} />
            <NavItem label="Approval Queue" icon={Icons.ApprovalQueue} isActive={view === 'approval-queue'} onClick={() => setView('approval-queue')} />
            <NavItem label="Dispensers" icon={Icons.Dispensers} isActive={view === 'dispensers'} onClick={() => setView('dispensers')} />
            <NavItem label="Gallery" icon={Icons.Gallery} isActive={view === 'gallery'} onClick={() => setView('gallery')} />
            <NavItem label="Technicians" icon={Icons.Technicians} isActive={view === 'technicians'} onClick={() => setView('technicians')} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default ManagerPortal;