
import React, { useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import Card from '../../components/ui/Card';

const ProfileField: React.FC<{ label: string; value: string; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="flex items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="text-gray-500 dark:text-gray-400 mr-4">{icon}</div>
        <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
            <p className="font-medium">{value}</p>
        </div>
    </div>
);

const Icons = {
    Mail: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    Phone: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    Location: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
}


const TechnicianProfile: React.FC = () => {
    const { currentUser } = useContext(AppContext);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Profile</h1>
            <Card>
                <div className="flex flex-col items-center p-6">
                    <img
                        src={currentUser.profilePicture}
                        alt={currentUser.name}
                        className="w-24 h-24 rounded-full mb-4 shadow-lg"
                    />
                    <h2 className="text-xl font-bold">{currentUser.name}</h2>
                    <p className="text-gray-500 dark:text-gray-400">{currentUser.role}</p>
                </div>
                <div className="border-t dark:border-gray-700 p-6 space-y-3">
                    <ProfileField label="Email Address" value={currentUser.email} icon={Icons.Mail} />
                    <ProfileField label="Phone Number" value={currentUser.phone} icon={Icons.Phone} />
                    <ProfileField label="Location" value={currentUser.location} icon={Icons.Location} />
                </div>
            </Card>
        </div>
    );
};

export default TechnicianProfile;
