
import React, { useState, useContext } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { User } from '../../types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const AddTechnicianModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { addTechnician } = useContext(AppContext);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', location: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Password would be handled securely in a real app
        addTechnician(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Add New Technician</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    <input type="password" name="password" placeholder="Initial Password" required className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit">Add Technician</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const TechnicianList: React.FC = () => {
    const { users } = useContext(AppContext);
    const [isModalOpen, setModalOpen] = useState(false);

    const technicians = users.filter(user => user.role === 'technician');

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Technician List</h1>
                <Button onClick={() => setModalOpen(true)}>Add Technician</Button>
            </div>
            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Phone</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Location</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {technicians.map(tech => (
                                <tr key={tech.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center">
                                        <img src={tech.profilePicture} alt={tech.name} className="w-8 h-8 rounded-full mr-3"/>
                                        {tech.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{tech.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{tech.phone}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">{tech.location}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
            {isModalOpen && <AddTechnicianModal onClose={() => setModalOpen(false)} />}
        </div>
    );
};

export default TechnicianList;
