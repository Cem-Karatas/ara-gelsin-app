import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Settings, MapPin, CreditCard, Headphones, LogOut, ChevronRight, ShoppingBag, Heart, MessageSquare, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Profile() {
    const navigate = useNavigate();
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const stats = [
        { label: 'Siparişlerim', value: 12, icon: <ShoppingBag className="w-5 h-5" /> },
        { label: 'Favoriler', value: 5, icon: <Heart className="w-5 h-5" /> },
        { label: 'Yorumlar', value: 2, icon: <MessageSquare className="w-5 h-5" /> },
    ];

    const menuItems = [
        {
            id: 'settings',
            icon: <Settings className="w-5 h-5" />,
            label: 'Hesap Ayarları',
            onClick: () => alert('Hesap ayarları sayfası yakında eklenecek'),
        },
        {
            id: 'addresses',
            icon: <MapPin className="w-5 h-5" />,
            label: 'Adreslerim',
            onClick: () => alert('Adresler sayfası yakında eklenecek'),
        },
        {
            id: 'payments',
            icon: <CreditCard className="w-5 h-5" />,
            label: 'Ödeme Yöntemleri',
            onClick: () => alert('Ödeme yöntemleri sayfası yakında eklenecek'),
        },
        {
            id: 'support',
            icon: <Headphones className="w-5 h-5" />,
            label: 'Canlı Destek',
            onClick: () => alert('Destek hattı: 0850 XXX XX XX'),
        },
    ];

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate('/dashboard')} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Profilim</h1>
                </div>
            </div>

            {/* Profile Header */}
            <div className="bg-white px-4 pt-6 pb-6 mt-1">
                <div className="flex flex-col items-center">
                    {/* Avatar */}
                    <div className="relative mb-4">
                        <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200">
                            <ImageWithFallback
                                src="https://images.unsplash.com/photo-1715423058726-ddea1ec51b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYWxlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5NzUzNzcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#FF6D00] rounded-full flex items-center justify-center shadow-lg">
                            <Camera className="w-4 h-4 text-white" />
                        </button>
                    </div>

                    {/* Name */}
                    <h1 className="text-2xl font-bold text-[#212121] mb-1">Cem Karataş</h1>
                    <p className="text-sm text-gray-600">cem.karatas@email.com</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                    {stats.map((stat) => (
                        <div key={stat.label} className="bg-gray-50 rounded-xl p-3 text-center">
                            <div className="flex justify-center mb-2 text-[#FF6D00]">
                                {stat.icon}
                            </div>
                            <p className="text-2xl font-bold text-[#212121] mb-1">{stat.value}</p>
                            <p className="text-xs text-gray-600">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Menu Items */}
            <div className="mt-4 px-4 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={item.onClick}
                        className="w-full bg-white rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-[#212121]">
                                {item.icon}
                            </div>
                            <span className="font-semibold text-[#212121]">{item.label}</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                ))}
            </div>

            {/* Logout Button */}
            <div className="px-4 mt-6">
                <button
                    onClick={() => setShowLogoutConfirm(true)}
                    className="w-full bg-white border-2 border-red-500 text-red-500 rounded-xl py-4 font-bold hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
                >
                    <LogOut className="w-5 h-5" />
                    Çıkış Yap
                </button>
            </div>

            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
                    <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
                        <h2 className="text-xl font-bold text-[#212121] mb-2">Çıkış yapmak istediğinize emin misiniz?</h2>
                        <p className="text-gray-600 mb-6">Tekrar giriş yapmanız gerekecek.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                className="flex-1 bg-gray-100 text-[#212121] py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                            >
                                İptal
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors"
                            >
                                Çıkış Yap
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}