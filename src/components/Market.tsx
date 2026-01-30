import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, ShoppingCart, Plus, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
    {
        id: 'fruits',
        name: 'Meyve & Sebze',
        emoji: '🥬',
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'dairy',
        name: 'Süt & Kahvaltı',
        emoji: '🥛',
        image: 'https://images.unsplash.com/photo-1669626389172-44e59ba4ec65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwZGFpcnklMjBicmVha2Zhc3R8ZW58MXx8fHwxNzY5Nzk2NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'snacks',
        name: 'Atıştırmalık',
        emoji: '🍿',
        image: 'https://images.unsplash.com/photo-1760997707695-f0b5527e5de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFja3MlMjBjaGlwcyUyMGZvb2R8ZW58MXx8fHwxNzY5Nzk2NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'beverages',
        name: 'İçecekler',
        emoji: '🥤',
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'cleaning',
        name: 'Temizlik',
        emoji: '🧼',
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: 'personal',
        name: 'Kişisel Bakım',
        emoji: '🧴',
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
];

const products = [
    {
        id: '1',
        name: 'Sütaş Süt',
        description: '1 Litre',
        price: 35,
        originalPrice: 42,
        image: 'https://images.unsplash.com/photo-1669626389172-44e59ba4ec65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwZGFpcnklMjBicmVha2Zhc3R8ZW58MXx8fHwxNzY5Nzk2NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '2',
        name: 'Coca Cola',
        description: '2.5 Litre',
        price: 65,
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '3',
        name: 'Lays Patates',
        description: '120 gr',
        price: 28,
        originalPrice: 35,
        image: 'https://images.unsplash.com/photo-1760997707695-f0b5527e5de9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFja3MlMjBjaGlwcyUyMGZvb2R8ZW58MXx8fHwxNzY5Nzk2NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '4',
        name: 'Çotanak Domates',
        description: '1 kg',
        price: 42,
        image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJ5fGVufDF8fHx8MTc2OTcxNzkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
];

export default function Market() {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    const handleAddToCart = (productId: string) => {
        setCartCount(cartCount + 1);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/dashboard')} className="p-1">
                            <ArrowLeft className="w-6 h-6 text-[#212121]" />
                        </button>
                        <h1 className="text-xl font-bold text-[#212121]">Market</h1>
                    </div>
                    <button
                        onClick={() => navigate('/cart')}
                        className="relative p-2"
                    >
                        <ShoppingCart className="w-6 h-6 text-[#212121]" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#FF6D00] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Ürün ara..."
                        className="w-full bg-gray-100 rounded-xl pl-11 pr-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                </div>
            </div>

            <div className="px-4 py-6 space-y-6">
                {/* Promo Banner */}
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center gap-3 mb-2">
                        <Clock className="w-6 h-6" />
                        <h2 className="text-xl font-bold">15 Dakikada Kapında!</h2>
                    </div>
                    <p className="text-green-100">
                        Market siparişleriniz hızlıca teslim edilir.
                    </p>
                </div>

                {/* Categories Grid */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Kategoriler</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="h-24 bg-gray-200 relative">
                                    <ImageWithFallback
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover opacity-80"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                                        <span className="text-4xl">{category.emoji}</span>
                                    </div>
                                </div>
                                <div className="p-2 text-center">
                                    <p className="text-xs font-semibold text-[#212121]">
                                        {category.name}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Featured Products */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Öne Çıkan Ürünler</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm"
                            >
                                <div className="h-32 bg-gray-100 relative">
                                    <ImageWithFallback
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                    {product.originalPrice && (
                                        <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
                                            İndirim
                                        </div>
                                    )}
                                </div>
                                <div className="p-3">
                                    <h3 className="font-semibold text-[#212121] mb-1 text-sm">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs text-gray-600 mb-2">{product.description}</p>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            {product.originalPrice && (
                                                <p className="text-xs text-gray-400 line-through">
                                                    {product.originalPrice}₺
                                                </p>
                                            )}
                                            <p className="text-lg font-bold text-green-600">
                                                {product.price}₺
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="w-9 h-9 bg-green-500 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                                        >
                                            <Plus className="w-5 h-5 text-white" strokeWidth={2.5} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cart Button */}
            {cartCount > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-green-500 px-6 py-4 z-20">
                    <button
                        onClick={() => navigate('/cart')}
                        className="w-full bg-white text-green-600 py-4 rounded-xl font-bold hover:bg-green-50 transition-colors flex items-center justify-between px-6"
                    >
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5" />
                            <span>{cartCount} ürün</span>
                        </div>
                        <span>Sepete Git</span>
                    </button>
                </div>
            )}
        </div>
    );
}
