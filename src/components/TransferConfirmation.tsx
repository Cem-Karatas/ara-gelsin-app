import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Calendar, Users, Briefcase, CreditCard, Wallet, Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const paymentMethods = [
    { id: 'credit', name: 'Kredi Kartı', icon: CreditCard, last4: '****4242' },
    { id: 'wallet', name: 'Cüzdan', icon: Wallet, balance: '850₺' },
];

export default function TransferConfirmation() {
    const navigate = useNavigate();
    const [selectedPayment, setSelectedPayment] = useState('credit');
    const [luggageCount, setLuggageCount] = useState(2);

    const transferDetails = {
        from: 'Ev - Kadıköy',
        to: 'İstanbul Havalimanı',
        date: '31 Ocak 2026',
        time: '08:30',
        vehicle: 'Mercedes Vito',
        capacity: '1-6 Yolcu',
        fare: 1200,
        serviceFee: 200,
    };

    const total = transferDetails.fare + transferDetails.serviceFee;

    const handleConfirmPayment = () => {
        alert('Ödeme başarılı! Aracınız çağrılıyor...');
        navigate('/tracking');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Transfer Onayı</h1>
                </div>
            </div>

            {/* Route Visualization */}
            <div className="bg-white mx-4 mt-4 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#212121] mb-4">Rota Bilgileri</h2>

                <div className="relative">
                    {/* From */}
                    <div className="flex items-start gap-3 mb-6">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-green-600" fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 mb-1">Kalkış</p>
                            <p className="font-semibold text-[#212121]">{transferDetails.from}</p>
                        </div>
                    </div>

                    {/* Connecting Line */}
                    <div className="absolute left-5 top-10 bottom-20 w-0.5 bg-gradient-to-b from-green-600 via-gray-300 to-red-600"></div>

                    {/* To */}
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-red-600" fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 mb-1">Varış</p>
                            <p className="font-semibold text-[#212121]">{transferDetails.to}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transfer Details */}
            <div className="bg-white mx-4 mt-4 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#212121] mb-4">Transfer Detayları</h2>

                <div className="space-y-4">
                    {/* Date & Time */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500">Tarih & Saat</p>
                            <p className="font-semibold text-[#212121]">
                                {transferDetails.date}, {transferDetails.time}
                            </p>
                        </div>
                    </div>

                    {/* Vehicle */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Users className="w-5 h-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500">Araç Tipi</p>
                            <p className="font-semibold text-[#212121]">{transferDetails.vehicle}</p>
                            <p className="text-xs text-gray-500">{transferDetails.capacity}</p>
                        </div>
                    </div>

                    {/* Luggage Counter */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <Briefcase className="w-5 h-5 text-[#FF6D00]" />
                        </div>
                        <div className="flex-1">
                            <p className="text-xs text-gray-500">Bagaj Sayısı</p>
                            <div className="flex items-center gap-3 mt-1">
                                <button
                                    onClick={() => setLuggageCount(Math.max(0, luggageCount - 1))}
                                    className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                                >
                                    <span className="text-xl font-bold text-[#212121]">−</span>
                                </button>
                                <span className="font-bold text-[#212121] min-w-[30px] text-center">
                                    {luggageCount}
                                </span>
                                <button
                                    onClick={() => setLuggageCount(luggageCount + 1)}
                                    className="w-8 h-8 bg-[#FF6D00] rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"
                                >
                                    <span className="text-xl font-bold text-white">+</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-white mx-4 mt-4 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#212121] mb-4">Ücret Detayları</h2>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Transfer Ücreti</span>
                        <span className="font-semibold text-[#212121]">{transferDetails.fare}₺</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600">Hizmet Bedeli</span>
                        <span className="font-semibold text-[#212121]">{transferDetails.serviceFee}₺</span>
                    </div>
                    <div className="border-t border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-[#212121]">Toplam Tutar</span>
                            <span className="text-2xl font-bold text-[#FF6D00]">{total}₺</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white mx-4 mt-4 rounded-2xl p-6 shadow-sm">
                <h2 className="font-bold text-[#212121] mb-4">Ödeme Yöntemi</h2>

                <div className="space-y-3">
                    {paymentMethods.map((method) => {
                        const IconComponent = method.icon;
                        const isSelected = selectedPayment === method.id;

                        return (
                            <button
                                key={method.id}
                                onClick={() => setSelectedPayment(method.id)}
                                className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${isSelected
                                        ? 'bg-orange-50 border-2 border-[#FF6D00]'
                                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                                    }`}
                            >
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-[#FF6D00]' : 'bg-gray-200'
                                        }`}
                                >
                                    <IconComponent
                                        className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-600'}`}
                                    />
                                </div>
                                <div className="flex-1 text-left">
                                    <p className="font-semibold text-[#212121]">{method.name}</p>
                                    <p className="text-sm text-gray-600">
                                        {method.last4 || method.balance}
                                    </p>
                                </div>
                                <div
                                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected
                                            ? 'border-[#FF6D00] bg-[#FF6D00]'
                                            : 'border-gray-300'
                                        }`}
                                >
                                    {isSelected && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Confirm Button */}
            <div className="fixed bottom-0 left-0 right-0 bg-white px-6 py-4 border-t border-gray-200 shadow-lg">
                <button
                    onClick={handleConfirmPayment}
                    className="w-full bg-[#FF6D00] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#FF8A00] transition-colors"
                >
                    Ödemeyi Yap ve Aracı Çağır
                </button>
                <p className="text-center text-xs text-gray-500 mt-2">
                    Ödeme sonrası iptal ve iade koşulları geçerlidir
                </p>
            </div>
        </div>
    );
}
