import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, ShoppingCart, Plus, AlertCircle, Bike } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
    { id: 'dermo', name: 'Dermo Kozmetik', emoji: '✨' },
    { id: 'vitamins', name: 'Vitaminler', emoji: '💊' },
    { id: 'baby', name: 'Bebek Bakım', emoji: '👶' },
    { id: 'sexual', name: 'Cinsel Sağlık', emoji: '❤️' },
    { id: 'oral', name: 'Ağız Bakım', emoji: '🦷' },
    { id: 'skincare', name: 'Cilt Bakım', emoji: '🧴' },
];

const products = [
    {
        id: '1',
        name: 'La Roche Posay Effaclar Duo',
        description: 'Akne karşıtı bakım',
        price: 385,
        category: 'Dermo Kozmetik',
        image: 'https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njk3OTY1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '2',
        name: 'Supradyn All Day',
        description: '30 tablet',
        price: 195,
        category: 'Vitaminler',
        image: 'https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njk3OTY1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '3',
        name: 'Cetaphil Nemlendirici',
        description: '500 ml',
        price: 425,
        category: 'Cilt Bakım',
        image: 'https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njk3OTY1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
        id: '4',
        name: 'Oral-B Diş Fırçası',
        description: 'Elektrikli',
        price: 850,
        category: 'Ağız Bakım',
        image: 'https://images.unsplash.com/photo-1577401132921-cb39bb0adcff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMG1lZGljaW5lJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3Njk3OTY1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
];

export default function Pharmacy() {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    const handleAddToCart = (productId: string) => {
        setCartCount(cartCount + 1);
    };

    const handleCourierRequest = () => {
        navigate('/courier');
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
                        <h1 className="text-xl font-bold text-[#212121]">Eczane</h1>
                    </div>
                    <button
                        onClick={() => navigate('/cart')}
                        className="relative p-2"
                    >
                        <ShoppingCart className="w-6 h-6 text-[#212121]" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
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
                        className="w-full bg-gray-100 rounded-xl pl-11 pr-4 py-3 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                </div>
            </div>

            <div className="px-4 py-6 space-y-6">
                {/* Important Notice */}
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
                    <div className="flex items-start gap-3">
                        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold text-red-800 mb-1">Önemli Bilgilendirme</h3>
                            <p className="text-sm text-red-700">
                                Reçeteli ilaç satışı yapılmamaktadır. Sadece reçetesiz ürünler ve sağlık ürünleri satışı mevcuttur.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Emergency Courier Service */}
                <button
                    onClick={handleCourierRequest}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-white hover:from-red-600 hover:to-red-700 transition-colors"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <Bike className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1 text-left">
                            <h3 className="font-bold text-lg mb-1">
                                Nöbetçi Eczaneden İlaç Getir
                            </h3>
                            <p className="text-sm text-red-100">
                                Reçeteli ilaçlarınız için kurye hizmeti
                            </p>
                        </div>
                        <div className="text-3xl">💊</div>
                    </div>
                </button>

                {/* Categories */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Kategoriler</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow"
                            >
                                <div className="text-3xl">{category.emoji}</div>
                                <span className="text-xs font-semibold text-[#212121] text-center">
                                    {category.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Popular Products */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Popüler Ürünler</h2>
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
                                </div>
                                <div className="p-3">
                                    <div className="mb-2">
                                        <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-semibold">
                                            {product.category}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-[#212121] mb-1 text-sm line-clamp-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-xs text-gray-600 mb-2">{product.description}</p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-lg font-bold text-red-600">
                                            {product.price}₺
                                        </p>
                                        <button
                                            onClick={() => handleAddToCart(product.id)}
                                            className="w-9 h-9 bg-red-500 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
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
                <div className="fixed bottom-0 left-0 right-0 bg-red-500 px-6 py-4 z-20">
                    <button
                        onClick={() => navigate('/cart')}
                        className="w-full bg-white text-red-600 py-4 rounded-xl font-bold hover:bg-red-50 transition-colors flex items-center justify-between px-6"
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
