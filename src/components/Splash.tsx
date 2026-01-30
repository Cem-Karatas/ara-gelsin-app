import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { MapPin, Zap } from 'lucide-react';

export default function Splash() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/login');
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="h-screen flex flex-col items-center justify-center bg-[#FF6D00]">
            {/* Logo Icon */}
            <div className="relative mb-6">
                <MapPin className="w-24 h-24 text-white" strokeWidth={2.5} />
                <Zap className="w-12 h-12 text-white absolute bottom-0 right-0" fill="white" />
            </div>

            {/* App Name */}
            <h1 className="text-5xl font-bold text-white tracking-tight">
                Ara Gelsin
            </h1>
        </div>
    );
}
