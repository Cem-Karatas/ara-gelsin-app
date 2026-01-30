import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, MapPin, Home, Briefcase, Plus, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const savedAddresses = [
    {
        id: '1',
        type: 'home',
        label: 'Ev',
        address: 'Kadıköy, Caferağa Mahallesi, Moda Caddesi No:42, İstanbul',
        icon: Home,
        isPrimary: true,
    },
    {
        id: '2',
        type: 'work',
        label: 'İş',
        address: 'Şişli, Mecidiyeköy, Büyükdere Caddesi No:127, İstanbul',
        icon: Briefcase,
        isPrimary: false,
    },
    {
        id: '3',
        type: 'favorite',
        label: 'Annem',
        address: 'Üsküdar, Acıbadem Mahallesi, Çeçen Sokak No:15, İstanbul',
        icon: Star,
        isPrimary: false,
    },
];

export default function AddressSelection() {
    const navigate = useNavigate();
    const [selectedAddress, setSelectedAddress] = useState(savedAddresses[0].id);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectAddress = (addressId: string) => {
        setSelectedAddress(addressId);
    };

    const handleConfirm = () => {
        const address = savedAddresses.find((a) => a.id === selectedAddress);
        alert(`Adres seçildi: ${address?.label}`);
        navigate(-1);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white px-4 py-4 shadow-sm z-10">
                <div className="flex items-center gap-3 mb-4">
                    <button onClick={() => navigate(-1)} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Adres Seç</h1>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Adres veya konum ara..."
                        className="w-full bg-gray-100 rounded-xl pl-11 pr-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                    />
                </div>
            </div>

            {/* Map Preview */}
            <div className="h-48 relative bg-gray-200">
                <ImageWithFallback
                    src="https://images.unsplash.com/photo-1687325599804-b770b48dfc5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpc3RhbmJ1bCUyMG1hcCUyMHN0cmVldHxlbnwxfHx8fDE3Njk3OTU3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Map"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10" />

                {/* Current Location Pin */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <MapPin className="w-10 h-10 text-[#FF6D00] drop-shadow-lg" fill="#FF6D00" />
                </div>

                {/* Use Current Location Button */}
                <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
                    <MapPin className="w-4 h-4 text-[#FF6D00]" />
                    <span className="text-sm font-semibold text-[#212121]">Konumumu Kullan</span>
                </button>
            </div>

            {/* Saved Addresses */}
            <div className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-bold text-[#212121]">Kayıtlı Adreslerim</h2>
                    <button className="text-[#FF6D00] font-semibold text-sm flex items-center gap-1">
                        <Plus className="w-4 h-4" />
                        Yeni Ekle
                    </button>
                </div>

                {savedAddresses.map((address) => {
                    const IconComponent = address.icon;
                    const isSelected = selectedAddress === address.id;

                    return (
                        <button
                            key={address.id}
                            onClick={() => handleSelectAddress(address.id)}
                            className={`w-full bg-white rounded-2xl p-4 flex items-start gap-3 transition-all ${isSelected
                                    ? 'ring-2 ring-[#FF6D00] shadow-md'
                                    : 'shadow-sm hover:shadow-md'
                                }`}
                        >
                            {/* Icon */}
                            <div
                                className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${isSelected ? 'bg-[#FF6D00]' : 'bg-gray-100'
                                    }`}
                            >
                                <IconComponent
                                    className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-[#212121]'
                                        }`}
                                />
                            </div>

                            {/* Address Info */}
                            <div className="flex-1 text-left">
                                <div className="flex items-center gap-2 mb-1">
                                    <h3 className="font-bold text-[#212121]">{address.label}</h3>
                                    {address.isPrimary && (
                                        <span className="bg-orange-100 text-[#FF6D00] text-xs px-2 py-0.5 rounded-full font-semibold">
                                            Varsayılan
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {address.address}
                                </p>
                            </div>

                            {/* Radio Button */}
                            <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${isSelected
                                        ? 'border-[#FF6D00] bg-[#FF6D00]'
                                        : 'border-gray-300'
                                    }`}
                            >
                                {isSelected && (
                                    <div className="w-3 h-3 bg-white rounded-full" />
                                )}
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Confirm Button */}
            <div className="bg-white px-4 py-4 shadow-lg">
                <button
                    onClick={handleConfirm}
                    className="w-full bg-[#FF6D00] text-white py-4 rounded-xl font-bold hover:bg-[#FF8A00] transition-colors"
                >
                    Adresi Onayla
                </button>
            </div>
        </div>
    );
}
