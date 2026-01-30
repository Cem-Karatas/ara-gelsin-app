import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, Camera, MoreVertical } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const initialMessages = [
    {
        id: '1',
        sender: 'courier',
        text: 'Merhaba! Siparişiniz yola çıktı.',
        time: '14:23',
    },
    {
        id: '2',
        sender: 'courier',
        text: 'Yaklaşık 10 dakika sonra adresinizde olacağım.',
        time: '14:24',
    },
    {
        id: '3',
        sender: 'user',
        text: 'Teşekkürler! Kapı zili çalışmıyor, lütfen arayın.',
        time: '14:25',
    },
    {
        id: '4',
        sender: 'courier',
        text: 'Tamam, arayacağım 👍',
        time: '14:25',
    },
    {
        id: '5',
        sender: 'user',
        text: 'Yaklaşık ne kadar sürer?',
        time: '14:26',
    },
    {
        id: '6',
        sender: 'courier',
        text: 'Trafikte biraz yoğunluk var ama 8-10 dakika içinde oradayım.',
        time: '14:27',
    },
];

export default function CourierChat() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState(initialMessages);
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        if (inputText.trim()) {
            const newMessage = {
                id: Date.now().toString(),
                sender: 'user',
                text: inputText,
                time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages([...messages, newMessage]);
            setInputText('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white px-4 py-4 shadow-sm flex items-center gap-3">
                <button onClick={() => navigate(-1)} className="p-1">
                    <ArrowLeft className="w-6 h-6 text-[#212121]" />
                </button>

                {/* Courier Info */}
                <div className="flex items-center gap-3 flex-1">
                    <div className="relative">
                        <ImageWithFallback
                            src="https://images.unsplash.com/photo-1678583533687-d022e975b18e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwY291cmllciUyMGRlbGl2ZXJ5JTIwbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY5Nzk3MTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Courier"
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        {/* Online Indicator */}
                        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    </div>
                    <div>
                        <h2 className="font-bold text-[#212121]">Ahmet</h2>
                        <p className="text-sm text-green-600">Çevrimiçi</p>
                    </div>
                </div>

                <button className="p-2">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[75%] rounded-2xl px-4 py-3 ${message.sender === 'user'
                                    ? 'bg-[#FF6D00] text-white rounded-br-md'
                                    : 'bg-gray-200 text-[#212121] rounded-bl-md'
                                }`}
                        >
                            <p className="text-sm leading-relaxed">{message.text}</p>
                            <p
                                className={`text-xs mt-1 ${message.sender === 'user' ? 'text-orange-100' : 'text-gray-500'
                                    }`}
                            >
                                {message.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-200 px-4 py-3">
                <div className="flex items-end gap-2">
                    {/* Camera Button */}
                    <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 hover:bg-gray-200 transition-colors">
                        <Camera className="w-5 h-5 text-gray-600" />
                    </button>

                    {/* Text Input */}
                    <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-2">
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Mesajınızı yazın..."
                            rows={1}
                            className="w-full bg-transparent resize-none focus:outline-none text-[#212121] placeholder:text-gray-400 max-h-24"
                            style={{ minHeight: '24px' }}
                        />
                    </div>

                    {/* Send Button */}
                    <button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${inputText.trim()
                                ? 'bg-[#FF6D00] hover:bg-[#FF8A00]'
                                : 'bg-gray-300 cursor-not-allowed'
                            }`}
                    >
                        <Send className="w-5 h-5 text-white" />
                    </button>
                </div>
            </div>
        </div>
    );
}
