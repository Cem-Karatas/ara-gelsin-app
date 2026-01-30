import { useState } from 'react';
import { X } from 'lucide-react';

interface DateTimePickerProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (datetime: string) => void;
    initialDate: string;
}

const months = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
];

const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const minutes = ['00', '15', '30', '45'];

export default function DateTimePicker({ isOpen, onClose, onConfirm, initialDate }: DateTimePickerProps) {
    const today = new Date();
    const [selectedDay, setSelectedDay] = useState(today.getDate() + 1); // Tomorrow
    const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
    const [selectedYear, setSelectedYear] = useState(today.getFullYear());
    const [selectedHour, setSelectedHour] = useState('08');
    const [selectedMinute, setSelectedMinute] = useState('30');

    if (!isOpen) return null;

    const getDaysInMonth = (month: number, year: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    const handleConfirm = () => {
        const formattedDate = `${selectedDay} ${months[selectedMonth]}, ${selectedHour}:${selectedMinute}`;
        onConfirm(formattedDate);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-[#212121]">Tarih & Saat Seç</h2>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                    >
                        <X className="w-5 h-5 text-[#212121]" />
                    </button>
                </div>

                {/* Calendar */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <button
                            onClick={() => {
                                if (selectedMonth === 0) {
                                    setSelectedMonth(11);
                                    setSelectedYear(selectedYear - 1);
                                } else {
                                    setSelectedMonth(selectedMonth - 1);
                                }
                            }}
                            className="text-[#FF6D00] font-bold text-xl px-3 py-1">
                            ←
                        </button>
                        <h3 className="font-bold text-[#212121]">
                            {months[selectedMonth]} {selectedYear}
                        </h3>
                        <button
                            onClick={() => {
                                if (selectedMonth === 11) {
                                    setSelectedMonth(0);
                                    setSelectedYear(selectedYear + 1);
                                } else {
                                    setSelectedMonth(selectedMonth + 1);
                                }
                            }}
                            className="text-[#FF6D00] font-bold text-xl px-3 py-1">
                            →
                        </button>
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-2">
                        {days.map((day) => {
                            const isSelected = day === selectedDay;
                            const isPast =
                                selectedYear === today.getFullYear() &&
                                selectedMonth === today.getMonth() &&
                                day < today.getDate();

                            return (
                                <button
                                    key={day}
                                    onClick={() => !isPast && setSelectedDay(day)}
                                    disabled={isPast}
                                    className={`aspect-square rounded-full flex items-center justify-center font-semibold transition-colors ${isSelected
                                            ? 'bg-[#FF6D00] text-white'
                                            : isPast
                                                ? 'text-gray-300 cursor-not-allowed'
                                                : 'hover:bg-orange-100 text-[#212121]'
                                        }`}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Time Picker */}
                <div className="mb-6">
                    <h3 className="font-bold text-[#212121] mb-3">Saat Seçin</h3>
                    <div className="flex gap-3">
                        {/* Hours */}
                        <div className="flex-1">
                            <label className="block text-sm text-gray-600 mb-2">Saat</label>
                            <select
                                value={selectedHour}
                                onChange={(e) => setSelectedHour(e.target.value)}
                                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-[#212121] font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                            >
                                {hours.map((hour) => (
                                    <option key={hour} value={hour}>
                                        {hour}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Minutes */}
                        <div className="flex-1">
                            <label className="block text-sm text-gray-600 mb-2">Dakika</label>
                            <select
                                value={selectedMinute}
                                onChange={(e) => setSelectedMinute(e.target.value)}
                                className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-[#212121] font-semibold focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                            >
                                {minutes.map((minute) => (
                                    <option key={minute} value={minute}>
                                        {minute}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Selected DateTime Preview */}
                <div className="bg-orange-50 rounded-2xl p-4 mb-6">
                    <p className="text-sm text-gray-600 mb-1">Seçilen Zaman:</p>
                    <p className="text-xl font-bold text-[#FF6D00]">
                        {selectedDay} {months[selectedMonth]} {selectedYear}, {selectedHour}:{selectedMinute}
                    </p>
                </div>

                {/* Confirm Button */}
                <button
                    onClick={handleConfirm}
                    className="w-full bg-[#FF6D00] text-white py-4 rounded-xl font-bold hover:bg-[#FF8A00] transition-colors"
                >
                    Zamanı Onayla
                </button>
            </div>
        </div>
    );
}
