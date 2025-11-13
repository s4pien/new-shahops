
import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Activity } from '../../types';
import Card from '../../components/ui/Card';

const StatCard: React.FC<{ title: string; value: number }> = ({ title, value }) => (
  <Card className="text-center">
    <p className="text-3xl font-bold">{value}</p>
    <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
  </Card>
);

const ActivityItem: React.FC<{ activity: Activity }> = ({ activity }) => (
    <div className="p-4 border-b dark:border-gray-700">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-semibold">{activity.activityType}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{activity.serialNumber} @ {activity.stationName}</p>
            </div>
             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                activity.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
            }`}>
                {activity.status}
            </span>
        </div>
        <p className="text-xs text-gray-400 mt-1">{new Date(activity.submissionDate).toLocaleString()}</p>
    </div>
);

const TechnicianDashboard: React.FC<{ setView: (view: any) => void }> = ({ setView }) => {
    const { currentUser, activities } = useContext(AppContext);
    const [activeTab, setActiveTab] = useState<'pending' | 'approved'>('pending');

    const techActivities = useMemo(() => {
        return activities.filter(act => act.technicianId === currentUser.id);
    }, [activities, currentUser]);

    const stats = useMemo(() => {
        const now = new Date();
        const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        const pending = techActivities.filter(a => a.status === 'pending').length;
        const approvedThisMonth = techActivities.filter(
            a => a.status === 'approved' && new Date(a.submissionDate) >= firstDayOfMonth
        ).length;
        
        return { pending, approvedThisMonth };
    }, [techActivities]);
    
    const displayedActivities = techActivities.filter(a => a.status === activeTab).slice(0, 10);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Welcome, {currentUser.name.split(' ')[0]}!</h1>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
                <StatCard title="Pending Reports" value={stats.pending} />
                <StatCard title="Approved This Month" value={stats.approvedThisMonth} />
            </div>

            <Card>
                <h2 className="text-lg font-semibold p-4 border-b dark:border-gray-700">My Activity Feed</h2>
                <div className="flex border-b dark:border-gray-700">
                    <button
                        onClick={() => setActiveTab('pending')}
                        className={`flex-1 p-3 text-sm font-medium ${activeTab === 'pending' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                    >
                        Pending
                    </button>
                    <button
                        onClick={() => setActiveTab('approved')}
                        className={`flex-1 p-3 text-sm font-medium ${activeTab === 'approved' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
                    >
                        Approved
                    </button>
                </div>
                <div>
                    {displayedActivities.length > 0 ? (
                        displayedActivities.map(act => <ActivityItem key={act.id} activity={act} />)
                    ) : (
                        <p className="p-6 text-center text-gray-500">No {activeTab} activities found.</p>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default TechnicianDashboard;
