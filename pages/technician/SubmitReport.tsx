import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { Activity, ActivityType, ReplacedPart } from '../../types';
import { CGD_DATA, DISPENSERS } from '../../constants';
import Accordion from '../../components/ui/Accordion';
import Button from '../../components/ui/Button';

type FormState = Omit<Activity, 'id' | 'technicianId' | 'technicianName' | 'submissionDate' | 'status'>;

const initialFormState: FormState = {
    cgdName: '',
    locationName: '',
    stationName: '',
    serialNumber: '',
    activityType: 'Preventive Maintenance',
    readings: { armA: 0, armB: 0, totalizer: 0, fmt: 0 },
    travelDistance: 0,
    partsReplaced: [],
    photos: [],
    isNewDispenser: false,
};

const SubmitReport: React.FC<{ setView: (view: any) => void }> = ({ setView }) => {
    const { addActivity } = useContext(AppContext);
    const [formState, setFormState] = useState<FormState>(initialFormState);
    const [partName, setPartName] = useState('');
    const [partQty, setPartQty] = useState(1);

    const isNewDispenserActivity = formState.activityType === 'Commissioning' || formState.activityType === 'Commercialization';

    useEffect(() => {
        setFormState(prev => ({ ...prev, isNewDispenser: isNewDispenserActivity }));
    }, [isNewDispenserActivity]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleReadingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({
            ...prev,
            readings: { ...prev.readings, [name]: Number(value) }
        }));
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files).slice(0, 4 - formState.photos.length);
            // FIX: Add explicit type for 'file' to resolve type inference issue.
            files.forEach((file: File) => {
                const reader = new FileReader();
                reader.onload = (event) => {
                    if(event.target?.result) {
                        setFormState(prev => ({
                            ...prev,
                            photos: [...prev.photos, event.target.result as string]
                        }));
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };
    
    const removePhoto = (index: number) => {
        setFormState(prev => ({
            ...prev,
            photos: prev.photos.filter((_, i) => i !== index)
        }));
    };

    const addPart = () => {
        if (partName && partQty > 0) {
            setFormState(prev => ({
                ...prev,
                partsReplaced: [...prev.partsReplaced, { name: partName, quantity: partQty }]
            }));
            setPartName('');
            setPartQty(1);
        }
    };
    
    const removePart = (index: number) => {
        setFormState(prev => ({
            ...prev,
            partsReplaced: prev.partsReplaced.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Fix: Removed status from the call to addActivity, as it's now handled by the context. This fixes a misleading type error.
        addActivity(formState);
        alert('Report submitted successfully!');
        setView('dashboard');
    };

    const availableLocations = formState.cgdName ? CGD_DATA.find(c => c.name === formState.cgdName)?.locations || [] : [];
    const availableSerialNumbers = formState.locationName ? DISPENSERS.filter(d => d.locationName === formState.locationName).map(d => d.serialNumber) : [];
    
    const activityTypes: ActivityType[] = ['Preventive Maintenance', 'Breakdown Maintenance', 'W/M Stamping', 'Commissioning', 'Commercialization'];

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Submit New Report</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Accordion title="1. Site Information" defaultOpen>
                    <div className="space-y-4">
                        <select name="activityType" value={formState.activityType} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                             {activityTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                        <select name="cgdName" value={formState.cgdName} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600">
                            <option value="">Select CGD</option>
                            {CGD_DATA.map(cgd => <option key={cgd.name} value={cgd.name}>{cgd.name}</option>)}
                        </select>
                        <select name="locationName" value={formState.locationName} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" disabled={!formState.cgdName}>
                            <option value="">Select Location (GA)</option>
                            {availableLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                         <input type="text" name="stationName" placeholder="Station Name" value={formState.stationName} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        {isNewDispenserActivity ? (
                            <input type="text" name="serialNumber" placeholder="Enter New Serial Number" value={formState.serialNumber} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        ) : (
                            <select name="serialNumber" value={formState.serialNumber} onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" disabled={!formState.locationName}>
                                <option value="">Select Serial Number</option>
                                {availableSerialNumbers.map(sn => <option key={sn} value={sn}>{sn}</option>)}
                            </select>
                        )}
                    </div>
                </Accordion>

                <Accordion title="2. Dispenser Readings">
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" name="armA" placeholder="Arm A Reading" onChange={handleReadingChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        <input type="number" name="armB" placeholder="Arm B Reading" onChange={handleReadingChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        <input type="number" name="totalizer" placeholder="Totalizer Reading" onChange={handleReadingChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        <input type="number" name="fmt" placeholder="FMT Reading" onChange={handleReadingChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                    </div>
                </Accordion>

                <Accordion title="3. Travel & Parts">
                    <div className="space-y-4">
                        <input type="number" name="travelDistance" placeholder="Travel Distance (KM)" onChange={handleInputChange} required className="w-full p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600" />
                        <div>
                            <h4 className="font-semibold mb-2">Parts Replaced</h4>
                            {formState.partsReplaced.map((part, index) => (
                                <div key={index} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-2 rounded mb-1">
                                    <span>{part.name} (x{part.quantity})</span>
                                    <button type="button" onClick={() => removePart(index)} className="text-red-500">X</button>
                                </div>
                            ))}
                            <div className="flex gap-2 mt-2">
                                <input type="text" placeholder="Part Name" value={partName} onChange={e => setPartName(e.target.value)} className="flex-grow p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                                <input type="number" placeholder="Qty" value={partQty} onChange={e => setPartQty(Number(e.target.value))} className="w-20 p-2 border rounded bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600"/>
                                <Button type="button" onClick={addPart}>Add</Button>
                            </div>
                        </div>
                    </div>
                </Accordion>

                <Accordion title="4. Photo Evidence">
                    <div>
                        <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} disabled={formState.photos.length >= 4} className="mb-4" />
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {formState.photos.map((photo, index) => (
                                <div key={index} className="relative">
                                    <img src={photo} className="w-full h-24 object-cover rounded" />
                                    <button type="button" onClick={() => removePhoto(index)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">X</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </Accordion>

                <Button type="submit" size="lg" className="w-full">Submit Report</Button>
            </form>
        </div>
    );
};

export default SubmitReport;