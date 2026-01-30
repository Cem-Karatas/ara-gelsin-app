import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Trash2, MapPin, CreditCard, Wallet, Plus, Minus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const initialCartItems = [
    {
        id: '1',
        name: 'Kaşarlı Dürüm',
        restaurant: 'Zirve Döner',
        price: 220,
        quantity: 2,
    },
    {
        id: '2',
        name: 'Ayran',
        restaurant: 'Zirve Döner',
        price: 25,
        quantity: 1,
    },
];

export default function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState(initialCartItems);
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [courierNote, setCourierNote] = useState('');

    const deliveryFee = 30;

    const updateQuantity = (id: string, delta: number) => {
        setCartItems((items) =>
            items.map((item) =>
                item.id === id
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const removeItem = (id: string) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };

    const getSubtotal = () => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    const getTotal = () => {
        return getSubtotal() + deliveryFee;
    };

    const handleConfirmOrder = () => {
        navigate('/tracking');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Header */}
            <div className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate(-1)} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Sepetim</h1>
                </div>
                <button className="p-2">
                    <Trash2 className="w-5 h-5 text-red-500" />
                </button>
            </div>

            <div className="px-4 py-4 space-y-4">
                {/* Delivery Address */}
                <div className="bg-white rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-[#212121]">Teslimat Adresi</h3>
                        <button
                            onClick={() => navigate('/address')}
                            className="text-[#FF6D00] font-semibold text-sm hover:underline"
                        >
                            Değiştir
                        </button>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-[#FF6D00] bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-5 h-5 text-[#FF6D00]" />
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-[#212121] mb-1">Ev - Kadıköy</p>
                            <p className="text-sm text-gray-600">Caferağa Mah. Moda Cad. No:42 D:8</p>
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <h2 className="font-bold text-[#212121] mb-4">Sipariş Detayları</h2>
                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between">
                                <div className="flex-1">
                                    <p className="font-semibold text-[#212121]">{item.name}</p>
                                    <p className="text-sm text-gray-600">{item.restaurant}</p>
                                    <p className="text-sm font-semibold text-[#212121] mt-1">
                                        {item.price}₺
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                                    >
                                        <Minus className="w-4 h-4 text-[#212121]" strokeWidth={2.5} />
                                    </button>
                                    <span className="font-bold text-[#212121] min-w-[20px] text-center">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="w-8 h-8 bg-[#FF6D00] rounded-full flex items-center justify-center hover:bg-[#FF8A00]"
                                    >
                                        <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <h2 className="font-bold text-[#212121] mb-4">Ödeme Yöntemi</h2>
                    <div className="space-y-3">
                        <button
                            onClick={() => setSelectedPayment('card')}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-colors ${selectedPayment === 'card'
                                    ? 'border-[#FF6D00] bg-orange-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="font-semibold text-[#212121]">Kredi Kartı</p>
                                <p className="text-sm text-gray-600">Mastercard •••• 8842</p>
                            </div>
                            {selectedPayment === 'card' && (
                                <div className="w-5 h-5 bg-[#FF6D00] rounded-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full" />
                                </div>
                            )}
                        </button>

                        <button
                            onClick={() => setSelectedPayment('cash')}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-colors ${selectedPayment === 'cash'
                                    ? 'border-[#FF6D00] bg-orange-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Wallet className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="font-semibold text-[#212121]">Kapıda Ödeme</p>
                                <p className="text-sm text-gray-600">Nakit veya Kart</p>
                            </div>
                            {selectedPayment === 'cash' && (
                                <div className="w-5 h-5 bg-[#FF6D00] rounded-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full" />
                                </div>
                            )}
                        </button>
                    </div>
                </div>

                {/* Courier Note */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <label className="block font-semibold text-[#212121] mb-2">
                        Kurye Notu (Opsiyonel)
                    </label>
                    <textarea
                        value={courierNote}
                        onChange={(e) => setCourierNote(e.target.value)}
                        placeholder="Kapı zili çalışmıyor, lütfen arayın..."
                        rows={3}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent resize-none"
                    />
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                    <h2 className="font-bold text-[#212121] mb-4">Sipariş Özeti</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between text-gray-600">
                            <span>Ara Toplam</span>
                            <span>{getSubtotal()}₺</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Teslimat Ücreti</span>
                            <span>{deliveryFee}₺</span>
                        </div>
                        <div className="border-t border-gray-200 pt-2 mt-2">
                            <div className="flex justify-between">
                                <span className="font-bold text-[#212121] text-lg">Toplam</span>
                                <span className="font-bold text-[#212121] text-lg">
                                    {getTotal()}₺
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky Footer */}
            <div className="fixed bottom-0 left-0 right-0 bg-[#FF6D00] px-6 py-4 z-20">
                <button
                    onClick={handleConfirmOrder}
                    className="w-full bg-white text-[#FF6D00] py-4 rounded-xl font-bold hover:bg-orange-50 transition-colors"
                >
                    Siparişi Onayla - {getTotal()}₺
                </button>
            </div>
        </div>
    );
}