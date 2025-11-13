
import React, { useState, useMemo, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { CGD_DATA } from '../../constants';
import Card from '../../components/ui/Card';

const DispenserDirectory: React.FC = () => {
    const { dispensers } = useContext(AppContext);
    const [filters, setFilters] = useState({ cgdName: '', locationName: '' });

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const filteredDispensers = useMemo(() => {
        return dispensers.filter(dispenser => {
            return (
                (filters.cgdName === '' || dispenser.cgdName === filters.cgdName) &&
                (filters.locationName === '' || dispenser.locationName === filters.locationName)
            );
        });
    }, [dispensers, filters]);
    
    const availableLocations = filters.cgdName ? CGD_DATA.find(c => c.name === filters.cgdName)?.locations || [] : [];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dispenser Directory</h1>
            <Card>
                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 border-b dark:border-gray-700">
                     <select name="cgdName" value={filters.cgdName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <option value="">All CGDs</option>
                        {CGD_DATA.map(cgd => <option key={cgd.name} value={cgd.name}>{cgd.name}</option>)}
                    </select>
                     <select name="locationName" value={filters.locationName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" disabled={!filters.cgdName}>
                        <option value="">All Locations (GA)</option>
                        {availableLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Serial Number</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">CGD Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Location (GA)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Station Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {filteredDispensers.map(dispenser => (
                                <tr key={dispenser.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{dispenser.serialNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{dispenser.cgdName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{dispenser.locationName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{dispenser.stationName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            dispenser.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
                                        }`}>{dispenser.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default DispenserDirectory;
