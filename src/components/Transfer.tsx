import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Calendar, Plane, Check, Users, Star, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import DateTimePicker from './DateTimePicker';

const vehicles = [
    {
        id: 'ekonomik',
        name: 'Ekonomik',
        description: 'Sedan araç',
        capacity: '1-3 Yolcu',
        price: 900,
        image: 'https://images.unsplash.com/photo-1677522375397-b7a40324dfb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWRhbiUyMGNhciUyMHNpZGUlMjB2aWV3fGVufDF8fHx8MTc2OTc5NTgzOXww&ixlib=rb-4.1.0&q=80&w=1080',
        bgColor: 'from-gray-100 to-gray-300',
        iconColor: 'text-gray-600',
    },
    {
        id: 'vip',
        name: 'VIP Transfer',
        description: 'Mercedes Vito',
        capacity: '1-6 Yolcu',
        price: 1400,
        image: 'https://images.unsplash.com/photo-1653673337360-59a1afa7d67a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMG1lcmNlZGVzJTIwdml0byUyMHZhbnxlbnwxfHx8fDE3Njk3OTU4Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        popular: true,
        bgColor: 'from-blue-100 to-blue-300',
        iconColor: 'text-blue-600',
    },
    {
        id: 'minibus',
        name: 'Minibüs',
        description: 'Sprinter',
        capacity: '7-14 Yolcu',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1669886845445-c2350d2431f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pYnVzJTIwcGFzc2VuZ2VyJTIwdmFufGVufDF8fHx8MTc2OTc5NTg0MHww&ixlib=rb-4.1.0&q=80&w=1080',
        bgColor: 'from-green-100 to-green-300',
        iconColor: 'text-green-600',
    },
];

export default function Transfer() {
    const navigate = useNavigate();
    const [selectedVehicle, setSelectedVehicle] = useState('vip');
    const [from, setFrom] = useState('Ev - Kadıköy');
    const [to, setTo] = useState('İstanbul Havalimanı');
    const [date, setDate] = useState('Yarın, 08:30');
    const [flightCode, setFlightCode] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);

    const handleBookTransfer = () => {
        navigate('/transfer-confirmation');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Map Background */}
            <div className="relative h-[50vh] bg-gray-300">
                <ImageWithFallback
                    src="https://images.unsplash.com/photo-1687325599804-b770b48dfc5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc3RhbmJ1bCUyMG1hcCUyMHN0cmVldHxlbnwxfHx8fDE3Njk3OTU3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Map"
                    className="w-full h-full object-cover"
                />

                {/* Back Button */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                >
                    <ArrowLeft className="w-5 h-5 text-[#212121]" />
                </button>

                {/* Route Info Card */}
                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
                    <div className="bg-white rounded-2xl p-4 shadow-lg">
                        <h2 className="font-bold text-[#212121] mb-4">Transfer Detayları</h2>

                        {/* From Input */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-5 h-5 text-green-600" />
                            </div>
                            <input
                                type="text"
                                value={from}
                                onChange={(e) => setFrom(e.target.value)}
                                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-[#212121] focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                            />
                        </div>

                        {/* To Input */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-5 h-5 text-red-600" />
                            </div>
                            <input
                                type="text"
                                value={to}
                                onChange={(e) => setTo(e.target.value)}
                                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-[#212121] focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                            />
                        </div>

                        {/* Date Input */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <Calendar className="w-5 h-5 text-blue-600" />
                            </div>
                            <button
                                onClick={() => setShowDatePicker(true)}
                                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-left text-[#212121] hover:border-[#FF6D00] transition-colors"
                            >
                                {date}
                            </button>
                        </div>

                        {/* Flight Code Input */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <Plane className="w-5 h-5 text-purple-600" />
                            </div>
                            <input
                                type="text"
                                placeholder="Uçuş Kodu (Opsiyonel)"
                                value={flightCode}
                                onChange={(e) => setFlightCode(e.target.value)}
                                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Vehicle Selection */}
            <div className="px-4 py-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-[#212121]">Araç Seçimi</h2>
                    <p className="text-sm text-gray-500">{vehicles.length} seçenek</p>
                </div>

                {/* Horizontal scrolling container */}
                <div className="relative -mx-4 px-4">
                    <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
                        {vehicles.map((vehicle) => {
                            const isSelected = selectedVehicle === vehicle.id;
                            return (
                                <button
                                    key={vehicle.id}
                                    onClick={() => setSelectedVehicle(vehicle.id)}
                                    className={`flex-shrink-0 w-[280px] snap-center transition-all ${isSelected ? 'scale-100' : 'scale-95 opacity-80'
                                        }`}
                                >
                                    <div
                                        className={`relative bg-gradient-to-br ${vehicle.bgColor} rounded-3xl p-5 h-[320px] overflow-hidden transition-all ${isSelected
                                                ? 'ring-4 ring-[#FF6D00] shadow-2xl'
                                                : 'shadow-lg hover:shadow-xl'
                                            }`}
                                    >
                                        {/* Popular Badge */}
                                        {vehicle.popular && (
                                            <div className="absolute top-4 right-4 bg-[#FF6D00] text-white px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg z-10">
                                                <Star className="w-3.5 h-3.5" fill="currentColor" />
                                                <span className="text-xs font-bold">Popüler</span>
                                            </div>
                                        )}

                                        {/* Selected Indicator */}
                                        {isSelected && (
                                            <div className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-lg z-10">
                                                <Check className="w-5 h-5 text-[#FF6D00]" strokeWidth={3} />
                                            </div>
                                        )}

                                        {/* Vehicle Image */}
                                        <div className="absolute top-12 left-0 right-0 h-32 flex items-center justify-center">
                                            <ImageWithFallback
                                                src={vehicle.image}
                                                alt={vehicle.name}
                                                className="w-64 h-32 object-contain drop-shadow-2xl"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm rounded-t-3xl p-5">
                                            <h3 className="text-xl font-bold text-[#212121] mb-1">
                                                {vehicle.name}
                                            </h3>
                                            <p className="text-sm text-gray-600 mb-3">{vehicle.description}</p>

                                            {/* Capacity */}
                                            <div className="flex items-center gap-2 mb-4">
                                                <div className={`w-8 h-8 bg-gradient-to-br ${vehicle.bgColor} rounded-lg flex items-center justify-center`}>
                                                    <Users className={`w-4 h-4 ${vehicle.iconColor}`} />
                                                </div>
                                                <span className="text-sm font-medium text-gray-700">
                                                    {vehicle.capacity}
                                                </span>
                                            </div>

                                            {/* Price */}
                                            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                                                <div>
                                                    <p className="text-xs text-gray-500 mb-0.5">Başlangıç Fiyatı</p>
                                                    <p className="text-2xl font-bold text-[#FF6D00]">
                                                        {vehicle.price}₺
                                                    </p>
                                                </div>
                                                {isSelected && (
                                                    <div className="bg-[#FF6D00] text-white px-4 py-2 rounded-xl font-semibold text-sm">
                                                        Seçildi
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="flex items-center justify-center gap-2 mt-4">
                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.id}
                            className={`h-1.5 rounded-full transition-all ${selectedVehicle === vehicle.id
                                    ? 'w-8 bg-[#FF6D00]'
                                    : 'w-1.5 bg-gray-300'
                                }`}
                        />
                    ))}
                </div>

                {/* Features List */}
                <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm">
                    <h3 className="font-bold text-[#212121] mb-3 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[#FF6D00]" />
                        Transfer Avantajları
                    </h3>
                    <div className="space-y-2">
                        {[
                            'Profesyonel sürücü',
                            'Kapıdan kapıya hizmet',
                            '7/24 müşteri desteği',
                            'Ücretsiz iptal (24 saat öncesine kadar)',
                        ].map((feature, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Check className="w-3 h-3 text-green-600" strokeWidth={3} />
                                </div>
                                <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Book Button */}
            <div className="fixed bottom-0 left-0 right-0 px-6 py-4 bg-white border-t border-gray-200">
                <button
                    onClick={handleBookTransfer}
                    className="w-full bg-[#212121] text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                >
                    Transfer Ayarla - {vehicles.find(v => v.id === selectedVehicle)?.price}₺
                </button>
            </div>

            {/* Date Time Picker Modal */}
            <DateTimePicker
                isOpen={showDatePicker}
                onClose={() => setShowDatePicker(false)}
                onConfirm={(selectedDate) => setDate(selectedDate)}
                initialDate={date}
            />
        </div>
    );
}