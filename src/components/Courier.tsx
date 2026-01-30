import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Camera, FileText, Package, Box } from 'lucide-react';

const packageTypes = [
    {
        id: 'document',
        name: 'Dosya/Anahtar',
        icon: <FileText className="w-12 h-12 text-blue-600" />,
        description: 'Küçük evrak, anahtar',
    },
    {
        id: 'package',
        name: 'Paket',
        icon: <Package className="w-12 h-12 text-orange-600" />,
        description: 'Ayakkabı kutusu boyutu',
    },
    {
        id: 'box',
        name: 'Koli',
        icon: <Box className="w-12 h-12 text-purple-600" />,
        description: 'Büyük taşıma kutusu',
    },
];

export default function Courier() {
    const navigate = useNavigate();
    const [selectedPackageType, setSelectedPackageType] = useState('package');
    const [fromAddress, setFromAddress] = useState('Ev - Kadıköy');
    const [toAddress, setToAddress] = useState('');
    const [hasPhoto, setHasPhoto] = useState(false);

    const distance = 8.4;
    const price = 120;

    const handleRequestCourier = () => {
        if (!toAddress) {
            alert('Lütfen teslimat adresini girin');
            return;
        }
        alert('Kurye talebi oluşturuldu!');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Header */}
            <div className="bg-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-sm">
                <button onClick={() => navigate('/dashboard')} className="p-1">
                    <ArrowLeft className="w-6 h-6 text-[#212121]" />
                </button>
                <h1 className="text-xl font-bold text-[#212121]">Kurye Çağır</h1>
            </div>

            <div className="px-4 py-6 space-y-6">
                {/* Package Type Selection */}
                <div>
                    <h2 className="font-bold text-[#212121] mb-4">Ne Göndereceksin?</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {packageTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setSelectedPackageType(type.id)}
                                className={`bg-white rounded-2xl p-4 flex flex-col items-center gap-2 transition-all ${selectedPackageType === type.id
                                        ? 'border-2 border-[#FF6D00] shadow-lg'
                                        : 'border-2 border-transparent shadow-sm hover:shadow-md'
                                    }`}
                            >
                                <div
                                    className={`w-16 h-16 rounded-full flex items-center justify-center ${selectedPackageType === type.id ? 'bg-orange-50' : 'bg-gray-50'
                                        }`}
                                >
                                    {type.icon}
                                </div>
                                <p className="text-sm font-semibold text-[#212121] text-center">
                                    {type.name}
                                </p>
                                <p className="text-xs text-gray-500 text-center">
                                    {type.description}
                                </p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Photo Upload */}
                <div>
                    <h2 className="font-bold text-[#212121] mb-4">Eşyanın Fotoğrafı</h2>
                    <button
                        onClick={() => setHasPhoto(!hasPhoto)}
                        className="w-full bg-white rounded-2xl p-6 border-2 border-dashed border-gray-300 hover:border-[#FF6D00] transition-colors"
                    >
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                                <Camera className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold text-[#212121] mb-1">
                                    {hasPhoto ? 'Fotoğraf Eklendi ✓' : 'Eşyanın Fotoğrafını Ekle'}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {hasPhoto ? 'Yeni fotoğraf için tıklayın' : 'Opsiyonel'}
                                </p>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Addresses */}
                <div>
                    <h2 className="font-bold text-[#212121] mb-4">Nereden Nereye?</h2>
                    <div className="space-y-3">
                        {/* From Address */}
                        <div className="bg-white rounded-2xl p-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-500 mb-1">Nereden</p>
                                <input
                                    type="text"
                                    value={fromAddress}
                                    onChange={(e) => setFromAddress(e.target.value)}
                                    className="w-full font-semibold text-[#212121] focus:outline-none"
                                    placeholder="Alım adresi"
                                />
                            </div>
                        </div>

                        {/* To Address */}
                        <div className="bg-white rounded-2xl p-4 flex items-center gap-3">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-5 h-5 text-red-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-500 mb-1">Nereye</p>
                                <input
                                    type="text"
                                    value={toAddress}
                                    onChange={(e) => setToAddress(e.target.value)}
                                    className="w-full font-semibold text-[#212121] focus:outline-none"
                                    placeholder="Teslimat adresi"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delivery Instructions */}
                <div>
                    <h2 className="font-bold text-[#212121] mb-4">Teslimat Notu (Opsiyonel)</h2>
                    <textarea
                        placeholder="Paket kırılabilir, dikkatli taşıyın..."
                        rows={3}
                        className="w-full bg-white border border-gray-300 rounded-2xl px-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent resize-none"
                    />
                </div>

                {/* Price Estimate */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-gray-600">Tahmini Mesafe</p>
                        <p className="font-semibold text-[#212121]">{distance} km</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600">Tahmini Ücret</p>
                        <p className="text-2xl font-bold text-[#FF6D00]">{price}₺</p>
                    </div>
                </div>
            </div>

            {/* Call Courier Button */}
            <div className="fixed bottom-0 left-0 right-0 px-6 py-4 bg-white border-t border-gray-200">
                <button
                    onClick={handleRequestCourier}
                    className="w-full bg-[#FF6D00] text-white py-4 rounded-xl font-bold hover:bg-[#FF8A00] transition-colors"
                >
                    Kurye Çağır - {price}₺
                </button>
            </div>
        </div>
    );
}
