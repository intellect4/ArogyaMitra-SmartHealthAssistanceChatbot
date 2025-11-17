import React, { useState } from 'react';
import usePersistentState from '../hooks/usePersistentState';
import useTranslation from '../hooks/useTranslation';

const CalendarScreen: React.FC = () => {
    const { t, language } = useTranslation();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [notes, setNotes] = usePersistentState<{ [key: string]: string }>('arogya-mitra-calendar-notes', {});
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [currentNote, setCurrentNote] = useState('');

    const daysOfWeek = t('daysOfWeekShort') as unknown as string[];

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDayClick = (day: number) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        setSelectedDate(date);
        const dateString = date.toDateString();
        setCurrentNote(notes[dateString] || '');
    };

    const handleSaveNote = () => {
        if (selectedDate) {
            const dateString = selectedDate.toDateString();
            const newNotes = { ...notes, [dateString]: currentNote };
            setNotes(newNotes);
            setSelectedDate(null);
            setCurrentNote('');
        }
    };
    
    const renderCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const calendarDays = [];

        for (let i = 0; i < firstDay; i++) {
            calendarDays.push(<div key={`empty-${i}`} className="p-2"></div>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateString = date.toDateString();
            const isToday = new Date().toDateString() === dateString;
            const hasNote = notes[dateString];

            calendarDays.push(
                <div 
                    key={day} 
                    className={`p-2 border rounded-lg text-center cursor-pointer hover:bg-teal-100 relative ${isToday ? 'bg-teal-200 font-bold' : 'bg-white'}`}
                    onClick={() => handleDayClick(day)}
                >
                    {day}
                    {hasNote && <div className="absolute bottom-1 right-1 h-2 w-2 bg-red-500 rounded-full"></div>}
                </div>
            );
        }

        return calendarDays;
    };

    return (
        <div className="p-4 bg-gray-50 h-full flex flex-col">
            <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={handlePrevMonth} className="font-bold text-teal-600">&lt;</button>
                    <h2 className="text-xl font-bold text-gray-800">
                        {currentDate.toLocaleString(language, { month: 'long', year: 'numeric' })}
                    </h2>
                    <button onClick={handleNextMonth} className="font-bold text-teal-600">&gt;</button>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-gray-500">
                    {daysOfWeek.map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2 mt-2">
                    {renderCalendar()}
                </div>
            </div>

            {selectedDate && (
                <div className="bg-white p-4 rounded-lg shadow-sm flex-grow flex flex-col">
                    <h3 className="font-bold text-gray-700 mb-2">{t('noteFor')} {selectedDate.toLocaleDateString(language)}</h3>
                    <textarea
                        value={currentNote}
                        onChange={(e) => setCurrentNote(e.target.value)}
                        className="w-full h-full flex-grow p-2 border rounded-md focus:ring-teal-500 focus:border-teal-500"
                        placeholder={t('calendarPlaceholder')}
                    />
                    <div className="flex justify-end gap-2 mt-4">
                         <button 
                            onClick={() => setSelectedDate(null)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                        >
                            {t('cancel')}
                        </button>
                        <button 
                            onClick={handleSaveNote}
                            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                        >
                            {t('saveNote')}
                        </button>
                    </div>
                </div>
            )}
            
            {!selectedDate && Object.keys(notes).filter(k => notes[k]).length > 0 && (
                 <div className="bg-white p-4 rounded-lg shadow-sm flex-grow overflow-y-auto">
                    <h3 className="font-bold text-gray-700 mb-2">{t('upcomingNotes')}</h3>
                    <ul className="space-y-2">
                        {Object.entries(notes)
                            .filter(([, note]) => note) // Only show notes that are not empty
                            .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
                            .map(([date, note]) => (
                            <li key={date} className="p-2 bg-gray-100 rounded">
                                <p className="font-semibold text-sm">{new Date(date).toLocaleDateString(language)}</p>
                                <p className="text-sm text-gray-600">{note}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CalendarScreen;