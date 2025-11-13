
import React, { useState, useMemo, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Activity, ActivityStatus } from '../../types';
import { CGD_DATA } from '../../constants';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const AllActivities: React.FC = () => {
    const { activities, approveMultipleActivities } = useContext(AppContext);
    
    const [filters, setFilters] = useState({ cgdName: '', locationName: '', status: '' });
    const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
    
    const initialVisibleColumns = {
        technicianName: true,
        activityType: true,
        cgdName: true,
        locationName: true,
        serialNumber: true,
        submissionDate: true,
        status: true,
        travelDistance: false,
        partsReplaced: false
    };
    const [visibleColumns, setVisibleColumns] = useState(initialVisibleColumns);

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSelectActivity = (id: string) => {
        setSelectedActivities(prev =>
            prev.includes(id) ? prev.filter(actId => actId !== id) : [...prev, id]
        );
    };

    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            const pendingIds = filteredActivities.filter(a => a.status === 'pending').map(a => a.id);
            setSelectedActivities(pendingIds);
        } else {
            setSelectedActivities([]);
        }
    };
    
    const handleBulkApprove = () => {
        approveMultipleActivities(selectedActivities);
        setSelectedActivities([]);
    };

    const toggleColumn = (key: keyof typeof initialVisibleColumns) => {
        setVisibleColumns(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const filteredActivities = useMemo(() => {
        return activities.filter(activity => {
            return (
                (filters.cgdName === '' || activity.cgdName === filters.cgdName) &&
                (filters.locationName === '' || activity.locationName === filters.locationName) &&
                (filters.status === '' || activity.status === filters.status)
            );
        });
    }, [activities, filters]);

    const availableLocations = filters.cgdName ? CGD_DATA.find(c => c.name === filters.cgdName)?.locations || [] : [];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">All Activities</h1>
            <Card>
                <div className="p-4 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                         <select name="cgdName" value={filters.cgdName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                            <option value="">All CGDs</option>
                            {CGD_DATA.map(cgd => <option key={cgd.name} value={cgd.name}>{cgd.name}</option>)}
                        </select>
                         <select name="locationName" value={filters.locationName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" disabled={!filters.cgdName}>
                            <option value="">All Locations</option>
                            {availableLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                        <select name="status" value={filters.status} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                            <option value="">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="relative">
                            <button className="p-2 border rounded bg-white dark:bg-gray-700">Column Visibility</button>
                            {/* Dropdown for column visibility would go here */}
                        </div>
                        <Button onClick={handleBulkApprove} disabled={selectedActivities.length === 0}>
                            Approve Selected ({selectedActivities.length})
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="p-4"><input type="checkbox" onChange={handleSelectAll} /></th>
                                {visibleColumns.technicianName && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Technician</th>}
                                {visibleColumns.activityType && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Activity Type</th>}
                                {visibleColumns.cgdName && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">CGD</th>}
                                {visibleColumns.locationName && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Location</th>}
                                {visibleColumns.serialNumber && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Serial No.</th>}
                                {visibleColumns.submissionDate && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>}
                                {visibleColumns.status && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>}
                                {visibleColumns.travelDistance && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Travel (KM)</th>}
                                {visibleColumns.partsReplaced && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Parts</th>}
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredActivities.map(activity => (
                                <tr key={activity.id}>
                                    <td className="p-4"><input type="checkbox" checked={selectedActivities.includes(activity.id)} onChange={() => handleSelectActivity(activity.id)} disabled={activity.status !== 'pending'} /></td>
                                    {visibleColumns.technicianName && <td className="px-6 py-4 text-sm">{activity.technicianName}</td>}
                                    {visibleColumns.activityType && <td className="px-6 py-4 text-sm">{activity.activityType}</td>}
                                    {visibleColumns.cgdName && <td className="px-6 py-4 text-sm">{activity.cgdName}</td>}
                                    {visibleColumns.locationName && <td className="px-6 py-4 text-sm">{activity.locationName}</td>}
                                    {visibleColumns.serialNumber && <td className="px-6 py-4 text-sm">{activity.serialNumber}</td>}
                                    {visibleColumns.submissionDate && <td className="px-6 py-4 text-sm">{new Date(activity.submissionDate).toLocaleDateString()}</td>}
                                    {visibleColumns.status && <td className="px-6 py-4 text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            activity.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                                            activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                                            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                                        }`}>{activity.status}</span>
                                    </td>}
                                    {visibleColumns.travelDistance && <td className="px-6 py-4 text-sm">{activity.travelDistance}</td>}
                                    {visibleColumns.partsReplaced && <td className="px-6 py-4 text-sm">{activity.partsReplaced.length}</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default AllActivities;
