import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search as SearchIcon, Clock, X, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
    { id: 'burger', name: 'Burger', emoji: '🍔' },
    { id: 'pizza', name: 'Pizza', emoji: '🍕' },
    { id: 'pharmacy', name: 'Eczane', emoji: '💊' },
    { id: 'courier', name: 'Kurye', emoji: '📦' },
    { id: 'market', name: 'Market', emoji: '🛒' },
    { id: 'sushi', name: 'Sushi', emoji: '🍱' },
];

const recentSearches = [
    'Zirve Döner',
    'Pizza Margherita',
    'Eczane',
    'Havalimanı Transfer',
];

const popularRestaurants = [
    {
        id: '1',
        name: 'Zirve Döner',
        category: 'Türk Mutfağı',
        rating: 4.8,
        deliveryTime: '20-30 dk',
        image: 'https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2OTc0MzkxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '2',
        name: 'Pizza Locale',
        category: 'İtalyan',
        rating: 4.7,
        deliveryTime: '25-35 dk',
        image: 'https://images.unsplash.com/photo-1699671441371-568013519f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwbG9nbyUyMGZvb2R8ZW58MXx8fHwxNzY5Nzk2MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '3',
        name: 'Burger Lab',
        category: 'Burgerler',
        rating: 4.9,
        deliveryTime: '15-25 dk',
        image: 'https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2OTc0MzkxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
];

export default function SearchPage() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [recent, setRecent] = useState(recentSearches);

    const handleSearch = (query: string) => {
        if (query.trim()) {
            // Add to recent searches if not already there
            if (!recent.includes(query)) {
                setRecent([query, ...recent.slice(0, 4)]);
            }
            // Simulate search
            alert(`"${query}" için arama yapılıyor...`);
        }
    };

    const removeRecentSearch = (search: string) => {
        setRecent(recent.filter((s) => s !== search));
    };

    const handleCategoryClick = (category: string) => {
        alert(`${category} kategorisi açılıyor...`);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                    <button onClick={() => navigate('/dashboard')} className="p-1">
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">Ara</h1>
                </div>

                {/* Search Input */}
                <div className="relative">
                    <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                        placeholder="Yemek, market veya ürün ara..."
                        className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:bg-white"
                        autoFocus
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2"
                        >
                            <X className="w-5 h-5 text-gray-400" />
                        </button>
                    )}
                </div>
            </div>

            <div className="px-4 py-6 space-y-6">
                {/* Categories */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Kategoriler</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => handleCategoryClick(category.name)}
                                className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow"
                            >
                                <div className="text-4xl">{category.emoji}</div>
                                <span className="text-sm font-semibold text-[#212121]">
                                    {category.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Recent Searches */}
                {recent.length > 0 && (
                    <div>
                        <h2 className="text-lg font-bold text-[#212121] mb-4">Son Aramalar</h2>
                        <div className="space-y-2">
                            {recent.map((search, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                                >
                                    <button
                                        onClick={() => {
                                            setSearchQuery(search);
                                            handleSearch(search);
                                        }}
                                        className="flex items-center gap-3 flex-1"
                                    >
                                        <Clock className="w-5 h-5 text-gray-400" />
                                        <span className="font-medium text-[#212121]">{search}</span>
                                    </button>
                                    <button
                                        onClick={() => removeRecentSearch(search)}
                                        className="p-1 hover:bg-gray-100 rounded-full"
                                    >
                                        <X className="w-5 h-5 text-gray-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Popular Restaurants */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-[#FF6D00]" />
                        <h2 className="text-lg font-bold text-[#212121]">Popüler Restoranlar</h2>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                        {popularRestaurants.map((restaurant) => (
                            <button
                                key={restaurant.id}
                                onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                                className="flex-shrink-0 w-64 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="h-32 bg-gray-200">
                                    <ImageWithFallback
                                        src={restaurant.image}
                                        alt={restaurant.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-[#212121] mb-1">
                                        {restaurant.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-2">
                                        {restaurant.category}
                                    </p>
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-[#FF6D00] font-semibold">
                                            ★ {restaurant.rating}
                                        </span>
                                        <span className="text-gray-500">{restaurant.deliveryTime}</span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
