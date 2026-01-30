import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Login() {
    const navigate = useNavigate();
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleLogin = () => {
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Header Illustration */}
            <div className="w-full h-64 bg-gradient-to-br from-orange-50 to-orange-100 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center gap-8 px-8">
                    <ImageWithFallback
                        src="https://images.unsplash.com/photo-1765608461706-2678e824ed15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VyaWVyJTIwZGVsaXZlcnklMjBzY29vdGVyJTIwbW90b3JjeWNsZXxlbnwxfHx8fDE3Njk3OTU1MDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Courier on scooter"
                        className="w-40 h-40 object-cover rounded-2xl shadow-lg"
                    />
                    <ImageWithFallback
                        src="https://images.unsplash.com/photo-1631730666263-37c41034d5ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMGNhciUyMHRyYW5zZmVyfGVufDF8fHx8MTc2OTc5NTUwNXww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="VIP transfer car"
                        className="w-40 h-40 object-cover rounded-2xl shadow-lg"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-6 pt-12">
                {/* Title */}
                <h1 className="text-2xl font-bold text-[#212121] mb-2">
                    Şehrin Hızı Cebinde
                </h1>
                <p className="text-gray-600 mb-12">
                    Yemek, market, transfer ve daha fazlası
                </p>

                {/* Phone Input */}
                <div className="mb-6">
                    <label className="block text-sm text-gray-600 mb-2">
                        Telefon Numarası
                    </label>
                    <div className="flex gap-3">
                        <div className="w-20 flex items-center justify-center border border-gray-300 rounded-xl px-3 py-4">
                            <span className="text-[#212121] font-medium">+90</span>
                        </div>
                        <input
                            type="tel"
                            placeholder="5XX XXX XX XX"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="flex-1 border border-gray-300 rounded-xl px-4 py-4 text-[#212121] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Login Button */}
                <button
                    onClick={handleLogin}
                    className="w-full bg-[#FF6D00] text-white rounded-xl py-4 font-semibold hover:bg-[#FF8A00] transition-colors mb-6"
                >
                    Giriş Yap
                </button>

                {/* Social Login */}
                <div className="text-center">
                    <p className="text-sm text-gray-500 mb-4">veya devam et</p>
                    <div className="flex gap-4 justify-center">
                        <button className="w-14 h-14 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                            <svg className="w-6 h-6" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        </button>
                        <button className="w-14 h-14 bg-black border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors">
                            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
