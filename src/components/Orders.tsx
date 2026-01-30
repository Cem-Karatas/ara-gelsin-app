import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Clock, RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const activeOrders = [
    {
        id: '1',
        restaurant: 'Zirve Döner',
        items: ['2x Kaşarlı Dürüm', '1x Ayran'],
        status: 'Yolda',
        statusColor: 'text-orange-600',
        statusBg: 'bg-orange-100',
        price: 465,
        estimatedTime: '12 dk',
        address: 'Ev - Kadıköy',
    },
    {
        id: '2',
        restaurant: 'Migros Jet',
        items: ['Süt, Ekmek, Peynir'],
        status: 'Hazırlanıyor',
        statusColor: 'text-blue-600',
        statusBg: 'bg-blue-100',
        price: 185,
        estimatedTime: '25 dk',
        address: 'Ev - Kadıköy',
    },
];

const pastOrders = [
    {
        id: '1',
        restaurant: 'Pizza Locale',
        logo: '🍕',
        items: ['Margarita Pizza', 'Coca Cola'],
        date: '29 Ocak 2026',
        price: 320,
    },
    {
        id: '2',
        restaurant: 'Burger King',
        logo: '🍔',
        items: ['Whopper Menü', 'Onion Rings'],
        date: '28 Ocak 2026',
        price: 280,
    },
    {
        id: '3',
        restaurant: 'Starbucks',
        logo: '☕',
        items: ['Caramel Macchiato', 'Cheesecake'],
        date: '27 Ocak 2026',
        price: 195,
    },
    {
        id: '4',
        restaurant: 'Sushi Bar',
        logo: '🍱',
        items: ['California Roll', 'Edamame'],
        date: '25 Ocak 2026',
        price: 420,
    },
];

export default function Orders() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

    const handleReorder = (orderId: string) => {
        alert('Sipariş sepete eklendi!');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                    <button onClick={() => navigate('/dashboard')} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Siparişlerim</h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('active')}
                        className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${activeTab === 'active'
                                ? 'bg-[#FF6D00] text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                    >
                        Aktif Siparişler
                    </button>
                    <button
                        onClick={() => setActiveTab('past')}
                        className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${activeTab === 'past'
                                ? 'bg-[#FF6D00] text-white'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                    >
                        Geçmiş
                    </button>
                </div>
            </div>

            <div className="px-4 py-6">
                {/* Active Orders */}
                {activeTab === 'active' && (
                    <div className="space-y-4">
                        {activeOrders.length > 0 ? (
                            activeOrders.map((order) => (
                                <div key={order.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                                    {/* Map Preview */}
                                    <div className="h-32 relative bg-gray-200">
                                        <ImageWithFallback
                                            src="https://images.unsplash.com/photo-1687325599804-b770b48dfc5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc3RhbmJ1bCUyMG1hcCUyMHN0cmVldHxlbnwxfHx8fDE3Njk3OTU3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                                            alt="Map"
                                            className="w-full h-full object-cover opacity-60"
                                        />
                                        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                            <Clock className="w-4 h-4 text-[#FF6D00]" />
                                            <span className="text-sm font-semibold text-[#212121]">
                                                {order.estimatedTime}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Order Details */}
                                    <div className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <h3 className="font-bold text-[#212121] mb-1">
                                                    {order.restaurant}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    {order.items.join(', ')}
                                                </p>
                                            </div>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold ${order.statusBg} ${order.statusColor}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                                            <MapPin className="w-4 h-4" />
                                            <span>{order.address}</span>
                                        </div>

                                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                            <p className="text-lg font-bold text-[#212121]">
                                                {order.price}₺
                                            </p>
                                            <button
                                                onClick={() => navigate('/tracking')}
                                                className="bg-[#FF6D00] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#FF8A00] transition-colors"
                                            >
                                                Takip Et
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📦</div>
                                <p className="text-gray-600 font-semibold">Aktif siparişiniz yok</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Past Orders */}
                {activeTab === 'past' && (
                    <div className="space-y-3">
                        {pastOrders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm"
                            >
                                {/* Logo */}
                                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                                    {order.logo}
                                </div>

                                {/* Details */}
                                <div className="flex-1">
                                    <h3 className="font-bold text-[#212121] mb-1">
                                        {order.restaurant}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-1">
                                        {order.items.join(', ')}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <p className="text-xs text-gray-500">{order.date}</p>
                                        <p className="text-sm font-bold text-[#212121]">{order.price}₺</p>
                                    </div>
                                </div>

                                {/* Reorder Button */}
                                <button
                                    onClick={() => handleReorder(order.id)}
                                    className="bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    <RotateCcw className="w-5 h-5 text-[#FF6D00]" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
