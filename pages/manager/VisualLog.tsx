
import React, { useState, useMemo, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { CGD_DATA } from '../../constants';
import { ActivityType } from '../../types';
import Card from '../../components/ui/Card';

const Gallery: React.FC = () => {
    const { activities } = useContext(AppContext);
    const [filters, setFilters] = useState({ activityType: '', cgdName: '', locationName: '' });

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const allPhotos = useMemo(() => {
        return activities.flatMap(activity => 
            activity.photos.map(photoUrl => ({
                ...activity,
                photoUrl
            }))
        );
    }, [activities]);

    const filteredPhotos = useMemo(() => {
        return allPhotos.filter(photo => {
            return (
                (filters.activityType === '' || photo.activityType === filters.activityType) &&
                (filters.cgdName === '' || photo.cgdName === filters.cgdName) &&
                (filters.locationName === '' || photo.locationName === filters.locationName)
            );
        });
    }, [allPhotos, filters]);

    const availableLocations = filters.cgdName ? CGD_DATA.find(c => c.name === filters.cgdName)?.locations || [] : [];
    const activityTypes: ActivityType[] = ['Preventive Maintenance', 'Breakdown Maintenance', 'W/M Stamping', 'Commissioning', 'Commercialization'];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Gallery</h1>
            <Card>
                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 border-b dark:border-gray-700">
                    <select name="activityType" value={filters.activityType} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <option value="">All Activity Types</option>
                        {activityTypes.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                    <select name="cgdName" value={filters.cgdName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                        <option value="">All CGDs</option>
                        {CGD_DATA.map(cgd => <option key={cgd.name} value={cgd.name}>{cgd.name}</option>)}
                    </select>
                    <select name="locationName" value={filters.locationName} onChange={handleFilterChange} className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" disabled={!filters.cgdName}>
                        <option value="">All Locations</option>
                        {availableLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                </div>
                <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {filteredPhotos.map((photo, index) => (
                        <div key={`${photo.id}-${index}`} className="group relative">
                            <img src={photo.photoUrl} alt={`${photo.activityType} at ${photo.stationName}`} className="w-full h-40 object-cover rounded-lg shadow-md" />
                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex flex-col justify-end p-2 text-white">
                                <p className="text-xs font-bold">{photo.activityType}</p>
                                <p className="text-xs">{photo.serialNumber}</p>
                            </div>
                        </div>
                    ))}
                </div>
                 {filteredPhotos.length === 0 && <p className="p-4 text-center text-gray-500">No photos match the current filters.</p>}
            </Card>
        </div>
    );
};

export default Gallery;