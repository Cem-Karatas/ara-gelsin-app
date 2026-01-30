import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Share2, Star, Clock, Plus, Minus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const menuData = {
    name: 'Zirve Döner',
    description: 'Döner • Kebap',
    rating: 4.9,
    deliveryTime: '25-35 dk',
    minOrder: 150,
    coverImage: 'https://images.unsplash.com/photo-1756362847925-71c792d6729c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwa2ViYWIlMjByZXN0YXVyYW50fGVufDF8fHx8MTc2OTc5NTU5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    categories: [
        {
            id: 'popular',
            name: 'Popüler',
            items: [
                {
                    id: '1',
                    name: 'Kaşarlı Dürüm',
                    description: 'Özel soslu, taze sebzeli, kaşar peynirli',
                    price: 220,
                    image: 'https://images.unsplash.com/photo-1648830698681-6c830ccc7ad5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwd3JhcCUyMGRvbmVyJTIwZHVydW18ZW58MXx8fHwxNzY5Nzk1NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
                },
                {
                    id: '2',
                    name: 'Klasik Dürüm',
                    description: 'Taze sebze ve özel soslarımızla',
                    price: 180,
                    image: 'https://images.unsplash.com/photo-1648830698681-6c830ccc7ad5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwd3JhcCUyMGRvbmVyJTIwZHVydW18ZW58MXx8fHwxNzY5Nzk1NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
                },
                {
                    id: '3',
                    name: 'İskender Tabak',
                    description: 'Yoğurt, tereyağ ve domates sosu eşliğinde',
                    price: 280,
                    image: 'https://images.unsplash.com/photo-1756362847925-71c792d6729c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwa2ViYWIlMjByZXN0YXVyYW50fGVufDF8fHx8MTc2OTc5NTU5OXww&ixlib=rb-4.1.0&q=80&w=1080',
                },
            ],
        },
        {
            id: 'drinks',
            name: 'İçecekler',
            items: [
                {
                    id: '4',
                    name: 'Ayran',
                    description: 'Ev yapımı yoğurttan',
                    price: 25,
                    image: 'https://images.unsplash.com/photo-1715017245420-9638115138a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXJhbiUyMHR1cmtpc2glMjBkcmlua3xlbnwxfHx8fDE3Njk3OTU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
                },
                {
                    id: '5',
                    name: 'Kola',
                    description: '330ml',
                    price: 30,
                    image: null,
                },
                {
                    id: '6',
                    name: 'Su',
                    description: '500ml',
                    price: 15,
                    image: null,
                },
            ],
        },
    ],
};

export default function RestaurantMenu() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [selectedCategory, setSelectedCategory] = useState('popular');
    const [cart, setCart] = useState<Record<string, number>>({});

    const addToCart = (itemId: string) => {
        setCart((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1,
        }));
    };

    const removeFromCart = (itemId: string) => {
        setCart((prev) => {
            const newCart = { ...prev };
            if (newCart[itemId] > 1) {
                newCart[itemId]--;
            } else {
                delete newCart[itemId];
            }
            return newCart;
        });
    };

    const getCartTotal = () => {
        let total = 0;
        menuData.categories.forEach((category) => {
            category.items.forEach((item) => {
                if (cart[item.id]) {
                    total += item.price * cart[item.id];
                }
            });
        });
        return total;
    };

    const getTotalItems = () => {
        return Object.values(cart).reduce((sum, count) => sum + count, 0);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Cover Image */}
            <div className="relative h-64">
                <ImageWithFallback
                    src={menuData.coverImage}
                    alt={menuData.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
                    <button
                        onClick={() => navigate('/restaurants')}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
                    >
                        <ArrowLeft className="w-5 h-5 text-[#212121]" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Share2 className="w-5 h-5 text-[#212121]" />
                    </button>
                </div>
            </div>

            {/* Restaurant Info */}
            <div className="bg-white px-4 py-4 mb-4">
                <h1 className="text-2xl font-bold text-[#212121] mb-1">{menuData.name}</h1>
                <p className="text-gray-600 mb-3">{menuData.description}</p>
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FF6D00]" fill="#FF6D00" />
                        <span className="text-[#FF6D00] font-semibold">{menuData.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{menuData.deliveryTime}</span>
                    </div>
                    <span className="text-gray-600">Min. {menuData.minOrder}₺</span>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="bg-white px-4 py-3 mb-4 sticky top-0 z-10 border-b border-gray-200">
                <div className="flex gap-6">
                    {menuData.categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`pb-2 transition-colors relative ${selectedCategory === category.id
                                    ? 'text-[#FF6D00] font-semibold'
                                    : 'text-gray-600'
                                }`}
                        >
                            {category.name}
                            {selectedCategory === category.id && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6D00]" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Menu Items */}
            <div className="px-4 space-y-3">
                {menuData.categories
                    .find((cat) => cat.id === selectedCategory)
                    ?.items.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl p-4 flex items-center gap-4"
                        >
                            {item.image && (
                                <ImageWithFallback
                                    src={item.image}
                                    alt={item.name}
                                    className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
                                />
                            )}
                            {!item.image && (
                                <div className="w-24 h-24 bg-gray-200 rounded-xl flex-shrink-0 flex items-center justify-center">
                                    <span className="text-4xl">🥤</span>
                                </div>
                            )}

                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-[#212121] mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                    {item.description}
                                </p>
                                <p className="font-semibold text-[#212121]">{item.price}₺</p>
                            </div>

                            {/* Add to Cart Button */}
                            <div className="flex-shrink-0">
                                {!cart[item.id] ? (
                                    <button
                                        onClick={() => addToCart(item.id)}
                                        className="w-10 h-10 bg-[#FF6D00] rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"
                                    >
                                        <Plus className="w-5 h-5 text-white" strokeWidth={3} />
                                    </button>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="w-8 h-8 bg-[#FF6D00] rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"
                                        >
                                            <Minus className="w-4 h-4 text-white" strokeWidth={3} />
                                        </button>
                                        <span className="font-bold text-[#212121] min-w-[20px] text-center">
                                            {cart[item.id]}
                                        </span>
                                        <button
                                            onClick={() => addToCart(item.id)}
                                            className="w-8 h-8 bg-[#FF6D00] rounded-full flex items-center justify-center hover:bg-[#FF8A00] transition-colors"
                                        >
                                            <Plus className="w-4 h-4 text-white" strokeWidth={3} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
            </div>

            {/* Cart Footer */}
            {getTotalItems() > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 z-20">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <p className="text-sm text-gray-600">{getTotalItems()} ürün</p>
                            <p className="text-2xl font-bold text-[#212121]">{getCartTotal()}₺</p>
                        </div>
                        <button
                            onClick={() => navigate('/cart')}
                            className="bg-[#FF6D00] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#FF8A00] transition-colors">
                            Sepeti Görüntüle
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}