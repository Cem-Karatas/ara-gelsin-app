import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { X, Phone, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const trackingStages = [
    { id: 'preparing', name: 'Hazırlanıyor', completed: true },
    { id: 'courier', name: 'Kuryede', completed: true },
    { id: 'delivered', name: 'Teslim Edildi', completed: false },
];

export default function Tracking() {
    const navigate = useNavigate();
    const [estimatedMinutes, setEstimatedMinutes] = useState(12);

    // Simulate countdown
    useEffect(() => {
        const interval = setInterval(() => {
            setEstimatedMinutes((prev) => (prev > 1 ? prev - 1 : prev));
        }, 60000); // Update every minute

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-screen bg-gray-900 relative overflow-hidden">
            {/* Map Background */}
            <div className="absolute inset-0">
                <ImageWithFallback
                    src="https://images.unsplash.com/photo-1687325599804-b770b48dfc5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc3RhbmJ1bCUyMG1hcCUyMHN0cmVldHxlbnwxfHx8fDE3Njk3OTU3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Map"
                    className="w-full h-full object-cover opacity-60"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900" />
            </div>

            {/* Close Button */}
            <button
                onClick={() => navigate('/dashboard')}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg z-20"
            >
                <X className="w-5 h-5 text-[#212121]" />
            </button>

            {/* Courier Icon (animated) */}
            <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                    {/* Pulsing circle */}
                    <div className="absolute inset-0 bg-[#FF6D00] rounded-full opacity-25 animate-ping" />
                    {/* Main icon */}
                    <div className="relative w-16 h-16 bg-[#FF6D00] rounded-full flex items-center justify-center shadow-xl">
                        <span className="text-3xl">🏍️</span>
                    </div>
                </div>
            </div>

            {/* Route Line Indicator */}
            <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/2">
                <svg className="w-full h-full opacity-80">
                    <path
                        d="M 10 100 Q 100 50, 200 100"
                        stroke="#FF6D00"
                        strokeWidth="3"
                        fill="none"
                        strokeDasharray="8,4"
                    />
                </svg>
            </div>

            {/* Bottom Sheet */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-10">
                <div className="px-6 py-6">
                    {/* Progress Bar */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            {trackingStages.map((stage, index) => (
                                <div key={stage.id} className="flex flex-col items-center flex-1">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${stage.completed
                                                ? 'bg-[#FF6D00]'
                                                : 'bg-gray-200'
                                            }`}
                                    >
                                        {stage.completed ? (
                                            <span className="text-white text-xl">✓</span>
                                        ) : (
                                            <div className="w-3 h-3 bg-gray-400 rounded-full" />
                                        )}
                                    </div>
                                    <p
                                        className={`text-xs text-center ${stage.completed ? 'text-[#FF6D00] font-semibold' : 'text-gray-500'
                                            }`}
                                    >
                                        {stage.name}
                                    </p>
                                    {index < trackingStages.length - 1 && (
                                        <div className="absolute left-0 right-0 top-5 h-0.5 bg-gray-200 -z-10" />
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="relative h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="absolute left-0 top-0 bottom-0 bg-[#FF6D00] rounded-full transition-all duration-1000"
                                style={{ width: '66%' }}
                            />
                        </div>
                    </div>

                    {/* Status */}
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-[#212121] mb-2">
                            Siparişin Yolda
                        </h2>
                        <p className="text-lg text-gray-600">
                            Tahmini Varış: <span className="font-semibold text-[#FF6D00]">{estimatedMinutes} dk</span>
                        </p>
                    </div>

                    {/* Courier Info */}
                    <div className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gray-300 rounded-full overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                                src="https://images.unsplash.com/photo-1659353740059-5554fb2ac89e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VyaWVyJTIwZGVsaXZlcnklMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3OTU5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Courier"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <p className="font-bold text-[#212121] mb-1">Ahmet Yılmaz</p>
                            <p className="text-sm text-gray-600">Kuryeniz</p>
                            <div className="flex items-center gap-1 mt-1">
                                <span className="text-[#FF6D00]">★</span>
                                <span className="text-sm font-semibold">4.9</span>
                                <span className="text-xs text-gray-500">(2847 teslimat)</span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                                <Phone className="w-5 h-5 text-white" />
                            </button>
                            <button className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <MessageSquare className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/courier-chat')}
                            className="flex-1 bg-white border-2 border-[#FF6D00] text-[#FF6D00] py-3 rounded-xl font-semibold hover:bg-orange-50 transition-colors">
                            Mesaj
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-gray-50 rounded-2xl p-4">
                        <h3 className="font-semibold text-[#212121] mb-3">Sipariş Detayları</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">2x Kaşarlı Dürüm</span>
                                <span className="font-semibold text-[#212121]">440₺</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">1x Ayran</span>
                                <span className="font-semibold text-[#212121]">25₺</span>
                            </div>
                            <div className="border-t border-gray-200 pt-2 mt-2">
                                <div className="flex justify-between">
                                    <span className="font-bold text-[#212121]">Toplam</span>
                                    <span className="font-bold text-[#FF6D00] text-lg">465₺</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}