import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Home, Search, ShoppingBag, Wallet, User, ChevronDown, Bike, UtensilsCrossed, Store, Car, Package, Pill, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Dashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('home');

    const services = [
        {
            id: 'food',
            title: 'Yemek',
            subtitle: 'Binlerce restoran',
            icon: UtensilsCrossed,
            image: 'https://images.unsplash.com/photo-1737141500169-4208e3296b28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjByZXN0YXVyYW50JTIwZm9vZCUyMG1lYWx8ZW58MXx8fHwxNzY5Nzk3NDUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
            badge: '50%',
            badgeText: 'İndirim',
            size: 'large',
            bgColor: 'from-orange-400 to-red-500',
            textColor: 'text-white',
            onClick: () => navigate('/restaurants'),
        },
        {
            id: 'market',
            title: 'Market',
            subtitle: 'Dakikalar içinde',
            icon: Store,
            image: 'https://images.unsplash.com/photo-1610636996379-4d184e2ef20a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdyb2NlcnklMjB2ZWdldGFibGVzJTIwbWFya2V0fGVufDF8fHx8MTc2OTc5NzQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
            size: 'medium',
            bgColor: 'from-emerald-400 to-green-600',
            textColor: 'text-white',
            onClick: () => navigate('/market'),
        },
        {
            id: 'transfer',
            title: 'Transfer',
            subtitle: 'Havalimanı & Şehir içi',
            icon: Car,
            image: 'https://images.unsplash.com/photo-1760839722821-e55bd0df9785?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMGNhciUyMHZlaGljbGV8ZW58MXx8fHwxNzY5Nzk3NDUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
            size: 'medium',
            bgColor: 'from-slate-700 to-gray-900',
            textColor: 'text-white',
            onClick: () => navigate('/transfer'),
        },
        {
            id: 'courier',
            title: 'Kurye',
            subtitle: 'Her yere hızlı teslimat',
            icon: Package,
            image: 'https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHBhY2thZ2UlMjBib3glMjBjb3VyaWVyfGVufDF8fHx8MTc2OTc5NzQ1NHww&ixlib=rb-4.1.0&q=80&w=1080',
            size: 'small',
            bgColor: 'from-blue-400 to-indigo-600',
            textColor: 'text-white',
            onClick: () => navigate('/courier'),
        },
        {
            id: 'pharmacy',
            title: 'Eczane',
            subtitle: '7/24 Hizmet',
            icon: Pill,
            image: 'https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njk3OTY1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
            size: 'small',
            bgColor: 'from-rose-400 to-pink-600',
            textColor: 'text-white',
            onClick: () => navigate('/pharmacy'),
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Top Bar */}
            <div className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                <button
                    onClick={() => navigate('/address')}
                    className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1 transition-colors">
                    <span className="text-[#212121] font-semibold">Ev - Kadıköy</span>
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                </button>
                <div className="w-10 h-10 bg-[#FF6D00] rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                </div>
            </div>

            {/* Services Grid */}
            <div className="px-4 py-6">
                <h2 className="text-2xl font-bold text-[#212121] mb-4">Hizmetlerimiz</h2>

                <div className="space-y-4">
                    {/* Large Food Card */}
                    {(() => {
                        const service = services[0];
                        const IconComponent = service.icon;
                        return (
                            <div
                                onClick={service.onClick}
                                className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-6 h-56 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-lg`}
                            >
                                {/* Badge */}
                                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-1 shadow-lg">
                                    <Sparkles className="w-4 h-4 text-[#FF6D00]" />
                                    <span className="font-bold text-[#FF6D00] text-lg">{service.badge}</span>
                                    <span className="text-sm text-gray-700">{service.badgeText}</span>
                                </div>

                                {/* Icon */}
                                <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md rounded-2xl p-3">
                                    <IconComponent className="w-8 h-8 text-white" strokeWidth={2.5} />
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h3 className={`text-4xl font-bold ${service.textColor} mb-1`}>
                                        {service.title}
                                    </h3>
                                    <p className="text-white/90 text-sm">{service.subtitle}</p>
                                </div>

                                {/* Image Overlay */}
                                <div className="absolute inset-0 opacity-20">
                                    <ImageWithFallback
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        );
                    })()}

                    {/* Grid for other services */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Market - Medium */}
                        {(() => {
                            const service = services[1];
                            const IconComponent = service.icon;
                            return (
                                <div
                                    onClick={service.onClick}
                                    className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-5 h-48 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-lg col-span-2`}
                                >
                                    {/* Icon */}
                                    <div className="absolute top-5 left-5 bg-white/20 backdrop-blur-md rounded-xl p-2.5">
                                        <IconComponent className="w-7 h-7 text-white" strokeWidth={2.5} />
                                    </div>

                                    {/* Content */}
                                    <div className="absolute bottom-5 left-5 right-5 z-10">
                                        <h3 className={`text-3xl font-bold ${service.textColor} mb-1`}>
                                            {service.title}
                                        </h3>
                                        <p className="text-white/90 text-sm">{service.subtitle}</p>
                                    </div>

                                    {/* Image */}
                                    <div className="absolute bottom-0 right-0 w-40 h-40 opacity-30">
                                        <ImageWithFallback
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover rounded-tl-3xl"
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Transfer - Medium */}
                        {(() => {
                            const service = services[2];
                            const IconComponent = service.icon;
                            return (
                                <div
                                    onClick={service.onClick}
                                    className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-5 h-48 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-lg col-span-2`}
                                >
                                    {/* Icon */}
                                    <div className="absolute top-5 left-5 bg-white/20 backdrop-blur-md rounded-xl p-2.5">
                                        <IconComponent className="w-7 h-7 text-white" strokeWidth={2.5} />
                                    </div>

                                    {/* Content */}
                                    <div className="absolute bottom-5 left-5 right-5 z-10">
                                        <h3 className={`text-3xl font-bold ${service.textColor} mb-1`}>
                                            {service.title}
                                        </h3>
                                        <p className="text-white/90 text-sm">{service.subtitle}</p>
                                    </div>

                                    {/* Image */}
                                    <div className="absolute bottom-0 right-0 w-48 h-32 opacity-25">
                                        <ImageWithFallback
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover rounded-tl-3xl"
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Courier - Small */}
                        {(() => {
                            const service = services[3];
                            const IconComponent = service.icon;
                            return (
                                <div
                                    onClick={service.onClick}
                                    className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-4 h-40 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-lg`}
                                >
                                    {/* Icon */}
                                    <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 inline-block mb-2">
                                        <IconComponent className="w-6 h-6 text-white" strokeWidth={2.5} />
                                    </div>

                                    {/* Content */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className={`text-2xl font-bold ${service.textColor} mb-0.5`}>
                                            {service.title}
                                        </h3>
                                        <p className="text-white/80 text-xs">{service.subtitle}</p>
                                    </div>

                                    {/* Image Overlay */}
                                    <div className="absolute inset-0 opacity-15">
                                        <ImageWithFallback
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Pharmacy - Small */}
                        {(() => {
                            const service = services[4];
                            const IconComponent = service.icon;
                            return (
                                <div
                                    onClick={service.onClick}
                                    className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-4 h-40 relative overflow-hidden cursor-pointer hover:scale-[1.02] transition-all shadow-lg`}
                                >
                                    {/* Icon */}
                                    <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 inline-block mb-2">
                                        <IconComponent className="w-6 h-6 text-white" strokeWidth={2.5} />
                                    </div>

                                    {/* Content */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className={`text-2xl font-bold ${service.textColor} mb-0.5`}>
                                            {service.title}
                                        </h3>
                                        <p className="text-white/80 text-xs">{service.subtitle}</p>
                                    </div>

                                    {/* Image Overlay */}
                                    <div className="absolute inset-0 opacity-15">
                                        <ImageWithFallback
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                </div>
            </div>

            {/* Active Order Bar */}
            <div
                onClick={() => navigate('/tracking')}
                className="fixed bottom-20 left-4 right-4 bg-[#212121] rounded-2xl px-4 py-4 flex items-center justify-between z-20 cursor-pointer hover:bg-gray-800 transition-colors">
                <div className="flex items-center gap-3">
                    <div className="bg-[#FF6D00] rounded-full p-2">
                        <Bike className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <p className="text-white font-semibold text-sm">Kurye yolda</p>
                        <p className="text-gray-400 text-xs">12 dk kaldı</p>
                    </div>
                </div>
                <ChevronDown className="w-5 h-5 text-white rotate-[-90deg]" />
            </div>

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-30">
                <div className="flex items-center justify-around">
                    <button
                        onClick={() => setActiveTab('home')}
                        className="flex flex-col items-center gap-1"
                    >
                        <Home
                            className={`w-6 h-6 ${activeTab === 'home' ? 'text-[#FF6D00]' : 'text-gray-400'}`}
                            fill={activeTab === 'home' ? '#FF6D00' : 'none'}
                        />
                        <span className={`text-xs ${activeTab === 'home' ? 'text-[#FF6D00] font-semibold' : 'text-gray-400'}`}>
                            Ana Sayfa
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('search');
                            navigate('/search');
                        }}
                        className="flex flex-col items-center gap-1"
                    >
                        <Search className={`w-6 h-6 ${activeTab === 'search' ? 'text-[#FF6D00]' : 'text-gray-400'}`} />
                        <span className={`text-xs ${activeTab === 'search' ? 'text-[#FF6D00] font-semibold' : 'text-gray-400'}`}>
                            Ara
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('orders');
                            navigate('/orders');
                        }}
                        className="flex flex-col items-center gap-1"
                    >
                        <ShoppingBag className={`w-6 h-6 ${activeTab === 'orders' ? 'text-[#FF6D00]' : 'text-gray-400'}`} />
                        <span className={`text-xs ${activeTab === 'orders' ? 'text-[#FF6D00] font-semibold' : 'text-gray-400'}`}>
                            Siparişler
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('wallet');
                            navigate('/wallet');
                        }}
                        className="flex flex-col items-center gap-1"
                    >
                        <Wallet className={`w-6 h-6 ${activeTab === 'wallet' ? 'text-[#FF6D00]' : 'text-gray-400'}`} />
                        <span className={`text-xs ${activeTab === 'wallet' ? 'text-[#FF6D00] font-semibold' : 'text-gray-400'}`}>
                            Cüzdan
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('profile');
                            navigate('/profile');
                        }}
                        className="flex flex-col items-center gap-1"
                    >
                        <User className={`w-6 h-6 ${activeTab === 'profile' ? 'text-[#FF6D00]' : 'text-gray-400'}`} />
                        <span className={`text-xs ${activeTab === 'profile' ? 'text-[#FF6D00] font-semibold' : 'text-gray-400'}`}>
                            Profil
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}