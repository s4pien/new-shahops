
import React, { useContext, useMemo } from 'react';
import { AppContext } from '../../contexts/AppContext';
import Card from '../../components/ui/Card';

const KpiCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <Card>
    <div className="flex items-center">
      <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </Card>
);

const Icons = {
    Breakdowns: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z"/><path d="M6 13V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v9"/><path d="M12 4v3"/><path d="M12 13v3"/><path d="M10 21v-2"/><path d="M14 21v-2"/></svg>,
    Maintenance: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
    ActiveDispensers: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"/><path d="M4 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z"/><path d="M10.8 4.8 12 2l1.2 2.8"/><path d="M8 11V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v7"/><path d="M18 11V4a2 2 0 0 0-2-2h-1"/><path d="M6 11V4a2 2 0 0 1 2-2h1"/><path d="m5 19-1.2 2.8M19 19l1.2 2.8"/><path d="M12 19h.01"/></svg>,
    NewDispensers: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M10 21v-4a2 2 0 0 1 2-2h4"/><path d="M3 10a7 7 0 0 1 7-7 7 7 0 0 1 7 7"/></svg>,
};


const ManagerDashboard: React.FC = () => {
  const { activities, dispensers } = useContext(AppContext);

  const kpiData = useMemo(() => {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const activitiesThisMonth = activities.filter(
      (act) => new Date(act.submissionDate) >= firstDayOfMonth
    );

    const totalBreakdowns = activitiesThisMonth.filter(
      (act) => act.activityType === 'Breakdown Maintenance'
    ).length;
    
    const pmCompleted = activitiesThisMonth.filter(
      (act) => act.activityType === 'Preventive Maintenance' && act.status === 'approved'
    ).length;

    const newDispensers = activitiesThisMonth.filter(
      (act) => (act.activityType === 'Commissioning' || act.activityType === 'Commercialization') && act.status === 'approved'
    ).length;

    const totalActiveDispensers = dispensers.filter(d => d.status === 'active').length;

    return {
      totalBreakdowns,
      pmCompleted,
      totalActiveDispensers,
      newDispensers,
    };
  }, [activities, dispensers]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Manager Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Breakdowns (This Month)" value={kpiData.totalBreakdowns} icon={Icons.Breakdowns} />
        <KpiCard title="PM Tasks Completed (This Month)" value={kpiData.pmCompleted} icon={Icons.Maintenance} />
        <KpiCard title="Total Active Dispensers" value={kpiData.totalActiveDispensers} icon={Icons.ActiveDispensers} />
        <KpiCard title="New Dispensers (This Month)" value={kpiData.newDispensers} icon={Icons.NewDispensers} />
      </div>
       <div className="mt-8">
            <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Technician</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Activity Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Serial No.</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {activities.slice(0, 5).map(activity => (
                                <tr key={activity.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{activity.technicianName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{activity.activityType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{activity.serialNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{new Date(activity.submissionDate).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            activity.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                                            activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                                            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                        }`}>
                                            {activity.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    </div>
  );
};

export default ManagerDashboard;
