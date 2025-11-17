import React, { useState } from 'react';
import usePersistentState from '../hooks/usePersistentState';
import useTranslation from '../hooks/useTranslation';

interface Medication {
  id: number;
  name: string;
  dosage: string;
  time: string;
}

const MedicationRemindersScreen: React.FC = () => {
  const [medications, setMedications] = usePersistentState<Medication[]>('arogya-mitra-medications', []);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('');
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !time) return;
    const newMedication: Medication = {
      id: Date.now(),
      name,
      dosage,
      time,
    };
    setMedications([...medications, newMedication].sort((a,b) => a.time.localeCompare(b.time)));
    // Reset form
    setName('');
    setDosage('');
    setTime('');
    setShowForm(false);
  };

  const deleteMedication = (id: number) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  return (
    <div className="p-6 bg-gray-50 h-full overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{t('medicationReminders')}</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-teal-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors"
        >
          {showForm ? t('cancel') : `+ ${t('add')}`}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('medicationName')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('medicationDosage')}</label>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{t('medicationTime')}</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
              required
            />
          </div>
          <button type="submit" className="w-full bg-teal-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-700">
            {t('medicationSave')}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {medications.length > 0 ? (
          medications.map(med => (
            <div key={med.id} className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
              <div>
                <p className="font-bold text-lg text-gray-800">{med.name}</p>
                {med.dosage && <p className="text-sm text-gray-600">{med.dosage}</p>}
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-teal-600">{med.time}</p>
                <button onClick={() => deleteMedication(med.id)} className="text-sm text-red-500 hover:text-red-700">
                  {t('delete')}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500">{t('medicationNone')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationRemindersScreen;