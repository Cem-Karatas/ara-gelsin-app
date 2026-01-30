import { useState } from "react";
import { useNavigate } from "react-router";
import {
    ArrowLeft,
    Search,
    Star,
    Clock,
    ShoppingCart,
    Heart,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
    "Hepsi",
    "Burger",
    "Döner",
    "Pizza",
    "Tatlı",
    "Sushi",
    "Kebap",
];

const restaurants = [
    {
        id: "1",
        name: "Zirve Döner",
        image:
            "https://images.unsplash.com/photo-1756362847925-71c792d6729c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwa2ViYWIlMjByZXN0YXVyYW50fGVufDF8fHx8MTc2OTc5NTU5OXww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.8,
        deliveryTime: "25-35 dk",
        minOrder: 150,
        tag: "Süper Fiyat",
        category: "Döner",
    },
    {
        id: "2",
        name: "Pizza House",
        image:
            "https://images.unsplash.com/photo-1749169362455-d368d57ede1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMGl0YWxpYW4lMjBmb29kfGVufDF8fHx8MTc2OTc2NDI1NHww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.6,
        deliveryTime: "30-40 dk",
        minOrder: 200,
        tag: "Popüler",
        category: "Pizza",
    },
    {
        id: "3",
        name: "Sushi World",
        image:
            "https://images.unsplash.com/photo-1697580511707-476438ba9614?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMGFzaWFuJTIwZm9vZHxlbnwxfHx8fDE3Njk3NTU1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.9,
        deliveryTime: "35-45 dk",
        minOrder: 300,
        tag: null,
        category: "Sushi",
    },
    {
        id: "4",
        name: "Tatlı Dünyası",
        image:
            "https://images.unsplash.com/photo-1676014959543-81df1079b423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwZGVzc2VydCUyMGJha2xhdmF8ZW58MXx8fHwxNzY5Nzk1NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.7,
        deliveryTime: "20-30 dk",
        minOrder: 100,
        tag: "Yeni",
        category: "Tatlı",
    },
    {
        id: "5",
        name: "Burger King",
        image:
            "https://images.unsplash.com/photo-1654471179701-e6dd7544ae5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpY2lvdXMlMjBidXJnZXIlMjBmb29kfGVufDF8fHx8MTc2OTc0MzkxOXww&ixlib=rb-4.1.0&q=80&w=1080",
        rating: 4.5,
        deliveryTime: "25-35 dk",
        minOrder: 120,
        tag: "Süper Fiyat",
        category: "Burger",
    },
];

export default function RestaurantListing() {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] =
        useState("Hepsi");
    const [cartItems] = useState(2);
    const [cartTotal] = useState(350);
    const [favorites, setFavorites] = useState<string[]>([]);

    const filteredRestaurants =
        selectedCategory === "Hepsi"
            ? restaurants
            : restaurants.filter(
                (r) => r.category === selectedCategory,
            );

    const toggleFavorite = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        setFavorites((prevFavorites) =>
            prevFavorites.includes(id)
                ? prevFavorites.filter(
                    (favoriteId) => favoriteId !== id,
                )
                : [...prevFavorites, id],
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="p-1"
                    >
                        <ArrowLeft className="w-6 h-6 text-[#212121]" />
                    </button>
                    <h1 className="text-xl font-bold text-[#212121]">
                        Yemek Siparişi
                    </h1>
                </div>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Ne yemek istersin?"
                        className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00]"
                    />
                </div>
            </div>

            {/* Filter Chips */}
            <div className="bg-white px-4 py-4 mb-4 overflow-x-auto">
                <div className="flex gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${selectedCategory === category
                                    ? "bg-[#FF6D00] text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Restaurant List */}
            <div className="px-4 space-y-4">
                {filteredRestaurants.map((restaurant) => (
                    <div
                        key={restaurant.id}
                        onClick={() =>
                            navigate(`/restaurant/${restaurant.id}`)
                        }
                        className="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                    >
                        {/* Restaurant Image */}
                        <div className="relative h-48">
                            <ImageWithFallback
                                src={restaurant.image}
                                alt={restaurant.name}
                                className="w-full h-full object-cover"
                            />
                            {restaurant.tag && (
                                <div className="absolute top-3 left-3 bg-[#FF6D00] text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {restaurant.tag}
                                </div>
                            )}
                            {/* Favorite Button */}
                            <button
                                onClick={(e) =>
                                    toggleFavorite(e, restaurant.id)
                                }
                                className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                            >
                                <Heart
                                    className={`w-5 h-5 ${favorites.includes(restaurant.id)
                                            ? "text-red-500 fill-red-500"
                                            : "text-gray-400"
                                        }`}
                                />
                            </button>
                        </div>

                        {/* Restaurant Info */}
                        <div className="p-4">
                            <h3 className="font-bold text-[#212121] mb-2">
                                {restaurant.name}
                            </h3>
                            <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1">
                                    <Star
                                        className="w-4 h-4 text-[#FF6D00]"
                                        fill="#FF6D00"
                                    />
                                    <span className="text-[#FF6D00] font-semibold">
                                        {restaurant.rating}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 text-gray-600">
                                    <Clock className="w-4 h-4" />
                                    <span>{restaurant.deliveryTime}</span>
                                </div>
                                <span className="text-gray-600">
                                    Min. {restaurant.minOrder}₺
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Cart Teaser */}
            {cartItems > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-[#FF6D00] px-6 py-4 z-20">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-white bg-opacity-20 rounded-full p-2">
                                <ShoppingCart className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-white">
                                <p className="font-semibold">
                                    Sepetinizde {cartItems} ürün var
                                </p>
                                <p className="text-sm text-orange-100">
                                    {cartTotal}₺
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate("/cart")}
                            className="bg-white text-[#FF6D00] px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
                        >
                            Sepete Git
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}