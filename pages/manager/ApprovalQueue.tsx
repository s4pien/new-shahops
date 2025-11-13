
import React, { useContext, useMemo } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Activity } from '../../types';
import Accordion from '../../components/ui/Accordion';
import Button from '../../components/ui/Button';

const ActivityDetails: React.FC<{ activity: Activity }> = ({ activity }) => (
    <div className="text-sm space-y-4">
        <div>
            <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Readings</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <p><strong>Arm A:</strong> {activity.readings.armA}</p>
                <p><strong>Arm B:</strong> {activity.readings.armB}</p>
                <p><strong>Totalizer:</strong> {activity.readings.totalizer}</p>
                <p><strong>FMT:</strong> {activity.readings.fmt}</p>
            </div>
        </div>
        <div>
            <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Travel & Parts</h4>
            <p><strong>Travel Distance:</strong> {activity.travelDistance} KM</p>
            {activity.partsReplaced.length > 0 && (
                <div>
                    <strong>Parts Replaced:</strong>
                    <ul className="list-disc list-inside ml-4">
                        {activity.partsReplaced.map(part => (
                            <li key={part.name}>{part.name} (x{part.quantity})</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
        {activity.photos.length > 0 && (
             <div>
                <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Photos</h4>
                <div className="flex flex-wrap gap-2">
                    {activity.photos.map((photo, index) => (
                        <img key={index} src={photo} alt={`Activity ${index + 1}`} className="w-24 h-24 object-cover rounded-md" />
                    ))}
                </div>
            </div>
        )}
    </div>
);


const ApprovalQueue: React.FC = () => {
    const { activities, updateActivityStatus } = useContext(AppContext);

    const pendingActivities = useMemo(() => {
        return activities.filter(act => act.status === 'pending');
    }, [activities]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-2">Approval Queue</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{pendingActivities.length} activities waiting for your review.</p>
            
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                {pendingActivities.length > 0 ? (
                    pendingActivities.map(activity => (
                        <Accordion
                            key={activity.id}
                            title={
                                <div className="flex justify-between items-center w-full pr-4">
                                    <div className="text-left">
                                        <p className="font-bold">{activity.activityType}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            {activity.technicianName} @ {activity.serialNumber} on {new Date(activity.submissionDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-sm">{activity.cgdName} - {activity.locationName}</p>
                                    </div>
                                </div>
                            }
                        >
                            <ActivityDetails activity={activity} />
                            <div className="mt-4 flex gap-2 justify-end">
                                <Button variant="danger" size="sm" onClick={() => updateActivityStatus(activity.id, 'rejected')}>Reject</Button>
                                <Button variant="success" size="sm" onClick={() => updateActivityStatus(activity.id, 'approved')}>Approve</Button>
                            </div>
                        </Accordion>
                    ))
                ) : (
                    <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                        No pending activities. Great job!
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApprovalQueue;
