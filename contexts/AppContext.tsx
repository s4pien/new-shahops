import React, { createContext, useState, ReactNode } from 'react';
import { User, Activity, Dispenser, ActivityStatus } from '../types';
import { USERS, ACTIVITIES, DISPENSERS } from '../constants';

interface AppContextType {
    currentUser: User;
    setCurrentUser: (user: User) => void;
    users: User[];
    activities: Activity[];
    dispensers: Dispenser[];
    addActivity: (activity: Omit<Activity, 'id' | 'technicianId' | 'technicianName' | 'submissionDate' | 'status'>) => void;
    updateActivityStatus: (activityId: string, status: ActivityStatus) => void;
    approveMultipleActivities: (activityIds: string[]) => void;
    addTechnician: (technician: Omit<User, 'id' | 'role' | 'profilePicture'>) => void;
}

export const AppContext = createContext<AppContextType>(null!);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User>(USERS[0]);
    const [users, setUsers] = useState<User[]>(USERS);
    const [activities, setActivities] = useState<Activity[]>(ACTIVITIES);
    const [dispensers, setDispensers] = useState<Dispenser[]>(DISPENSERS);

    const addActivity = (activityData: Omit<Activity, 'id' | 'technicianId' | 'technicianName' | 'submissionDate' | 'status'>) => {
        const newActivity: Activity = {
            ...activityData,
            id: `act-${Date.now()}`,
            technicianId: currentUser.id,
            technicianName: currentUser.name,
            submissionDate: new Date().toISOString(),
            status: 'pending',
        };
        setActivities(prev => [newActivity, ...prev]);
    };

    const updateActivityStatus = (activityId: string, status: ActivityStatus) => {
        const activityToUpdate = activities.find(act => act.id === activityId);
    
        if (activityToUpdate && status === 'approved' && activityToUpdate.isNewDispenser) {
            // Check if a dispenser with this serial number already exists to avoid duplicates
            if (!dispensers.some(d => d.serialNumber === activityToUpdate.serialNumber)) {
                const newDispenser: Dispenser = {
                    id: `disp-${Date.now()}`,
                    serialNumber: activityToUpdate.serialNumber,
                    cgdName: activityToUpdate.cgdName,
                    locationName: activityToUpdate.locationName,
                    stationName: activityToUpdate.stationName,
                    status: 'active',
                };
                setDispensers(prev => [newDispenser, ...prev]);
            }
        }

        setActivities(prev =>
            prev.map(act => (act.id === activityId ? { ...act, status } : act))
        );
    };

    const approveMultipleActivities = (activityIds: string[]) => {
        const newDispensersToAdd: Dispenser[] = [];
        const activitiesToUpdate = activities.filter(act => activityIds.includes(act.id));
        
        activitiesToUpdate.forEach(act => {
            if (act.isNewDispenser) {
                // Check if dispenser already exists before queuing it for addition
                 if (!dispensers.some(d => d.serialNumber === act.serialNumber) && !newDispensersToAdd.some(d => d.serialNumber === act.serialNumber)) {
                    newDispensersToAdd.push({
                        id: `disp-${Date.now()}-${act.serialNumber}`,
                        serialNumber: act.serialNumber,
                        cgdName: act.cgdName,
                        locationName: act.locationName,
                        stationName: act.stationName,
                        status: 'active',
                    });
                }
            }
        });
    
        if (newDispensersToAdd.length > 0) {
            setDispensers(prev => [...newDispensersToAdd, ...prev]);
        }

        setActivities(prev =>
            prev.map(act =>
                activityIds.includes(act.id) ? { ...act, status: 'approved' } : act
            )
        );
    };

    const addTechnician = (technicianData: Omit<User, 'id' | 'role' | 'profilePicture'>) => {
         const newTechnician: User = {
            ...technicianData,
            id: `user-${Date.now()}`,
            role: 'technician',
            profilePicture: `https://picsum.photos/seed/${technicianData.name}/200`,
        };
        setUsers(prev => [...prev, newTechnician]);
    };

    const value = {
        currentUser,
        setCurrentUser,
        users,
        activities,
        dispensers,
        addActivity,
        updateActivityStatus,
        approveMultipleActivities,
        addTechnician,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};